package com.zzh.superlingfans.runtime;

import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbProcessEventStream;
import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.hook.HookCatalog;
import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.hook.HookHealthEvaluator;
import com.zzh.superlingfans.hook.HookHealthSnapshotCollector;
import com.zzh.superlingfans.hook.HookHealthSnapshotParser;
import com.zzh.superlingfans.hook.VehicleProfileResolver;
import com.zzh.superlingfans.startup.GuardianRunCoalescer;

import java.util.ArrayDeque;
import java.util.Collections;
import java.util.Deque;
import java.util.Iterator;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.LongSupplier;

/** Owns process events, health snapshots, reconciliation queues, hints, and finite retries. */
final class RuntimeHookReconciliationCoordinator implements AdbProcessEventStream.Listener {
    interface Callbacks {
        void publish(@NonNull String state, @NonNull String message);

        void record(@NonNull PluginDiagnosticLogStore.Level level,
                    @NonNull String category,
                    @NonNull String message);

        boolean isGuardianTokenActive(long token);

        @NonNull
        HookEngine.OperationResult prepareAndReconcileFeature(@NonNull String featureId);
    }

    private static final String TAG = "SuperLingFansRuntime";
    private static final long RESTART_STORM_WINDOW_MS = 30_000L;
    private static final int RESTART_STORM_THRESHOLD = 4;
    private static final long POST_RECOVERY_SNAPSHOT_COOLDOWN_MS = 5_000L;

    private final AdbShellClient adbClient;
    private final AdbProcessEventStream processEventStream;
    private final ProcessRestartEventObserver processRestartEventObserver =
            new ProcessRestartEventObserver();
    private final RuntimeConnectionCoordinator connectionCoordinator;
    private final HookEngine hookEngine;
    private final HookInjectionTestGate hookInjectionTestGate;
    private final RuntimeWorkScheduler workScheduler;
    private final RuntimeStatePublisher statePublisher;
    private final LongSupplier guardianGeneration;
    private final Callbacks callbacks;
    private final HookHealthSnapshotCollector healthSnapshotCollector =
            new HookHealthSnapshotCollector();
    private final HookHealthSnapshotParser healthSnapshotParser =
            new HookHealthSnapshotParser();
    private final HookHealthEvaluator healthEvaluator = new HookHealthEvaluator();
    private final ProcessEventReconciliationBuffer processEventBuffer =
            new ProcessEventReconciliationBuffer();
    private final FeatureReconciliationQueue reconciliationQueue;
    private final ExecutorService observedProcessPublishExecutor =
            Executors.newSingleThreadExecutor(runnable -> {
                Thread thread = new Thread(runnable, "superlingfans-observed-proc");
                thread.setDaemon(true);
                return thread;
            });
    private final ObservedProcessStateTracker observedProcessStateTracker;
    private final Map<String, Integer> reconciliationAttempts = new ConcurrentHashMap<>();
    private final Map<String, Deque<Long>> recentProcessStarts = new ConcurrentHashMap<>();
    private final Set<String> scheduledFeatureRetries = ConcurrentHashMap.newKeySet();
    private final Map<String, Set<String>> reconciliationPlanHints = new ConcurrentHashMap<>();
    private volatile long lastPostRecoverySnapshotAt;
    private volatile Map<String, Set<String>> processEventTargetFeatures =
            Collections.emptyMap();
    private volatile Map<String, Set<String>> observedProcessFeatures =
            Collections.emptyMap();
    private volatile boolean processEventStreamListening;

    RuntimeHookReconciliationCoordinator(
            @NonNull AdbShellClient adbClient,
            @NonNull AdbProcessEventStream processEventStream,
            @NonNull RuntimeConnectionCoordinator connectionCoordinator,
            @NonNull HookEngine hookEngine,
            @NonNull HookInjectionTestGate hookInjectionTestGate,
            @NonNull RuntimeWorkScheduler workScheduler,
            @NonNull RuntimeStatePublisher statePublisher,
            @NonNull LongSupplier guardianGeneration,
            @NonNull Callbacks callbacks) {
        this.adbClient = adbClient;
        this.processEventStream = processEventStream;
        this.connectionCoordinator = connectionCoordinator;
        this.hookEngine = hookEngine;
        this.hookInjectionTestGate = hookInjectionTestGate;
        this.workScheduler = workScheduler;
        this.statePublisher = statePublisher;
        this.guardianGeneration = guardianGeneration;
        this.callbacks = callbacks;
        observedProcessStateTracker = new ObservedProcessStateTracker(
                new ObservedProcessStateTracker.Shell() {
                    @Override
                    public boolean isConnected() {
                        return adbClient.isConnected();
                    }

                    @Override
                    @NonNull
                    public String execute(@NonNull String command) {
                        return adbClient.execute(command);
                    }
                }, observedProcessPublishExecutor);
        reconciliationQueue = new FeatureReconciliationQueue(
                workScheduler, this::reconcileOneFeature);
    }

    @NonNull
    ProcessRestartEventObserver processRestartEventObserver() {
        return processRestartEventObserver;
    }

    void startProcessEventStream() {
        try {
            if (processEventStream.isRunning()) return;
            processEventStream.start(this);
            observedProcessStateTracker.initializeCurrentIfConnected();
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "进程监听",
                    "进程监听服务已启动");
        } catch (RuntimeException error) {
            Log.w(TAG, "启动进程监听服务失败", error);
            callbacks.record(PluginDiagnosticLogStore.Level.ERROR, "进程监听",
                    "进程监听服务启动失败，继续使用周期巡检");
        }
    }

    void stopProcessEventStream() {
        processEventBuffer.clear();
        processEventStream.stop();
    }

    void clearProcessEvents() {
        processEventBuffer.clear();
    }

    void clearAutomaticWork() {
        reconciliationQueue.clear();
        processEventBuffer.clear();
        reconciliationAttempts.clear();
        reconciliationPlanHints.clear();
    }

    void refreshProcessEventTargets() {
        Map<String, Set<String>> next;
        Map<String, Set<String>> nextObserved;
        try {
            next = hookEngine.enabledTargetProcessMap();
            nextObserved = hookEngine.enabledObservedProcessMap();
        } catch (RuntimeException error) {
            Log.w(TAG, "刷新进程监听目标失败", error);
            return;
        }
        boolean targetChanged = !next.equals(processEventTargetFeatures);
        boolean observedChanged = !nextObserved.equals(observedProcessFeatures);
        if (!targetChanged && !observedChanged) {
            observedProcessStateTracker.initializeCurrentIfConnected();
            return;
        }
        if (targetChanged) {
            processEventTargetFeatures = next;
            StringBuilder names = new StringBuilder();
        for (String process : next.keySet()) {
            if (names.length() > 0) names.append(',');
            names.append(process);
        }
        callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "进程监听",
                "监听目标已更新: " + names);
    }

        if (observedChanged) {
            observedProcessFeatures = nextObserved;
            observedProcessStateTracker.updateObservedProcesses(
                    nextObserved.keySet(), adbClient.isConnected());
            StringBuilder names = new StringBuilder();
            for (String process : nextObserved.keySet()) {
                if (names.length() > 0) names.append(',');
                names.append(process);
            }
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "process_observer",
                    "observed_processes_updated " + names);
        }
    }

    void requestHealthSnapshot(@NonNull String reason) {
        long generation = guardianGeneration.getAsLong();
        workScheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
            if (generation != guardianGeneration.getAsLong()
                    || workScheduler.hasPendingUserWork()) return;
            collectHealthSnapshot(reason, GuardianRunCoalescer.NO_TOKEN, false);
        });
    }

    boolean collectHealthSnapshot(@NonNull String reason, long guardianToken) {
        return collectHealthSnapshot(reason, guardianToken, false);
    }

    boolean collectHealthSnapshot(@NonNull String reason, long guardianToken,
                                  boolean userInitiated) {
        long startedAt = System.currentTimeMillis();
        if (!userInitiated && workScheduler.hasPendingUserWork()) {
            return "connected".equals(statePublisher.connectionState());
        }
        if (!adbClient.isConnected()
                && !connectionCoordinator.connectVehicleSession(false)) return false;
        Set<String> desired = hookEngine.desiredEnabledFeatureIds();
        HookHealthSnapshotCollector.Request request = healthSnapshotCollector.create(
                hookEngine.profile(), desired, hookEngine.expectedRuntimeConfigHashes(),
                hookEngine.expectedScriptProtocolVersions(),
                hookEngine.expectedProcessIdentities());
        String output = adbClient.execute(request.command);
        HookHealthSnapshotParser.Result parsed = healthSnapshotParser.parse(output, request);
        HookHealthEvaluator.Evaluation evaluation = healthEvaluator.evaluate(request, parsed);
        if (!parsed.valid) {
            Log.w(TAG, "批量健康检查无效 reason=" + reason
                    + ", elapsedMs=" + (System.currentTimeMillis() - startedAt)
                    + ", error=" + parsed.error);
            callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "巡检",
                    "健康快照不完整，已跳过插件恢复：" + parsed.error);
            return true;
        }
        if (guardianToken != GuardianRunCoalescer.NO_TOKEN
                && !callbacks.isGuardianTokenActive(guardianToken)) {
            Log.i(TAG, "批量健康检查结果已取消 reason=" + reason
                    + ", elapsedMs=" + (System.currentTimeMillis() - startedAt));
            return true;
        }
        hookEngine.applyHealthEvaluation(evaluation);
        Set<String> abnormalFeatureIds = new LinkedHashSet<>(evaluation.abnormalFeatureIds);
        abnormalFeatureIds.addAll(hookEngine.desiredFeatureIdsNeedingScriptPreparation());
        Map<String, Set<String>> dynamicPlanIds =
                hookEngine.dynamicTargetPlansNeedingReconciliation();
        abnormalFeatureIds.addAll(dynamicPlanIds.keySet());
        if (!hookEngine.isSafetyModeActive() && !abnormalFeatureIds.isEmpty()) {
            hookEngine.scanCurrentBootCrashIncidents();
        }
        if (!hookInjectionTestGate.isPaused() && !hookEngine.isSafetyModeActive()) {
            mergePlanHints(evaluation.abnormalPlanIds);
            mergePlanHints(dynamicPlanIds);
            for (String featureId : evaluation.waitingFeatureIds) {
                Set<String> waitingPlanIds = evaluation.waitingPlanIds.get(featureId);
                mergePlanHint(featureId, waitingPlanIds);
                if (waitingPlanIds != null
                        && hookEngine.waitingPlansIncludeApplicationHost(
                        featureId, waitingPlanIds)) {
                    abnormalFeatureIds.add(featureId);
                } else {
                    scheduleFeatureRetry(featureId, 5_000L);
                }
            }
            reconciliationQueue.offerAll(orderAndRunFastBatch(abnormalFeatureIds));
        }
        Log.i(TAG, "批量健康检查完成 reason=" + reason
                + ", elapsedMs=" + (System.currentTimeMillis() - startedAt)
                + ", enabled=" + desired.size()
                + ", abnormal=" + abnormalFeatureIds
                + ", abnormalPlans=" + evaluation.abnormalPlanIds
                + ", waiting=" + evaluation.waitingFeatureIds
                + ", waitingPlans=" + evaluation.waitingPlanIds);
        callbacks.publish("connected", abnormalFeatureIds.isEmpty()
                ? "功能状态已刷新" : "已发现需要恢复的功能");
        return true;
    }

    boolean hasPendingReconciliations() {
        return !reconciliationQueue.pendingSnapshot().isEmpty();
    }

    @NonNull
    private Set<String> orderAndRunFastBatch(@NonNull Set<String> abnormalFeatureIds) {
        // 先将非共享插件排在桌面共享插件之前，再对可批注项执行跨进程 3 路并发 + 同进程共享 Bridge 批注；
        // 未命中的剩余项（含共享避让项与按需特殊插件）按序入队由单插件链路兜底。
        LinkedHashSet<String> ordered = new LinkedHashSet<>();
        LinkedHashSet<String> shared = new LinkedHashSet<>();
        for (String id : abnormalFeatureIds) {
            if (HookEngine.isDesktopSharedFeature(id)) {
                shared.add(id);
            } else {
                ordered.add(id);
            }
        }
        ordered.addAll(shared);
        if (ordered.size() >= 2 && !workScheduler.hasPendingUserWork()) {
            Set<String> batchDone = hookEngine.reconcileBatch(ordered);
            if (!batchDone.isEmpty()) {
                ordered.removeAll(batchDone);
                for (String doneId : batchDone) {
                    reconciliationAttempts.remove(doneId);
                    reconciliationPlanHints.remove(doneId);
                    scheduledFeatureRetries.remove(doneId);
                }
            }
        }
        return ordered;
    }

    void pauseForUserOperation(@NonNull String featureId) {
        for (String affected : hookEngine.relatedFeatureIds(featureId)) {
            reconciliationQueue.cancel(affected);
            reconciliationAttempts.remove(affected);
            reconciliationPlanHints.remove(affected);
        }
    }

    void resumeAfterUserOperation(@NonNull String featureId, boolean reconcileSource) {
        boolean paused = hookInjectionTestGate.isPaused();
        boolean safetyMode = hookEngine.isSafetyModeActive();
        if (paused || safetyMode) {
            processEventBuffer.clear();
            return;
        }
        refreshProcessEventTargets();
        drainDeferredProcessEvents(false, paused, safetyMode);
        try {
            workScheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN,
                    () -> drainDeferredProcessEvents(false,
                            hookInjectionTestGate.isPaused(), hookEngine.isSafetyModeActive()));
        } catch (RuntimeException error) {
            Log.w(TAG, "提交延后进程事件补偿检查失败", error);
        }
        Set<String> related = new LinkedHashSet<>(hookEngine.relatedFeatureIds(featureId));
        related.remove(featureId);
        for (String affected : related) reconciliationPlanHints.remove(affected);
        if (reconcileSource) {
            reconciliationPlanHints.remove(featureId);
            reconciliationQueue.offerFirst(featureId);
        }
        if (!related.isEmpty()) reconciliationQueue.offerAll(related);
    }

    @Override
    public void onEvent(@NonNull AdbProcessEventStream.Event event) {
        try {
            // 优先无阻塞唤醒前台重启观察者，再异步发布被观测进程属性，绝不阻塞事件流线程。
            processRestartEventObserver.onEvent(event);
            observedProcessStateTracker.onEvent(event);
            if (event.tag == AdbProcessEventStream.Tag.PROC_START) {
                callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "进程监听",
                        "应用启动 pid=" + event.pid + " " + event.processName
                                + " eventTime=" + event.deviceTimestamp
                                + (event.reason.isEmpty() ? "" : " (" + event.reason + ")"));
            } else {
                Set<String> features = processEventTargetFeatures.get(event.processName);
                if (features == null || features.isEmpty()) return;
                callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "进程监听",
                        (event.tag == AdbProcessEventStream.Tag.KILL
                                ? "目标进程被停止" : "目标进程已退出")
                                + " pid=" + event.pid + " " + event.processName
                                + " feature=" + featureLabels(features)
                                + ", eventTime=" + event.deviceTimestamp);
                return;
            }
            Set<String> features = processEventTargetFeatures.get(event.processName);
            if (features == null || features.isEmpty()) return;
            long hitAt = System.currentTimeMillis();
            boolean paused = hookInjectionTestGate.isPaused();
            boolean safetyMode = hookEngine.isSafetyModeActive();
            ProcessEventReconciliationBuffer.Action action =
                    processEventBuffer.onTargetProcessStarted(
                            features, workScheduler.hasPendingUserWork(), paused, safetyMode);
            if (action == ProcessEventReconciliationBuffer.Action.DEFERRED) {
                callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "进程监听",
                        "目标进程启动命中，事件已延后，当前操作结束后恢复: "
                                + event.processName + " feature=" + featureLabels(features)
                                + ", eventTime=" + event.deviceTimestamp + ", hitAt=" + hitAt);
                return;
            }
            if (action != ProcessEventReconciliationBuffer.Action.SUBMIT_NOW) {
                callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "进程监听",
                        "目标进程启动已跳过自动恢复: " + event.processName
                                + ", paused=" + paused + ", safetyMode=" + safetyMode);
                return;
            }
            int recentRestarts = recordRecentProcessStart(event.processName, hitAt);
            if (recentRestarts >= RESTART_STORM_THRESHOLD) {
                callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "进程监听",
                        "目标进程短时高频重启（30秒内 " + recentRestarts
                                + " 次），延后恢复并扫描崩溃: " + event.processName);
                workScheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN,
                        hookEngine::scanCurrentBootCrashIncidents);
                for (String featureId : features) {
                    scheduleFeatureRetry(featureId, 5_000L);
                }
                return;
            }
            for (String featureId : features) {
                reconciliationAttempts.remove(featureId);
                reconciliationPlanHints.remove(featureId);
            }
            reconciliationQueue.offerAll(features);
            callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "进程监听",
                    "目标进程启动命中，已提交插件恢复: " + event.processName
                            + " feature=" + featureLabels(features)
                            + ", eventTime=" + event.deviceTimestamp
                            + ", hitAt=" + hitAt + ", enqueueAt=" + System.currentTimeMillis());
        } catch (RuntimeException error) {
            Log.w(TAG, "处理进程事件失败", error);
        }
    }

    private int recordRecentProcessStart(@NonNull String processName, long nowMs) {
        Deque<Long> timestamps = recentProcessStarts.computeIfAbsent(
                processName, ignored -> new ArrayDeque<>());
        synchronized (timestamps) {
            while (!timestamps.isEmpty() && nowMs - timestamps.peekFirst() > RESTART_STORM_WINDOW_MS) {
                timestamps.removeFirst();
            }
            timestamps.addLast(nowMs);
            return timestamps.size();
        }
    }

    @Override
    public void onStateChanged(boolean listening, @NonNull String detail) {
        processRestartEventObserver.onListeningChanged(listening);
        if (listening == processEventStreamListening) return;
        processEventStreamListening = listening;
        callbacks.record(listening ? PluginDiagnosticLogStore.Level.NORMAL
                        : PluginDiagnosticLogStore.Level.ATTENTION,
                "进程监听", listening ? "进程事件流已连接" : "进程事件流断开，正在重连: " + detail);
    }

    private void drainDeferredProcessEvents(boolean userWorkPending,
                                            boolean paused,
                                            boolean safetyMode) {
        if (paused || safetyMode) {
            processEventBuffer.clear();
            return;
        }
        Set<String> deferredFeatures = processEventBuffer.drainAfterUserOperation(
                userWorkPending || workScheduler.hasPendingUserWork(), paused, safetyMode);
        if (deferredFeatures.isEmpty()) return;
        refreshProcessEventTargets();
        for (String deferredFeature : deferredFeatures) {
            reconciliationAttempts.remove(deferredFeature);
            reconciliationPlanHints.remove(deferredFeature);
        }
        reconciliationQueue.offerAll(deferredFeatures);
        callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "进程监听",
                "当前操作结束，已恢复延后事件: " + featureLabels(deferredFeatures)
                        + ", enqueueAt=" + System.currentTimeMillis());
    }

    private void reconcileOneFeature(@NonNull String featureId) {
        scheduledFeatureRetries.remove(featureId);
        if (hookInjectionTestGate.isPaused() || hookEngine.isSafetyModeActive()) {
            processEventBuffer.clear();
            return;
        }
        if (workScheduler.hasPendingUserWork()) {
            // 为并发用户操作让步时将本任务暂存回延后缓冲，待用户操作结束由 drainDeferredProcessEvents 补跑，绝不静默丢失。
            processEventBuffer.onTargetProcessStarted(
                    Collections.singleton(featureId), true, false, false);
            return;
        }
        if (!hookEngine.isFeatureDesiredEnabled(featureId)) {
            return;
        }
        long startedAt = System.currentTimeMillis();
        Set<String> planHints = reconciliationPlanHints.remove(featureId);
        HookEngine.OperationResult result = planHints == null || planHints.isEmpty()
                ? hookEngine.reconcileFeature(featureId)
                : hookEngine.reconcileHealthPlans(featureId, planHints);
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature != null
                && RuntimeReconciliationPolicy.shouldPrepareMissingDesiredFeature(result.state)) {
            result = callbacks.prepareAndReconcileFeature(featureId);
        }
        Log.i(TAG, "单插件恢复完成 featureId=" + featureId
                + ", planHints=" + (planHints == null ? Collections.emptySet() : planHints)
                + ", state=" + result.state
                + ", elapsedMs=" + (System.currentTimeMillis() - startedAt));
        HookCatalog.Feature recoveredFeature = HookCatalog.find(featureId);
        callbacks.record(result.success ? PluginDiagnosticLogStore.Level.NORMAL
                        : PluginDiagnosticLogStore.Level.ATTENTION,
                "插件恢复", RuntimeReconciliationPolicy.reconciliationOutcome(result.state)
                        + ": " + (recoveredFeature == null
                        ? featureId : recoveredFeature.title)
                        + ", state=" + result.state
                        + ", completedAt=" + System.currentTimeMillis());
        if (result.retryRequired) {
            int attempts = reconciliationAttempts.containsKey(featureId)
                    ? reconciliationAttempts.get(featureId) : 0;
            if (attempts < 3) {
                reconciliationAttempts.put(featureId, attempts + 1);
                mergePlanHint(featureId, planHints);
                long delay = attempts == 0 ? 5_000L : attempts == 1 ? 15_000L : 30_000L;
                scheduleFeatureRetry(featureId, delay);
            }
        } else {
            reconciliationAttempts.remove(featureId);
        }
        if ("RUNNING".equals(result.state)
                && reconciliationQueue.pendingSnapshot().isEmpty()
                && scheduledFeatureRetries.isEmpty()) {
            long now = System.currentTimeMillis();
            if (now - lastPostRecoverySnapshotAt >= POST_RECOVERY_SNAPSHOT_COOLDOWN_MS) {
                lastPostRecoverySnapshotAt = now;
                requestHealthSnapshot("恢复后复核");
            }
        }
        if (reconciliationPlanHints.containsKey(featureId)) {
            workScheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN,
                    () -> reconciliationQueue.offerAll(Collections.singleton(featureId)));
        }
    }

    private void mergePlanHints(@NonNull Map<String, Set<String>> hints) {
        for (Map.Entry<String, Set<String>> entry : hints.entrySet()) {
            mergePlanHint(entry.getKey(), entry.getValue());
        }
    }

    private void mergePlanHint(@NonNull String featureId, @Nullable Set<String> planIds) {
        if (planIds == null || planIds.isEmpty()) return;
        reconciliationPlanHints.compute(featureId, (ignored, existing) -> {
            LinkedHashSet<String> merged = new LinkedHashSet<>();
            if (existing != null) merged.addAll(existing);
            merged.addAll(planIds);
            return Collections.unmodifiableSet(merged);
        });
    }

    private void scheduleFeatureRetry(@NonNull String featureId, long delayMillis) {
        if (!scheduledFeatureRetries.add(featureId)) return;
        long generation = guardianGeneration.getAsLong();
        workScheduler.schedule(RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
            if (!scheduledFeatureRetries.remove(featureId)
                    || generation != guardianGeneration.getAsLong()
                    || hookInjectionTestGate.isPaused()) {
                return;
            }
            if (workScheduler.hasPendingUserWork()) {
                processEventBuffer.onTargetProcessStarted(
                        Collections.singleton(featureId), true, false,
                        hookEngine.isSafetyModeActive());
                return;
            }
            reconciliationQueue.offerAll(Collections.singleton(featureId));
        }, delayMillis);
    }

    @NonNull
    private String featureLabels(@NonNull Set<String> featureIds) {
        StringBuilder labels = new StringBuilder();
        for (String featureId : featureIds) {
            if (labels.length() > 0) labels.append(',');
            HookCatalog.Feature feature = HookCatalog.find(featureId);
            labels.append(feature == null ? featureId : feature.title);
            if ("install_confirm_assist_hook".equals(featureId)) {
                labels.append("[platform=").append(diagnosticPlatformLabel()).append(']');
            }
        }
        return labels.toString();
    }

    @NonNull
    private String diagnosticPlatformLabel() {
        VehicleProfileResolver.Profile profile = hookEngine.profile();
        return "HUAQIN".equals(profile.model) ? "HUAQIN" : profile.modelLabel;
    }
}

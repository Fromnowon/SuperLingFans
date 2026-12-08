package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.hook.OpenSourceMigration;
import com.zzh.superlingfans.floating.FloatingActivityViewHostService;
import com.zzh.superlingfans.injector.LingFansInjectorManager;
import com.zzh.superlingfans.startup.GuardianRunCoalescer;
import com.zzh.superlingfans.startup.SuperLingFansGuardianService;
import com.zzh.superlingfans.status.SuperLingFansStatusStore;

import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.atomic.AtomicLong;

/** Owns guardian scheduling, coalescing, provider refresh state, and user-operation pauses. */
final class RuntimeGuardianCoordinator implements RuntimeGuardianControl {
    interface Callbacks {
        void publish(@NonNull String state, @NonNull String message);

        void publishRuntimeSnapshot();

        void record(@NonNull PluginDiagnosticLogStore.Level level,
                    @NonNull String category,
                    @NonNull String message);

    }

    private static final String TAG = "SuperLingFansRuntime";
    private static final long HOOK_TEST_PAUSE_BARRIER_TIMEOUT_MILLIS = 15_000L;

    private final Context appContext;
    private final HookEngine hookEngine;
    private final LingFansInjectorManager injectorManager;
    private final HookInjectionTestGate hookInjectionTestGate;
    private final RuntimeWorkScheduler workScheduler;
    private final RuntimeStatePublisher statePublisher;
    private final RuntimeConnectionCoordinator connectionCoordinator;
    private final Callbacks callbacks;
    private final Set<SuperLingFansRuntime.GuardianCycleListener> cycleListeners =
            new CopyOnWriteArraySet<>();
    private final Object guardianLock = new Object();
    private final GuardianRunCoalescer guardianRunCoalescer = new GuardianRunCoalescer();
    private final GuardianCyclePolicy guardianCyclePolicy = new GuardianCyclePolicy();
    private final AtomicLong guardianGeneration = new AtomicLong();
    private final AtomicLong completedGuardianCycles = new AtomicLong();

    @Nullable private RuntimeHookReconciliationCoordinator reconciliationCoordinator;
    @Nullable private ScheduledFuture<?> scheduledGuardianCycle;
    private boolean guardianActive;
    private boolean statusRefreshInProgress;
    private int activeUserOperations;

    RuntimeGuardianCoordinator(
            @NonNull Context appContext,
            @NonNull HookEngine hookEngine,
            @NonNull LingFansInjectorManager injectorManager,
            @NonNull HookInjectionTestGate hookInjectionTestGate,
            @NonNull RuntimeWorkScheduler workScheduler,
            @NonNull RuntimeStatePublisher statePublisher,
            @NonNull RuntimeConnectionCoordinator connectionCoordinator,
            @NonNull Callbacks callbacks) {
        this.appContext = appContext;
        this.hookEngine = hookEngine;
        this.injectorManager = injectorManager;
        this.hookInjectionTestGate = hookInjectionTestGate;
        this.workScheduler = workScheduler;
        this.statePublisher = statePublisher;
        this.connectionCoordinator = connectionCoordinator;
        this.callbacks = callbacks;
    }

    void attachReconciliationCoordinator(
            @NonNull RuntimeHookReconciliationCoordinator coordinator) {
        if (reconciliationCoordinator != null) {
            throw new IllegalStateException("reconciliation coordinator already attached");
        }
        reconciliationCoordinator = coordinator;
    }


    long generation() {
        return guardianGeneration.get();
    }

    long completedCycleCount() {
        return completedGuardianCycles.get();
    }

    boolean isStatusRefreshInProgress() {
        synchronized (guardianLock) {
            return statusRefreshInProgress;
        }
    }

    void addCycleListener(@NonNull SuperLingFansRuntime.GuardianCycleListener listener) {
        cycleListeners.add(listener);
    }

    void removeCycleListener(@Nullable SuperLingFansRuntime.GuardianCycleListener listener) {
        if (listener != null) cycleListeners.remove(listener);
    }

    @NonNull
    HookInjectionTestGate.Snapshot setHookInjectionTestPaused(boolean paused) {
        HookInjectionTestGate.Snapshot previous = hookInjectionTestGate.snapshot();
        HookInjectionTestGate.Snapshot current = hookInjectionTestGate.setPaused(
                paused, System.currentTimeMillis());
        if (previous.paused == current.paused) {
            if (paused && !current.automaticWorkQuiescent
                    && workScheduler.awaitUserBarrier(
                    HOOK_TEST_PAUSE_BARRIER_TIMEOUT_MILLIS)) {
                return hookInjectionTestGate.markAutomaticWorkQuiescent(
                        System.currentTimeMillis());
            }
            return current;
        }
        guardianGeneration.incrementAndGet();
        reconciliation().clearAutomaticWork();
        synchronized (guardianLock) {
            cancelScheduledGuardianCycleLocked();
            guardianRunCoalescer.cancel();
            statusRefreshInProgress = false;
        }
        statePublisher.setRecoveringEnabledFeatures(false);
        if (paused) {
            callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "测试",
                    "命令行已暂停自动插件注入与守护恢复");
            if (workScheduler.awaitUserBarrier(HOOK_TEST_PAUSE_BARRIER_TIMEOUT_MILLIS)) {
                current = hookInjectionTestGate.markAutomaticWorkQuiescent(
                        System.currentTimeMillis());
            }
        } else {
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "测试",
                    "命令行已恢复自动插件注入与守护恢复");
            SuperLingFansGuardianService.start(appContext,
                    SuperLingFansGuardianService.REASON_HOOK_TEST_GATE_RESUMED);
        }
        return current;
    }

    @NonNull
    SuperLingFansStatusStore.Snapshot requestProviderRefresh() {
        callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "巡检", "已收到状态刷新请求");
        SuperLingFansStatusStore.Snapshot requested = statePublisher.markRefreshing();
        synchronized (guardianLock) {
            statusRefreshInProgress = true;
        }
        if (!SuperLingFansGuardianService.start(
                appContext, SuperLingFansGuardianService.REASON_PROVIDER_REFRESH)) {
            synchronized (guardianLock) {
                statusRefreshInProgress = false;
            }
            callbacks.record(PluginDiagnosticLogStore.Level.ERROR, "巡检",
                    "无法启动后台检查，请稍后重试");
            return statePublisher.saveCompleted(
                    "disconnected", "状态刷新失败，请稍后重试", "{}", "[]");
        }
        return requested;
    }

    @Override
    public void requestCheck(@NonNull String reason) {
        long token;
        synchronized (guardianLock) {
            guardianActive = true;
            cancelScheduledGuardianCycleLocked();
            if (hookInjectionTestGate.isPaused()) {
                guardianRunCoalescer.cancel();
                Log.i(TAG, "自动 Hook 测试闸门已暂停，跳过守护巡检: " + reason);
                return;
            }
            token = guardianRunCoalescer.request(guardianRequestKind(reason));
            if (token == GuardianRunCoalescer.NO_TOKEN) {
                Log.i(TAG, "守护巡检已合并: " + reason);
                callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "巡检",
                        "检查请求已合并，等待当前检查完成");
                return;
            }
            scheduleGuardianCycleLocked(token, 0L, reason);
        }
    }

    void stop() {
        synchronized (guardianLock) {
            guardianActive = false;
            statusRefreshInProgress = false;
            guardianCyclePolicy.reset();
            cancelScheduledGuardianCycleLocked();
            guardianRunCoalescer.cancel();
        }
        reconciliation().stopProcessEventStream();
        FloatingActivityViewHostService.stop(appContext);
    }

    @Override
    public void beginUserOperation(@NonNull String featureId) {
        guardianGeneration.incrementAndGet();
        reconciliation().pauseForUserOperation(featureId);
        synchronized (guardianLock) {
            activeUserOperations++;
            cancelScheduledGuardianCycleLocked();
            guardianRunCoalescer.cancel();
            statusRefreshInProgress = false;
        }
        callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "巡检",
                "已暂停后台检查，优先处理用户操作");
    }

    @Override
    public void finishUserOperation(@NonNull String featureId, boolean reconcileSource) {
        boolean allFinished;
        synchronized (guardianLock) {
            if (activeUserOperations > 0) activeUserOperations--;
            allFinished = activeUserOperations == 0;
        }
        if (!allFinished) {
            return;
        }
        reconciliation().resumeAfterUserOperation(featureId, reconcileSource);
        synchronized (guardianLock) {
            if (!guardianActive || activeUserOperations > 0) return;
            long token = guardianRunCoalescer.request(GuardianRunCoalescer.RequestKind.PASSIVE);
            if (token != GuardianRunCoalescer.NO_TOKEN) {
                scheduleGuardianCycleLocked(token,
                        GuardianCyclePolicy.HEALTH_CHECK_INTERVAL_MILLIS,
                        "用户操作后的周期检查");
            }
        }
    }

    @Override
    public boolean isAutomaticWorkPaused() {
        return hookInjectionTestGate.isPaused();
    }

    boolean isGuardianTokenActive(long token) {
        synchronized (guardianLock) {
            return guardianActive && guardianRunCoalescer.isActive(token);
        }
    }

    private void runGuardianCycle(long token, @NonNull String reason) {
        if (hookInjectionTestGate.isPaused() || !isGuardianTokenActive(token)) return;
        if (hookEngine.isSafetyModeActive()) reconciliation().clearProcessEvents();
        GuardianCyclePolicy.Decision decision = null;
        try {
            boolean hasEnabledFeatures = hookEngine.hasAnyDesiredEnabledFeatures();
            if (!hasEnabledFeatures) {
                statePublisher.setRecoveringEnabledFeatures(false);
                if (RuntimeConnectionPolicy.shouldConnectEmptyCatalog(
                        connectionCoordinator.isPrivilegedSessionReady(),
                        statePublisher.connectionState())) {
                    connectionCoordinator.connectVehicleSession(false);
                } else if (!connectionCoordinator.isBackgroundRunAuthorizationConfirmed()) {
                    connectionCoordinator.ensureBackgroundRunAuthorization();
                }
                if (hookEngine.isSafetyModeActive()) hookEngine.cleanupForSafetyMode();
                callbacks.record(connectionCoordinator.isPrivilegedSessionReady()
                                ? PluginDiagnosticLogStore.Level.NORMAL
                                : PluginDiagnosticLogStore.Level.ERROR,
                        "巡检", connectionCoordinator.isPrivilegedSessionReady()
                                ? "权限服务已就绪，当前没有已开启插件"
                                : "权限服务预热未完成，将在后续巡检重试");
                decision = guardianCyclePolicy.afterCheck(false, false);
            } else {
                if (!injectorManager.isReady()
                        && RuntimeConnectionPolicy.shouldConnectEmptyCatalog(
                        connectionCoordinator.isPrivilegedSessionReady(),
                        statePublisher.connectionState())) {
                    connectionCoordinator.connectVehicleSession(false);
                } else if (RuntimeConnectionPolicy.shouldAutoRefreshInjector(
                        connectionCoordinator.isPrivilegedSessionReady(),
                        statePublisher.connectionState(), injectorManager.isReady())) {
                    callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "巡检",
                            "lingfans 超级插件未就绪，正在自动重新检测");
                    injectorManager.refresh();
                    hookEngine.refresh();
                }
                boolean connected = reconciliation().collectHealthSnapshot("巡检", token);
                if (!isGuardianTokenActive(token)) {
                    statePublisher.setRecoveringEnabledFeatures(false);
                    return;
                }
                if (!connected) {
                    callbacks.record(PluginDiagnosticLogStore.Level.ERROR, "巡检",
                            "本次检查未能连接车机，应用守护仍继续运行");
                }
                hasEnabledFeatures = hookEngine.hasAnyDesiredEnabledFeatures();
                decision = guardianCyclePolicy.afterCheck(hasEnabledFeatures, connected);
            }
            cleanupLegacySharedFeatures();
        } catch (Exception error) {
            Log.w(TAG, "守护巡检失败: " + reason, error);
            statePublisher.setRecoveringEnabledFeatures(false);
            callbacks.record(PluginDiagnosticLogStore.Level.ERROR, "巡检",
                    "后台检查未完成，请稍后重试");
            callbacks.publish("disconnected", "车机状态检查失败，请稍后重试");
            decision = guardianCyclePolicy.afterCheck(
                    hookEngine.hasAnyDesiredEnabledFeatures(), false);
        } finally {
            if (decision != null) finishGuardianCycle(token, decision, reason);
        }
    }

    private void cleanupLegacySharedFeatures() {
        if (!hookEngine.profile().known
                || !"connected".equalsIgnoreCase(statePublisher.connectionState())) return;
        Set<String> pending = OpenSourceMigration.pendingCleanup(appContext);
        if (pending.isEmpty()) return;
        for (String featureId : pending) {
            try {
                if (hookEngine.isFeatureDesiredEnabled(featureId)) continue;
                HookEngine.OperationResult result = hookEngine.disableAndClear(featureId);
                callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "开源迁移",
                        featureId + " 旧共管清理结果：" + result.state);
            } catch (Exception error) {
                Log.w(TAG, "旧共管清理失败 feature=" + featureId, error);
            }
        }
        OpenSourceMigration.markCleanupAttempted(appContext);
    }

    private void finishGuardianCycle(long token,
                                     @NonNull GuardianCyclePolicy.Decision decision,
                                     @NonNull String reason) {
        boolean publishProviderResult = false;
        synchronized (guardianLock) {
            if (!guardianActive || !guardianRunCoalescer.isActive(token)) return;
            long nextToken = guardianRunCoalescer.finish(token);
            if (nextToken != GuardianRunCoalescer.NO_TOKEN) {
                scheduleGuardianCycleLocked(nextToken, 0L, reason);
            } else {
                long scheduledToken = guardianRunCoalescer.request(
                        GuardianRunCoalescer.RequestKind.PASSIVE);
                if (scheduledToken != GuardianRunCoalescer.NO_TOKEN) {
                    scheduleGuardianCycleLocked(scheduledToken, decision.delayMillis, reason);
                }
            }
            if (statusRefreshInProgress) {
                statusRefreshInProgress = false;
                publishProviderResult = true;
            }
        }
        if (publishProviderResult) callbacks.publishRuntimeSnapshot();
        completedGuardianCycles.incrementAndGet();
        notifyCycleFinished();
    }

    private void scheduleGuardianCycleLocked(
            long token, long delayMillis, @NonNull String reason) {
        if (delayMillis <= 0L) {
            workScheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN,
                    () -> runGuardianCycle(token, reason));
            return;
        }
        scheduledGuardianCycle = workScheduler.schedule(
                RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
                    synchronized (guardianLock) {
                        scheduledGuardianCycle = null;
                    }
                    runGuardianCycle(token, reason);
                }, delayMillis);
    }

    private void cancelScheduledGuardianCycleLocked() {
        if (scheduledGuardianCycle == null) return;
        scheduledGuardianCycle.cancel(false);
        scheduledGuardianCycle = null;
        guardianRunCoalescer.cancel();
    }

    private void notifyCycleFinished() {
        for (SuperLingFansRuntime.GuardianCycleListener listener : cycleListeners) {
            try {
                listener.onGuardianCycleFinished();
            } catch (Exception error) {
                Log.w(TAG, "守护巡检回调失败", error);
            }
        }
    }

    @NonNull
    private RuntimeHookReconciliationCoordinator reconciliation() {
        RuntimeHookReconciliationCoordinator current = reconciliationCoordinator;
        if (current == null) throw new IllegalStateException("reconciliation not attached");
        return current;
    }


    @NonNull
    private static GuardianRunCoalescer.RequestKind guardianRequestKind(
            @NonNull String reason) {
        if (SuperLingFansGuardianService.REASON_ACTIVITY_OPEN.equals(reason)
                || SuperLingFansGuardianService.REASON_SERVICE_RESTART.equals(reason)
                || SuperLingFansGuardianService.REASON_DIRECT_BOOT.equals(reason)
                || SuperLingFansGuardianService.REASON_JOB_RECOVERY.equals(reason)
                || SuperLingFansGuardianService.REASON_ALARM_RECOVERY.equals(reason)) {
            return GuardianRunCoalescer.RequestKind.PASSIVE;
        }
        return GuardianRunCoalescer.RequestKind.ACTIVE;
    }
}

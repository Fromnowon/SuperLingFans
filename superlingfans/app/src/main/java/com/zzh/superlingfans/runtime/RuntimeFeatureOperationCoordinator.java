package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.hook.HookCatalog;
import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.location.LocationProbeController;
import com.zzh.superlingfans.hook.PluginPreparationCoordinator;
import com.zzh.superlingfans.injector.LingFansInjectorManager;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;

/** Owns feature mutations, preparation retries, configuration reads, and injector operations. */
final class RuntimeFeatureOperationCoordinator {
    private static final String TAG = "SuperLingFansRuntime";

    private final Context appContext;
    private final HookEngine hookEngine;
    private final LingFansInjectorManager injectorManager;
    private final PluginPreparationCoordinator pluginPreparationCoordinator;
    private final FeatureOperationTracker operationTracker;
    private final RuntimeGuardianControl guardianControl;
    private final RuntimeHookReconciliationCoordinator reconciliationCoordinator;
    private final RuntimeWorkScheduler workScheduler;
    private final RuntimeStatePublisher statePublisher;
    private final RuntimeTaskExecutor taskExecutor;
    private final AtomicBoolean injectorOperationPending = new AtomicBoolean();
    private final Map<String, Long> preparationRetryElapsed = new LinkedHashMap<>();

    RuntimeFeatureOperationCoordinator(
            @NonNull Context appContext,
            @NonNull HookEngine hookEngine,
            @NonNull LingFansInjectorManager injectorManager,
            @NonNull PluginPreparationCoordinator pluginPreparationCoordinator,
            @NonNull FeatureOperationTracker operationTracker,
            @NonNull RuntimeGuardianControl guardianControl,
            @NonNull RuntimeHookReconciliationCoordinator reconciliationCoordinator,
            @NonNull RuntimeWorkScheduler workScheduler,
            @NonNull RuntimeStatePublisher statePublisher,
            @NonNull RuntimeTaskExecutor taskExecutor) {
        this.appContext = appContext;
        this.hookEngine = hookEngine;
        this.injectorManager = injectorManager;
        this.pluginPreparationCoordinator = pluginPreparationCoordinator;
        this.operationTracker = operationTracker;
        this.guardianControl = guardianControl;
        this.reconciliationCoordinator = reconciliationCoordinator;
        this.workScheduler = workScheduler;
        this.statePublisher = statePublisher;
        this.taskExecutor = taskExecutor;
    }

    boolean requiresInjectorForFeatureValue(@NonNull String featureId,
                                            @NonNull String value) {
        return !injectorManager.isReady()
                && hookEngine.wouldEnableFeatureValue(featureId, value);
    }

    boolean refreshInjector() {
        return submitInjectorOperation("lingfans 超级插件检查失败，请稍后重试", () -> {
            injectorManager.refresh();
            hookEngine.refresh();
            taskExecutor.publishRuntimeSnapshot();
        });
    }

    boolean installInjector() {
        return submitInjectorOperation("lingfans 超级插件安装失败，请稍后重试", () -> {
            injectorManager.installOrRepair();
            hookEngine.refresh();
            taskExecutor.publishRuntimeSnapshot();
        });
    }

    boolean setFeatureValue(@NonNull String featureId, @NonNull String value) {
        if (HookCatalog.find(featureId) == null || hookEngine.isSafetyModeActive()) return false;
        if (!featureValueBlockCode(featureId, value).isEmpty()) return false;
        if (!injectorManager.isReady()
                && hookEngine.wouldEnableFeatureValue(featureId, value)) return false;
        operationTracker.begin(featureId, "off".equals(value)
                ? FeatureOperationTracker.Operation.DISABLE_CLEAR
                : FeatureOperationTracker.Operation.SET_VALUE);
        guardianControl.beginUserOperation(featureId);
        boolean accepted = taskExecutor.execute("功能设置失败，请稍后重试", () -> {
            boolean reconcileSource = false;
            try {
                HookEngine.OperationResult result = hookEngine.setFeatureValue(featureId, value);
                if (!"off".equals(value) && "SCRIPT_UNAVAILABLE".equals(result.state)) {
                    result = prepareAndReconcileFeature(featureId);
                }
                recordFeatureOperation("功能设置", "应用结果", result);
                confirmPendingFeatureOperation(featureId);
                reconcileSource = result.retryRequired;
                taskExecutor.publish(statePublisher.connectionState(), result.message);
            } catch (Exception error) {
                operationTracker.cancel(featureId);
                throw error;
            } finally {
                guardianControl.finishUserOperation(featureId, reconcileSource);
            }
        });
        if (!accepted) {
            operationTracker.cancel(featureId);
            guardianControl.finishUserOperation(featureId, false);
        }
        taskExecutor.notifyStateListeners();
        return accepted;
    }

    boolean prepareFeatureConfiguration(@NonNull String featureId) {
        if (HookCatalog.find(featureId) == null || hookEngine.isSafetyModeActive()) return false;
        if (!hookEngine.beginFeatureConfigurationRead(featureId)) return false;
        long submittedAt = System.currentTimeMillis();
        taskExecutor.notifyStateListeners();
        try {
            guardianControl.beginUserOperation(featureId);
            workScheduler.execute(RuntimeWorkScheduler.Priority.USER, () -> {
                try {
                    runFeatureConfigurationPreflight(featureId, submittedAt);
                } finally {
                    guardianControl.finishUserOperation(featureId);
                }
            });
            return true;
        } catch (Exception error) {
            guardianControl.finishUserOperation(featureId);
            hookEngine.failFeatureConfigurationRead(featureId, "当前无法读取顶栏项目");
            Log.w(TAG, "提交设置项目读取失败", error);
            return false;
        }
    }

    boolean setFeatureEnabled(@NonNull String featureId, boolean enabled) {
        long submittedAt = System.currentTimeMillis();
        if (HookCatalog.find(featureId) == null || hookEngine.isSafetyModeActive()) return false;
        if (enabled && !featureEnableBlockCode(featureId).isEmpty()) return false;
        if (enabled && !injectorManager.isReady()) return false;
        operationTracker.begin(featureId, enabled
                ? FeatureOperationTracker.Operation.ENABLE
                : FeatureOperationTracker.Operation.DISABLE_CLEAR);
        guardianControl.beginUserOperation(featureId);
        boolean accepted = taskExecutor.execute("功能设置失败，请稍后重试", () -> {
            long startedAt = System.currentTimeMillis();
            boolean reconcileSource = true;
            try {
                HookEngine.OperationResult result = enabled
                        ? hookEngine.setEnabled(featureId, true)
                        : hookEngine.disableAndClear(featureId);
                if (enabled && "SCRIPT_UNAVAILABLE".equals(result.state)) {
                    result = prepareAndReconcileFeature(featureId);
                }
                recordFeatureOperation("功能设置", enabled ? "启用结果" : "关闭结果", result);
                confirmPendingFeatureOperation(featureId);
                if (LocationProbeController.FEATURE_ID.equals(featureId)) {
                    // 定位优化：按实际持久化期望态同步采集，避免操作失败时倒挂采集状态
                    LocationProbeController.sync(appContext,
                            hookEngine.isFeatureDesiredEnabled(featureId));
                }
                taskExecutor.publish(statePublisher.connectionState(), result.message);
                reconcileSource = result.retryRequired;
                Log.i(TAG, "用户插件操作完成 featureId=" + featureId
                        + ", enabled=" + enabled + ", state=" + result.state
                        + ", queueWaitMs=" + Math.max(0L, startedAt - submittedAt)
                        + ", elapsedMs=" + (System.currentTimeMillis() - startedAt));
            } catch (Exception error) {
                operationTracker.cancel(featureId);
                throw error;
            } finally {
                guardianControl.finishUserOperation(featureId, reconcileSource);
            }
        });
        if (!accepted) {
            operationTracker.cancel(featureId);
            guardianControl.finishUserOperation(featureId);
        }
        taskExecutor.notifyStateListeners();
        return accepted;
    }

    @NonNull
    String featureEnableBlockCode(@NonNull String featureId) {
        if (hookEngine.isSafetyModeActive()) return "SAFETY_MODE_ACTIVE";
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return "UNSUPPORTED";
        return feature.resolve(hookEngine.profile()) == null ? "UNSUPPORTED" : "";
    }

    @NonNull
    String featureValueBlockCode(@NonNull String featureId, @NonNull String value) {
        return hookEngine.wouldEnableFeatureValue(featureId, value)
                ? featureEnableBlockCode(featureId) : "";
    }

    @NonNull
    HookEngine.OperationResult prepareAndReconcileFeature(@NonNull String featureId) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return hookEngine.reconcileFeature(featureId);
        taskExecutor.publish(statePublisher.connectionState(), "正在校验本地插件，请稍候");
        PluginPreparationCoordinator.Result prepared = pluginPreparationCoordinator.prepare(
                feature, hookEngine.profile());
        if (prepared.state == PluginPreparationCoordinator.State.COMMITTED) {
            return hookEngine.reconcileFeature(featureId);
        }
        return hookEngine.markPreparationUnavailable(
                featureId, prepared.state.name(), prepared.message);
    }

    boolean retryFeaturePreparation(@NonNull String featureId) {
        if (hookEngine.isSafetyModeActive()) return false;
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        HookCatalog.FeatureStatus status = hookEngine.getFeatureStatus(featureId);
        if (feature == null || !hookEngine.isFeatureDesiredEnabled(featureId)
                || status == null
                || !RuntimeReconciliationPolicy.isRetryablePreparationState(status.state)) {
            return false;
        }
        long now = android.os.SystemClock.elapsedRealtime();
        synchronized (preparationRetryElapsed) {
            Long previous = preparationRetryElapsed.get(featureId);
            if (previous != null && now - previous < 30_000L) return false;
            preparationRetryElapsed.put(featureId, now);
        }
        operationTracker.begin(featureId, FeatureOperationTracker.Operation.PREPARE);
        guardianControl.beginUserOperation(featureId);
        boolean accepted = taskExecutor.execute("功能准备失败，请稍后重试", () -> {
            try {
                HookEngine.OperationResult result = prepareAndReconcileFeature(featureId);
                recordFeatureOperation("功能设置", "重新准备结果", result);
                confirmPendingFeatureOperation(featureId);
                taskExecutor.publish(statePublisher.connectionState(), result.message);
            } catch (Exception error) {
                operationTracker.cancel(featureId);
                throw error;
            } finally {
                guardianControl.finishUserOperation(featureId);
            }
        });
        if (!accepted) {
            operationTracker.cancel(featureId);
            guardianControl.finishUserOperation(featureId);
        }
        taskExecutor.notifyStateListeners();
        return accepted;
    }

    boolean restartAndReapplyFeature(@NonNull String featureId) {
        return prepareAndReapplyFeature(featureId);
    }

    private boolean prepareAndReapplyFeature(@NonNull String featureId) {
        if (hookEngine.isSafetyModeActive()) return false;
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return false;
        HookCatalog.Variant variant = feature.resolve(hookEngine.profile());
        if (variant == null) return false;
        if (!hookEngine.isFeatureDesiredEnabled(featureId)) return false;
        operationTracker.begin(featureId, FeatureOperationTracker.Operation.RESTART_REAPPLY);
        guardianControl.beginUserOperation(featureId);
        boolean accepted = taskExecutor.execute("脚本更新失败，请稍后重试", () -> {
            boolean reconcileSource = true;
            try {
                taskExecutor.publish(statePublisher.connectionState(), "正在校验本地插件");
                PluginPreparationCoordinator.Result prepared =
                        pluginPreparationCoordinator.prepareForManualReapply(
                                feature, hookEngine.profile());
                if (prepared.state != PluginPreparationCoordinator.State.COMMITTED) {
                    hookEngine.markPreparationUnavailable(
                            featureId, prepared.state.name(), prepared.message);
                    operationTracker.cancel(featureId);
                    taskExecutor.publish(statePublisher.connectionState(), prepared.message);
                    return;
                }
                if (hookEngine.isFeatureDesiredEnabled(featureId)) {
                    HookEngine.OperationResult applied = hookEngine.restartAndReapply(featureId);
                    recordFeatureOperation("脚本更新", "重新应用结果", applied);
                    if (!applied.success) {
                        reconcileSource = applied.retryRequired;
                        confirmPendingFeatureOperation(featureId);
                        taskExecutor.publish(statePublisher.connectionState(), applied.message);
                        return;
                    }
                    reconcileSource = applied.retryRequired;
                    if (!RuntimeReconciliationPolicy.isRuntimeApplied(applied.state)) {
                        confirmPendingFeatureOperation(featureId);
                        taskExecutor.publish(
                                statePublisher.connectionState(), "新脚本已更新，正在应用");
                        return;
                    }
                }
                reconcileSource = false;
                confirmPendingFeatureOperation(featureId);
                taskExecutor.publish(statePublisher.connectionState(), "本地插件已重新应用");
            } catch (Exception error) {
                operationTracker.cancel(featureId);
                throw error;
            } finally {
                guardianControl.finishUserOperation(featureId, reconcileSource);
            }
        });
        if (!accepted) {
            operationTracker.cancel(featureId);
            guardianControl.finishUserOperation(featureId);
        }
        taskExecutor.notifyStateListeners();
        return accepted;
    }

    boolean disableAndClearFeature(@NonNull String featureId) {
        if (hookEngine.isSafetyModeActive() || HookCatalog.find(featureId) == null) return false;
        operationTracker.begin(featureId, FeatureOperationTracker.Operation.DISABLE_CLEAR);
        guardianControl.beginUserOperation(featureId);
        boolean accepted = taskExecutor.execute("功能清除失败，请稍后重试", () -> {
            try {
                HookEngine.OperationResult result = hookEngine.disableAndClear(featureId);
                recordFeatureOperation("功能清除", "关闭并清除结果", result);
                confirmPendingFeatureOperation(featureId);
                taskExecutor.publish(statePublisher.connectionState(), result.message);
            } catch (Exception error) {
                operationTracker.cancel(featureId);
                throw error;
            } finally {
                guardianControl.finishUserOperation(featureId, false);
            }
        });
        if (!accepted) {
            operationTracker.cancel(featureId);
            guardianControl.finishUserOperation(featureId, false);
        }
        taskExecutor.notifyStateListeners();
        return accepted;
    }

    boolean isFeatureDesiredEnabled(@NonNull String featureId) {
        HookCatalog.FeatureStatus status = hookEngine.getFeatureStatus(featureId);
        return status != null && status.desiredEnabled;
    }

    void refreshHooks() {
        hookEngine.refresh();
        reconciliationCoordinator.requestHealthSnapshot("功能状态刷新");
    }

    void reconcilePendingFeatureOperations() {
        for (String featureId : operationTracker.pendingFeatureIds()) {
            HookCatalog.FeatureStatus status = hookEngine.getFeatureStatus(featureId);
            if (status == null) operationTracker.cancel(featureId);
            else operationTracker.reconcile(featureId, status);
        }
    }

    private void confirmPendingFeatureOperation(@NonNull String featureId) {
        HookCatalog.FeatureStatus status = hookEngine.getFeatureStatus(featureId);
        if (status == null) {
            operationTracker.cancel(featureId);
            return;
        }
        operationTracker.confirmOperationResult(featureId, status);
    }

    private void recordFeatureOperation(@NonNull String category,
                                        @NonNull String action,
                                        @NonNull HookEngine.OperationResult result) {
        PluginDiagnosticLogStore.Level level;
        if ("RUNNING".equals(result.state) || "DISABLED".equals(result.state)) {
            level = PluginDiagnosticLogStore.Level.NORMAL;
        } else if ("FAILED".equals(result.state) || "INJECTOR_MISSING".equals(result.state)
                || "RESTART_FAILED".equals(result.state)
                || "CLEAR_FAILED".equals(result.state)) {
            level = PluginDiagnosticLogStore.Level.ERROR;
        } else {
            level = PluginDiagnosticLogStore.Level.ATTENTION;
        }
        hookEngine.recordSystemDiagnostic(level, category,
                action + "：" + HookEngine.safeFeatureReason(result.state, result.message));
    }

    private boolean submitInjectorOperation(@NonNull String failureMessage,
                                            @NonNull Runnable operation) {
        if (!injectorOperationPending.compareAndSet(false, true)) return false;
        boolean accepted = taskExecutor.execute(failureMessage, () -> {
            try {
                operation.run();
            } finally {
                injectorOperationPending.set(false);
            }
        });
        if (!accepted) injectorOperationPending.set(false);
        return accepted;
    }

    private void runFeatureConfigurationPreflight(
            @NonNull String featureId, long submittedAt) {
        long startedAt = System.currentTimeMillis();
        long fastStartedAt = startedAt;
        HookEngine.ConfigurationPreflightResult preflight;
        try {
            preflight = hookEngine.preflightFeatureConfiguration(featureId);
        } catch (Exception error) {
            Log.w(TAG, "顶栏项目快速读取失败", error);
            preflight = null;
        }
        long fastCompletedAt = System.currentTimeMillis();
        if (preflight != null
                && preflight.state == HookEngine.ConfigurationPreflightState.READY) {
            logFeatureConfigurationTiming(submittedAt, startedAt,
                    fastCompletedAt - fastStartedAt, 0L, preflight.source);
            taskExecutor.notifyStateListeners();
            return;
        }
        if (preflight != null
                && preflight.state == HookEngine.ConfigurationPreflightState.FAILED) {
            hookEngine.failFeatureConfigurationRead(featureId, "当前无法读取顶栏项目");
            logFeatureConfigurationTiming(submittedAt, startedAt,
                    fastCompletedAt - fastStartedAt, 0L, "reconciliation");
            return;
        }
        boolean fallbackQueued = false;
        guardianControl.beginUserOperation(featureId);
        boolean accepted = taskExecutor.execute(RuntimeWorkScheduler.Priority.USER,
                "设置项目读取失败，请稍后重试", () -> {
                    long fallbackStartedAt = System.currentTimeMillis();
                    try {
                        HookEngine.OperationResult result =
                                hookEngine.prepareFeatureConfiguration(featureId);
                        long completedAt = System.currentTimeMillis();
                        recordFeatureOperation("功能设置", "读取可用项目", result);
                        taskExecutor.publish(statePublisher.connectionState(), result.message);
                        logFeatureConfigurationTiming(submittedAt, fallbackStartedAt,
                                fastCompletedAt - fastStartedAt,
                                completedAt - fallbackStartedAt, "reconciliation");
                    } catch (RuntimeException error) {
                        hookEngine.failFeatureConfigurationRead(
                                featureId, "当前无法读取顶栏项目");
                        throw error;
                    } finally {
                        guardianControl.finishUserOperation(featureId, false);
                    }
                });
        if (!accepted) {
            guardianControl.finishUserOperation(featureId, false);
            hookEngine.failFeatureConfigurationRead(featureId, "当前无法读取顶栏项目");
        }
    }

    private static void logFeatureConfigurationTiming(
            long submittedAt, long startedAt, long fastReadMs, long fallbackMs,
            @NonNull String source) {
        long totalMs = System.currentTimeMillis() - submittedAt;
        Log.i(TAG, "顶栏项目读取 queueWaitMs=" + Math.max(0L, startedAt - submittedAt)
                + " fastReadMs=" + Math.max(0L, fastReadMs)
                + " fallbackMs=" + Math.max(0L, fallbackMs)
                + " totalMs=" + Math.max(0L, totalMs) + " source=" + source);
    }
}

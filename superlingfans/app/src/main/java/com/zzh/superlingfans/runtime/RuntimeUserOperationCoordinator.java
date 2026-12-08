package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog;
import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.startup.GuardianRunCoalescer;
import com.zzh.superlingfans.startup.SuperLingFansGuardianService;
import com.zzh.superlingfans.steering.SteeringRuleController;

import java.util.Locale;

/** 协调用户触发的连接、车型与方向盘操作。 */
final class RuntimeUserOperationCoordinator {
    private static final String VEHICLE_MODEL_OVERRIDE = "vehicle_model_override";

    private final Context appContext;
    private final SharedPreferences vehicleModelPreferences;
    private final HookEngine hookEngine;
    private final RuntimeConnectionCoordinator connectionCoordinator;
    private final RuntimeHookReconciliationCoordinator reconciliationCoordinator;
    private final RuntimeTaskExecutor taskExecutor;
    private final RuntimeStatePublisher statePublisher;
    private final SteeringRuleController steeringRuleController;
    private final RuntimeSteeringCaptureState steeringCaptureState;

    RuntimeUserOperationCoordinator(
            @NonNull Context appContext,
            @NonNull SharedPreferences vehicleModelPreferences,
            @NonNull HookEngine hookEngine,
            @NonNull RuntimeConnectionCoordinator connectionCoordinator,
            @NonNull RuntimeHookReconciliationCoordinator reconciliationCoordinator,
            @NonNull RuntimeTaskExecutor taskExecutor,
            @NonNull RuntimeStatePublisher statePublisher,
            @NonNull SteeringRuleController steeringRuleController,
            @NonNull RuntimeSteeringCaptureState steeringCaptureState) {
        this.appContext = appContext;
        this.vehicleModelPreferences = vehicleModelPreferences;
        this.hookEngine = hookEngine;
        this.connectionCoordinator = connectionCoordinator;
        this.reconciliationCoordinator = reconciliationCoordinator;
        this.taskExecutor = taskExecutor;
        this.statePublisher = statePublisher;
        this.steeringRuleController = steeringRuleController;
        this.steeringCaptureState = steeringCaptureState;
    }

    boolean connectVehicle(@Nullable SuperLingFansRuntime.UserOperationCallback callback) {
        hookEngine.recordSystemDiagnostic(
                PluginDiagnosticLogStore.Level.NORMAL, "连接", "已开始连接车机");
        boolean accepted = taskExecutor.execute("连接车机失败，请稍后重试", () -> {
            try {
                boolean success = connectionCoordinator.connectVehicleSession(true);
                complete(callback, success,
                        success ? "车机已连接" : "车机连接未完成，请稍后重试");
            } catch (RuntimeException error) {
                complete(callback, false, "车机连接失败，请稍后重试");
                throw error;
            }
        });
        if (!accepted) complete(callback, false, "连接操作未能提交，请稍后重试");
        return accepted;
    }

    boolean refreshDevice(@Nullable SuperLingFansRuntime.UserOperationCallback callback) {
        hookEngine.recordSystemDiagnostic(
                PluginDiagnosticLogStore.Level.NORMAL, "连接", "已开始刷新车机状态");
        boolean accepted = taskExecutor.execute("功能状态刷新失败，请稍后重试", () -> {
            try {
                boolean success = reconciliationCoordinator.collectHealthSnapshot(
                        "手动刷新", GuardianRunCoalescer.NO_TOKEN, true);
                complete(callback, success,
                        success ? "车机状态已刷新" : "车机状态刷新未完成，请稍后重试");
            } catch (RuntimeException error) {
                complete(callback, false, "车机状态刷新失败，请稍后重试");
                throw error;
            }
        });
        if (!accepted) complete(callback, false, "刷新操作未能提交，请稍后重试");
        return accepted;
    }

    boolean setVehicleModel(@NonNull String model) {
        String normalized = normalizeModel(model);
        if (!normalized.isEmpty() && !HookCatalog.isKnownModel(normalized)) return false;
        vehicleModelPreferences.edit().putString(VEHICLE_MODEL_OVERRIDE, normalized).apply();
        hookEngine.setManualVehicleModel(normalized);
        hookEngine.refresh();
        taskExecutor.notifyStateListeners();
        return true;
    }

    boolean setVehicleModel(@NonNull String model,
                            @Nullable SuperLingFansRuntime.UserOperationCallback callback) {
        String normalized = normalizeModel(model);
        if (!normalized.isEmpty() && !HookCatalog.isKnownModel(normalized)) {
            complete(callback, false, "车型标识不受支持");
            return false;
        }
        String previous = hookEngine.manualVehicleModel();
        boolean accepted = taskExecutor.execute("车型切换失败，请稍后重试", () -> {
            try {
                hookEngine.setManualVehicleModel(normalized);
                hookEngine.refresh();
                vehicleModelPreferences.edit()
                        .putString(VEHICLE_MODEL_OVERRIDE, normalized).apply();
                taskExecutor.notifyStateListeners();
                complete(callback, true, "车型已更新，插件目录已刷新");
            } catch (RuntimeException error) {
                hookEngine.setManualVehicleModel(previous);
                try {
                    hookEngine.refresh();
                } catch (RuntimeException ignored) {
                    // The persisted model remains unchanged; guardian recovery uses it.
                }
                complete(callback, false, "车型切换失败，请稍后重试");
                throw error;
            }
        });
        if (!accepted) complete(callback, false, "车型切换未能提交，请稍后重试");
        return accepted;
    }

    boolean releaseSafetyMode() {
        if (!hookEngine.isSafetyModeActive()) return false;
        hookEngine.recordSystemDiagnostic(
                PluginDiagnosticLogStore.Level.NORMAL, "安全模式",
                "用户已解除安全模式，正在恢复插件");
        reconciliationCoordinator.clearProcessEvents();
        hookEngine.releaseSafetyMode();
        SuperLingFansGuardianService.start(
                appContext, SuperLingFansGuardianService.REASON_FEATURE_CHANGE);
        taskExecutor.publish(statePublisher.connectionState(), "已解除安全模式，正在恢复插件");
        return true;
    }

    boolean refreshSteeringRules(
            @Nullable SuperLingFansRuntime.UserOperationCallback callback) {
        boolean accepted = taskExecutor.execute("按键规则刷新失败，请稍后重试", () -> {
            try {
                SteeringRuleController.OperationResult result =
                        steeringRuleController.reloadFromVehicle();
                taskExecutor.publish(statePublisher.connectionState(), result.message);
                complete(callback, result.success, result.message);
            } catch (RuntimeException error) {
                complete(callback, false, "按键规则读取失败，请稍后重试");
                throw error;
            }
        });
        if (!accepted) complete(callback, false, "按键规则读取未能提交，请稍后重试");
        return accepted;
    }

    boolean saveSteeringRules(@NonNull String rulesJson,
                              @Nullable SuperLingFansRuntime.UserOperationCallback callback) {
        boolean accepted = taskExecutor.execute("按键规则保存失败，请稍后重试", () -> {
            try {
                SteeringRuleController.OperationResult result =
                        steeringRuleController.saveRulesJson(rulesJson);
                taskExecutor.publish(statePublisher.connectionState(), result.message);
                complete(callback, result.success, result.message);
            } catch (RuntimeException error) {
                complete(callback, false, "按键规则保存失败，请稍后重试");
                throw error;
            }
        });
        if (!accepted) complete(callback, false, "按键规则保存未能提交，请稍后重试");
        return accepted;
    }

    void startSteeringCapture() {
        taskExecutor.execute("无法开始按键录入", () -> {
            steeringCaptureState.reset();
            SteeringRuleController.OperationResult result = steeringRuleController.startCapture(
                    (rawCode, rawAction) -> {
                        steeringCaptureState.update(rawCode, rawAction);
                        taskExecutor.execute("按键录入状态更新失败", () -> {
                            SteeringRuleController.OperationResult captureResult =
                                    steeringRuleController.completeCapture();
                            taskExecutor.publish(statePublisher.connectionState(),
                                    captureResult.success
                                            ? "已录入按键，可选择要执行的操作"
                                            : "已录入按键，但车机录入状态未确认关闭");
                        });
                    });
            taskExecutor.publish(statePublisher.connectionState(), result.message);
            if (hookEngine.hasAnyDesiredEnabledFeatures()) {
                SuperLingFansGuardianService.start(
                        appContext, SuperLingFansGuardianService.REASON_FEATURE_CHANGE);
            }
        });
    }

    void stopSteeringCapture() {
        taskExecutor.execute("无法停止按键录入", () -> {
            SteeringRuleController.OperationResult result = steeringRuleController.stopCapture();
            taskExecutor.publish(statePublisher.connectionState(), result.message);
        });
    }

    @NonNull
    private static String normalizeModel(@NonNull String model) {
        return String.valueOf(model).trim().toUpperCase(Locale.ROOT);
    }

    private static void complete(
            @Nullable SuperLingFansRuntime.UserOperationCallback callback,
            boolean success,
            @NonNull String message) {
        if (callback == null) return;
        try {
            callback.onComplete(success, message);
        } catch (RuntimeException ignored) {
            // The page may have reloaded; the runtime operation itself has completed.
        }
    }
}

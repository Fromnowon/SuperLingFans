package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.util.Map;
import java.util.Set;

/** Coordinates refresh, focused reconciliation, and batch health evaluation. */
final class HookEngineReconciliationCoordinator {
    private final HookEngineProfileCoordinator profileCoordinator;
    private final HookEngineRuntimeState runtimeState;
    private final HookFeatureStateResolver featureStateResolver;
    private final HookConfiguredFeatureCoordinator configuredFeatureCoordinator;
    private final HookToggleExecutionCoordinator toggleExecutionCoordinator;
    private final HookScriptAccess scriptAccess;
    private final HookEngineResultRecorder resultRecorder;

    HookEngineReconciliationCoordinator(
            @NonNull HookEngineProfileCoordinator profileCoordinator,
            @NonNull HookEngineRuntimeState runtimeState,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookConfiguredFeatureCoordinator configuredFeatureCoordinator,
            @NonNull HookToggleExecutionCoordinator toggleExecutionCoordinator,
            @NonNull HookScriptAccess scriptAccess,
            @NonNull HookEngineResultRecorder resultRecorder) {
        this.profileCoordinator = profileCoordinator;
        this.runtimeState = runtimeState;
        this.featureStateResolver = featureStateResolver;
        this.configuredFeatureCoordinator = configuredFeatureCoordinator;
        this.toggleExecutionCoordinator = toggleExecutionCoordinator;
        this.scriptAccess = scriptAccess;
        this.resultRecorder = resultRecorder;
    }

    @NonNull
    VehicleProfileResolver.Profile refresh() {
        VehicleProfileResolver.Profile current = profileCoordinator.prepareProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            boolean desired = featureStateResolver.isDesiredEnabled(feature.id);
            HookCatalog.Variant variant = feature.resolve(current);
            if (variant == null) {
                resultRecorder.remember(feature, "UNSUPPORTED", supportReason(current), desired);
                continue;
            }
            if (featureStateResolver.isConfigurable(feature)) {
                HookCatalog.FeatureStatus status =
                        configuredFeatureCoordinator.inspectConfigured(feature, variant);
                resultRecorder.remember(status, feature);
                if (desired) {
                    resultRecorder.diagnostic(feature, "运行检查",
                            HookEngineDiagnostics.levelForState(status.state),
                            HookEngineResultRecorder.safeFeatureReason(
                                    status.state, status.message),
                            "state=" + status.state + "; actualValue=" + status.actualValue, 0);
                }
                continue;
            }
            if (desired && runtimeState.injectorExecutable().isEmpty()) {
                resultRecorder.remember(
                        feature, "INJECTOR_MISSING", "插件未安装", true);
                continue;
            }
            HookCatalog.FeatureStatus status =
                    toggleExecutionCoordinator.inspectFeature(feature, variant, desired);
            resultRecorder.remember(feature, status.state, status.message, desired);
            if (desired) {
                resultRecorder.diagnostic(feature, "运行检查",
                        HookEngineDiagnostics.levelForState(status.state),
                        HookEngineResultRecorder.safeFeatureReason(status.state, status.message),
                        "state=" + status.state + "; message=" + status.message, 0);
            }
        }
        return current;
    }

    @NonNull
    HookEngine.OperationResult reconcileFeature(@NonNull String featureId) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) {
            return HookEngine.OperationResult.fail("UNSUPPORTED", "功能目录中不存在该插件");
        }
        return withFreshScriptVerification(() -> {
            VehicleProfileResolver.Profile current = profileCoordinator.prepareProfile();
            if (!featureStateResolver.isManagedDesired(feature)) {
                resultRecorder.remember(feature, "DISABLED", "已关闭", false);
                return HookEngine.OperationResult.fail("DISABLED", "插件尚未开启");
            }
            return reconcileEnabledFeature(current, feature);
        });
    }

    @NonNull
    HookEngine.OperationResult reconcileHealthPlans(@NonNull String featureId,
                                                    @NonNull Set<String> planIds) {
        if (planIds.isEmpty()) return reconcileFeature(featureId);
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) {
            return HookEngine.OperationResult.fail("UNSUPPORTED", "功能目录中不存在该插件");
        }
        return withFreshScriptVerification(() -> {
            if (!featureStateResolver.isManagedDesired(feature)) {
                resultRecorder.remember(feature, "DISABLED", "已关闭", false);
                return HookEngine.OperationResult.fail("DISABLED", "插件尚未开启");
            }
            HookCatalog.Variant variant = feature.resolve(runtimeState.profile());
            if (variant == null || HookReconciliationPolicy.shouldReconcileWholeFeature(
                    variant.primaryPlan.planId, planIds)) {
                return reconcileEnabledFeature(runtimeState.profile(), feature);
            }
            return toggleExecutionCoordinator.ensureAuxiliaryPlans(feature, variant, planIds);
        });
    }

    @NonNull
    HookEngine.OperationResult markPreparationUnavailable(
            @NonNull String featureId,
            @NonNull String state,
            @NonNull String message) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) {
            return HookEngine.OperationResult.fail("UNSUPPORTED", "功能目录中不存在该插件");
        }
        return resultRecorder.result(feature, false, state, message,
                featureStateResolver.isManagedDesired(feature));
    }

    @NonNull
    VehicleProfileResolver.Profile prepareHealthSnapshot() {
        return profileCoordinator.prepareProfile();
    }

    boolean applyHealthEvaluation(@NonNull HookHealthEvaluator.Evaluation evaluation) {
        boolean changed = false;
        for (Map.Entry<String, HookHealthEvaluator.State> entry : evaluation.states.entrySet()) {
            HookCatalog.Feature feature = HookCatalog.find(entry.getKey());
            if (feature == null || !featureStateResolver.isManagedDesired(feature)) continue;
            if (entry.getValue() == HookHealthEvaluator.State.WAITING_TARGET) {
                resultRecorder.remember(
                        feature, "WAITING_TARGET", "正在等待相关服务启动", true);
                changed = true;
                continue;
            }
            if (entry.getValue() == HookHealthEvaluator.State.ABNORMAL) {
                resultRecorder.remember(feature, "PENDING", "正在自动恢复运行状态，稍等片刻即可", true);
                changed = true;
                continue;
            }
            if (entry.getValue() != HookHealthEvaluator.State.HEALTHY) continue;
            String selected = featureStateResolver.desiredValue(feature);
            boolean configurable = featureStateResolver.isConfigurable(feature);
            String message = configurable
                    ? featureStateResolver.appliedMessage(feature, selected) : "已启用";
            HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
            resultRecorder.remember(new HookCatalog.FeatureStatus(
                    "RUNNING", message, true, selected,
                    configurable ? selected : "", false, behavior.restoreAvailable(),
                    configurable ? message : "",
                    HookFeatureStateResolver.stateLabel("RUNNING", message)), feature);
            changed = true;
        }
        return changed;
    }

    @NonNull
    HookEngine.OperationResult reconcileEnabledFeature(
            @NonNull VehicleProfileResolver.Profile current,
            @NonNull HookCatalog.Feature feature) {
        resultRecorder.diagnostic(feature, "初始化", PluginDiagnosticLogStore.Level.NORMAL,
                "开始恢复已启用插件", HookEngineDiagnostics.profileDetail(current), 0);
        HookCatalog.Variant variant = feature.resolve(current);
        if (variant == null) {
            String reason = supportReason(current);
            resultRecorder.diagnostic(feature, "车型匹配", PluginDiagnosticLogStore.Level.ERROR,
                    "当前车机不支持此插件", HookEngineDiagnostics.profileDetail(current), 0);
            resultRecorder.remember(feature, "UNSUPPORTED", reason, true);
            return HookEngine.OperationResult.fail("UNSUPPORTED", reason);
        }
        resultRecorder.diagnostic(feature, "车型匹配", PluginDiagnosticLogStore.Level.NORMAL,
                "已匹配当前车机插件", "variantId=" + HookCatalog.variantId(current), 0);
        return featureStateResolver.isConfigurable(feature)
                ? configuredFeatureCoordinator.ensureConfigured(feature, variant, false)
                : toggleExecutionCoordinator.ensureEnabled(feature, variant);
    }

    @NonNull
    private HookEngine.OperationResult withFreshScriptVerification(
            @NonNull OperationAction action) {
        scriptAccess.clearPreparedVariant();
        try {
            return action.run();
        } finally {
            scriptAccess.clearPreparedVariant();
        }
    }

    private interface OperationAction {
        @NonNull HookEngine.OperationResult run();
    }

    @NonNull
    private static String supportReason(@NonNull VehicleProfileResolver.Profile profile) {
        return profile.known ? "当前车机或系统不适用" : profile.supportReason();
    }
}

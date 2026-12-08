package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.util.Collections;
import java.util.List;

/** Applies, updates and verifies configurable Hook feature values. */
final class HookConfiguredFeatureCoordinator {
    interface ConfiguredStateRecorder {
        void remember(@NonNull HookCatalog.Feature feature,
                      @NonNull String state,
                      @NonNull String message,
                      @NonNull String selected,
                      @NonNull HookFeatureReadback actual,
                      boolean applying);
    }

    private final HookFeatureStateResolver featureStateResolver;
    private final HookRuntimeTransport transport;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookSystemPropertyStore propertyStore;
    private final HookInjectionCoordinator injectionCoordinator;
    private final HookPlanInspector planInspector;
    private final HookPlanExecutor planExecutor;
    private final HookToggleExecutionCoordinator toggleExecutionCoordinator;
    private final HookToggleExecutionCoordinator.FeatureBlocker policyBlocker;
    private final HookToggleExecutionCoordinator.VariantBlocker scriptBlocker;
    private final HookToggleExecutionCoordinator.ProtocolVersionProvider protocolVersionProvider;
    private final HookToggleExecutionCoordinator.InjectorStateProvider injectorStateProvider;
    private final HookInjectionCoordinator.ResultFactory resultFactory;
    private final HookInjectionCoordinator.DiagnosticSink diagnosticSink;
    private final ConfiguredStateRecorder stateRecorder;

    HookConfiguredFeatureCoordinator(
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookRuntimeTransport transport,
            @NonNull HookProcessIdentityRegistry identityRegistry,
            @NonNull HookSystemPropertyStore propertyStore,
            @NonNull HookInjectionCoordinator injectionCoordinator,
            @NonNull HookPlanInspector planInspector,
            @NonNull HookPlanExecutor planExecutor,
            @NonNull HookToggleExecutionCoordinator toggleExecutionCoordinator,
            @NonNull HookToggleExecutionCoordinator.FeatureBlocker policyBlocker,
            @NonNull HookToggleExecutionCoordinator.VariantBlocker scriptBlocker,
            @NonNull HookToggleExecutionCoordinator.ProtocolVersionProvider protocolVersionProvider,
            @NonNull HookToggleExecutionCoordinator.InjectorStateProvider injectorStateProvider,
            @NonNull HookInjectionCoordinator.ResultFactory resultFactory,
            @NonNull HookInjectionCoordinator.DiagnosticSink diagnosticSink,
            @NonNull ConfiguredStateRecorder stateRecorder) {
        this.featureStateResolver = featureStateResolver;
        this.transport = transport;
        this.identityRegistry = identityRegistry;
        this.propertyStore = propertyStore;
        this.injectionCoordinator = injectionCoordinator;
        this.planInspector = planInspector;
        this.planExecutor = planExecutor;
        this.toggleExecutionCoordinator = toggleExecutionCoordinator;
        this.policyBlocker = policyBlocker;
        this.scriptBlocker = scriptBlocker;
        this.protocolVersionProvider = protocolVersionProvider;
        this.injectorStateProvider = injectorStateProvider;
        this.resultFactory = resultFactory;
        this.diagnosticSink = diagnosticSink;
        this.stateRecorder = stateRecorder;
    }

    @NonNull
    HookEngine.OperationResult ensureConfigured(@NonNull HookCatalog.Feature feature,
                                                @NonNull HookCatalog.Variant variant,
                                                boolean forceReconciliation) {
        HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
        String selected = featureStateResolver.desiredValue(feature);
        boolean desiredEnabled = featureStateResolver.desiredEnabled(feature, selected);
        HookFeatureBehavior.RuntimeSupport support = behavior.checkRuntimeSupport(transport);
        if (support == HookFeatureBehavior.RuntimeSupport.UNSUPPORTED) {
            return result(feature, false, "UNSUPPORTED", "当前车机不可用", desiredEnabled);
        }
        if (support == HookFeatureBehavior.RuntimeSupport.CONNECTION_UNAVAILABLE) {
            return result(feature, false, "WAITING_CONNECTION", "正在连接车机", desiredEnabled);
        }
        // 仅按本地兼容性阻止不支持的功能。
        HookEngine.OperationResult policyBlocked = policyBlocker.check(feature);
        if (policyBlocked != null) return policyBlocked;
        HookFeatureReadback actual = behavior.readActual(transport);
        if (!forceReconciliation
                && !featureStateResolver.requiresFeatureReconciliation(feature, selected)) {
            return actual.valid
                    ? result(feature, true, "DISABLED",
                    HookFeatureStateResolver.disabledMessage(feature), false)
                    : result(feature, false, "FAILED",
                    HookFeatureStateResolver.readbackUnavailableMessage(feature), false);
        }
        HookEngine.OperationResult scriptBlocked = scriptBlocker.check(feature, variant);
        if (scriptBlocked != null) return scriptBlocked;
        if (!injectorStateProvider.isReady()) {
            return result(feature, false, "INJECTOR_MISSING",
                    "插件未安装", desiredEnabled);
        }
        if (!injectionCoordinator.prepareApplicationHost(feature, variant.primaryPlan)) {
            return result(feature, false, "WAITING_TARGET", "正在准备悬浮应用", desiredEnabled);
        }
        HookPlanInspection inspection = planInspector.inspect(feature, variant.primaryPlan);
        if (!inspection.hasTarget()
                && inspection.identityAction
                == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
            return result(feature, false, "VERIFICATION_FAILED",
                    "无法确认运行状态，请刷新后重试", desiredEnabled);
        }
        if (forceReconciliation && shouldAuthorizeConfigurationProbe(
                desiredEnabled, inspection.hasTarget(),
                identityRegistry.hasStoredValue(feature.id, variant.primaryPlan))) {
            if (!identityRegistry.authorizeNextInstance(feature.id, variant)) {
                return result(feature, false, "FAILED", "读取准备失败，请稍后重试", false);
            }
            inspection = planInspector.inspect(feature, variant.primaryPlan);
        }
        // 默认配置值本身就非 off 的功能（如改造原车顶栏）首次启用时会被误判成“已开启过”，
        // 缺少运行实例身份而卡在 REAPPLY_REQUIRED。目标进程完全没有运行痕迹时按首次应用处理。
        if (inspection.identityAction == HookProcessIdentityPolicy.Action.REAPPLY_REQUIRED
                && !inspection.liveRuntimePresent) {
            if (!identityRegistry.authorizeNextInstance(feature.id, variant)) {
                return result(feature, false, "FAILED", "运行状态未能保存，请稍后重试",
                        desiredEnabled);
            }
            inspection = planInspector.inspect(feature, variant.primaryPlan);
        }
        inspection = maybeAdoptVerifiedConfiguredInjection(feature, variant.primaryPlan,
                behavior, selected, actual, inspection);
        if (shouldYieldToDesktopRuntime(inspection.runtimeCompatible,
                inspection.remoteProtocolComplete)
                || behavior.shouldYieldToDesktop(transport)) {
            return yieldToDesktopRuntime(feature, variant, behavior, inspection,
                    desiredEnabled);
        }
        // 确认无需避让桌面运行时后，再写入共享启用开关，避免避让前误翻桌面状态。
        if (variant.primaryPlan.hasHotDisable()
                && !propertyStore.write(
                variant.primaryPlan.enabledProp, variant.primaryPlan.enabledValue)) {
            return result(feature, false, "FAILED",
                    "启用设置写入失败，请稍后重试", desiredEnabled);
        }
        if (variant.primaryPlan.hasHotDisable() && !inspection.active) {
            inspection = planInspector.inspect(feature, variant.primaryPlan);
        }
        if (!inspection.hasTarget()) {
            return result(feature, false, "WAITING_TARGET",
                    variant.primaryPlan.waitingMessage, desiredEnabled);
        }
        HookEngine.OperationResult blocked = toggleExecutionCoordinator
                .identityBlockingResult(feature, variant.primaryPlan, inspection);
        if (blocked != null) return blocked;
        if (desiredEnabled) {
            HookEngine.OperationResult auxiliary = ensureConfiguredAuxiliaries(feature, variant);
            if (auxiliary != null) return auxiliary;
        }
        if (inspection.active && remoteConfigurationMatches(variant.primaryPlan, selected)
                && behavior.actualMatches(selected, actual)) {
            return configuredSuccess(feature, variant, behavior, selected, true);
        }
        if (inspection.hasLiveVersionConflict(expectedVersion(feature, variant.primaryPlan))) {
            return result(feature, false, "REAPPLY_REQUIRED",
                    "目标服务仍在运行旧版本，请重启后重新应用", desiredEnabled);
        }
        PreparedHookRequest request;
        try {
            request = behavior.prepare(selected, transport);
        } catch (Exception error) {
            return result(feature, false, "FAILED",
                    "未能应用：" + compact(error.getMessage()), desiredEnabled);
        }
        stateRecorder.remember(feature, "APPLYING", "正在应用", selected, actual, true);
        if (inspection.active) {
            try {
                if (remoteConfigurationMatches(variant.primaryPlan, selected)
                        && behavior.storedConfigurationMatches(selected, actual)) {
                    planExecutor.notifyRuntimeConfig(variant.primaryPlan, request);
                } else {
                    planExecutor.updateRemoteTexts(variant.primaryPlan, request);
                }
            } catch (HookPlanExecutor.RuntimeConfigNotConfirmedException error) {
                return result(feature, false, "STALE", error.getMessage(), desiredEnabled);
            } catch (Exception error) {
                return result(feature, false, "FAILED",
                        HookFeatureStateResolver.updateFailurePrefix(feature)
                                + compact(error.getMessage()), desiredEnabled);
            }
            if (awaitConfiguredMatch(feature, variant, behavior, selected)) {
                behavior.commitSuccess(selected);
                return configuredSuccess(feature, variant, behavior, selected);
            }
            HookPlanInspection afterWait = planInspector.inspect(feature, variant.primaryPlan);
            if (afterWait.active) {
                return result(feature, false, "FAILED",
                        HookFeatureStateResolver.readbackMismatchMessage(feature), desiredEnabled);
            }
            // 仅确认目标进程确实已重启为全新实例且无残留运行态时才允许进入重新注入；
            // 否则阻断二次叠加注入。
            HookEngine.OperationResult afterWaitBlocked = toggleExecutionCoordinator
                    .identityBlockingResult(feature, variant.primaryPlan, afterWait);
            if (afterWaitBlocked != null) return afterWaitBlocked;
            if (!afterWait.hasTarget()) {
                return result(feature, false, "WAITING_TARGET",
                        variant.primaryPlan.waitingMessage, desiredEnabled);
            }
            if (afterWait.liveRuntimePresent
                    || afterWait.identityAction != HookProcessIdentityPolicy.Action.INJECT_NEW_INSTANCE) {
                return result(feature, false, "VERIFICATION_FAILED",
                        HookFeatureStateResolver.readbackMismatchMessage(feature), desiredEnabled);
            }
        }
        HookEngine.OperationResult injection =
                injectionCoordinator.inject(feature, variant.primaryPlan, request);
        if (!injection.success) return injection;
        if (variant.primaryPlan.hasRuntimeConfigUpdate()) {
            try {
                planExecutor.notifyRuntimeConfig(variant.primaryPlan, request);
            } catch (HookPlanExecutor.RuntimeConfigNotConfirmedException error) {
                return result(feature, false, "STALE", error.getMessage(), desiredEnabled);
            } catch (Exception error) {
                return result(feature, false, "FAILED",
                        HookFeatureStateResolver.updateFailurePrefix(feature)
                                + compact(error.getMessage()), desiredEnabled);
            }
        }
        HookFeatureReadback after = behavior.readActual(transport);
        HookPlanInspection verified = planInspector.inspect(feature, variant.primaryPlan);
        HookEngine.OperationResult verificationBlocked = toggleExecutionCoordinator
                .identityBlockingResult(feature, variant.primaryPlan, verified);
        if (verificationBlocked != null) return verificationBlocked;
        if (!verified.active || !remoteConfigurationMatches(variant.primaryPlan, selected)
                || !behavior.actualMatches(selected, after)) {
            return result(feature, false, "FAILED",
                    HookFeatureStateResolver.readbackMismatchMessage(feature), desiredEnabled);
        }
        behavior.commitSuccess(selected);
        return configuredSuccess(feature, variant, behavior, selected, true);
    }

    @NonNull
    HookCatalog.FeatureStatus inspectConfigured(@NonNull HookCatalog.Feature feature,
                                                @NonNull HookCatalog.Variant variant) {
        HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
        String selected = featureStateResolver.desiredValue(feature);
        // 不支持的插件在界面上只呈现完全关闭状态，避免把兼容性提示误解为配置故障。
        HookEngine.OperationResult policyBlocked = policyBlocker.check(feature);
        if (policyBlocked != null) {
            return configuredStatus(feature, "DISABLED",
                    HookFeatureStateResolver.disabledMessage(feature), selected,
                    HookFeatureReadback.unknown(""), behavior);
        }
        HookFeatureBehavior.RuntimeSupport support = behavior.checkRuntimeSupport(transport);
        if (support == HookFeatureBehavior.RuntimeSupport.UNSUPPORTED) {
            return configuredStatus(feature, "UNSUPPORTED", "当前车机不可用", selected,
                    HookFeatureReadback.unknown(""), behavior);
        }
        if (support == HookFeatureBehavior.RuntimeSupport.CONNECTION_UNAVAILABLE) {
            return configuredStatus(feature, "WAITING_CONNECTION", "正在连接车机", selected,
                    HookFeatureReadback.unknown(""), behavior);
        }
        HookFeatureReadback actual = behavior.readActual(transport);
        if (!featureStateResolver.requiresFeatureReconciliation(feature, selected)) {
            return configuredStatus(feature, actual.valid ? "DISABLED" : "FAILED",
                    actual.valid ? HookFeatureStateResolver.disabledMessage(feature)
                            : HookFeatureStateResolver.readbackUnavailableMessage(feature),
                    selected, actual, behavior);
        }
        HookPlanInspection inspection = planInspector.inspect(feature, variant.primaryPlan);
        inspection = maybeAdoptVerifiedConfiguredInjection(feature, variant.primaryPlan,
                behavior, selected, actual, inspection);
        if (shouldYieldToDesktopRuntime(inspection.runtimeCompatible,
                inspection.remoteProtocolComplete)
                || behavior.shouldYieldToDesktop(transport)) {
            return configuredStatus(feature, "RUNNING", desktopRuntimeMessage(feature),
                    selected, actual, behavior);
        }
        if (inspection.identityAction
                == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
            return configuredStatus(feature, "VERIFICATION_FAILED",
                    "无法确认运行状态，请刷新后重试", selected, actual, behavior);
        }
        if (!inspection.hasTarget()) {
            return configuredStatus(feature, "WAITING_TARGET", variant.primaryPlan.waitingMessage,
                    selected, actual, behavior);
        }
        if (inspection.identityAction == HookProcessIdentityPolicy.Action.REAPPLY_REQUIRED) {
            return configuredStatus(feature, "REAPPLY_REQUIRED",
                    toggleExecutionCoordinator.reapplyRequiredMessage(feature),
                    selected, actual, behavior);
        }
        if (inspection.hasLiveVersionConflict(expectedVersion(feature, variant.primaryPlan))
                || (inspection.identityAction == HookProcessIdentityPolicy.Action.REUSE
                && !inspection.active && !inspection.configurationMatches)) {
            return configuredStatus(feature, "REAPPLY_REQUIRED",
                    toggleExecutionCoordinator.reapplyRequiredMessage(feature),
                    selected, actual, behavior);
        }
        if (inspection.identityAction == HookProcessIdentityPolicy.Action.REUSE
                && !inspection.active) {
            return configuredStatus(feature, "VERIFICATION_FAILED",
                    "当前运行状态未确认，请刷新后重试", selected, actual, behavior);
        }
        if (inspection.active && remoteConfigurationMatches(variant.primaryPlan, selected)
                && behavior.actualMatches(selected, actual)) {
            for (HookCatalog.HookPlan auxiliary : variant.auxiliaryPlans) {
                HookPlanInspection auxiliaryInspection = planInspector.inspect(feature, auxiliary);
                if (auxiliaryInspection.active || auxiliary.optional) continue;
                if (!auxiliaryInspection.hasTarget()) {
                    return configuredStatus(feature, "WAITING_TARGET", auxiliary.waitingMessage,
                            selected, actual, behavior);
                }
                if (auxiliaryInspection.hasLiveVersionConflict(expectedVersion(feature, auxiliary))) {
                    return configuredStatus(feature, "REAPPLY_REQUIRED",
                            "目标服务仍在运行旧版本，请重启后重新应用",
                            selected, actual, behavior);
                }
                return configuredStatus(feature, "STALE", auxiliaryInspection.reason,
                        selected, actual, behavior);
            }
            String state = featureStateResolver.desiredEnabled(feature, selected)
                    ? "RUNNING" : "DISABLED";
            return configuredStatus(feature, state,
                    featureStateResolver.appliedMessage(feature, selected),
                    selected, actual, behavior);
        }
        return configuredStatus(feature, "STALE", inspection.reason, selected, actual, behavior);
    }

    @NonNull
    private HookEngine.OperationResult yieldToDesktopRuntime(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            @NonNull HookFeatureBehavior behavior,
            @NonNull HookPlanInspection inspection,
            boolean desiredEnabled) {
        if ("home_button_hook".equals(feature.id)) {
            try {
                PreparedHookRequest request = behavior.prepare(
                        StarKeyAppFeatureBehavior.DESKTOP_PACKAGE, transport);
                planExecutor.updateRemoteTexts(variant.primaryPlan, request);
                boolean restoredOk;
                if (behavior instanceof StarKeyAppFeatureBehavior) {
                    restoredOk = ((StarKeyAppFeatureBehavior) behavior)
                            .isStoredTargetDesktop(transport);
                } else {
                    HookFeatureReadback restored = behavior.readActual(transport);
                    restoredOk = restored.valid
                            && StarKeyAppFeatureBehavior.DESKTOP_PACKAGE.equals(restored.value);
                }
                if (!restoredOk) {
                    return result(feature, false, "FAILED",
                            "无法恢复桌面主页键目标",
                            desiredEnabled);
                }
            } catch (Exception error) {
                return result(feature, false, "FAILED",
                        "无法恢复桌面主页键目标："
                                + compact(error.getMessage()),
                        desiredEnabled);
            }
        }
        diagnosticSink.record(feature, "注入准备",
                PluginDiagnosticLogStore.Level.NORMAL,
                "检测到桌面同插件运行时，独立版避让",
                "script=" + variant.primaryPlan.scriptId + "; version="
                        + inspection.remoteVersion + "; pid=" + inspection.remotePid,
                0);
        return result(feature, true, "RUNNING", desktopRuntimeMessage(feature),
                desiredEnabled);
    }

    static boolean shouldYieldToDesktopRuntime(boolean runtimeCompatible,
                                               boolean remoteProtocolComplete) {
        return runtimeCompatible && remoteProtocolComplete;
    }

    @NonNull
    private static String desktopRuntimeMessage(@NonNull HookCatalog.Feature feature) {
        return "home_button_hook".equals(feature.id)
                ? "已由桌面主页键运行时提供，独立版避让"
                : "已由桌面同插件运行时提供，独立版避让";
    }

    static boolean shouldAuthorizeConfigurationProbe(boolean desiredEnabled,
                                                     boolean hasTarget,
                                                     boolean hasStoredIdentity) {
        return !desiredEnabled && hasTarget && !hasStoredIdentity;
    }

    static boolean canAdoptVerifiedAdvancedAudioInjection(boolean injectionUnverified,
                                                           boolean remoteProtocolComplete,
                                                           boolean modeMatches,
                                                           boolean actualMatches) {
        return injectionUnverified && remoteProtocolComplete && modeMatches && actualMatches;
    }

    @NonNull
    static String runtimeConfigurationValue(@NonNull HookCatalog.HookPlan plan,
                                            @NonNull String selected) {
        return plan.expectedMode == null ? selected : plan.expectedMode;
    }

    @Nullable
    private HookCatalog.FeatureStatus inspectConfiguredAuxiliaries(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            @NonNull String selected,
            @NonNull HookFeatureReadback actual,
            @NonNull HookFeatureBehavior behavior) {
        for (HookCatalog.HookPlan auxiliary : variant.auxiliaryPlans) {
            HookPlanInspection inspection = planInspector.inspect(feature, auxiliary);
            if (inspection.active || auxiliary.optional) continue;
            if (!inspection.hasTarget()) {
                return configuredStatus(feature, "WAITING_TARGET", auxiliary.waitingMessage,
                        selected, actual, behavior);
            }
            if (inspection.hasLiveVersionConflict(expectedVersion(feature, auxiliary))) {
                return configuredStatus(feature, "REAPPLY_REQUIRED",
                        "目标服务仍在运行旧版本，请重启后重新应用",
                        selected, actual, behavior);
            }
            return configuredStatus(feature, "STALE", inspection.reason,
                    selected, actual, behavior);
        }
        return null;
    }

    @NonNull
    private HookEngine.OperationResult configuredSuccess(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            @NonNull HookFeatureBehavior behavior,
            @NonNull String selected) {
        return configuredSuccess(feature, variant, behavior, selected, false);
    }

    @NonNull
    private HookEngine.OperationResult configuredSuccess(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            @NonNull HookFeatureBehavior behavior,
            @NonNull String selected,
            boolean auxiliariesAlreadyEnsured) {
        if (!auxiliariesAlreadyEnsured && featureStateResolver.desiredEnabled(feature, selected)) {
            HookEngine.OperationResult auxiliary = ensureConfiguredAuxiliaries(feature, variant);
            if (auxiliary != null) return auxiliary;
        }
        String state = featureStateResolver.desiredEnabled(feature, selected)
                ? "RUNNING" : "DISABLED";
        return result(feature, true, state,
                featureStateResolver.appliedMessage(feature, selected),
                featureStateResolver.desiredEnabled(feature, selected));
    }

    @Nullable
    private HookEngine.OperationResult ensureConfiguredAuxiliaries(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant) {
        for (HookCatalog.HookPlan auxiliary : variant.auxiliaryPlans) {
            if (auxiliary.hasHotDisable()
                    && !propertyStore.write(auxiliary.enabledProp, auxiliary.enabledValue)) {
                if (auxiliary.optional) continue;
                return result(feature, false, "FAILED", "启用设置写入失败，请稍后重试", true);
            }
            if (!injectionCoordinator.prepareApplicationHost(feature, auxiliary)) {
                if (auxiliary.optional) continue;
                return result(feature, false, "WAITING_TARGET", "正在准备悬浮应用", true);
            }
            HookPlanInspection inspection = planInspector.inspect(feature, auxiliary);
            if (inspection.active) continue;
            HookEngine.OperationResult blocked = toggleExecutionCoordinator
                    .identityBlockingResult(feature, auxiliary, inspection);
            if (blocked != null) {
                if (auxiliary.optional) continue;
                return blocked;
            }
            if (!inspection.hasTarget()) {
                if (auxiliary.optional) continue;
                return result(feature, false, "WAITING_TARGET", auxiliary.waitingMessage, true);
            }
            if (inspection.hasLiveVersionConflict(expectedVersion(feature, auxiliary))) {
                if (auxiliary.optional) continue;
                return result(feature, false, "REAPPLY_REQUIRED",
                        "目标服务仍在运行旧版本，请重启后重新应用", true);
            }
            HookEngine.OperationResult injection = injectionCoordinator.inject(feature, auxiliary);
            if (!injection.success && !auxiliary.optional) return injection;
        }
        return null;
    }

    private boolean awaitConfiguredMatch(@NonNull HookCatalog.Feature feature,
                                         @NonNull HookCatalog.Variant variant,
                                         @NonNull HookFeatureBehavior behavior,
                                         @NonNull String selected) {
        for (int attempt = 0; attempt < 9; attempt++) {
            if (attempt > 0) {
                try {
                    Thread.sleep(1_000L);
                } catch (InterruptedException error) {
                    Thread.currentThread().interrupt();
                    return false;
                }
            }
            HookFeatureReadback actual = behavior.readActual(transport);
            HookPlanInspection inspection = planInspector.inspect(feature, variant.primaryPlan);
            if (!inspection.active) return false;
            if (remoteConfigurationMatches(variant.primaryPlan, selected)
                    && behavior.actualMatches(selected, actual)) return true;
        }
        return false;
    }

    @NonNull
    private HookPlanInspection maybeAdoptVerifiedConfiguredInjection(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.HookPlan plan,
            @NonNull HookFeatureBehavior behavior,
            @NonNull String selected,
            @NonNull HookFeatureReadback actual,
            @NonNull HookPlanInspection inspection) {
        boolean injectionUnverified = identityRegistry.isInjectionUnverified(feature.id, plan);
        boolean modeMatches = remoteConfigurationMatches(plan, selected);
        boolean actualMatches = behavior.actualMatches(selected, actual);
        if (!canAdoptVerifiedAdvancedAudioInjection(injectionUnverified,
                inspection.remoteProtocolComplete, modeMatches, actualMatches)) return inspection;
        List<Integer> identityPids = plan.injectAllRunningTargets
                ? inspection.targetPids : Collections.singletonList(inspection.remotePid);
        HookProcessIdentityRegistry.ReadResult current = identityRegistry.read(identityPids);
        if (!current.success || !identityRegistry.save(feature.id, plan, current.identities)) {
            return inspection;
        }
        diagnosticSink.record(feature, "结果校验", PluginDiagnosticLogStore.Level.NORMAL,
                "已通过功能回读补全运行确认",
                "remoteProtocolComplete=true; actualValue=" + actual.value, 0);
        return planInspector.inspect(feature, plan);
    }

    private boolean remoteConfigurationMatches(@NonNull HookCatalog.HookPlan plan,
                                               @NonNull String selected) {
        return plan.modeProp == null
                || runtimeConfigurationValue(plan, selected)
                .equals(propertyStore.read(plan.modeProp));
    }

    @NonNull
    private HookCatalog.FeatureStatus configuredStatus(
            @NonNull HookCatalog.Feature feature,
            @NonNull String state,
            @NonNull String message,
            @NonNull String selected,
            @NonNull HookFeatureReadback actual,
            @NonNull HookFeatureBehavior behavior) {
        return featureStateResolver.configuredStatus(
                feature, state, message, selected, actual, behavior);
    }

    @NonNull
    private String expectedVersion(@NonNull HookCatalog.Feature feature,
                                   @NonNull HookCatalog.HookPlan plan) {
        return protocolVersionProvider.expectedVersion(feature, plan);
    }

    @NonNull
    private HookEngine.OperationResult result(@NonNull HookCatalog.Feature feature,
                                              boolean success,
                                              @NonNull String state,
                                              @NonNull String message,
                                              boolean desiredEnabled) {
        return resultFactory.create(feature, success, state, message, desiredEnabled);
    }

    @NonNull
    private static String compact(@Nullable String value) {
        if (value == null || value.trim().isEmpty()) return "无返回信息";
        String compact = value.replace('\n', ' ').replace('\r', ' ').trim();
        return compact.length() > 160 ? compact.substring(0, 160) + "…" : compact;
    }
}

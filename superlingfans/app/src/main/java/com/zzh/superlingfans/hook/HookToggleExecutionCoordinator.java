package com.zzh.superlingfans.hook;

import android.os.SystemClock;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** Applies and verifies non-configurable Hook feature plans. */
final class HookToggleExecutionCoordinator {
    /** 桌面内置 lite 也可能提供的共享功能：桌面启用时独立版先等待桌面注入并避让。 */
    private static final Set<String> DESKTOP_SHARED_FEATURE_IDS = Collections.unmodifiableSet(
            new HashSet<>(Arrays.asList(
                    "floating_activityview_hook",
                    "home_button_hook",
                    "log_access_hook",
                    "usb_grant_hook",
                    "poweroff_block_hook",
                    "hvac_popup_hook",
                    "lyra_tips_hook",
                    "lyra_suppress_hook",
                    "systemui_home_button_rework_hook",
                    "systemui_traffic_signal_f511s_hook"
            )));
    private static final long DESKTOP_PEER_GRACE_WINDOW_MS = 120_000L;
    private static final String DESKTOP_STARTUP_SETTLED_PROP = "debug.lf.lite_startup_settled";
    private volatile long desktopPeerGraceDeadlineElapsedMs;

    static boolean isDesktopSharedFeature(@NonNull String featureId) {
        return DESKTOP_SHARED_FEATURE_IDS.contains(featureId);
    }
    interface FeatureBlocker {
        @Nullable HookEngine.OperationResult check(@NonNull HookCatalog.Feature feature);
    }

    interface VariantBlocker {
        @Nullable HookEngine.OperationResult check(@NonNull HookCatalog.Feature feature,
                                                   @NonNull HookCatalog.Variant variant);
    }

    interface ProtocolVersionProvider {
        @NonNull String expectedVersion(@NonNull HookCatalog.Feature feature,
                                        @NonNull HookCatalog.HookPlan plan);
    }

    interface ProfileProvider {
        @NonNull VehicleProfileResolver.Profile currentProfile();
    }

    interface InjectorStateProvider {
        boolean isReady();
    }

    private final HookFeatureStateResolver featureStateResolver;
    private final HookRuntimeTransport transport;
    private final HookLifecycleExecutor lifecycleExecutor;
    private final HookExistingRuntimeAdopter existingRuntimeAdopter;
    private final HookSystemPropertyStore propertyStore;
    private final HookInjectionCoordinator injectionCoordinator;
    private final HookPlanInspector planInspector;
    private final FeatureBlocker policyBlocker;
    private final VariantBlocker scriptBlocker;
    private final ProtocolVersionProvider protocolVersionProvider;
    private final ProfileProvider profileProvider;
    private final InjectorStateProvider injectorStateProvider;
    private final HookInjectionCoordinator.ResultFactory resultFactory;
    private final HookInjectionCoordinator.DiagnosticSink diagnosticSink;

    HookToggleExecutionCoordinator(
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookRuntimeTransport transport,
            @NonNull HookLifecycleExecutor lifecycleExecutor,
            @NonNull HookExistingRuntimeAdopter existingRuntimeAdopter,
            @NonNull HookSystemPropertyStore propertyStore,
            @NonNull HookInjectionCoordinator injectionCoordinator,
            @NonNull HookPlanInspector planInspector,
            @NonNull FeatureBlocker policyBlocker,
            @NonNull VariantBlocker scriptBlocker,
            @NonNull ProtocolVersionProvider protocolVersionProvider,
            @NonNull ProfileProvider profileProvider,
            @NonNull InjectorStateProvider injectorStateProvider,
            @NonNull HookInjectionCoordinator.ResultFactory resultFactory,
            @NonNull HookInjectionCoordinator.DiagnosticSink diagnosticSink) {
        this.featureStateResolver = featureStateResolver;
        this.transport = transport;
        this.lifecycleExecutor = lifecycleExecutor;
        this.existingRuntimeAdopter = existingRuntimeAdopter;
        this.propertyStore = propertyStore;
        this.injectionCoordinator = injectionCoordinator;
        this.planInspector = planInspector;
        this.policyBlocker = policyBlocker;
        this.scriptBlocker = scriptBlocker;
        this.protocolVersionProvider = protocolVersionProvider;
        this.profileProvider = profileProvider;
        this.injectorStateProvider = injectorStateProvider;
        this.resultFactory = resultFactory;
        this.diagnosticSink = diagnosticSink;
    }

    @NonNull
    HookEngine.OperationResult ensureEnabled(@NonNull HookCatalog.Feature feature,
                                             @NonNull HookCatalog.Variant variant) {
        return ensureEnabled(feature, variant, false, false, Collections.emptyList());
    }

    @NonNull
    HookEngine.OperationResult ensureEnabledAfterLifecycle(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            boolean skipRepeatedPlanPreinspection,
            @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                    confirmedInjectionSnapshots) {
        return ensureEnabled(feature, variant, skipRepeatedPlanPreinspection, true,
                confirmedInjectionSnapshots);
    }

    @NonNull
    HookEngine.OperationResult ensureEnabledForNewIntent(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant) {
        // 新意图开启（含热停恢复回退、上次关闭失败后重开）必须执行完整身份与版本预检，
        // 严禁跳过预检向已有活实例二次叠加注入。
        return ensureEnabled(feature, variant, false, false, Collections.emptyList());
    }

    @NonNull
    private HookEngine.OperationResult ensureEnabled(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            boolean skipRepeatedPlanPreinspection,
            boolean hotEnableValuesConfirmed,
            @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                    confirmedInjectionSnapshots) {
        boolean primaryRuntimeAdopted = false;
        boolean primaryYieldedToDesktop = false;
        boolean floatingFeature = "floating_activityview_hook".equals(feature.id);
        HookEngine.OperationResult policyBlocked = policyBlocker.check(feature);
        if (policyBlocked != null) return policyBlocked;
        HookEngine.OperationResult scriptBlocked = scriptBlocker.check(feature, variant);
        if (scriptBlocked != null) return scriptBlocked;
        if (!injectorStateProvider.isReady()) {
            diagnostic(feature, "运行环境", PluginDiagnosticLogStore.Level.ERROR,
                    "lingfans 超级插件未就绪", "injectorReady=false");
            return result(feature, false, "INJECTOR_MISSING", "插件未安装", true);
        }
        diagnostic(feature, "运行环境", PluginDiagnosticLogStore.Level.NORMAL,
                "lingfans 超级插件已就绪", "injectorReady=true");
        if (variant.primaryPlan.hasRuntimeTransition()) {
            HookFeatureBehavior.RuntimeSupport support = featureStateResolver.behavior(feature)
                    .checkRuntimeSupport(transport);
            if (support == HookFeatureBehavior.RuntimeSupport.UNSUPPORTED) {
                return result(feature, false, "UNSUPPORTED", "当前车机不可用", true);
            }
            if (support == HookFeatureBehavior.RuntimeSupport.CONNECTION_UNAVAILABLE) {
                return result(feature, false, "WAITING_CONNECTION", "正在连接车机", true);
            }
            // 首次开启或生命周期已确认目标时，后续由注入联合快照完成同等严格校验。
            if (!skipRepeatedPlanPreinspection) {
                HookLifecycleExecutor.Result preparation =
                        lifecycleExecutor.prepareForApply(variant.primaryPlan,
                                expectedVersion(feature, variant.primaryPlan));
                if (!preparation.success) {
                    return result(feature, false, "VERIFICATION_FAILED",
                            preparation.message, true);
                }
                if (preparation.waitingForTarget) {
                    return result(feature, false, "WAITING_TARGET", preparation.message, true);
                }
            }
        }
        // floating_activityview_hook 使用独立的 debug.lf.floating_av_enabled，不与桌面冲突，
        // 需先写入以便复用桌面 activityview 权限运行时；其余共享功能须先等待并判定桌面避让再写开关。
        if (floatingFeature
                && !hotEnableValuesConfirmed
                && variant.primaryPlan.hasHotDisable()
                && !propertyStore.write(
                variant.primaryPlan.enabledProp, variant.primaryPlan.enabledValue)) {
            return result(feature, false, "FAILED",
                    "启用设置写入失败，请稍后重试", true);
        }
        // 复用 awaitDesktopPeerRuntime 已读到的快照，避免紧接着再次全量 planInspector.inspect()。
        HookPlanInspection prefetchedPrimary = awaitDesktopPeerRuntime(feature, variant);
        if (!injectionCoordinator.prepareApplicationHost(feature, variant.primaryPlan)) {
            return result(feature, false, "WAITING_TARGET", "正在准备悬浮应用", true);
        }
        if (!primaryRuntimeAdopted
                && (variant.primaryPlan.adoptableRuntime
                || DESKTOP_SHARED_FEATURE_IDS.contains(feature.id))) {
            HookPlanInspection existing = prefetchedPrimary != null
                    ? prefetchedPrimary
                    : planInspector.inspect(feature, variant.primaryPlan);
            prefetchedPrimary = existing;
            if (existing.runtimeCompatible && existing.remoteProtocolComplete) {
                if (variant.primaryPlan.adoptableRuntime) {
                    existing = existingRuntimeAdopter.adoptIfVerified(
                            feature, variant.primaryPlan, existing);
                }
                diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.NORMAL,
                        "检测到桌面同插件运行时，独立版避让",
                        "script=" + variant.primaryPlan.scriptId
                                + "; version=" + existing.remoteVersion
                                + "; pid=" + existing.remotePid);
                primaryRuntimeAdopted = true;
                primaryYieldedToDesktop = true;
            } else if (variant.primaryPlan.adoptableRuntime) {
                if (existing.hasLiveRuntimeMismatch()) {
                    return runtimeMismatchResult(feature, existing);
                }
                existing = existingRuntimeAdopter.adoptIfVerified(
                        feature, variant.primaryPlan, existing);
                primaryRuntimeAdopted = existing.active;
            }
        }
        if (!floatingFeature
                && !primaryYieldedToDesktop
                && !hotEnableValuesConfirmed
                && variant.primaryPlan.hasHotDisable()
                && !propertyStore.write(
                variant.primaryPlan.enabledProp, variant.primaryPlan.enabledValue)) {
            return result(feature, false, "FAILED",
                    "启用设置写入失败，请稍后重试", true);
        }

        if (skipRepeatedPlanPreinspection && !primaryRuntimeAdopted
                && HookInjectionCoordinator.supportsConcurrentFixedPlans(variant)) {
            List<HookEngine.OperationResult> concurrentResults =
                    injectionCoordinator.injectFixedPlansConcurrentlyWithoutPreinspection(
                            feature, variant, confirmedInjectionSnapshots);
            HookEngine.OperationResult primaryResult = concurrentResults.get(0);
            if (!primaryResult.success
                    && !recoverVerifiedAdoptableRuntime(feature, variant.primaryPlan)) {
                return primaryResult;
            }
            boolean auxiliaryPending = false;
            String auxiliaryMessage = "";
            for (int index = 0; index < variant.auxiliaryPlans.size(); index++) {
                HookCatalog.HookPlan auxiliary = variant.auxiliaryPlans.get(index);
                HookEngine.OperationResult auxiliaryResult = concurrentResults.get(index + 1);
                if (auxiliaryResult.success
                        || recoverVerifiedAdoptableRuntime(feature, auxiliary)) {
                    continue;
                }
                if (!auxiliary.optional) return auxiliaryResult;
                auxiliaryPending = true;
                auxiliaryMessage = auxiliaryResult.message;
            }
            if (auxiliaryPending) {
                String message = auxiliaryMessage.isEmpty()
                        ? "附加服务等待连接" : auxiliaryMessage;
                return result(feature, true, "RUNNING_PARTIAL",
                        "已启用；" + message, true);
            }
            return result(feature, true, "RUNNING", "已启用", true);
        }

        if (skipRepeatedPlanPreinspection) {
            if (!primaryRuntimeAdopted) {
                HookEngine.OperationResult injection =
                        injectionCoordinator.injectWithoutPreinspection(
                                feature, variant.primaryPlan);
                if (!injection.success
                        && !recoverVerifiedAdoptableRuntime(feature, variant.primaryPlan)) {
                    return injection;
                }
            }
        } else if (!primaryRuntimeAdopted) {
            HookPlanInspection primary = prefetchedPrimary != null
                    ? prefetchedPrimary
                    : planInspector.inspect(feature, variant.primaryPlan);
            primary = existingRuntimeAdopter.adoptIfVerified(
                    feature, variant.primaryPlan, primary);
            recordInspection(feature, "目标进程检查", primary, variant.primaryPlan);
            if (primary.hasLiveRuntimeMismatch()) {
                return runtimeMismatchResult(feature, primary);
            }
            if (!primary.hasTarget()
                    && primary.identityAction
                    == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
                return result(feature, false, "VERIFICATION_FAILED",
                        "无法确认运行状态，请刷新后重试", true);
            }
            if (!primary.hasTarget()) {
                return result(feature, false, "WAITING_TARGET",
                        variant.primaryPlan.waitingMessage, true);
            }
            HookEngine.OperationResult blocked =
                    identityBlockingResult(feature, variant.primaryPlan, primary);
            if (blocked != null) return blocked;
            if (primary.hasLiveVersionConflict(expectedVersion(feature, variant.primaryPlan))) {
                return result(feature, false, "REAPPLY_REQUIRED",
                        "目标服务仍在运行旧版本，请重启后重新应用", true);
            }
            if (!primary.active) {
                HookEngine.OperationResult injection =
                        injectionCoordinator.inject(feature, variant.primaryPlan);
                if (!injection.success
                        && !recoverVerifiedAdoptableRuntime(feature, variant.primaryPlan)) {
                    return injection;
                }
            }
        }
        boolean auxiliaryPending = false;
        String auxiliaryMessage = "";
        for (HookCatalog.HookPlan auxiliary : variant.auxiliaryPlans) {
            if (auxiliary.hasHotDisable()
                    && !propertyStore.write(auxiliary.enabledProp, auxiliary.enabledValue)) {
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = "启用设置写入失败";
                    continue;
                }
                return result(feature, false, "FAILED", "启用设置写入失败，请稍后重试", true);
            }
            if (!injectionCoordinator.prepareApplicationHost(feature, auxiliary)) {
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = "正在准备悬浮应用";
                    continue;
                }
                return result(feature, false, "WAITING_TARGET", "正在准备悬浮应用", true);
            }
            HookPlanInspection existing = null;
            if (auxiliary.adoptableRuntime) {
                existing = planInspector.inspect(feature, auxiliary);
                if (!existing.hasLiveRuntimeMismatch()) {
                    existing = existingRuntimeAdopter.adoptIfVerified(
                            feature, auxiliary, existing);
                    if (existing.active) continue;
                }
            }
            if (skipRepeatedPlanPreinspection) {
                HookEngine.OperationResult injection = existing != null
                        && existing.hasLiveRuntimeMismatch()
                        ? runtimeMismatchResult(feature, existing)
                        : injectionCoordinator.injectWithoutPreinspection(feature, auxiliary);
                if (!injection.success) {
                    if (recoverVerifiedAdoptableRuntime(feature, auxiliary)) continue;
                    if (auxiliary.optional) {
                        auxiliaryPending = true;
                        auxiliaryMessage = injection.message;
                        continue;
                    }
                    return injection;
                }
                continue;
            }
            HookPlanInspection inspection = existing == null
                    ? planInspector.inspect(feature, auxiliary) : existing;
            inspection = existingRuntimeAdopter.adoptIfVerified(
                    feature, auxiliary, inspection);
            if (inspection.active) continue;
            if (inspection.hasLiveRuntimeMismatch()) {
                HookEngine.OperationResult mismatch = runtimeMismatchResult(feature, inspection);
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = mismatch.message;
                    continue;
                }
                return mismatch;
            }
            HookEngine.OperationResult auxiliaryBlocked =
                    identityBlockingResult(feature, auxiliary, inspection);
            if (auxiliaryBlocked != null) {
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = auxiliaryBlocked.message;
                    continue;
                }
                return auxiliaryBlocked;
            }
            if (!inspection.hasTarget()) {
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = auxiliary.waitingMessage;
                    continue;
                }
                return result(feature, false, "WAITING_TARGET", auxiliary.waitingMessage, true);
            }
            if (inspection.hasLiveVersionConflict(expectedVersion(feature, auxiliary))) {
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = "附加服务仍在运行旧版本";
                    continue;
                }
                return result(feature, false, "REAPPLY_REQUIRED",
                        "目标服务仍在运行旧版本，请重启后重新应用", true);
            }
            HookEngine.OperationResult injection =
                    injectionCoordinator.inject(feature, auxiliary);
            if (!injection.success) {
                if (recoverVerifiedAdoptableRuntime(feature, auxiliary)) continue;
                if (auxiliary.optional) {
                    auxiliaryPending = true;
                    auxiliaryMessage = injection.message;
                    continue;
                }
                return injection;
            }
        }

        if (auxiliaryPending) {
            String message = auxiliaryMessage.isEmpty() ? "附加服务等待连接" : auxiliaryMessage;
            return result(feature, true, "RUNNING_PARTIAL", "已启用；" + message, true);
        }
        if (primaryYieldedToDesktop && variant.auxiliaryPlans.isEmpty()) {
            return result(feature, true, "RUNNING", "已由桌面同插件运行时提供，独立版避让", true);
        }
        return result(feature, true, "RUNNING", "已启用", true);
    }

    /** 健康快照已确认主计划正常时，只收敛命中的辅助计划。 */
    @NonNull
    HookEngine.OperationResult ensureAuxiliaryPlans(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            @NonNull Set<String> planIds) {
        HookEngine.OperationResult policyBlocked = policyBlocker.check(feature);
        if (policyBlocked != null) return policyBlocked;
        HookEngine.OperationResult scriptBlocked = scriptBlocker.check(feature, variant);
        if (scriptBlocked != null) return scriptBlocked;
        if (!injectorStateProvider.isReady()) {
            return result(feature, false, "INJECTOR_MISSING",
                    "插件未安装", true);
        }
        boolean matched = false;
        for (HookCatalog.HookPlan auxiliary : variant.auxiliaryPlans) {
            if (!planIds.contains(auxiliary.planId)) continue;
            matched = true;
            if (auxiliary.hasHotDisable()
                    && !propertyStore.write(auxiliary.enabledProp, auxiliary.enabledValue)) {
                if (auxiliary.optional) continue;
                return result(feature, false, "FAILED", "启用设置写入失败，请稍后重试", true);
            }
            if (!injectionCoordinator.prepareApplicationHost(feature, auxiliary)) {
                return result(feature, false, "WAITING_TARGET",
                        auxiliary.waitingMessage, true);
            }
            HookPlanInspection inspection = planInspector.inspect(feature, auxiliary);
            inspection = existingRuntimeAdopter.adoptIfVerified(
                    feature, auxiliary, inspection);
            if (inspection.active) continue;
            if (inspection.hasLiveRuntimeMismatch()) {
                return runtimeMismatchResult(feature, inspection);
            }
            HookEngine.OperationResult blocked =
                    identityBlockingResult(feature, auxiliary, inspection);
            if (blocked != null) return blocked;
            if (!inspection.hasTarget()) {
                return result(feature, false, "WAITING_TARGET",
                        auxiliary.waitingMessage, true);
            }
            if (inspection.hasLiveVersionConflict(expectedVersion(feature, auxiliary))) {
                return result(feature, false, "REAPPLY_REQUIRED",
                        "附加服务仍在运行旧版本，请重启后重新应用", true);
            }
            HookEngine.OperationResult injection =
                    injectionCoordinator.inject(feature, auxiliary);
            if (!injection.success
                    && !recoverVerifiedAdoptableRuntime(feature, auxiliary)) {
                return injection;
            }
        }
        if (!matched) {
            return result(feature, false, "VERIFICATION_FAILED",
                    "运行计划已经变化，请重新检查", true);
        }
        return result(feature, true, "RUNNING", "已启用", true);
    }

    private boolean recoverVerifiedAdoptableRuntime(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.HookPlan plan) {
        if (!plan.adoptableRuntime) return false;
        HookPlanInspection inspection = planInspector.inspect(feature, plan);
        inspection = existingRuntimeAdopter.adoptIfVerified(
                feature, plan, inspection);
        if (!inspection.active) return false;
        diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.NORMAL,
                "已确认并复用现有共享系统权限",
                "pid=" + inspection.remotePid + "; version=" + inspection.remoteVersion);
        return true;
    }

    @NonNull
    private HookEngine.OperationResult runtimeMismatchResult(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookPlanInspection inspection) {
        diagnostic(feature, "运行确认", PluginDiagnosticLogStore.Level.ERROR,
                "现有共享运行时与当前插件不匹配",
                "pid=" + inspection.remotePid + "; version=" + inspection.remoteVersion);
        return result(feature, false, "RUNTIME_MISMATCH",
                "当前运行环境不匹配，请重启车机后重试", true);
    }

    @NonNull
    HookCatalog.FeatureStatus inspectFeature(@NonNull HookCatalog.Feature feature,
                                             @NonNull HookCatalog.Variant variant,
                                             boolean desired) {
        if (!desired) return new HookCatalog.FeatureStatus("DISABLED", "已关闭", false);
        HookPlanInspection primary;
        {
            primary = planInspector.inspect(feature, variant.primaryPlan);
            if (!primary.hasTarget()
                && primary.identityAction
                == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
                return new HookCatalog.FeatureStatus(
                        "VERIFICATION_FAILED", "无法确认运行状态，请刷新后重试", true);
            }
            if (!primary.hasTarget()) {
                return new HookCatalog.FeatureStatus(
                        "WAITING_TARGET", variant.primaryPlan.waitingMessage, true);
            }
            if (primary.hasLiveRuntimeMismatch()) {
                return new HookCatalog.FeatureStatus(
                        "RUNTIME_MISMATCH",
                        "当前运行环境不匹配，请重启车机后重试", true);
            }
            if (primary.identityAction == HookProcessIdentityPolicy.Action.REAPPLY_REQUIRED) {
                return new HookCatalog.FeatureStatus(
                        "REAPPLY_REQUIRED", reapplyRequiredMessage(feature), true);
            }
            if (primary.identityAction == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
                return new HookCatalog.FeatureStatus(
                        "VERIFICATION_FAILED", "无法确认运行状态，请刷新后重试", true);
            }
            if (primary.hasLiveVersionConflict(expectedVersion(feature, variant.primaryPlan))) {
                return new HookCatalog.FeatureStatus(
                        "REAPPLY_REQUIRED", "目标服务版本已变化，请重新应用", true);
            }
            if (!primary.active) {
                if (primary.identityAction == HookProcessIdentityPolicy.Action.REUSE) {
                    boolean reapply = primary.hasLiveVersionConflict(
                            expectedVersion(feature, variant.primaryPlan))
                            || !primary.configurationMatches;
                    return new HookCatalog.FeatureStatus(
                            reapply ? "REAPPLY_REQUIRED" : "VERIFICATION_FAILED",
                            reapply ? reapplyRequiredMessage(feature)
                                    : "当前运行状态未确认，请刷新后重试", true);
                }
                return new HookCatalog.FeatureStatus("STALE", primary.reason, true);
            }
        }
        for (HookCatalog.HookPlan auxiliary : variant.auxiliaryPlans) {
            HookPlanInspection inspection = planInspector.inspect(feature, auxiliary);
            if (inspection.hasLiveRuntimeMismatch()) {
                return new HookCatalog.FeatureStatus(
                        "RUNTIME_MISMATCH",
                        "当前运行环境不匹配，请重启车机后重试", true);
            }
            if (inspection.identityAction == HookProcessIdentityPolicy.Action.REAPPLY_REQUIRED) {
                return new HookCatalog.FeatureStatus(
                        "REAPPLY_REQUIRED", reapplyRequiredMessage(feature), true);
            }
            if (inspection.identityAction == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
                return new HookCatalog.FeatureStatus(
                        "VERIFICATION_FAILED", "无法确认运行状态，请刷新后重试", true);
            }
            if (inspection.hasLiveVersionConflict(expectedVersion(feature, auxiliary))) {
                return new HookCatalog.FeatureStatus(
                        "REAPPLY_REQUIRED", "附加服务版本已变化，请重新应用", true);
            }
            if (!inspection.active) {
                if (auxiliary.optional && !inspection.hasTarget()) continue;
                if (inspection.identityAction == HookProcessIdentityPolicy.Action.REUSE) {
                    boolean reapply = inspection.hasLiveVersionConflict(
                            expectedVersion(feature, auxiliary))
                            || !inspection.configurationMatches;
                    return new HookCatalog.FeatureStatus(
                            reapply ? "REAPPLY_REQUIRED" : "VERIFICATION_FAILED",
                            reapply ? reapplyRequiredMessage(feature)
                                    : "附加服务状态未确认，请刷新后重试", true);
                }
                return new HookCatalog.FeatureStatus("RUNNING_PARTIAL",
                        auxiliary.optional ? inspection.reason : "附加服务等待连接", true);
            }
        }
        if (primary.runtimeCompatible && primary.remoteProtocolComplete
                && variant.auxiliaryPlans.isEmpty()) {
            return new HookCatalog.FeatureStatus("RUNNING", "已由桌面同插件运行时提供，独立版避让", true);
        }
        return new HookCatalog.FeatureStatus("RUNNING", "已启用", true);
    }

    @Nullable
    HookEngine.OperationResult identityBlockingResult(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.HookPlan plan,
            @NonNull HookPlanInspection inspection) {
        if (inspection.identityAction == HookProcessIdentityPolicy.Action.REAPPLY_REQUIRED) {
            return result(feature, false, "REAPPLY_REQUIRED",
                    reapplyRequiredMessage(feature), true);
        }
        if (inspection.identityAction == HookProcessIdentityPolicy.Action.VERIFICATION_FAILED) {
            return result(feature, false, "VERIFICATION_FAILED",
                    "无法确认运行状态，请刷新后重试", true);
        }
        if (inspection.identityAction == HookProcessIdentityPolicy.Action.REUSE
                && !inspection.active) {
            if (inspection.hasLiveVersionConflict(expectedVersion(feature, plan))
                    || !inspection.configurationMatches) {
                return result(feature, false, "REAPPLY_REQUIRED",
                        reapplyRequiredMessage(feature), true);
            }
            return result(feature, false, "VERIFICATION_FAILED",
                    "当前运行状态未确认，请刷新后重试", true);
        }
        return null;
    }

    @NonNull
    String reapplyRequiredMessage(@NonNull HookCatalog.Feature feature) {
        HookCatalog.Variant variant = feature.resolve(profileProvider.currentProfile());
        if (variant == null) return "为避免重复应用，请重新应用";
        if (variant.lifecycleScope() == HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART) {
            return "旧版本仍在运行，请重启系统服务后应用";
        }
        return "为避免重复应用，请重新应用";
    }

    private void recordInspection(@NonNull HookCatalog.Feature feature,
                                  @NonNull String stage,
                                  @NonNull HookPlanInspection inspection,
                                  @NonNull HookCatalog.HookPlan plan) {
        PluginDiagnosticLogStore.Level level = inspection.hasTarget()
                ? PluginDiagnosticLogStore.Level.ATTENTION
                : PluginDiagnosticLogStore.Level.ATTENTION;
        if (inspection.active) level = PluginDiagnosticLogStore.Level.NORMAL;
        String summary = inspection.active ? "当前目标进程与插件版本一致" : inspection.reason;
        String detail = "targetPids=" + inspection.targetPids + "; remotePid="
                + inspection.remotePid + "; expectedVersion=" + expectedVersion(feature, plan)
                + "; remoteVersion=" + inspection.remoteVersion + "; remoteState="
                + inspection.remoteState + "; configurationMatches="
                + inspection.configurationMatches + "; identityAction="
                + inspection.identityAction.name();
        diagnosticSink.record(feature, stage, level, summary, detail, 0);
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

    private void diagnostic(@NonNull HookCatalog.Feature feature,
                            @NonNull String stage,
                            @NonNull PluginDiagnosticLogStore.Level level,
                            @NonNull String summary,
                            @Nullable String detail) {
        diagnosticSink.record(feature, stage, level, summary, detail, 0);
    }

    @Nullable
    private HookPlanInspection awaitDesktopPeerRuntime(@NonNull HookCatalog.Feature feature,
                                                       @NonNull HookCatalog.Variant variant) {
        if (!DESKTOP_SHARED_FEATURE_IDS.contains(feature.id)) return null;
        HookPlanInspection initial = planInspector.inspect(feature, variant.primaryPlan);
        if (initial.runtimeCompatible && initial.remoteProtocolComplete) {
            return initial;
        }
        if (initial.hasLiveRuntimeMismatch()) return initial;
        // 单条复合 shell 同时核验桌面是否已禁用、是否真正有运行中进程以及是否已 settled，
        // 桌面未运行（如场景 2）或已 settled 时 0ms 立即退出，彻底消除 120s 误等与高频 ADB 轰炸。
        String desktopState = transport.shell(
                "echo SETTLED=$(getprop " + DESKTOP_STARTUP_SETTLED_PROP + "); "
                        + "echo PID=$(pidof com.zzh.launcher50s.alpha 2>/dev/null); "
                        + "echo DIS=$(pm list packages -d com.zzh.launcher50s.alpha 2>/dev/null)");
        if (desktopState.startsWith("ADB_")
                || desktopState.contains("com.zzh.launcher50s.alpha")
                || desktopState.contains("SETTLED=1")) {
            return initial;
        }
        boolean desktopRunning = false;
        for (String line : desktopState.split("\\r?\\n")) {
            if (line.startsWith("PID=") && !line.substring(4).trim().isEmpty()) {
                desktopRunning = true;
                break;
            }
        }
        if (!desktopRunning) {
            return initial;
        }
        long now = SystemClock.elapsedRealtime();
        long deadline = desktopPeerGraceDeadlineElapsedMs;
        if (deadline == 0L) {
            deadline = now + DESKTOP_PEER_GRACE_WINDOW_MS;
            desktopPeerGraceDeadlineElapsedMs = deadline;
        }
        if (now >= deadline) return initial;
        long waitStartedAt = now;
        String pidProp = variant.primaryPlan.pidProp;
        while (SystemClock.elapsedRealtime() < deadline) {
            SystemClock.sleep(1_000L);
            // 轮询阶段仅发 1 条轻量 getprop 探测桌面是否完成本插件或已 settled，不再每 500ms 跑完整 inspect。
            String probe = transport.shell(
                    "echo S=$(getprop " + DESKTOP_STARTUP_SETTLED_PROP + "); "
                            + "echo P=$(getprop " + pidProp + "); "
                            + "echo L=$(pidof com.zzh.launcher50s.alpha 2>/dev/null)");
            boolean settled = probe.contains("S=1");
            boolean desktopAlive = false;
            boolean hasRemotePid = false;
            for (String line : probe.split("\\r?\\n")) {
                if (line.startsWith("L=") && !line.substring(2).trim().isEmpty()) desktopAlive = true;
                if (line.startsWith("P=") && !line.substring(2).trim().isEmpty()
                        && !"0".equals(line.substring(2).trim())) {
                    hasRemotePid = true;
                }
            }
            if (hasRemotePid || settled || !desktopAlive) {
                HookPlanInspection inspection = planInspector.inspect(feature, variant.primaryPlan);
                if (inspection.runtimeCompatible && inspection.remoteProtocolComplete) {
                    diagnostic(feature, "运行环境", PluginDiagnosticLogStore.Level.NORMAL,
                            "已复用桌面同插件运行时",
                            "peerWaitMs=" + (SystemClock.elapsedRealtime() - waitStartedAt));
                    return inspection;
                }
                if (settled || !desktopAlive || inspection.hasLiveRuntimeMismatch()) {
                    return inspection;
                }
            }
        }
        return planInspector.inspect(feature, variant.primaryPlan);
    }
}

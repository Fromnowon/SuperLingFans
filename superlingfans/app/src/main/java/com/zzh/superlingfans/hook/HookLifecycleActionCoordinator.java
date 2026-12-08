package com.zzh.superlingfans.hook;

import android.os.SystemClock;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.FutureTask;

/** Coordinates disable, restart, restore and runtime-marker cleanup for one feature. */
final class HookLifecycleActionCoordinator {
    interface ProfilePreparer {
        @NonNull VehicleProfileResolver.Profile prepareProfile();
    }

    interface StateRecorder {
        void remember(@NonNull HookCatalog.Feature feature,
                      @NonNull String state,
                      @NonNull String message,
                      boolean desiredEnabled);
    }

    interface FeatureExecutor {
        @NonNull HookEngine.OperationResult execute(
                @NonNull HookCatalog.Feature feature,
                @NonNull HookCatalog.Variant variant,
                boolean forceReconciliation,
                @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                        confirmedInjectionSnapshots);
    }

    interface ScriptPreparer {
        HookEngine.OperationResult prepare(@NonNull HookCatalog.Feature feature,
                                           @NonNull HookCatalog.Variant variant);
    }

    private final HookEnginePreferenceStore preferenceStore;
    private final HookFeatureStateResolver featureStateResolver;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookLifecycleExecutor lifecycleExecutor;
    private final HookPlanInspector planInspector;
    private final HookSystemPropertyStore propertyStore;
    private final ProfilePreparer profilePreparer;
    private final HookInjectionCoordinator.ResultFactory resultFactory;
    private final HookInjectionCoordinator.DiagnosticSink diagnosticSink;
    private final ScriptPreparer scriptPreparer;
    private final StateRecorder stateRecorder;
    private final FeatureExecutor featureExecutor;

    HookLifecycleActionCoordinator(
            @NonNull HookEnginePreferenceStore preferenceStore,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookProcessIdentityRegistry identityRegistry,
            @NonNull HookLifecycleExecutor lifecycleExecutor,
            @NonNull HookPlanInspector planInspector,
            @NonNull HookSystemPropertyStore propertyStore,
            @NonNull ProfilePreparer profilePreparer,
            @NonNull HookInjectionCoordinator.ResultFactory resultFactory,
            @NonNull HookInjectionCoordinator.DiagnosticSink diagnosticSink,
            @NonNull ScriptPreparer scriptPreparer,
            @NonNull StateRecorder stateRecorder,
            @NonNull FeatureExecutor featureExecutor) {
        this.preferenceStore = preferenceStore;
        this.featureStateResolver = featureStateResolver;
        this.identityRegistry = identityRegistry;
        this.lifecycleExecutor = lifecycleExecutor;
        this.planInspector = planInspector;
        this.propertyStore = propertyStore;
        this.profilePreparer = profilePreparer;
        this.resultFactory = resultFactory;
        this.diagnosticSink = diagnosticSink;
        this.scriptPreparer = scriptPreparer;
        this.stateRecorder = stateRecorder;
        this.featureExecutor = featureExecutor;
    }

    @NonNull
    HookEngine.OperationResult run(@NonNull String featureId, boolean reapply) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return HookEngine.OperationResult.fail("FAILED", "未找到该功能");
        diagnosticSink.record(feature, reapply ? "重启应用" : "关闭清除",
                PluginDiagnosticLogStore.Level.NORMAL,
                reapply ? "开始重启并重新应用插件" : "开始关闭并清除插件",
                "requestedBy=user", 0);
        VehicleProfileResolver.Profile profile = profilePreparer.prepareProfile();
        HookCatalog.Variant variant = feature.resolve(profile);
        if (variant == null) {
            return result(feature, false, "UNSUPPORTED", supportReason(profile),
                    featureStateResolver.isDesiredEnabled(feature.id));
        }
        if (reapply && !featureStateResolver.desiredEnabled(
                feature, featureStateResolver.desiredValue(feature))) {
            return result(feature, false, "FAILED", "请先启用该功能", false);
        }
        HookCatalog.Variant managedVariant = variant;
        // 其他应用（如菱粉桌面 lite）注入、仍存活的同脚本运行时属于对方：独立版关闭/重启只处理自身
        // 计划，不写对方共享的开关属性、不清对方标记、不杀对方宿主进程。
        Set<HookCatalog.HookPlan> foreignPlans = liveForeignPlans(feature, variant);
        if (!foreignPlans.isEmpty()) {
            diagnosticSink.record(feature, reapply ? "重启应用" : "关闭清除",
                    PluginDiagnosticLogStore.Level.NORMAL,
                    "同插件由其他应用提供，跳过对其运行时的操作",
                    "foreignPlans=" + planIds(foreignPlans), 0);
        }
        HookCatalog.Variant ownVariant = withoutPlans(variant, foreignPlans);
        if (ownVariant == null && reapply) {
            return result(feature, true, "RUNNING", "已由其他应用的同一插件提供，无需重启", true);
        }

        if (!reapply) {
            if (featureStateResolver.hasIndependentConfigToggle(feature)) {
                preferenceStore.setEnabled(feature.id, false);
            } else if (featureStateResolver.isConfigurable(feature)) {
                preferenceStore.persistDesiredValue(feature.id, "off");
            } else {
                preferenceStore.persistDesired(feature.id, false);
            }
        }
        if (!reapply && HookFeatureStateResolver.isAdvancedAudio(feature)) {
            return restoreAdvancedAudioAfterRestartAndClear(feature, variant);
        }
        if (ownVariant == null) {
            return result(feature, true, "DISABLED", "已关闭；其他应用仍启用了同一插件", false);
        }
        managedVariant = ownVariant;
        HookCatalog.Variant lifecycleVariant = lifecycleVariant(feature, managedVariant);
        boolean primaryCoversAuxiliary = foreignPlans.isEmpty()
                && featureStateResolver.primaryHotDisableCoversAuxiliaryPlans(feature);

        if (!setHotDisableValues(managedVariant)) {
            if (reapply) {
                setHotEnableValues(managedVariant);
            }
            return result(feature, false, reapply ? "RESTART_FAILED" : "CLEAR_FAILED",
                    reapply ? "未能准备重启，请稍后重试" : "关闭设置未确认，清除未完成",
                    reapply);
        }
        if (!reapply && canHotDisableWithoutLifecycle(managedVariant, primaryCoversAuxiliary)) {
            diagnosticSink.record(feature, "关闭清除", PluginDiagnosticLogStore.Level.NORMAL,
                    "已通过运行时开关停用插件", "lifecycleSkipped=hotDisable", 0);
            return result(feature, true, "DISABLED", "已关闭", false);
        }
        identityRegistry.clear(feature.id, lifecycleVariant);
        if (reapply) identityRegistry.authorizeNextInstance(feature.id, variant);
        stateRecorder.remember(feature, reapply ? "RESTARTING" : "CLEARING",
                reapply ? "正在重启原车功能" : "正在清除", reapply);
        if (clearRuntimeMarkersBeforeLifecycle(reapply)
                && !clearRuntimeMarkers(lifecycleVariant)) {
            return result(feature, false, "CLEAR_FAILED",
                    "运行状态未能清除，请稍后重试", false);
        }

        FutureTask<HookEngine.OperationResult> scriptPreparation = null;
        if (reapply) {
            scriptPreparation = new FutureTask<>(() -> scriptPreparer.prepare(feature, variant));
            Thread thread = new Thread(scriptPreparation,
                    "superlingfans-script-verify-" + feature.id);
            thread.setDaemon(true);
            thread.start();
        }
        long lifecycleStartedAt = SystemClock.elapsedRealtime();
        HookLifecycleExecutor.Result lifecycle = reapply
                ? lifecycleExecutor.executeForReapply(lifecycleVariant)
                : lifecycleExecutor.execute(lifecycleVariant);
        long lifecycleElapsedMs = SystemClock.elapsedRealtime() - lifecycleStartedAt;
        if (!lifecycle.success) {
            awaitScriptPreparation(scriptPreparation, feature);
            diagnosticSink.record(feature, reapply ? "重启应用" : "关闭清除",
                    PluginDiagnosticLogStore.Level.ERROR, lifecycle.message,
                    "lifecycleScope=" + variant.lifecycleScope()
                            + "; lifecycleMs=" + lifecycleElapsedMs, 0);
            identityRegistry.clear(feature.id, lifecycleVariant);
            if (reapply) {
                setHotEnableValues(managedVariant);
            }
            return result(feature, false, reapply ? "RESTART_FAILED" : "CLEAR_FAILED",
                    lifecycle.message, reapply);
        }
        diagnosticSink.record(feature, reapply ? "重启应用" : "关闭清除",
                PluginDiagnosticLogStore.Level.NORMAL, lifecycle.message,
                "lifecycleScope=" + variant.lifecycleScope()
                        + "; lifecycleMs=" + lifecycleElapsedMs, 0);
        if (!clearRuntimeMarkersBeforeLifecycle(reapply)
                && !setHotEnableValues(managedVariant)) {
            return result(feature, false, "RESTART_FAILED",
                    "启用设置未能确认，请稍后重试", true);
        }
        if (!reapply) return result(feature, true, "DISABLED", "已关闭并清除", false);
        if (lifecycle.waitingForTarget) {
            awaitScriptPreparation(scriptPreparation, feature);
            stateRecorder.remember(feature, "WAITING_TARGET", "等待原车功能启动", true);
            return HookEngine.OperationResult.ok("WAITING_TARGET", "等待原车功能启动");
        }
        HookEngine.OperationResult scriptBlocked =
                awaitScriptPreparation(scriptPreparation, feature);
        if (scriptBlocked != null) return scriptBlocked;
        stateRecorder.remember(feature, "APPLYING", "正在应用", true);
        return featureExecutor.execute(feature, variant, true,
                lifecycle.confirmedInjectionSnapshots);
    }

    @NonNull
    private Set<HookCatalog.HookPlan> liveForeignPlans(@NonNull HookCatalog.Feature feature,
                                                       @NonNull HookCatalog.Variant variant) {
        Set<HookCatalog.HookPlan> foreign = new LinkedHashSet<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (planInspector.inspect(feature, plan).runtimeCompatible) foreign.add(plan);
        }
        return foreign;
    }

    /** 去掉指定计划后的变体；全部去掉时返回 null。 */
    @Nullable
    static HookCatalog.Variant withoutPlans(@NonNull HookCatalog.Variant variant,
                                            @NonNull Set<HookCatalog.HookPlan> excluded) {
        if (excluded.isEmpty()) return variant;
        List<HookCatalog.HookPlan> kept = new ArrayList<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (!excluded.contains(plan)) kept.add(plan);
        }
        if (kept.isEmpty()) return null;
        HookCatalog.HookPlan primary = kept.remove(0);
        return new HookCatalog.Variant(primary, variant.controlType, variant.behaviorKey,
                variant.description, variant.defaultValue, variant.initialValue,
                variant.options, variant.rangeLabel, variant.rangeUnit,
                kept.toArray(new HookCatalog.HookPlan[0]));
    }

    @NonNull
    private static String planIds(@NonNull Set<HookCatalog.HookPlan> plans) {
        StringBuilder ids = new StringBuilder();
        for (HookCatalog.HookPlan plan : plans) {
            if (ids.length() > 0) ids.append(',');
            ids.append(plan.scriptId);
        }
        return ids.toString();
    }

    @NonNull
    private HookCatalog.Variant lifecycleVariant(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant) {
        List<HookCatalog.HookPlan> lifecyclePlans = new ArrayList<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (!shouldExcludeFromLifecycle(feature.id, plan)) lifecyclePlans.add(plan);
        }
        if (lifecyclePlans.size() == variant.allPlans().size()) return variant;
        if (lifecyclePlans.isEmpty()) {
            throw new IllegalStateException("功能没有可安全重启的运行计划");
        }
        HookCatalog.HookPlan primary = lifecyclePlans.remove(0);
        return new HookCatalog.Variant(primary, variant.controlType, variant.behaviorKey,
                variant.description, variant.defaultValue, variant.initialValue,
                variant.options, variant.rangeLabel, variant.rangeUnit,
                lifecyclePlans.toArray(new HookCatalog.HookPlan[0]));
    }

    static boolean shouldExcludeFromLifecycle(
            @NonNull String featureId,
            @NonNull HookCatalog.HookPlan plan) {
        if (!"floating_activityview_hook".equals(featureId)) {
            return false;
        }
        for (String process : plan.targetProcesses) {
            if ("system_server".equals(process)) return true;
        }
        return false;
    }

    private HookEngine.OperationResult awaitScriptPreparation(
            FutureTask<HookEngine.OperationResult> preparation,
            @NonNull HookCatalog.Feature feature) {
        if (preparation == null) return null;
        try {
            return preparation.get();
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
        } catch (Exception ignored) {
            // 统一映射为功能文件未确认，禁止在验签线程异常后继续注入。
        }
        return result(feature, false, "SCRIPT_UNAVAILABLE",
                "功能文件正在准备，通常十几秒内自动完成，无需操作", true);
    }

    boolean setHotDisableValues(@NonNull HookCatalog.Variant variant) {
        Map<String, String> values = new LinkedHashMap<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.hasHotDisable()
                    && !putConsistentValue(values, plan.enabledProp, plan.disabledValue)) {
                return false;
            }
        }
        return propertyStore.writeAll(values);
    }

    boolean setHotDisableValues(@NonNull HookCatalog.Feature feature,
                                @NonNull HookCatalog.Variant variant) {
        Set<HookCatalog.HookPlan> foreignPlans = liveForeignPlans(feature, variant);
        HookCatalog.Variant ownVariant = withoutPlans(variant, foreignPlans);
        if (ownVariant == null) {
            return true;
        }
        return setHotDisableValues(ownVariant);
    }

    boolean setHotEnableValues(@NonNull HookCatalog.Variant variant) {
        Map<String, String> values = new LinkedHashMap<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.hasHotDisable()
                    && !putConsistentValue(values, plan.enabledProp, plan.enabledValue)) {
                return false;
            }
        }
        return propertyStore.writeAll(values);
    }

    boolean clearRuntimeMarkers(@NonNull HookCatalog.Variant variant) {
        Map<String, String> values = new LinkedHashMap<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            values.put(plan.stateProp, "");
            values.put(plan.pidProp, "");
            values.put(plan.versionProp, "");
        }
        return propertyStore.writeAll(values);
    }

    private static boolean putConsistentValue(@NonNull Map<String, String> values,
                                              @NonNull String property,
                                              @NonNull String value) {
        String existing = values.get(property);
        if (existing != null && !existing.equals(value)) return false;
        values.put(property, value);
        return true;
    }

    static boolean clearRuntimeMarkersBeforeLifecycle(boolean reapply) {
        return !reapply;
    }

    static boolean canHotDisableWithoutLifecycle(@NonNull HookCatalog.Variant variant) {
        return canHotDisableWithoutLifecycle(variant, false);
    }

    static boolean canHotDisableWithoutLifecycle(
            @NonNull HookCatalog.Variant variant,
            boolean primaryHotDisableCoversAuxiliaryPlans) {
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.hasRuntimeTransition()) return false;
        }
        if (primaryHotDisableCoversAuxiliaryPlans) {
            return variant.primaryPlan.hasHotDisable();
        }
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (!plan.hasHotDisable()) return false;
        }
        return true;
    }

    static boolean isLifecycleDisableValue(@NonNull String value, boolean configurable) {
        return configurable && "off".equals(value);
    }

    @NonNull
    private HookEngine.OperationResult restoreAdvancedAudioAfterRestartAndClear(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant) {
        if (!setHotDisableValues(variant)) {
            return result(feature, false, "CLEAR_FAILED",
                    "关闭设置未确认，原车音效未恢复", false);
        }
        identityRegistry.clear(feature.id, variant);
        if (!clearRuntimeMarkers(variant)) {
            return result(feature, false, "CLEAR_FAILED",
                    "运行状态未能清除，原车音效未恢复", false);
        }

        HookLifecycleExecutor.Result prepare = lifecycleExecutor.execute(variant);
        if (!prepare.success) {
            return result(feature, false, "CLEAR_FAILED",
                    "原车设置未能重启，原车音效未恢复", false);
        }
        if (prepare.waitingForTarget && !awaitTarget(variant.primaryPlan, 40, 250L)) {
            return result(feature, false, "CLEAR_FAILED",
                    "等待原车设置启动超时，原车音效未恢复", false);
        }
        if (!identityRegistry.authorizeNextInstance(feature.id, variant)) {
            return result(feature, false, "CLEAR_FAILED",
                    "恢复状态未能保存，原车音效未恢复", false);
        }

        HookEngine.OperationResult restore =
                featureExecutor.execute(feature, variant, true, Collections.emptyList());
        if (!restore.success || !"DISABLED".equals(restore.state)) {
            return result(feature, false, "CLEAR_FAILED",
                    "原车音效未恢复，未执行清除", false);
        }

        identityRegistry.clear(feature.id, variant);
        if (!clearRuntimeMarkers(variant)) {
            return result(feature, false, "CLEAR_FAILED",
                    "原车音效已恢复，但运行状态未能清除", false);
        }
        HookLifecycleExecutor.Result cleanup = lifecycleExecutor.execute(variant);
        if (!cleanup.success) {
            return result(feature, false, "CLEAR_FAILED",
                    "原车音效已恢复，但插件未完全清除", false);
        }
        clearRuntimeMarkers(variant);
        return result(feature, true, "DISABLED", "已恢复原车音效并清除", false);
    }

    private boolean awaitTarget(@NonNull HookCatalog.HookPlan plan,
                                int attempts,
                                long delayMillis) {
        for (int attempt = 0; attempt < attempts; attempt++) {
            if (!planInspector.findTargetPids(plan).isEmpty()) return true;
            try {
                Thread.sleep(delayMillis);
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
                return false;
            }
        }
        return false;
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
    private static String supportReason(@NonNull VehicleProfileResolver.Profile profile) {
        return profile.known ? "当前车机或系统不适用" : profile.supportReason();
    }
}

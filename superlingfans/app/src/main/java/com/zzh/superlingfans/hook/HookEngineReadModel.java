package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** Builds read-only runtime, health and catalog projections for the Hook engine facade. */
final class HookEngineReadModel {
    interface ProfileProvider {
        @NonNull VehicleProfileResolver.Profile currentProfile();
    }

    interface InjectorStateProvider {
        boolean isReady();
    }

    private final HookEngineCatalogState catalogState;
    private final HookFeatureStateResolver featureStateResolver;
    private final HookScriptRepository scriptRepository;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookPlanInspector planInspector;
    private final ProfileProvider profileProvider;
    private final InjectorStateProvider injectorStateProvider;

    HookEngineReadModel(@NonNull HookEngineCatalogState catalogState,
                        @NonNull HookFeatureStateResolver featureStateResolver,
                        @NonNull HookScriptRepository scriptRepository,
                        @NonNull HookProcessIdentityRegistry identityRegistry,
                        @NonNull HookPlanInspector planInspector,
                        @NonNull ProfileProvider profileProvider,
                        @NonNull InjectorStateProvider injectorStateProvider) {
        this.catalogState = catalogState;
        this.featureStateResolver = featureStateResolver;
        this.scriptRepository = scriptRepository;
        this.identityRegistry = identityRegistry;
        this.planInspector = planInspector;
        this.profileProvider = profileProvider;
        this.injectorStateProvider = injectorStateProvider;
    }

    boolean hasAnyDesiredEnabledFeatures() {
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (featureStateResolver.isManagedDesired(feature)) return true;
        }
        return false;
    }

    @NonNull
    Set<String> desiredEnabledFeatureIds() {
        LinkedHashSet<String> ids = new LinkedHashSet<>();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (featureStateResolver.isManagedDesired(feature)) ids.add(feature.id);
        }
        return ids;
    }

    /** 已启用插件的静态目标进程 → 功能 ID 映射，供进程事件监听器即时触发调和。 */
    @NonNull
    Map<String, Set<String>> enabledTargetProcessMap() {
        LinkedHashMap<String, Set<String>> processes = new LinkedHashMap<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                for (String process : plan.targetProcesses) {
                    processes.computeIfAbsent(process, ignored -> new LinkedHashSet<>())
                            .add(feature.id);
                }
            }
        }
        return processes;
    }

    @NonNull
    Map<String, Set<String>> enabledObservedProcessMap() {
        LinkedHashMap<String, Set<String>> processes = new LinkedHashMap<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                for (String process : plan.observedProcesses) {
                    processes.computeIfAbsent(process, ignored -> new LinkedHashSet<>())
                            .add(feature.id);
                }
            }
        }
        return processes;
    }

    @NonNull
    Set<String> desiredFeatureIdsNeedingScriptPreparation() {
        LinkedHashSet<String> ids = new LinkedHashSet<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            HookScriptRepository.Result resolved = scriptRepository.resolveVariant(
                    feature, variant, profile);
            if (needsScriptPreparation(resolved.status)) {
                ids.add(feature.id);
            }
        }
        return ids;
    }

    static boolean needsScriptPreparation(@NonNull HookScriptRepository.Status status) {
        return status == HookScriptRepository.Status.MISSING_ARTIFACT;
    }

    @NonNull
    Set<String> dynamicTargetFeatureIdsNeedingReconciliation() {
        return new LinkedHashSet<>(dynamicTargetPlansNeedingReconciliation().keySet());
    }

    @NonNull
    Map<String, Set<String>> dynamicTargetPlansNeedingReconciliation() {
        LinkedHashMap<String, Set<String>> plans = new LinkedHashMap<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                if (plan.dynamicTargetProperty == null) continue;
                HookPlanInspection inspection = planInspector.inspect(feature, plan);
                if (shouldReconcileDynamicPlan(true, true,
                        inspection.hasTarget(), inspection.active)) {
                    plans.computeIfAbsent(feature.id,
                            ignored -> new LinkedHashSet<>()).add(plan.planId);
                }
            }
        }
        return plans;
    }

    @NonNull
    Map<String, String> expectedRuntimeConfigHashes() {
        LinkedHashMap<String, String> hashes = new LinkedHashMap<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            int planIndex = 0;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                if (plan.runtimeConfigHashProp != null) {
                    hashes.put(feature.id + ":" + planIndex,
                            HookPlanExecutor.configHash(featureStateResolver.desiredValue(feature)));
                }
                planIndex++;
            }
        }
        return hashes;
    }

    @NonNull
    Map<String, String> expectedScriptProtocolVersions() {
        LinkedHashMap<String, String> versions = new LinkedHashMap<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            HookScriptRepository.Result resolved = scriptRepository.resolveVariant(
                    feature, variant, profile);
            if (resolved.status != HookScriptRepository.Status.VERIFIED_FILE) continue;
            int planIndex = 0;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                HookScriptRef script = resolved.scripts.get(plan.planId);
                if (script != null) {
                    versions.put(feature.id + ":" + planIndex,
                            script.runtimeVersion);
                }
                planIndex++;
            }
        }
        return versions;
    }

    @NonNull
    Map<String, Set<String>> expectedProcessIdentities() {
        LinkedHashMap<String, Set<String>> expected = new LinkedHashMap<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!isRuntimeDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            int planIndex = 0;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                // 没有本地身份记录就整条跳过：共享 runtime 或重装后残留的注入本就没有可比对基准，
                // 传空集合会被巡检当成“身份不一致”而无限触发恢复。
                List<HookProcessIdentity> identities = identityRegistry.load(feature.id, plan);
                if (identities != null && !identities.isEmpty()) {
                    LinkedHashSet<String> tokens = new LinkedHashSet<>();
                    for (HookProcessIdentity identity : identities) {
                        tokens.add(identity.bootId + "|" + identity.pid + "|"
                                + identity.startClockTicks);
                    }
                    expected.put(feature.id + ":" + planIndex, tokens);
                }
                planIndex++;
            }
        }
        return expected;
    }

    @NonNull
    Set<String> relatedFeatureIds(@NonNull String featureId) {
        LinkedHashSet<String> related = new LinkedHashSet<>();
        HookCatalog.Feature source = HookCatalog.find(featureId);
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        HookCatalog.Variant sourceVariant = source == null ? null : source.resolve(profile);
        if (source == null) return related;
        related.add(featureId);
        for (HookCatalog.Feature candidate : HookCatalog.all()) {
            HookCatalog.Variant candidateVariant = candidate.resolve(profile);
            if (candidateVariant == null) continue;
            if (sourceVariant != null && sharesPlan(sourceVariant, candidateVariant)) {
                related.add(candidate.id);
            }
        }
        return related;
    }

    @NonNull
    String catalogJson() {
        return catalogState.toJson(profileProvider.currentProfile());
    }

    @NonNull
    String featureAvailabilityJson(@NonNull String featureId) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return "{}";
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        HookCatalog.Variant variant = feature.resolve(profile);
        HookScriptRepository.Status scriptStatus = HookScriptRepository.Status.INCOMPATIBLE;
        if (variant != null) {
            scriptStatus = scriptRepository.resolveVariant(feature, variant, profile).status;
        }
        HookCatalog.FeatureStatus status = catalogState.status(featureId);
        String runtimeState = status == null ? "READY" : status.state;
        String message = status == null ? "" : status.message;
        boolean desired = status != null && status.desiredEnabled;
        boolean prepared = scriptStatus == HookScriptRepository.Status.VERIFIED_FILE;
        return "{\"featureId\":\"" + escape(featureId)
                + "\",\"requestedEnabled\":" + desired
                + ",\"prepared\":" + prepared
                + ",\"availability\":\"" + scriptStatus.name()
                + "\",\"runtimeState\":\"" + escape(runtimeState)
                + "\",\"message\":\"" + escape(message) + "\"}";
    }

    @NonNull
    List<HookEngine.EnabledFeatureState> enabledFeatureStates() {
        List<HookEngine.EnabledFeatureState> enabledStates = new ArrayList<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        Map<String, HookCatalog.FeatureStatus> states = catalogState.stateSnapshot();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            HookCatalog.Variant variant = feature.resolve(profile);
            HookCatalog.FeatureStatus status = states.get(feature.id);
            if (variant == null || status == null || !status.desiredEnabled) continue;
            enabledStates.add(new HookEngine.EnabledFeatureState(
                    feature.title, status.state, status.message));
        }
        return enabledStates;
    }

    @NonNull
    String runtimeJson() {
        return "{\"profile\":" + profileProvider.currentProfile().toJson()
                + ",\"injectorReady\":" + injectorStateProvider.isReady() + "}";
    }

    private boolean isRuntimeDesired(@NonNull HookCatalog.Feature feature) {
        return featureStateResolver.isManagedDesired(feature);
    }

    static boolean shouldReconcileDynamicPlan(boolean desiredEnabled,
                                              boolean dynamicPlan,
                                              boolean hasTarget,
                                              boolean active) {
        return desiredEnabled && dynamicPlan && hasTarget && !active;
    }

    private static boolean sharesPlan(@NonNull HookCatalog.Variant left,
                                      @NonNull HookCatalog.Variant right) {
        for (HookCatalog.HookPlan leftPlan : left.allPlans()) {
            for (HookCatalog.HookPlan rightPlan : right.allPlans()) {
                if (leftPlan.scriptId.equals(rightPlan.scriptId)
                        && java.util.Arrays.equals(leftPlan.targetProcesses,
                        rightPlan.targetProcesses)) return true;
            }
        }
        return false;
    }

    @NonNull
    private static String escape(@NonNull String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}

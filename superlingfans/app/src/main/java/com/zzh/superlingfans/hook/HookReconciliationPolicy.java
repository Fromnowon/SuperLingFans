package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Set;

/** Pure decisions shared by Hook reconciliation entry points. */
final class HookReconciliationPolicy {
    private HookReconciliationPolicy() {
    }

    static boolean shouldRetry(@NonNull String state) {
        return "WAITING_TARGET".equals(state)
                || "STALE".equals(state)
                || "PENDING".equals(state)
                || "RUNNING_PARTIAL".equals(state)
                || "RETRYABLE_DOWNLOAD_FAILED".equals(state)
                || "FAILED".equals(state);
    }

    static boolean shouldReconcileWholeFeature(@NonNull String primaryPlanId,
                                               @NonNull Set<String> planIds) {
        return planIds.isEmpty() || planIds.contains(primaryPlanId);
    }

    static boolean shouldReconcileDynamicPlan(boolean desiredEnabled,
                                              boolean dynamicPlan,
                                              boolean hasTarget,
                                              boolean active) {
        return HookEngineReadModel.shouldReconcileDynamicPlan(
                desiredEnabled, dynamicPlan, hasTarget, active);
    }

    static boolean shouldAuthorizeInitialDynamicTarget(boolean dynamicPlan,
                                                       boolean hasTarget,
                                                       boolean storedValuePresent) {
        return HookPlanInspector.shouldAuthorizeInitialDynamicTarget(
                dynamicPlan, hasTarget, storedValuePresent);
    }

    @NonNull
    static HookCatalog.FeatureStatus initialFeatureStatus(
            @NonNull HookCatalog.Feature feature,
            boolean desired,
            @NonNull String desiredValue,
            boolean restoreAvailable) {
        return new HookCatalog.FeatureStatus(
                desired ? "CHECKING" : "DISABLED",
                desired ? "正在确认运行状态" : HookFeatureStateResolver.disabledMessage(feature),
                desired, desiredValue, "", false, restoreAvailable);
    }
}

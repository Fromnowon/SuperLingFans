package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.Collections;
import java.util.LinkedHashSet;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class HookReconciliationPolicyTest {
    @Test
    public void retriesOnlyUnifiedTransientStates() {
        for (String state : new String[]{"WAITING_TARGET", "STALE", "PENDING",
                "RUNNING_PARTIAL", "RETRYABLE_DOWNLOAD_FAILED", "FAILED"}) {
            assertTrue(state, HookReconciliationPolicy.shouldRetry(state));
        }
        for (String state : new String[]{"RUNNING", "QUARANTINED",
                "INCOMPATIBLE", "REAPPLY_REQUIRED", "VERIFICATION_FAILED"}) {
            assertFalse(state, HookReconciliationPolicy.shouldRetry(state));
        }
    }

    @Test
    public void primaryPlanOrEmptySelectionRequiresWholeFeatureReconciliation() {
        assertTrue(HookReconciliationPolicy.shouldReconcileWholeFeature(
                "plan.primary", Collections.emptySet()));
        assertTrue(HookReconciliationPolicy.shouldReconcileWholeFeature(
                "plan.primary", new LinkedHashSet<>(
                        java.util.Arrays.asList("plan.aux", "plan.primary"))));
        assertFalse(HookReconciliationPolicy.shouldReconcileWholeFeature(
                "plan.primary", Collections.singleton("plan.aux")));
    }

    @Test
    public void initialStateReflectsPersistedIntent() {
        HookCatalog.Feature feature = HookCatalog.find("floating_activityview_hook");
        HookCatalog.FeatureStatus disabled = HookReconciliationPolicy.initialFeatureStatus(
                feature, false, "activityview", false);
        HookCatalog.FeatureStatus enabled = HookReconciliationPolicy.initialFeatureStatus(
                feature, true, "activityview", false);

        assertEquals("DISABLED", disabled.state);
        assertEquals("已关闭", disabled.message);
        assertFalse(disabled.desiredEnabled);
        assertEquals("CHECKING", enabled.state);
        assertEquals("正在确认运行状态", enabled.message);
        assertTrue(enabled.desiredEnabled);
    }
}

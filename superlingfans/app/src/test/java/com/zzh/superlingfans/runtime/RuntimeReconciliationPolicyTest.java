package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class RuntimeReconciliationPolicyTest {
    @Test
    public void anyMissingDesiredPluginTriggersAutomaticPreparation() {
        assertTrue(RuntimeReconciliationPolicy.shouldPrepareMissingDesiredFeature(
                "SCRIPT_UNAVAILABLE"));
        assertFalse(RuntimeReconciliationPolicy.shouldPrepareMissingDesiredFeature("RUNNING"));
    }

    @Test
    public void onlyMissingOrTransientDownloadFailureAllowsManualPreparationRetry() {
        assertTrue(RuntimeReconciliationPolicy.isRetryablePreparationState(
                "SCRIPT_UNAVAILABLE"));
        assertTrue(RuntimeReconciliationPolicy.isRetryablePreparationState(
                "RETRYABLE_DOWNLOAD_FAILED"));
        assertFalse(RuntimeReconciliationPolicy.isRetryablePreparationState("QUARANTINED"));
        assertFalse(RuntimeReconciliationPolicy.isRetryablePreparationState("INCOMPATIBLE"));
    }

    @Test
    public void appliedRuntimeAndOutcomeClassificationRemainStable() {
        assertTrue(RuntimeReconciliationPolicy.isRuntimeApplied("RUNNING"));
        assertTrue(RuntimeReconciliationPolicy.isRuntimeApplied("READY"));
        assertFalse(RuntimeReconciliationPolicy.isRuntimeApplied("WAITING_TARGET"));
        assertEquals("注入完成",
                RuntimeReconciliationPolicy.reconciliationOutcome("RUNNING_PARTIAL"));
        assertEquals("等待目标",
                RuntimeReconciliationPolicy.reconciliationOutcome("PENDING"));
        assertEquals("注入失败",
                RuntimeReconciliationPolicy.reconciliationOutcome("FAILED"));
    }
}

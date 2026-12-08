package com.zzh.superlingfans.runtime;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public final class GuardianCyclePolicyTest {
    @Test
    public void usesSpecifiedBackoffAndKeepsRetryingAfterOneMinute() {
        assertEquals(0L, GuardianCyclePolicy.delayForAttempt(0));
        assertEquals(5_000L, GuardianCyclePolicy.delayForAttempt(1));
        assertEquals(15_000L, GuardianCyclePolicy.delayForAttempt(2));
        assertEquals(30_000L, GuardianCyclePolicy.delayForAttempt(3));
        assertEquals(60_000L, GuardianCyclePolicy.delayForAttempt(4));
        assertEquals(60_000L, GuardianCyclePolicy.delayForAttempt(20));
    }

    @Test
    public void keepsLowFrequencyHealthCheckWhenNoFeatureIsEnabled() {
        GuardianCyclePolicy policy = new GuardianCyclePolicy();

        GuardianCyclePolicy.Decision decision = policy.afterCheck(false, false);

        assertEquals(GuardianCyclePolicy.Action.HEALTH_CHECK_ONLY, decision.action);
        assertEquals(GuardianCyclePolicy.HEALTH_CHECK_INTERVAL_MILLIS, decision.delayMillis);
        assertEquals(0, policy.consecutiveConnectionFailures());
    }

    @Test
    public void resetsConnectionBackoffWhenVehicleServiceRecovers() {
        GuardianCyclePolicy policy = new GuardianCyclePolicy();

        assertEquals(5_000L, policy.afterCheck(true, false).delayMillis);
        assertEquals(15_000L, policy.afterCheck(true, false).delayMillis);
        GuardianCyclePolicy.Decision recovered = policy.afterCheck(true, true);

        assertEquals(GuardianCyclePolicy.Action.COLLECT_HEALTH_SNAPSHOT, recovered.action);
        assertEquals(GuardianCyclePolicy.HEALTH_CHECK_INTERVAL_MILLIS, recovered.delayMillis);
        assertEquals(0, policy.consecutiveConnectionFailures());
    }

    @Test
    public void keepsReconcilingWhenTargetProcessStartsLater() {
        GuardianCyclePolicy policy = new GuardianCyclePolicy();

        GuardianCyclePolicy.Decision first = policy.afterCheck(true, true);
        GuardianCyclePolicy.Decision later = policy.afterCheck(true, true);

        assertEquals(GuardianCyclePolicy.Action.COLLECT_HEALTH_SNAPSHOT, first.action);
        assertEquals(GuardianCyclePolicy.Action.COLLECT_HEALTH_SNAPSHOT, later.action);
        assertEquals(GuardianCyclePolicy.HEALTH_CHECK_INTERVAL_MILLIS, later.delayMillis);
    }
}

package com.zzh.superlingfans.startup;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class SuperLingFansBootGatePolicyTest {
    private static final String BOOT_A = "boot_id:11111111-2222-3333-4444-555555555555";
    private static final String BOOT_B = "boot_id:aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";

    @Test
    public void freshBootShowsCountdownBeforeLoading() {
        assertEquals(SuperLingFansBootGatePolicy.Decision.SHOW_COUNTDOWN,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, BOOT_A, "", ""));
        assertEquals(SuperLingFansBootGatePolicy.Decision.SHOW_COUNTDOWN,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_HU, BOOT_B, BOOT_A, ""));
        assertEquals(SuperLingFansBootGatePolicy.Decision.SHOW_COUNTDOWN,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansGuardianService.REASON_JOB_RECOVERY, BOOT_B, "", BOOT_A));
    }

    @Test
    public void handledBootProceedsImmediatelyWithoutSecondCountdown() {
        assertEquals(SuperLingFansBootGatePolicy.Decision.PROCEED_IMMEDIATELY,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_HU, BOOT_A, BOOT_A, ""));
        assertEquals(SuperLingFansBootGatePolicy.Decision.PROCEED_IMMEDIATELY,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansGuardianService.REASON_ALARM_RECOVERY, BOOT_A, BOOT_A, ""));
    }

    @Test
    public void abortedBootBlocksAllAutomaticStartPathsForCurrentBootOnly() {
        assertEquals(SuperLingFansBootGatePolicy.Decision.ABORTED_FOR_THIS_BOOT,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, BOOT_A, "", BOOT_A));
        assertEquals(SuperLingFansBootGatePolicy.Decision.ABORTED_FOR_THIS_BOOT,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansGuardianService.REASON_JOB_RECOVERY, BOOT_A, "", BOOT_A));
        assertEquals(SuperLingFansBootGatePolicy.Decision.ABORTED_FOR_THIS_BOOT,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansGuardianService.REASON_ALARM_RECOVERY, BOOT_A, "", BOOT_A));
        assertTrue(SuperLingFansBootGatePolicy.isAbortedForBoot(BOOT_A, BOOT_A));
        assertFalse(SuperLingFansBootGatePolicy.isAbortedForBoot(BOOT_B, BOOT_A));
    }

    @Test
    public void manualActivityOpenAndPackageReplaceOverrideBootAbort() {
        assertTrue(SuperLingFansBootGatePolicy.isManualOverrideReason(
                SuperLingFansGuardianService.REASON_ACTIVITY_OPEN));
        assertTrue(SuperLingFansBootGatePolicy.isManualOverrideReason(
                SuperLingFansGuardianService.REASON_FEATURE_CHANGE));
        assertTrue(SuperLingFansBootGatePolicy.isManualOverrideReason(
                SuperLingFansStartupPolicy.ACTION_MY_PACKAGE_REPLACED));
        assertFalse(SuperLingFansBootGatePolicy.isManualOverrideReason(
                SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED));

        assertEquals(SuperLingFansBootGatePolicy.Decision.PROCEED_IMMEDIATELY,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansGuardianService.REASON_ACTIVITY_OPEN, BOOT_A, "", BOOT_A));
        assertEquals(SuperLingFansBootGatePolicy.Decision.PROCEED_IMMEDIATELY,
                SuperLingFansBootGatePolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_MY_PACKAGE_REPLACED, BOOT_A, "", BOOT_A));
    }

    @Test
    public void remainingSecondsMapsCountdownRangeAccurately() {
        assertEquals(5, SuperLingFansBootGatePolicy.remainingSeconds(5_000L));
        assertEquals(5, SuperLingFansBootGatePolicy.remainingSeconds(4_001L));
        assertEquals(4, SuperLingFansBootGatePolicy.remainingSeconds(4_000L));
        assertEquals(1, SuperLingFansBootGatePolicy.remainingSeconds(1L));
        assertEquals(0, SuperLingFansBootGatePolicy.remainingSeconds(0L));
        assertEquals(0, SuperLingFansBootGatePolicy.remainingSeconds(-50L));
    }

    @Test
    public void waitsUntilBootCompletedAndBootAnimExitedBeforeShowingCountdown() {
        assertFalse(SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                SuperLingFansStartupPolicy.ACTION_LOCKED_BOOT_COMPLETED, "0", "0"));
        assertFalse(SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                SuperLingFansStartupPolicy.ACTION_LOCKED_BOOT_COMPLETED, "", ""));
        assertFalse(SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, "1", "0"));
        assertTrue(SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                SuperLingFansStartupPolicy.ACTION_LOCKED_BOOT_COMPLETED, "1", "1"));
        assertTrue(SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, "1", ""));
        assertTrue(SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, "", ""));
    }
}

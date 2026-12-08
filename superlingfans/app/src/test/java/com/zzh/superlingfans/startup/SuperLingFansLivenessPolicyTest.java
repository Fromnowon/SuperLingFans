package com.zzh.superlingfans.startup;

import org.junit.Test;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class SuperLingFansLivenessPolicyTest {
    @Test
    public void treatsMissingHeartbeatAsExpired() {
        assertTrue(SuperLingFansLivenessPolicy.isHeartbeatExpired(10_000L, 0L));
    }

    @Test
    public void expiresAtTheConfiguredTimeout() {
        long lastHeartbeat = 100_000L;
        assertFalse(SuperLingFansLivenessPolicy.isHeartbeatExpired(
                lastHeartbeat + SuperLingFansLivenessPolicy.HEARTBEAT_TIMEOUT_MILLIS - 1L,
                lastHeartbeat));
        assertTrue(SuperLingFansLivenessPolicy.isHeartbeatExpired(
                lastHeartbeat + SuperLingFansLivenessPolicy.HEARTBEAT_TIMEOUT_MILLIS,
                lastHeartbeat));
    }

    @Test
    public void doesNotExpireWhenTheClockHasNotAdvanced() {
        assertFalse(SuperLingFansLivenessPolicy.isHeartbeatExpired(100L, 200L));
    }

    @Test
    public void jobAndAlarmSkipRecoveryDuringExpectedShutdown() {
        assertFalse(SuperLingFansLivenessPolicy.shouldAttemptRecovery(true, 20_000L, 1L));
        assertTrue(SuperLingFansLivenessPolicy.shouldAttemptRecovery(false, 20_000L, 1L));
    }

    @Test
    public void doesNotSubmitASecondPendingRecoveryJob() {
        assertTrue(SuperLingFansLivenessPolicy.shouldSubmitRecoveryJob(false));
        assertFalse(SuperLingFansLivenessPolicy.shouldSubmitRecoveryJob(true));
    }
}

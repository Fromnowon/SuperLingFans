package com.zzh.superlingfans.startup;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public final class SuperLingFansStartupPolicyTest {
    @Test
    public void selectsOnlyConfiguredStartupAndShutdownActions() {
        assertEquals(SuperLingFansStartupPolicy.Dispatch.START_GUARDIAN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, true));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.START_GUARDIAN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_HU, true));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.START_GUARDIAN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_MY_PACKAGE_REPLACED, true));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.RECORD_EXPECTED_SHUTDOWN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_SHUTDOWN_HU, true));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.IGNORE,
                SuperLingFansStartupPolicy.resolve("com.example.UNRELATED", true));
    }

    @Test
    public void startsDirectBootServiceBeforeUserUnlock() {
        assertEquals(SuperLingFansStartupPolicy.Dispatch.START_GUARDIAN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_LOCKED_BOOT_COMPLETED, false));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.WAIT_FOR_USER_UNLOCK,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_BOOT_COMPLETED, false));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.START_GUARDIAN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_USER_UNLOCKED, true));
    }

    @Test
    public void startsGuardianWhenLockedBootBroadcastArrivesAfterUnlock() {
        assertEquals(SuperLingFansStartupPolicy.Dispatch.START_GUARDIAN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_LOCKED_BOOT_COMPLETED, true));
    }

    @Test
    public void keepsShutdownActionsAsRecordsWithoutStopDispatch() {
        assertEquals(SuperLingFansStartupPolicy.Dispatch.RECORD_EXPECTED_SHUTDOWN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_SHUTDOWN, true));
        assertEquals(SuperLingFansStartupPolicy.Dispatch.RECORD_EXPECTED_SHUTDOWN,
                SuperLingFansStartupPolicy.resolve(
                        SuperLingFansStartupPolicy.ACTION_SHUTDOWN_IPO, true));
    }
}

package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class HookEngineProfileCoordinatorTest {
    @Test
    public void reusesOnlyFullyPreparedKnownRuntime() {
        VehicleProfileResolver.Profile huaqin =
                VehicleProfileResolver.Profile.releaseContract("HUAQIN", "", "", 33);
        VehicleProfileResolver.Profile unknown =
                VehicleProfileResolver.Profile.releaseContract("UNKNOWN", "", "", 28);

        assertTrue(HookEngineProfileCoordinator.canReusePreparedRuntime(
                huaqin, "/data/local/tmp/lingfans-inject", "confirmed-boot"));
        assertFalse(HookEngineProfileCoordinator.canReusePreparedRuntime(
                huaqin, "", "confirmed-boot"));
        assertFalse(HookEngineProfileCoordinator.canReusePreparedRuntime(
                huaqin, "/data/local/tmp/lingfans-inject", ""));
        assertFalse(HookEngineProfileCoordinator.canReusePreparedRuntime(
                unknown, "/data/local/tmp/lingfans-inject", "confirmed-boot"));
    }
}

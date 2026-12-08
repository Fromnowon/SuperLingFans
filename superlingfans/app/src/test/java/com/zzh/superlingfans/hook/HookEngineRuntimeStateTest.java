package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertSame;

public final class HookEngineRuntimeStateTest {
    @Test
    public void storesOnlyThreadVisibleRuntimeValues() {
        VehicleProfileResolver.Profile initial =
                VehicleProfileResolver.Profile.releaseContract("F510S", "V4.02.63", "263", 28);
        VehicleProfileResolver.Profile huaqin =
                VehicleProfileResolver.Profile.releaseContract("HUAQIN", "", "", 33);
        HookEngineRuntimeState state = new HookEngineRuntimeState(initial);

        assertSame(initial, state.profile());
        assertEquals("", state.injectorExecutable());
        assertEquals("", state.confirmedBootId());

        state.setProfile(huaqin);
        state.setInjectorExecutable("/data/local/tmp/lingfans-inject");
        state.setConfirmedBootId("boot-1");

        assertSame(huaqin, state.profile());
        assertEquals("/data/local/tmp/lingfans-inject", state.injectorExecutable());
        assertEquals("boot-1", state.confirmedBootId());
    }
}

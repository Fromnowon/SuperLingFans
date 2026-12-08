package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public final class HookSystemUiPlansTest {
    @Test
    public void eq100HomeReworkPlansUseRuntimePropertyNamesWrittenByAgents() {
        assertHomeProps(HookSystemUiPlans.HOME_REWORK_EQ100,
                "debug.lf.systemui_home_eq100");
        assertHomeProps(HookSystemUiPlans.HOME_REWORK_EQ100L,
                "debug.lf.systemui_home_eq100l");
    }

    private static void assertHomeProps(HookCatalog.HookPlan plan, String prefix) {
        assertEquals(prefix + "_state", plan.stateProp);
        assertEquals(prefix + "_pid", plan.pidProp);
        assertEquals(prefix + "_version", plan.versionProp);
        assertEquals(prefix + "_mode", plan.modeProp);
        assertEquals(prefix + "_enabled", plan.enabledProp);
    }
}

package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public final class HookApplicationPlansTest {
    @Test
    public void eq100PlansUseRuntimePropertyNamesWrittenByAgents() {
        assertPrimaryProps(HookApplicationPlans.FLOATING_ACTIVITY_VIEW_EQ100_PRIMARY);
        assertPermissionProps(HookApplicationPlans.FLOATING_ACTIVITY_VIEW_EQ100_PERMISSION);
        assertHostProps(HookApplicationPlans.FLOATING_ACTIVITY_VIEW_EQ100_HOST);

        assertPrimaryProps(HookApplicationPlans.FLOATING_ACTIVITY_VIEW_EQ100L_PRIMARY);
        assertPermissionProps(HookApplicationPlans.FLOATING_ACTIVITY_VIEW_EQ100L_PERMISSION);
        assertHostProps(HookApplicationPlans.FLOATING_ACTIVITY_VIEW_EQ100L_HOST);
    }

    private static void assertPrimaryProps(HookCatalog.HookPlan plan) {
        assertEquals("debug.lf.av_hook_state", plan.stateProp);
        assertEquals("debug.lf.av_hook_pid", plan.pidProp);
        assertEquals("debug.lf.av_hook_version", plan.versionProp);
        assertEquals("debug.lf.av_hook_profile", plan.profileProp);
        assertEquals("debug.lf.av_hook_methods", plan.methodsProp);
        assertEquals("debug.lf.floating_av_enabled", plan.enabledProp);
    }

    private static void assertPermissionProps(HookCatalog.HookPlan plan) {
        assertEquals("debug.lf.floating_av_permission_state", plan.stateProp);
        assertEquals("debug.lf.floating_av_permission_pid", plan.pidProp);
        assertEquals("debug.lf.floating_av_permission_version", plan.versionProp);
        assertEquals("debug.lf.floating_av_permission_profile", plan.profileProp);
        assertEquals("debug.lf.floating_av_permission_methods", plan.methodsProp);
        assertEquals("debug.lf.floating_av_enabled", plan.enabledProp);
    }

    private static void assertHostProps(HookCatalog.HookPlan plan) {
        assertEquals("debug.lf.floating_av_state", plan.stateProp);
        assertEquals("debug.lf.floating_av_pid", plan.pidProp);
        assertEquals("debug.lf.floating_av_version", plan.versionProp);
        assertEquals("debug.lf.floating_av_profile", plan.profileProp);
    }
}

package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class HookFeatureMutationPolicyTest {
    @Test
    public void authorizesOnlyFirstTransitionToEnabledIntent() {
        assertTrue(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(false, true));
        assertFalse(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(true, true));
        assertFalse(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(true, false));
        assertFalse(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(false, false));
    }

    @Test
    public void topbarFirstEnableUsesInitialValueOnlyWhenUnconfigured() {
        assertEquals("initial", HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_topbar_config_hook", "off", "initial"));
        assertEquals("saved", HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_topbar_config_hook", "saved", "initial"));
        assertEquals("off", HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_sidebar_config_hook", "off", "initial"));
    }

    @Test
    public void hotEnableCommandDeduplicatesSharedProperty() {
        HookCatalog.Variant variant = HookCatalog.find("wifi_latency_fix_hook")
                .resolve(VehicleProfileResolver.Profile.releaseContract(
                        "F510S", "V4.02.63", "263", 28));
        assertEquals("setprop 'debug.lf.wifi_latency_fix_enabled' '1'; ",
                HookFeatureMutationPolicy.hotEnableCommand(variant));
    }
}

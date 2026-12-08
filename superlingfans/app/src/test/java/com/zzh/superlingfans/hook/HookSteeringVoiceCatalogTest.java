package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class HookSteeringVoiceCatalogTest {
    @Test
    public void starKeyAndSteeringOnlyExposeVerifiedVehicleVariants() {
        HookCatalog.Feature starKey = HookCatalog.find("home_button_hook");
        HookCatalog.Feature steering = HookCatalog.find("steering_key_hook");
        assertNotNull(starKey);
        assertNotNull(steering);

        assertEquals("home_button_f510s_hook",
                starKey.resolve(profile("F510S", 28, "", "")).primaryPlan.scriptId);
        HookCatalog.HookPlan f410sStarKey = starKey.resolve(
                profile("F410S", 28, "", "")).primaryPlan;
        assertEquals("home_button_f410s_hook", f410sStarKey.scriptId);
        assertEquals("F410S", f410sStarKey.expectedProfile);
        assertEquals("home_button_f510c_hook",
                starKey.resolve(profile("F510C", 28, "", "")).primaryPlan.scriptId);
        assertEquals("home_button_huaqin_hook",
                starKey.resolve(profile("ignored", 33, "", "")).primaryPlan.scriptId);

        HookCatalog.Variant f510s = steering.resolve(profile("F510S", 28, "", ""));
        assertNotNull(f510s);
        assertEquals("steering_key_f510s_hook", f510s.primaryPlan.scriptId);
        assertEquals("system_server", f510s.primaryPlan.targetProcesses[0]);
        HookCatalog.Variant f510c = steering.resolve(profile("F510C", 28, "", ""));
        assertNotNull(f510c);
        assertEquals("steering_key_f510c_hook", f510c.primaryPlan.scriptId);
        assertEquals("F510C", f510c.primaryPlan.expectedProfile);
        assertEquals("system_server", f510c.primaryPlan.targetProcesses[0]);
        HookCatalog.Variant f410s = steering.resolve(profile("F410S", 28, "", ""));
        assertNotNull(f410s);
        assertEquals("steering_key_f410s_hook", f410s.primaryPlan.scriptId);
        assertEquals("F410S", f410s.primaryPlan.expectedProfile);
        assertEquals("system_server", f410s.primaryPlan.targetProcesses[0]);
        HookCatalog.Variant huaqin = steering.resolve(profile("ignored", 33, "", ""));
        assertNotNull(huaqin);
        assertEquals("steering_wheel_hardkey_hook", huaqin.primaryPlan.scriptId);
        assertEquals("runtime.steering_hook.c6369dd67be3b3b",
                huaqin.primaryPlan.runtimeContractId);
        assertEquals("steering_voice_key_carinput_hook", huaqin.auxiliaryPlans.get(0).scriptId);
        assertEquals("runtime.steering_voice_hook.2661193882d9158b",
                huaqin.auxiliaryPlans.get(0).runtimeContractId);
        assertTrue(huaqin.auxiliaryPlans.get(0).optional);
        HookCatalog.Variant eq100 = steering.resolve(profile("EQ100", 28, "", ""));
        assertNotNull(eq100);
        assertEquals("steering_key_eq100_hook", eq100.primaryPlan.scriptId);
        assertEquals("EQ100", eq100.primaryPlan.expectedProfile);
        HookCatalog.Variant eq100l = steering.resolve(profile("EQ100L", 28, "", ""));
        assertNotNull(eq100l);
        assertEquals("steering_key_eq100l_hook", eq100l.primaryPlan.scriptId);
        assertEquals("EQ100L", eq100l.primaryPlan.expectedProfile);
        HookCatalog.Variant bingo = steering.resolve(profile("BINGO_SERIES", 28, "", ""));
        assertNotNull(bingo);
        assertEquals("steering_key_bingo_hook", bingo.primaryPlan.scriptId);
        assertEquals("BINGO_SERIES", bingo.primaryPlan.expectedProfile);
        HookCatalog.Variant e260s = steering.resolve(profile("E260S", 28, "", ""));
        assertNotNull(e260s);
        assertEquals("steering_key_e260s_hook", e260s.primaryPlan.scriptId);
        assertEquals("E260S", e260s.primaryPlan.expectedProfile);
        assertNull(steering.resolve(profile("unknown", 28, "", "")));
    }

    @Test
    public void voiceNavigationKeepsF510sF510cAndHuaqinStateNamespaces() {
        HookCatalog.Feature feature = HookCatalog.find("voice_navi_redirect_hook");
        assertNotNull(feature);

        HookCatalog.HookPlan f510s = feature.resolve(
                profile("F510S", 28, "", "")).primaryPlan;
        assertEquals("voice_navi_redirect_f510s_hook", f510s.scriptId);
        assertEquals("debug.lf.voice_navi_state", f510s.stateProp);
        assertEquals(1, f510s.targetProcesses.length);
        assertEquals("com.sgmw.voice_engine", f510s.targetProcesses[0]);
        assertObservesAmap(f510s);

        HookCatalog.HookPlan f410s = feature.resolve(
                profile("F410S", 28, "", "")).primaryPlan;
        assertEquals("voice_navi_redirect_f410s_hook", f410s.scriptId);
        assertEquals("debug.lf.voice_navi_f410s_state", f410s.stateProp);
        assertEquals(1, f410s.targetProcesses.length);
        assertEquals("com.sgmw.voice_engine", f410s.targetProcesses[0]);
        assertObservesAmap(f410s);

        HookCatalog.HookPlan f510c = feature.resolve(
                profile("F510C", 28, "", "")).primaryPlan;
        assertEquals("voice_navi_redirect_f510c_hook", f510c.scriptId);
        assertEquals("debug.lf.voice_navi_f510c_state", f510c.stateProp);
        assertEquals(1, f510c.targetProcesses.length);
        assertEquals("com.desay_svautomotive.voice_engine", f510c.targetProcesses[0]);
        assertObservesAmap(f510c);

        HookCatalog.HookPlan eq100 = feature.resolve(
                profile("EQ100", 28, "", "")).primaryPlan;
        assertEquals("voice_navi_redirect_eq100_hook", eq100.scriptId);
        assertEquals(1, eq100.targetProcesses.length);
        assertEquals("com.desay_svautomotive.voice_engine", eq100.targetProcesses[0]);
        assertObservesAmap(eq100);

        HookCatalog.HookPlan eq100l = feature.resolve(
                profile("EQ100L", 28, "", "")).primaryPlan;
        assertEquals("voice_navi_redirect_eq100l_hook", eq100l.scriptId);
        assertEquals(1, eq100l.targetProcesses.length);
        assertEquals("com.desay_svautomotive.voice_engine", eq100l.targetProcesses[0]);
        assertObservesAmap(eq100l);

        HookCatalog.HookPlan huaqin = feature.resolve(
                profile("ignored", 33, "", "")).primaryPlan;
        assertEquals("voice_navi_redirect_huaqin_hook", huaqin.scriptId);
        assertEquals("debug.lf.voice_navi_huaqin_state", huaqin.stateProp);
        assertEquals(1, huaqin.targetProcesses.length);
        assertEquals("com.sgmw.voice_engine", huaqin.targetProcesses[0]);
        assertObservesAmap(huaqin);
        assertFalse(f510s.scriptId.equals(f510c.scriptId));
        assertFalse(f510s.scriptId.equals(f410s.scriptId));
        assertFalse(f510c.scriptId.equals(huaqin.scriptId));
    }

    @Test
    public void xiaolingVisibilityAndSuppressionKeepModelIsolation() {
        HookCatalog.Feature tips = HookCatalog.find("lyra_tips_hook");
        HookCatalog.Feature suppress = HookCatalog.find("lyra_suppress_hook");
        assertNotNull(tips);
        assertNotNull(suppress);

        assertEquals("lyra_tips_huaqin_hook",
                tips.resolve(profile("ignored", 33, "", "")).primaryPlan.scriptId);
        assertEquals("lyra_tips_f510c_hook",
                tips.resolve(profile("F510C", 28, "", "")).primaryPlan.scriptId);
        assertEquals("lyra_tips_eq100_hook",
                tips.resolve(profile("EQ100", 28, "", "")).primaryPlan.scriptId);
        assertEquals("lyra_tips_legacy_f510s_hook",
                tips.resolve(profile("F510S", 28, "V4.1.39", "")).primaryPlan.scriptId);
        assertEquals("lyra_tips_f510s_hook",
                tips.resolve(profile("F510S", 28, "V4.02.63", "")).primaryPlan.scriptId);

        HookCatalog.HookPlan f510sSuppress = suppress.resolve(
                profile("F510S", 28, "", "")).primaryPlan;
        assertEquals("lyra_suppress_f510s_hook", f510sSuppress.scriptId);
        assertTrue(f510sSuppress.healthyStates.contains("suppressed_after_background"));
        HookCatalog.HookPlan f410sSuppress = suppress.resolve(
                profile("F410S", 28, "", "")).primaryPlan;
        assertEquals("lyra_suppress_f410s_hook", f410sSuppress.scriptId);
        assertEquals("F410S", f410sSuppress.expectedProfile);
        assertEquals("f410s", f410sSuppress.expectedMode);
        assertEquals("lyra_suppress_f510c_hook",
                suppress.resolve(profile("F510C", 28, "", "")).primaryPlan.scriptId);
    }

    @Test
    public void thirdPartyAppControlCoversHuaqinWithIsolatedNamespace() {
        HookCatalog.Feature feature = HookCatalog.find("voice_third_party_app_hook");
        assertNotNull(feature);

        HookCatalog.HookPlan huaqin = feature.resolve(
                profile("ignored", 33, "", "")).primaryPlan;
        assertEquals("voice_third_party_app_launch_huaqin_hook", huaqin.scriptId);
        assertEquals("debug.lf.voice_app_huaqin_hook_state", huaqin.stateProp);
        assertEquals(1, huaqin.targetProcesses.length);
        assertEquals("com.sgmw.voice_engine", huaqin.targetProcesses[0]);

        HookCatalog.HookPlan f510s = feature.resolve(
                profile("F510S", 28, "", "")).primaryPlan;
        assertEquals("voice_third_party_app_launch_f510s_hook", f510s.scriptId);
        assertFalse(f510s.scriptId.equals(huaqin.scriptId));
        assertFalse(f510s.stateProp.equals(huaqin.stateProp));
    }

    private static VehicleProfileResolver.Profile profile(String model,
                                                           int sdk,
                                                           String display,
                                                           String systemCode) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            if ("getprop ro.build.display.id".equals(command)) return display;
            if ("getprop ro.software.code".equals(command)) return systemCode;
            return "";
        }).resolve();
    }

    private static void assertObservesAmap(HookCatalog.HookPlan plan) {
        assertEquals(1, plan.observedProcesses.length);
        assertEquals("com.autonavi.amapauto", plan.observedProcesses[0]);
    }
}

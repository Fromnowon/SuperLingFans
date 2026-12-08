package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class HookSystemUiCatalogTest {
    @Test
    public void fullscreenGestureUsesOneDefaultAndIndependentVehiclePlans() {
        HookCatalog.Feature feature = HookCatalog.find("fullscreen_gesture_hook");
        assertNotNull(feature);

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28, ""));
        HookCatalog.Variant f410s = feature.resolve(profile("F410S", 28, ""));
        HookCatalog.Variant f510c = feature.resolve(profile("F510C", 28, ""));
        HookCatalog.Variant eq100 = feature.resolve(profile("EQ100", 28, ""));
        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, ""));
        assertNotNull(f510s);
        assertNotNull(f410s);
        assertNotNull(f510c);
        assertNotNull(eq100);
        assertNotNull(huaqin);
        assertEquals("system_server_fullscreen_gesture_f510s_hook",
                f510s.primaryPlan.scriptId);
        assertEquals("system_server_fullscreen_gesture_f410s_hook",
                f410s.primaryPlan.scriptId);
        assertEquals("F410S", f410s.primaryPlan.expectedProfile);
        assertEquals("system_server_fullscreen_gesture_f510c_hook",
                f510c.primaryPlan.scriptId);
        assertEquals("system_server_fullscreen_gesture_eq100_hook",
                eq100.primaryPlan.scriptId);
        assertEquals("debug.lf.fullscreen_gesture_enabled",
                eq100.primaryPlan.enabledProp);
        assertEquals("debug.lf.fullscreen_gesture_config_hash",
                eq100.primaryPlan.runtimeConfigHashProp);
        assertEquals("systemui_fullscreen_gesture_huaqin_hook",
                huaqin.primaryPlan.scriptId);
        assertEquals(HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART,
                f510s.lifecycleScope());
        assertEquals(HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART,
                f510c.lifecycleScope());
        assertEquals(HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART,
                huaqin.lifecycleScope());
        assertEquals(HookSystemUiVariants.FULLSCREEN_GESTURE_DEFAULT, f510s.initialValue);
        assertEquals(f510s.initialValue, f510c.initialValue);
        assertEquals(f510s.initialValue, huaqin.initialValue);
        assertTrue(f510s.initialValue.contains("\"schemaVersion\":2"));
        assertTrue(f510s.initialValue.contains("\"5_right\":{\"type\":\"none\"}"));
        assertEquals(3, huaqin.options.size());
        assertTrue(f510s.auxiliaryPlans.isEmpty());
        assertEquals(1, huaqin.auxiliaryPlans.size());
        assertEquals("system_server_fullscreen_gesture_huaqin_action_hook",
                huaqin.auxiliaryPlans.get(0).scriptId);
    }

    @Test
    public void sidebarKeepsVehicleDefaultsOptionsAndHuaqinActionPlan() {
        HookCatalog.Feature feature = HookCatalog.find("systemui_sidebar_config_hook");
        assertNotNull(feature);

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28, ""));
        assertNotNull(f510s);
        assertEquals("sidebar_config_f510s", f510s.behaviorKey);
        assertEquals(F510sSidebarFeatureBehavior.DEFAULT_CONFIG, f510s.initialValue);
        assertEquals("systemui_sidebar_f510s_hook", f510s.primaryPlan.scriptId);
        assertEquals(7, f510s.options.size());

        HookCatalog.Variant f410s = feature.resolve(profile("F410S", 28, ""));
        assertNotNull(f410s);
        assertEquals("sidebar_config_f410s", f410s.behaviorKey);
        assertEquals(F410sSidebarFeatureBehavior.DEFAULT_CONFIG, f410s.initialValue);
        assertEquals("systemui_sidebar_f410s_hook", f410s.primaryPlan.scriptId);
        assertEquals("F410S", f410s.primaryPlan.expectedProfile);
        assertEquals(7, f410s.options.size());

        HookCatalog.Variant f510c = feature.resolve(profile("F510C", 28, ""));
        assertNotNull(f510c);
        assertEquals("sidebar_config_f510c", f510c.behaviorKey);
        assertEquals(F510cSidebarFeatureBehavior.DEFAULT_CONFIG, f510c.initialValue);
        assertEquals("systemui_sidebar_f510c_hook", f510c.primaryPlan.scriptId);
        assertEquals(8, f510c.options.size());

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, ""));
        assertNotNull(huaqin);
        assertEquals("sidebar_config", huaqin.behaviorKey);
        assertEquals(SidebarFeatureBehavior.DEFAULT_CONFIG, huaqin.initialValue);
        assertEquals("systemui_sidebar_huaqin_hook", huaqin.primaryPlan.scriptId);
        assertEquals(13, huaqin.options.size());
        assertEquals(1, huaqin.auxiliaryPlans.size());
        assertEquals("launcher_sidebar_vehicle_action_huaqin_hook",
                huaqin.auxiliaryPlans.get(0).scriptId);
        assertFalse(huaqin.auxiliaryPlans.get(0).optional);
        assertTrue(hasOption(huaqin.options, "item:vehicle:fog_lamp"));

        HookCatalog.Variant eq100 = feature.resolve(profile("EQ100", 28, ""));
        assertNotNull(eq100);
        assertEquals("sidebar_config_f510c", eq100.behaviorKey);
        assertEquals("systemui_sidebar_eq100_hook", eq100.primaryPlan.scriptId);
        assertEquals("sidebar_config_eq100", eq100.primaryPlan.expectedMode);
        assertEquals("debug.lf.systemui_sidebar_enabled",
                eq100.primaryPlan.enabledProp);
        assertEquals("debug.lf.systemui_sidebar_config_hash",
                eq100.primaryPlan.runtimeConfigHashProp);
        assertEquals(8, eq100.options.size());
        assertTrue(hasOption(eq100.options, "item:dock_navigation"));
    }

    @Test
    public void topbarKeepsVehicleProfilesAndResolvedOptionSets() {
        HookCatalog.Feature feature = HookCatalog.find("systemui_topbar_config_hook");
        assertNotNull(feature);

        HookCatalog.Variant f510c = feature.resolve(profile("F510C", 28, ""));
        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28, ""));
        HookCatalog.Variant f410s = feature.resolve(profile("F410S", 28, ""));
        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, ""));
        assertNotNull(f510c);
        assertNotNull(f510s);
        assertNotNull(f410s);
        assertNotNull(huaqin);
        assertEquals("systemui_topbar_f510c_hook", f510c.primaryPlan.scriptId);
        assertEquals("systemui_topbar_f510s_hook", f510s.primaryPlan.scriptId);
        assertEquals("systemui_topbar_f410s_hook", f410s.primaryPlan.scriptId);
        assertEquals("systemui_topbar_f511s_hook", huaqin.primaryPlan.scriptId);
        assertEquals("F510C", f510c.primaryPlan.expectedProfile);
        assertEquals("f510s", f510s.primaryPlan.expectedProfile);
        assertEquals("f410s", f410s.primaryPlan.expectedProfile);
        assertEquals("HUAQIN", huaqin.primaryPlan.expectedProfile);
        assertEquals(7, f510c.options.size());
        assertEquals(18, f510s.options.size());
        assertEquals(18, f410s.options.size());
        assertEquals(20, huaqin.options.size());
        assertFalse(f510s.initialValue.contains("hide_traffic"));
        assertFalse(huaqin.initialValue.contains("hide_traffic"));
        assertTrue(hasOption(huaqin.options, "hide_traffic"));
        assertTrue(hasOption(huaqin.options, "metric_date_weekday"));
    }

    @Test
    public void popupSignalMusicAndNavbarKeepVehicleBoundaries() {
        HookCatalog.Feature charge = HookCatalog.find("systemui_charge_popup_block_hook");
        HookCatalog.Feature signal = HookCatalog.find("systemui_traffic_signal_f511s_hook");
        HookCatalog.Feature music = HookCatalog.find("systemui_third_party_music_hook");
        HookCatalog.Feature navbar = HookCatalog.find("systemui_navbar_white_hook");
        HookCatalog.Feature leftSidebar = HookCatalog.find("systemui_left_sidebar_remove_hook");
        assertNotNull(charge);
        assertNotNull(signal);
        assertNotNull(music);
        assertNotNull(navbar);
        assertNotNull(leftSidebar);

        assertEquals("systemui_charge_popup_block_f510s_hook",
                charge.resolve(profile("F510S", 28, "V4.02.63")).primaryPlan.scriptId);
        assertNull(charge.resolve(profile("F510S", 28, "V4.1.39")));
        assertEquals("systemui_charge_popup_block_huaqin_hook",
                charge.resolve(profile("ignored", 33, "")).primaryPlan.scriptId);

        HookCatalog.HookPlan signalPlan = signal.resolve(
                profile("ignored", 33, "")).primaryPlan;
        assertEquals("systemui_traffic_signal_f511s_hook", signalPlan.scriptId);
        assertEquals("f511s_a13", signalPlan.expectedMode);
        assertNull(signal.resolve(profile("F510S", 28, "V4.02.63")));

        assertEquals("systemui_third_party_music_f510s_hook",
                music.resolve(profile("F510S", 28, "")).primaryPlan.scriptId);
        assertEquals("systemui_third_party_music_f410s_hook",
                music.resolve(profile("F410S", 28, "")).primaryPlan.scriptId);
        assertEquals("systemui_third_party_music_huaqin_hook",
                music.resolve(profile("ignored", 33, "")).primaryPlan.scriptId);

        HookCatalog.Variant f510sNavbar = navbar.resolve(profile("F510S", 28, ""));
        HookCatalog.Variant f410sNavbar = navbar.resolve(profile("F410S", 28, ""));
        HookCatalog.Variant huaqinNavbar = navbar.resolve(profile("ignored", 33, ""));
        assertNotNull(f510sNavbar);
        assertNotNull(f410sNavbar);
        assertNotNull(huaqinNavbar);
        assertEquals("toggle", f510sNavbar.controlType);
        assertEquals("standard_toggle", f510sNavbar.behaviorKey);
        assertEquals("false", f510sNavbar.defaultValue);
        assertNull(f510sNavbar.initialValue);
        assertEquals("systemui_navbar_white_f410s_hook",
                f410sNavbar.primaryPlan.scriptId);
        assertEquals("F410S", f410sNavbar.primaryPlan.expectedProfile);
        assertEquals("systemui_left_sidebar_remove_f410s_hook",
                leftSidebar.resolve(profile("F410S", 28, "")).primaryPlan.scriptId);
        assertEquals("systemui_navbar_white_huaqin_hook",
                huaqinNavbar.primaryPlan.scriptId);
        assertFalse(huaqinNavbar.primaryPlan.hasRuntimeConfigUpdate());
    }

    private static boolean hasOption(List<HookCatalog.Option> options, String value) {
        for (HookCatalog.Option option : options) {
            if (value.equals(option.value)) return true;
        }
        return false;
    }

    private static VehicleProfileResolver.Profile profile(String model,
                                                           int sdk,
                                                           String display) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            if ("getprop ro.build.display.id".equals(command)) return display;
            return "";
        }).resolve();
    }
}

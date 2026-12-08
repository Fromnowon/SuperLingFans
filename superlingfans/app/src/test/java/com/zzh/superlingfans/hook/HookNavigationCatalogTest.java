package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class HookNavigationCatalogTest {
    @Test
    public void originalMapFullscreenKeepsVehicleTargetsAndInstalledMarker() {
        HookCatalog.Feature feature = HookCatalog.find("sgmw_navi_fullscreen_hook");
        assertNotNull(feature);

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28));
        assertNotNull(f510s);
        assertEquals("com.sgmw.psmap", f510s.primaryPlan.targetProcesses[0]);
        assertArrayEquals(new String[]{"java_available", "hook_setMapLeftTop_installed"},
                f510s.primaryPlan.requiredOutputTokens);

        HookCatalog.Variant f410s = feature.resolve(profile("F410S", 28));
        assertNotNull(f410s);
        assertEquals("sgmw_navi_fullscreen_f410s_hook", f410s.primaryPlan.scriptId);
        assertEquals("F410S", f410s.primaryPlan.expectedProfile);
        assertEquals("com.sgmw.psmap", f410s.primaryPlan.targetProcesses[0]);
        assertArrayEquals(new String[]{"java_available", "hook_setMapLeftTop_installed",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S"},
                f410s.primaryPlan.requiredOutputTokens);

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33));
        assertNotNull(huaqin);
        assertEquals("com.sgmw.navi", huaqin.primaryPlan.targetProcesses[0]);
        assertArrayEquals(new String[]{"java_available", "hook_setMapLeftTop_installed"},
                huaqin.primaryPlan.requiredOutputTokens);
        assertNull(feature.resolve(profile("F510C", 28)));
    }

    @Test
    public void originalMapOptimizationIsHuaqinOnlyAndRuntimeConfigurable() {
        HookCatalog.Feature feature = HookCatalog.find("sgmw_navi_optimization_hook");
        assertNotNull(feature);
        assertNull(feature.resolve(profile("F510S", 28)));
        assertNull(feature.resolve(profile("EQ100", 28)));

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33));
        assertNotNull(huaqin);
        assertEquals("sgmw_navi_optimization_huaqin_hook", huaqin.primaryPlan.scriptId);
        assertEquals("com.zzh.superlingfans.action.SGMW_NAVI_OPTIMIZATION_CONFIG_CHANGED",
                huaqin.primaryPlan.runtimeConfigAction);
        assertEquals("com.sgmw.navi", huaqin.primaryPlan.runtimeConfigTargetPackage);
        assertEquals("debug.lf.sgmw_navi_opt_config_hash",
                huaqin.primaryPlan.runtimeConfigHashProp);
        assertEquals("LINGFANS_SGMW_NAVI_OPT", huaqin.primaryPlan.diagnosticTag);
    }

    @Test
    public void amapImmersiveKeepsThreeIndependentGeometryContracts() {
        HookCatalog.Feature feature = HookCatalog.find("amapauto_immersive_hook");
        assertNotNull(feature);

        HookCatalog.HookPlan f510s = feature.resolve(profile("F510S", 28)).primaryPlan;
        assertEquals("amapauto_immersive_f510s_hook", f510s.scriptId);
        assertEquals("F510S", f510s.expectedProfile);
        assertArrayEquals(new String[]{"java_available android=9",
                        "cross_hooks_installed inset=88,80", "main_looper_callback_enter",
                        "edge_overlays_ready", "top_gradient=80 left_fill=88",
                        "ui=android.view.SurfaceView raised=true",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510S"},
                f510s.requiredOutputTokens);

        HookCatalog.HookPlan f510c = feature.resolve(profile("F510C", 28)).primaryPlan;
        assertEquals("amapauto_immersive_f510c_hook", f510c.scriptId);
        assertEquals("F510C", f510c.expectedProfile);
        assertArrayEquals(new String[]{"java_available android=9",
                        "cross_hooks_installed inset=88,96", "main_looper_callback_enter",
                        "top_gradient_ready mode=", "system_bars mode=",
                        "immersive_applied geometry=1920x1080:88,96,0,102",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510C"},
                f510c.requiredOutputTokens);

        HookCatalog.HookPlan eq100 = feature.resolve(profile("EQ100", 28)).primaryPlan;
        assertEquals("amapauto_immersive_eq100_hook", eq100.scriptId);
        assertEquals("EQ100", eq100.expectedProfile);
        assertArrayEquals(new String[]{"java_available android=9",
                        "cross_hooks_installed inset=88,96", "main_looper_callback_enter",
                        "top_gradient_ready mode=", "system_bars mode=",
                        "immersive_applied geometry=1920x1080:88,96,0,102",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100"},
                eq100.requiredOutputTokens);

        HookCatalog.HookPlan eq100l = feature.resolve(profile("EQ100L", 28)).primaryPlan;
        assertEquals("amapauto_immersive_eq100l_hook", eq100l.scriptId);
        assertEquals("EQ100L", eq100l.expectedProfile);
        assertArrayEquals(new String[]{"java_available android=9",
                        "cross_hooks_installed inset=88,96", "main_looper_callback_enter",
                        "top_gradient_ready mode=", "system_bars mode=",
                        "immersive_applied geometry=1920x1080:88,96,0,102",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L"},
                eq100l.requiredOutputTokens);

        HookCatalog.HookPlan huaqin = feature.resolve(profile("ignored", 33)).primaryPlan;
        assertEquals("amapauto_immersive_huaqin_hook", huaqin.scriptId);
        assertEquals("HUAQIN", huaqin.expectedProfile);
        assertArrayEquals(new String[]{"java_available android=13",
                        "cross_hooks_installed inset=88,80", "main_looper_callback_enter",
                        "edge_overlays_ready", "top_gradient=192 left_fill=88",
                        "ui=android.view.SurfaceView raised=true",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN"},
                huaqin.requiredOutputTokens);

        for (HookCatalog.HookPlan plan : new HookCatalog.HookPlan[]{f510s, f510c, eq100, eq100l, huaqin}) {
            assertTrue(plan.completeOnVerifiedOutput);
            assertArrayEquals(new String[]{"hook_waiting_target"}, plan.waitingOutputTokens);
            assertEquals("LINGFANS_AMAP_IMMERSIVE", plan.diagnosticTag);
            assertFalse(plan.hasHotDisable());
        }
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }
}

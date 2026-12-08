package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class HookConnectivityCatalogTest {
    @Test
    public void wifiRecoveryKeepsHuaqinF510sAndF410sContracts() {
        HookCatalog.Feature feature = HookCatalog.find("wifi_auto_recovery_hook");
        assertNotNull(feature);

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, ""));
        assertNotNull(huaqin);
        assertEquals("range_slider", huaqin.controlType);
        assertEquals("wifi_auto_recovery_interval", huaqin.behaviorKey);
        assertEquals("off", huaqin.defaultValue);
        assertEquals("10", huaqin.initialValue);
        assertEquals(11, huaqin.options.size());
        assertEquals("5", huaqin.options.get(0).value);
        assertEquals("15", huaqin.options.get(10).value);
        assertEquals("wifi_auto_recovery_huaqin_hook", huaqin.primaryPlan.scriptId);
        assertEquals("LF_WIFI_RECOVERY", huaqin.primaryPlan.diagnosticTag);
        assertEquals("trinket_tkq1_231110_001", huaqin.primaryPlan.expectedProfile);
        assertEquals(1, huaqin.auxiliaryPlans.size());
        assertEquals("wifi_saved_network_validation_hook",
                huaqin.auxiliaryPlans.get(0).scriptId);
        assertEquals("LF_WIFI_VALIDATION", huaqin.auxiliaryPlans.get(0).diagnosticTag);
        assertFalse(huaqin.auxiliaryPlans.get(0).hasHotDisable());

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28, ""));
        assertNotNull(f510s);
        assertNull(f510s.controlType);
        assertEquals("wifi_auto_recovery_f510s_hook", f510s.primaryPlan.scriptId);
        assertEquals("spm8666p1_64_pq2a190405_09101616",
                f510s.primaryPlan.expectedProfile);
        assertTrue(f510s.auxiliaryPlans.isEmpty());
        HookCatalog.Variant f410s = feature.resolve(profile("F410S", 28, ""));
        assertNotNull(f410s);
        assertEquals("wifi_auto_recovery_f410s_hook", f410s.primaryPlan.scriptId);
        assertEquals("spm8666p2_64_mce", f410s.primaryPlan.expectedProfile);
        assertTrue(f410s.auxiliaryPlans.isEmpty());
    }

    @Test
    public void wifiLatencyFixRequiresExactF510sDisplayAndTwoPlans() {
        HookCatalog.Feature feature = HookCatalog.find("wifi_latency_fix_hook");
        assertNotNull(feature);
        HookCatalog.Variant variant = feature.resolve(profile("F510S", 28, "V4.02.63"));
        assertNotNull(variant);
        assertEquals("sgmw_wifi_scan_suppress_f510s_hook", variant.primaryPlan.scriptId);
        assertEquals("WIFI_LATENCY_FIX_SGMW", variant.primaryPlan.diagnosticTag);
        assertEquals(1, variant.auxiliaryPlans.size());
        assertEquals("wifi_scan_block_amap_system_f510s_hook", variant.auxiliaryPlans.get(0).scriptId);
        assertEquals("WIFI_LATENCY_FIX_AMAP", variant.auxiliaryPlans.get(0).diagnosticTag);
        assertNull(feature.resolve(profile("F510S", 28, "V4.02.62")));
        assertNull(feature.resolve(profile("F510C", 28, "V4.02.63")));
    }

    @Test
    public void bluetoothRepairKeepsVehicleAssetsAndRestartScopeIsolated() {
        HookCatalog.Feature feature = HookCatalog.find("bluetooth_ble_repair_hook");
        assertNotNull(feature);
        assertEquals("bluetooth_ble_repair", feature.behaviorKey);

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, ""));
        assertNotNull(huaqin);
        assertEquals("bluetooth_ble_repair_huaqin_hook", huaqin.primaryPlan.scriptId);
        assertEquals("bluetooth_ble_repair_huaqin",
                huaqin.primaryPlan.runtimeTransitionKey);
        assertEquals(1, huaqin.auxiliaryPlans.size());
        HookCatalog.HookPlan gocsdk = huaqin.auxiliaryPlans.get(0);
        assertEquals("bluetooth_ble_repair_huaqin_gocsdk_hook", gocsdk.scriptId);
        assertArrayEquals(new String[]{"gocsdk"}, gocsdk.targetProcesses);
        assertTrue(gocsdk.injectAllRunningTargets);
        assertTrue(gocsdk.completeOnVerifiedOutput);
        assertTrue(gocsdk.verifyTargetCoverage);
        assertEquals("ready", gocsdk.verifiedStateValue);
        assertEquals(HookCatalog.LifecycleScope.BLUETOOTH_STACK_RESTART,
                huaqin.lifecycleScope());

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28, "V4.02.63"));
        assertNotNull(f510s);
        assertEquals("bluetooth_ble_repair_f510s_hook", f510s.primaryPlan.scriptId);
        assertEquals("bluetooth_ble_repair_f510s",
                f510s.primaryPlan.runtimeTransitionKey);
        assertFalse(huaqin.primaryPlan.scriptId.equals(f510s.primaryPlan.scriptId));
        assertNull(feature.resolve(profile("F510S", 28, "V4.02.62")));
        assertNull(feature.resolve(profile("F510C", 28, "V4.02.63")));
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

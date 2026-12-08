package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class HookMaintenanceCatalogTest {
    @Test
    public void installAuthorizationUsesStrictF410sF510sAndBingoCoverage() {
        HookCatalog.Feature feature = HookCatalog.find("install_confirm_assist_hook");
        assertNotNull(feature);

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28));
        assertNotNull(f510s);
        assertArrayEquals(new String[]{"com.android.packageinstaller", "com.android.settings"},
                f510s.primaryPlan.targetProcesses);
        assertTrue(f510s.primaryPlan.injectAllRunningTargets);
        assertTrue(f510s.primaryPlan.verifyTargetCoverage);
        assertEquals("java_available android=28",
                f510s.primaryPlan.requiredOutputTokens[0]);

        HookCatalog.Variant f410s = feature.resolve(profile("F410S", 28));
        assertNotNull(f410s);
        assertEquals("packageinstaller_touch_unblock_f410s_hook",
                f410s.primaryPlan.scriptId);
        assertEquals("F410S", f410s.primaryPlan.expectedProfile);
        assertArrayEquals(new String[]{"com.android.packageinstaller"},
                f410s.primaryPlan.targetProcesses);
        assertFalse(f410s.primaryPlan.injectAllRunningTargets);

        HookCatalog.Variant bingo = feature.resolve(profile("BINGO_SERIES", 28));
        assertNotNull(bingo);
        assertArrayEquals(new String[]{"com.android.packageinstaller"},
                bingo.primaryPlan.targetProcesses);
        assertFalse(bingo.primaryPlan.injectAllRunningTargets);
        assertNull(feature.resolve(profile("F510C", 28)));
        assertNull(feature.resolve(profile("ignored", 33)));
    }

    @Test
    public void logAccessAndUsbAuthorizationKeepKnownVehicleBoundaries() {
        HookCatalog.Feature logAccess = HookCatalog.find("log_access_hook");
        HookCatalog.Feature usb = HookCatalog.find("usb_grant_hook");
        assertNotNull(logAccess);
        assertNotNull(usb);

        assertNull(logAccess.resolve(profile("F510S", 28)));
        HookCatalog.Variant huaqinLog = logAccess.resolve(profile("ignored", 33));
        assertNotNull(huaqinLog);
        assertEquals("log_access_huaqin_hook", huaqinLog.primaryPlan.scriptId);

        HookCatalog.Variant huaqinUsb = usb.resolve(profile("ignored", 33));
        assertNotNull(huaqinUsb);
        assertEquals("usb_grant_huaqin_hook", huaqinUsb.primaryPlan.scriptId);
        assertEquals("huaqin", huaqinUsb.primaryPlan.expectedMode);

        HookCatalog.Variant f510cUsb = usb.resolve(profile("F510C", 28));
        assertNotNull(f510cUsb);
        assertEquals("usb_grant_f510c_hook", f510cUsb.primaryPlan.scriptId);
        assertEquals("f510c", f510cUsb.primaryPlan.expectedMode);

        assertNull(usb.resolve(profile("", 28)));
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }
}

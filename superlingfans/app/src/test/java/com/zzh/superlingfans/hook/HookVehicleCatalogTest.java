package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class HookVehicleCatalogTest {
    @Test
    public void advancedAudioKeepsIndependentF510sAndHuaqinModes() {
        HookCatalog.Feature feature = HookCatalog.find("advanced_audio");
        assertNotNull(feature);

        HookCatalog.Variant f510s = feature.resolve(profile("F510S", 28, "V4.02.63", ""));
        assertNotNull(f510s);
        assertEquals("f510s_advanced_audio_mode", f510s.primaryPlan.scriptId);
        assertEquals("advanced_audio_f510s", f510s.behaviorKey);
        assertEquals("AKM 3D", f510s.options.get(1).label);
        assertEquals("final_readback=matched", f510s.primaryPlan.requiredOutputTokens[2]);

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, "", ""));
        assertNotNull(huaqin);
        assertEquals("f511s_advanced_audio_mode", huaqin.primaryPlan.scriptId);
        assertEquals("advanced_audio_f511s", huaqin.behaviorKey);
        assertEquals("DTS", huaqin.options.get(1).label);
        assertEquals("Arkamys", huaqin.options.get(2).label);
    }

    @Test
    public void avmHvacAndPowerOffKeepVehicleSpecificPlans() {
        HookCatalog.Feature avm = HookCatalog.find("avm_speed_unlock_hook");
        HookCatalog.Feature hvac = HookCatalog.find("hvac_popup_hook");
        HookCatalog.Feature powerOff = HookCatalog.find("poweroff_block_hook");
        assertNotNull(avm);
        assertNotNull(hvac);
        assertNotNull(powerOff);
        assertEquals("优化全景弹窗", avm.title);
        assertEquals("让 360° 全景影像在行驶中也能正常打开", avm.description);

        HookCatalog.Variant f510cAvm = avm.resolve(profile("F510C", 28, "V4.1.39", ""));
        assertNotNull(f510cAvm);
        assertEquals("sgmw_inneravm_speed_unlock_f510c_hook",
                f510cAvm.primaryPlan.scriptId);
        assertArrayEquals(new String[]{"com.desaysv.inneravmservice"},
                f510cAvm.primaryPlan.targetProcesses);
        assertEquals("F510C", f510cAvm.primaryPlan.expectedProfile);

        HookCatalog.Variant huaqinAvm = avm.resolve(profile("ignored", 33, "", ""));
        assertNotNull(huaqinAvm);
        assertEquals("sgmw_launcher_avm_speed_unlock_huaqin_hook",
                huaqinAvm.primaryPlan.scriptId);
        assertArrayEquals(new String[]{"dls_reverse_svr"},
                huaqinAvm.primaryPlan.targetProcesses);
        assertEquals("HUAQIN", huaqinAvm.primaryPlan.expectedProfile);

        HookCatalog.Variant f510sHvac = hvac.resolve(profile("F510S", 28, "", ""));
        assertNotNull(f510sHvac);
        assertEquals("hvac_popup_f510s_hook", f510sHvac.primaryPlan.scriptId);
        assertEquals("f510s", f510sHvac.primaryPlan.expectedMode);
        assertNull(hvac.resolve(profile("F510C", 28, "", "")));
        assertEquals("hvac_popup_huaqin_hook",
                hvac.resolve(profile("ignored", 33, "", "")).primaryPlan.scriptId);

        assertEquals("poweroff_block_eq100_hook",
                powerOff.resolve(profile("EQ100", 28, "", "")).primaryPlan.scriptId);
        assertEquals("poweroff_block_huaqin_hook",
                powerOff.resolve(profile("ignored", 33, "", "")).primaryPlan.scriptId);
    }

    @Test
    public void doorStateIsHuaqinOnlyWhileKeepingHistoricalProtocolIds() {
        HookCatalog.Feature feature = HookCatalog.find("f511s_door_state_hook");
        assertNotNull(feature);
        assertNull(feature.resolve(profile("F510S", 28, "", "")));

        HookCatalog.Variant huaqin = feature.resolve(profile("ignored", 33, "", ""));
        assertNotNull(huaqin);
        assertEquals("f511s_door_state_hook", huaqin.primaryPlan.scriptId);
        assertEquals("debug.lf.f511s_door_hook_state", huaqin.primaryPlan.stateProp);
        assertEquals("f511s_kind_reminder", huaqin.primaryPlan.expectedMode);
        assertTrue(huaqin.primaryPlan.hasHotDisable());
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
}

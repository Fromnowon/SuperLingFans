package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

/** 定位优化：Android 13 华勤锁位，Android 9 星光系列做跳点守卫。 */
public class HookLocationVariantsTest {

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }

    @Test
    public void android13HuaqinGetsThePlan() {
        HookCatalog.Variant variant = HookLocationVariants.resolveLocationStability(
                profile("510S00", 33));
        assertNotNull(variant);
        assertEquals(HookLocationPlans.LOCATION_STABILITY_F510S, variant.primaryPlan);
        // planId 由 stateProp 派生，scriptId 才是脚本标识
        assertEquals("location_stability_f510s_hook", variant.primaryPlan.scriptId);
        assertTrue(variant.primaryPlan.planId.startsWith("plan."));
        assertEquals("system_server", variant.primaryPlan.targetProcesses[0]);
    }

    @Test
    public void android9F510cGetsTheJumpGuardPlan() {
        HookCatalog.Variant variant = HookLocationVariants.resolveLocationStability(
                profile("F510C", 28));
        assertNotNull(variant);
        assertEquals(HookLocationPlans.LOCATION_STABILITY_F510C_A9, variant.primaryPlan);
        assertEquals("location_stability_f510s_hook", variant.primaryPlan.scriptId);
    }

    @Test
    public void android9Spm8666GetsTheJumpGuardPlan() {
        // 户外 A9：tice_car_model 为空，退到 ro.product.model
        VehicleProfileResolver.Profile outdoor = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("getprop ro.product.model".equals(command)) return "SPM8666P2_64_MCE";
            return "";
        }).resolve();
        // ro.product.model 不在已知车型表里，识别为未知机型，需要手动选「星光系列」
        assertNull(HookLocationVariants.resolveLocationStability(outdoor));
        VehicleProfileResolver resolver = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            return "";
        });
        resolver.setManualModel("F510C");
        assertNotNull(HookLocationVariants.resolveLocationStability(resolver.resolve()));
    }

    @Test
    public void android9F510sAlsoGetsTheJumpGuardPlan() {
        assertNotNull(HookLocationVariants.resolveLocationStability(profile("F510S", 28)));
    }

    @Test
    public void android9OtherModelsStayHidden() {
        for (String model : new String[]{"EQ100", "EQ100L", "F410S"}) {
            assertNull(model, HookLocationVariants.resolveLocationStability(profile(model, 28)));
        }
    }

    @Test
    public void featureIsHiddenWhenNoVariantMatches() {
        HookCatalog.Feature feature = HookCatalog.find("location_stability_hook");
        assertNotNull(feature);
        assertNull("不支持的 Android 9 车型不应出现该功能", feature.resolve(profile("EQ100", 28)));
        assertNotNull("Android 13 华勤应出现", feature.resolve(profile("510S00", 33)));
    }
}

package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;

public final class HookApplicationCatalogTest {
    @Test
    public void floatingActivityViewUsesDedicatedF410sPermissionAndHostPlans() {
        HookCatalog.Feature feature = HookCatalog.find("floating_activityview_hook");
        assertNotNull(feature);

        HookCatalog.Variant variant = feature.resolve(profile("F410S", 28));
        assertNotNull(variant);
        assertEquals(2, variant.allPlans().size());

        HookCatalog.HookPlan permission = variant.primaryPlan;
        assertEquals("activityview_permission_a9_f410s_hook", permission.scriptId);
        assertEquals("A9_F410S", permission.expectedProfile);
        assertArrayEquals(new String[]{"d", "a|w", "i", "ip", "u", "r"},
                permission.requiredMethodGroups);

        HookCatalog.HookPlan host = variant.allPlans().get(1);
        assertEquals("system_alert_activityview_f410s_hook", host.scriptId);
        assertEquals("com.zzh.superlingfans:floating", host.targetProcesses[0]);
        assertEquals("F410S", host.expectedProfile);
    }

    @Test
    public void originalLauncherUsesDedicatedF410sPlan() {
        HookCatalog.Feature feature = HookCatalog.find("original_launcher_hook");
        assertNotNull(feature);

        HookCatalog.HookPlan plan = feature.resolve(profile("F410S", 28)).primaryPlan;
        assertEquals("original_launcher_f410s_hook", plan.scriptId);
        assertEquals("F410S", plan.expectedProfile);
        assertEquals("f410s_third_app_force", plan.expectedMode);
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }
}

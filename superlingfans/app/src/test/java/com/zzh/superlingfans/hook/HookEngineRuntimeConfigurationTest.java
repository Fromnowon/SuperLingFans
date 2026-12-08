package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class HookEngineRuntimeConfigurationTest {
    @Test
    public void configurableOffValueIsHandledAsLifecycleDisableBeforeModeValidation() {
        assertTrue(HookLifecycleActionCoordinator.isLifecycleDisableValue("off", true));
        assertFalse(HookLifecycleActionCoordinator.isLifecycleDisableValue("activityview", true));
        assertFalse(HookLifecycleActionCoordinator.isLifecycleDisableValue("off", false));
    }

    @Test
    public void fixedProtocolModeDoesNotUseStructuredSelectedValue() {
        HookCatalog.HookPlan plan = HookCatalog.find("systemui_sidebar_config_hook")
                .resolve(profile("", 33))
                .primaryPlan;

        assertEquals("sidebar_config", HookConfiguredFeatureCoordinator.runtimeConfigurationValue(
                plan, SidebarFeatureBehavior.DEFAULT_CONFIG));
    }

    @Test
    public void topbarFirstEnableUsesVariantInitialConfigWhenNothingConfigured() {
        String initial = TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S).toJson();
        assertEquals(initial, HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_topbar_config_hook", "off", initial));
    }

    @Test
    public void topbarEnableKeepsExistingConfigAndOtherFeaturesUnaffected() {
        String existing = TopbarConfig.defaultFor(TopbarConfig.PROFILE_HUAQIN).toJson();
        assertEquals(existing, HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_topbar_config_hook", existing,
                TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S).toJson()));
        assertEquals("off", HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_topbar_config_hook", "off", null));
        assertEquals("off", HookFeatureMutationPolicy.resolveInitialEnableValue(
                "systemui_sidebar_config_hook", "off", "item:dock_vehicle"));
    }

    @Test
    public void dynamicModeUsesSelectedValueWhenNoFixedModeExists() {
        HookCatalog.HookPlan plan = HookCatalog.find("advanced_audio")
                .resolve(profile("", 33))
                .primaryPlan;

        assertEquals("dts", HookConfiguredFeatureCoordinator.runtimeConfigurationValue(
                plan, "dts"));
    }

    @Test
    public void onlyConfirmedFixedProcessLifecyclesSkipRepeatedPlanPreinspection() {
        assertTrue(HookFeatureMutationPolicy.lifecycleRefreshesAllFixedTargets(
                variant("f511s_door_state_hook", "", 33)));
        assertTrue(HookFeatureMutationPolicy.lifecycleRefreshesAllFixedTargets(
                variant("steering_key_hook", "", 33)));
        assertTrue(HookFeatureMutationPolicy.lifecycleRefreshesAllFixedTargets(
                variant("bluetooth_ble_repair_hook", "", 33)));
        assertFalse(HookFeatureMutationPolicy.lifecycleRefreshesAllFixedTargets(
                variant("floating_activityview_hook", "", 33)));
    }

    @Test
    public void userLifecycleReusesOnlyFullyPreparedRuntimeState() {
        VehicleProfileResolver.Profile huaqin = profile("", 33);
        assertTrue(HookEngineProfileCoordinator.canReusePreparedRuntime(
                huaqin, "/data/local/tmp/lingfans-inject", "confirmed-boot"));
        assertFalse(HookEngineProfileCoordinator.canReusePreparedRuntime(
                huaqin, "", "confirmed-boot"));
        assertFalse(HookEngineProfileCoordinator.canReusePreparedRuntime(
                huaqin, "/data/local/tmp/lingfans-inject", ""));
        assertFalse(HookEngineProfileCoordinator.canReusePreparedRuntime(
                profile("", 28), "/data/local/tmp/lingfans-inject", "confirmed-boot"));
    }

    @Test
    public void sharedPrimarySwitchAllowsHotDisableOnlyForDeclaredFeatures() {
        HookCatalog.Variant variant = variant("systemui_sidebar_config_hook", "", 33);
        assertTrue(HookFeatureStateResolver.primaryHotDisableCoversAuxiliaryPlans(
                HookCatalog.find("systemui_sidebar_config_hook")));
        assertFalse(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant));
        assertTrue(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant, true));
        assertEquals("setprop 'debug.lf.systemui_sidebar_enabled' '1'; ",
                HookFeatureMutationPolicy.hotEnableCommand(variant));

        assertSharedPrimaryHotDisable("wifi_auto_recovery_hook", "", 33);
        assertSharedPrimaryHotDisable("steering_key_hook", "", 33);
        assertSharedPrimaryHotDisable("fullscreen_gesture_hook", "", 33);
        assertFalse(HookFeatureStateResolver.primaryHotDisableCoversAuxiliaryPlans(
                HookCatalog.find("floating_activityview_hook")));
        assertFalse(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(
                variant("floating_activityview_hook", "", 33), false));
    }

    @Test
    public void duplicatePlanPropertiesProduceOneHotEnableWrite() {
        HookCatalog.Variant variant = HookCatalog.find("wifi_latency_fix_hook").resolve(
                VehicleProfileResolver.Profile.releaseContract(
                        "F510S", "V4.02.63", "263", 28));
        assertEquals("setprop 'debug.lf.wifi_latency_fix_enabled' '1'; ",
                HookFeatureMutationPolicy.hotEnableCommand(variant));
    }

    private static void assertSharedPrimaryHotDisable(
            String featureId, String model, int sdk) {
        HookCatalog.Variant variant = variant(featureId, model, sdk);
        assertTrue(HookFeatureStateResolver.primaryHotDisableCoversAuxiliaryPlans(
                HookCatalog.find(featureId)));
        assertFalse(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant));
        assertTrue(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant, true));
    }

    private static HookCatalog.Variant variant(String featureId, String model, int sdk) {
        return HookCatalog.find(featureId).resolve(profile(model, sdk));
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }
}

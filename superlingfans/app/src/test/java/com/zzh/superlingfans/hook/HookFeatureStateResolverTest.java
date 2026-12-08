package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;

public final class HookFeatureStateResolverTest {
    private final HookFeatureStateResolver resolver =
            new HookFeatureStateResolver(null, null, null, null, () -> true);

    @Test
    public void topbarMessagesAreOnlyUsedForTopbarFeature() {
        HookCatalog.Feature topbar = HookCatalog.find("systemui_topbar_config_hook");
        HookCatalog.Feature starKey = HookCatalog.find("home_button_hook");
        HookCatalog.Feature naviOptimization = HookCatalog.find("sgmw_navi_optimization_hook");
        assertNotNull(topbar);
        assertNotNull(starKey);
        assertNotNull(naviOptimization);

        assertEquals("顶栏设置已应用", resolver.appliedMessage(topbar, "metric_power"));
        assertEquals("设置已应用", resolver.appliedMessage(starKey, "com.zzh.superlingfans"));
        assertEquals("设置已应用", resolver.appliedMessage(
                naviOptimization, "{\"debugOverlay\":true}"));

        assertEquals("无法读取当前顶栏设置",
                HookFeatureStateResolver.readbackUnavailableMessage(topbar));
        assertEquals("无法读取当前设置",
                HookFeatureStateResolver.readbackUnavailableMessage(starKey));
        assertEquals("未能更新顶栏设置：",
                HookFeatureStateResolver.updateFailurePrefix(topbar));
        assertEquals("未能更新设置：",
                HookFeatureStateResolver.updateFailurePrefix(naviOptimization));
        assertEquals("顶栏设置回读不一致",
                HookFeatureStateResolver.readbackMismatchMessage(topbar));
        assertEquals("设置回读不一致",
                HookFeatureStateResolver.readbackMismatchMessage(starKey));
    }

    @Test
    public void safetyModeGateForcesAllFeaturesDisabled() {
        HookFeatureStateResolver gated = new HookFeatureStateResolver(
                null, null, null, null, () -> false);
        HookCatalog.Feature starKey = HookCatalog.find("home_button_hook");
        assertNotNull(starKey);
        assertFalse(gated.desiredEnabled(starKey, "true"));
        assertFalse(gated.requiresFeatureReconciliation(starKey, "true"));
    }
}

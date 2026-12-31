package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class SrZoomBlinkScaleBehaviorTest {
    private final SrZoomBlinkScaleBehavior behavior = new SrZoomBlinkScaleBehavior();

    @Test
    public void acceptsAndNormalizesZeroToHundredOrOff() {
        assertTrue(behavior.accepts("off"));
        assertTrue(behavior.accepts("0"));
        assertTrue(behavior.accepts("35"));
        assertTrue(behavior.accepts("100"));
        assertEquals("35", behavior.normalize(" 035 "));

        assertFalse(behavior.accepts(null));
        assertFalse(behavior.accepts(""));
        assertFalse(behavior.accepts("false"));
        assertFalse(behavior.accepts("none"));
        assertFalse(behavior.accepts("-1"));
        assertFalse(behavior.accepts("101"));
        assertFalse(behavior.accepts("50.5"));
        assertFalse(behavior.accepts("abc"));
        assertFalse(behavior.desiredEnabled("off"));
        assertTrue(behavior.desiredEnabled("0")); // 0% 是有效的开启态（还原 App 原始比例）
        assertTrue(behavior.desiredEnabled("100"));
    }

    @Test
    public void prepareWritesPercentLineToRemoteConfigFile() {
        PreparedHookRequest req = behavior.prepare("40", null);
        assertEquals("40", req.expectedValue);
        assertEquals("40\n", req.remoteTexts.get(SrZoomBlinkScaleBehavior.CONFIG_PATH));

        PreparedHookRequest off = behavior.prepare("off", null);
        assertEquals("off", off.expectedValue);
        assertEquals("off\n", off.remoteTexts.get(SrZoomBlinkScaleBehavior.CONFIG_PATH));
    }

    @Test
    public void readbackMatchesOnlyScriptAppliedAckValue() {
        HookFeatureReadback at50 = SrZoomBlinkScaleBehavior.validateReadback("1", "50");
        assertTrue(at50.valid);
        assertEquals("50", at50.value);
        assertTrue(behavior.actualMatches("50", at50));
        assertFalse(behavior.actualMatches("40", at50));

        // 关闭状态以 enabled=0 为准，回读值为 off
        HookFeatureReadback off = SrZoomBlinkScaleBehavior.validateReadback("0", "50");
        assertTrue(off.valid);
        assertTrue(behavior.actualMatches("off", off));
        assertFalse(behavior.actualMatches("50", off));

        assertFalse(SrZoomBlinkScaleBehavior.validateReadback("1", "").valid);
        assertFalse(SrZoomBlinkScaleBehavior.validateReadback("1", "101").valid);
        assertFalse(SrZoomBlinkScaleBehavior.validateReadback("", "50").valid);
    }

    @Test
    public void f410sVariantDeclaresRangeSliderWithHotDisable() {
        HookCatalog.Feature feature = HookCatalog.find("sr_zoom_hook");
        assertNotNull(feature);
        assertEquals("range_slider", feature.controlType);
        assertEquals("sr_zoom_blink_scale", feature.behaviorKey);
        assertEquals("off", feature.defaultValue);

        VehicleProfileResolver.Profile f410s = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F410S";
            return "";
        }).resolve();
        HookCatalog.Variant variant = feature.resolve(f410s);
        assertNotNull(variant);
        assertEquals("range_slider", variant.controlType);
        assertEquals("sr_zoom_blink_scale", variant.behaviorKey);
        assertEquals("off", variant.defaultValue);
        assertEquals("100", variant.initialValue);
        assertEquals("off", HookEnginePreferenceStore.resolveValue(
                null, variant.behaviorKey, variant.defaultValue, behavior, false));
        assertEquals("off", HookEnginePreferenceStore.resolveValue(
                "false", variant.behaviorKey, variant.defaultValue, behavior, false));
        assertEquals("打灯缩放强度", variant.rangeLabel);
        assertEquals("%", variant.rangeUnit);
        assertNotNull(variant.options);
        assertEquals(101, variant.options.size());
        assertEquals("0", variant.options.get(0).value);
        assertEquals("100", variant.options.get(100).value);

        assertTrue(variant.primaryPlan.hasHotDisable());
        assertEquals("debug.lf.sr_zoom_enabled", variant.primaryPlan.enabledProp);
        assertEquals("1", variant.primaryPlan.enabledValue);
        assertEquals("0", variant.primaryPlan.disabledValue);
        assertEquals("com.dji.autoivi", variant.primaryPlan.targetProcesses[0]);
    }
}

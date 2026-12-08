package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

public final class FullscreenGestureFeatureBehaviorTest {
    @Test
    public void gestureConfigRoundTripsIndependentDirectionTargets() throws Exception {
        JSONObject values = disabledGesturesV2();
        values.put("2_up", action("launch_app", "com.autonavi.amapauto"));
        values.put("2_down", action("home", null));
        FullscreenGestureFeatureBehavior.GestureConfig config =
                FullscreenGestureFeatureBehavior.GestureConfig.parse(
                        configJson("standard", values));

        assertNotNull(config);
        assertEquals("standard", config.sensitivity);
        assertEquals("launch_app", config.gestures.get("2_up").type);
        assertEquals("com.autonavi.amapauto", config.gestures.get("2_up").packageName);
        assertEquals("home", config.gestures.get("2_down").type);
        assertEquals("none", config.gestures.get("5_right").type);
        assertFalse(config.feedback.trailEnabled);
        assertTrue(config.feedback.toastEnabled);
        assertEquals(2, config.enabledCount());
        assertEquals("已启用 2 个手势 · 标准灵敏度", config.summary());

        JSONObject json = new JSONObject(config.toJson());
        assertEquals(2, json.getInt("schemaVersion"));
        assertEquals("standard", json.getString("sensitivity"));
        assertEquals(16, json.getJSONObject("gestures").length());
        assertEquals("com.autonavi.amapauto",
                json.getJSONObject("gestures").getJSONObject("2_up").getString("packageName"));
        assertEquals(config, FullscreenGestureFeatureBehavior.GestureConfig.parse(
                config.toJson()));
    }

    @Test
    public void gestureConfigRejectsIncompleteOrUnsupportedValues() throws Exception {
        JSONObject allOff = disabledGesturesV2();
        JSONObject missing = disabledGesturesV2();
        missing.remove("5_right");
        JSONObject extra = disabledGesturesV2();
        extra.put("6_up", action("home", null));
        JSONObject invalidSensitivity = disabledGesturesV2();
        JSONObject invalidPackage = disabledGesturesV2();
        invalidPackage.put("2_up", action("launch_app", "not-a-package"));
        JSONObject extraActionField = disabledGesturesV2();
        extraActionField.put("2_up", new JSONObject().put("type", "home")
                .put("packageName", "com.autonavi.amapauto"));

        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse("off"));
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                "{\"fingers\":[2],\"sensitivity\":\"standard\","
                        + "\"packageName\":\"com.autonavi.amapauto\"}"));
        assertNotNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                configJson("standard", allOff)));
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                configJson("standard", missing)));
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                configJson("standard", extra)));
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                configJson("fast", invalidSensitivity)));
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                configJson("standard", invalidPackage)));
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                configJson("standard", extraActionField)));
        JSONObject invalidFeedback = new JSONObject(configJson("standard", allOff));
        invalidFeedback.getJSONObject("feedback").put("extra", true);
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                invalidFeedback.toString()));
        JSONObject stringSchemaVersion = new JSONObject(configJson("standard", allOff));
        stringSchemaVersion.put("schemaVersion", "2");
        assertNull(FullscreenGestureFeatureBehavior.GestureConfig.parse(
                stringSchemaVersion.toString()));
    }

    @Test
    public void modelNormalizationSupportsF510sWithPropertyFallback() {
        assertEquals("", FullscreenGestureFeatureBehavior.normalizeModel(null));
        assertEquals("", FullscreenGestureFeatureBehavior.normalizeModel("null"));
        assertEquals("", FullscreenGestureFeatureBehavior.normalizeModel("unknown"));
        assertEquals("F510S", FullscreenGestureFeatureBehavior.normalizeModel("F510S"));
        assertEquals("F510S", FullscreenGestureFeatureBehavior.normalizeModel("510S"));
        assertEquals("F510C", FullscreenGestureFeatureBehavior.normalizeModel("F510C"));
        assertEquals("F510C", FullscreenGestureFeatureBehavior.normalizeModel("510C"));
        assertEquals("EQ100", FullscreenGestureFeatureBehavior.normalizeModel("Q100"));
        assertEquals("HUAQIN", FullscreenGestureFeatureBehavior.normalizeModel("F511S"));
    }

    @Test
    public void runtimeSupportIncludesEq100OnAndroid9() {
        assertTrue(FullscreenGestureFeatureBehavior.supportsRuntime("28", "EQ100"));
        assertFalse(FullscreenGestureFeatureBehavior.supportsRuntime("28", "EQ100L"));
        assertFalse(FullscreenGestureFeatureBehavior.supportsRuntime("29", "EQ100"));
    }

    private static JSONObject disabledGesturesV2() throws Exception {
        JSONObject values = new JSONObject();
        for (String key : FullscreenGestureFeatureBehavior.GestureConfig.GESTURE_KEYS) {
            values.put(key, action("none", null));
        }
        return values;
    }

    private static JSONObject action(String type, String packageName) throws Exception {
        JSONObject action = new JSONObject().put("type", type);
        if (packageName != null) action.put("packageName", packageName);
        return action;
    }

    private static String configJson(String sensitivity, JSONObject gestures) throws Exception {
        JSONObject config = new JSONObject();
        config.put("schemaVersion", 2);
        config.put("sensitivity", sensitivity);
        config.put("feedback", new JSONObject()
                .put("trailEnabled", false).put("toastEnabled", true));
        config.put("gestures", gestures);
        return config.toString();
    }

}

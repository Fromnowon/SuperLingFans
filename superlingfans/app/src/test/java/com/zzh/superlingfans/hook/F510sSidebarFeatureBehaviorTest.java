package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;

public final class F510sSidebarFeatureBehaviorTest {
    @Test
    public void defaultConfigRoundTripsSixBuiltinsAndCampMode() {
        F510sSidebarFeatureBehavior.SidebarConfig config =
                F510sSidebarFeatureBehavior.SidebarConfig.parse(
                        F510sSidebarFeatureBehavior.DEFAULT_CONFIG);

        assertNotNull(config);
        assertEquals(7, config.items.size());
        assertEquals("dock_vehicle", config.items.get(0).id);
        assertEquals("dock_applist", config.items.get(5).id);
        assertEquals("vehicle:camp_mode", config.items.get(6).id);
        assertEquals(6, config.visibleCount());
        assertEquals(0, config.customCount());
        assertEquals("显示 6 项 · 新增 0 项", config.summary());
        assertEquals(config, F510sSidebarFeatureBehavior.SidebarConfig.parse(config.toJson()));
    }

    @Test
    public void configPreservesAllMainItemsInUserOrder() throws Exception {
        JSONObject raw = new JSONObject(F510sSidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray source = raw.getJSONArray("items");
        JSONArray reordered = new JSONArray();
        reordered.put(item("custom:com.example.player", true,
                "app:com.example.player", "app:com.example.player"));
        for (int index = source.length() - 1; index >= 0; index--) {
            reordered.put(source.getJSONObject(index));
        }
        raw.put("items", reordered);

        F510sSidebarFeatureBehavior.SidebarConfig config =
                F510sSidebarFeatureBehavior.SidebarConfig.parse(raw.toString());

        assertNotNull(config);
        assertEquals("custom:com.example.player", config.items.get(0).id);
        assertEquals("vehicle:camp_mode", config.items.get(1).id);
        assertEquals("dock_applist", config.items.get(2).id);
        assertEquals("dock_vehicle", config.items.get(config.items.size() - 1).id);
        assertEquals(1, config.customCount());
    }

    @Test
    public void configRejectsMissingDuplicateOverflowAndWrongZone() throws Exception {
        JSONObject missing = new JSONObject(F510sSidebarFeatureBehavior.DEFAULT_CONFIG);
        missing.getJSONArray("items").remove(0);
        assertNull(F510sSidebarFeatureBehavior.SidebarConfig.parse(missing.toString()));

        JSONObject duplicate = new JSONObject(F510sSidebarFeatureBehavior.DEFAULT_CONFIG);
        duplicate.getJSONArray("items").put(duplicate.getJSONArray("items").getJSONObject(0));
        assertNull(F510sSidebarFeatureBehavior.SidebarConfig.parse(duplicate.toString()));

        JSONObject overflow = new JSONObject(F510sSidebarFeatureBehavior.DEFAULT_CONFIG);
        for (int index = 0; index < 5; index++) {
            overflow.getJSONArray("items").put(item("custom:com.example.app" + index, true,
                    "app:com.example.app" + index, "none"));
        }
        assertNull(F510sSidebarFeatureBehavior.SidebarConfig.parse(overflow.toString()));

        JSONObject wrongZone = new JSONObject(F510sSidebarFeatureBehavior.DEFAULT_CONFIG);
        wrongZone.getJSONArray("items").getJSONObject(0).put("zone", "top");
        assertNull(F510sSidebarFeatureBehavior.SidebarConfig.parse(wrongZone.toString()));
    }

    @Test
    public void appReferenceValidationMatchesPublishedProtocol() {
        assertTrue(F510sSidebarFeatureBehavior.isValidAppPackageName("com.zzh.superlingfans"));
    }

    @Test
    public void campModeShortcutUsesFixedIconAndAction() throws Exception {
        JSONObject raw = new JSONObject(F510sSidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray values = raw.getJSONArray("items");
        JSONObject camp = values.getJSONObject(values.length() - 1);
        camp.put("action", "none");
        assertNull(F510sSidebarFeatureBehavior.SidebarConfig.parse(raw.toString()));
    }

    private static JSONObject item(String id, boolean visible,
                                   String icon, String action) throws Exception {
        JSONObject value = new JSONObject();
        value.put("id", id);
        value.put("zone", "main");
        value.put("visible", visible);
        value.put("icon", icon);
        value.put("action", action);
        return value;
    }
}

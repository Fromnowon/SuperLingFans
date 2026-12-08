package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;

public final class SidebarFeatureBehaviorTest {
    @Test
    public void superLingFansPackageIsAllowedAsAppReference() {
        assertTrue(SidebarFeatureBehavior.isValidAppPackageName("com.zzh.superlingfans"));
    }

    @Test
    public void defaultConfigRoundTripsAllBuiltins() throws Exception {
        SidebarFeatureBehavior.SidebarConfig config =
                SidebarFeatureBehavior.SidebarConfig.parse(
                        SidebarFeatureBehavior.DEFAULT_CONFIG);

        assertNotNull(config);
        assertEquals(11, config.items.size());
        assertEquals("navigation_user_center", config.items.get(0).id);
        assertEquals("vehicle:camp_mode", config.items.get(9).id);
        assertEquals("navigation_home", config.items.get(10).id);
        assertEquals(8, config.visibleCount());
        assertEquals(0, config.customCount());
        assertEquals("显示 8 项 · 新增 0 项", config.summary());
        assertEquals(config, SidebarFeatureBehavior.SidebarConfig.parse(config.toJson()));
    }

    @Test
    public void configKeepsMainOrderAndPinsFixedZones() throws Exception {
        JSONObject raw = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray source = raw.getJSONArray("items");
        JSONArray reordered = new JSONArray();
        JSONObject top = source.getJSONObject(0);
        JSONObject bottom = source.getJSONObject(10);
        JSONObject custom = item("custom:com.example.player", "main", true,
                "app:com.example.player", "app:com.example.player");
        reordered.put(custom);
        for (int index = 9; index >= 1; index--) reordered.put(source.getJSONObject(index));
        reordered.put(bottom);
        reordered.put(top);
        raw.put("items", reordered);

        SidebarFeatureBehavior.SidebarConfig config =
                SidebarFeatureBehavior.SidebarConfig.parse(raw.toString());

        assertNotNull(config);
        assertEquals("navigation_user_center", config.items.get(0).id);
        assertEquals("custom:com.example.player", config.items.get(1).id);
        assertEquals("navigation_home", config.items.get(config.items.size() - 1).id);
        assertEquals(1, config.customCount());
    }

    @Test
    public void configRejectsMissingDuplicateOverflowAndExtraFields() throws Exception {
        JSONObject missing = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray missingItems = missing.getJSONArray("items");
        missingItems.remove(missingItems.length() - 2);
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(missing.toString()));

        JSONObject duplicate = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        duplicate.getJSONArray("items").put(
                duplicate.getJSONArray("items").getJSONObject(1));
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(duplicate.toString()));

        JSONObject overflow = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray overflowItems = overflow.getJSONArray("items");
        for (int index = 0; index < 5; index++) {
            overflowItems.put(item("custom:com.example.app" + index, "main", true,
                    "app:com.example.app" + index, "none"));
        }
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(overflow.toString()));

        JSONObject extra = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        extra.getJSONArray("items").getJSONObject(1).put("label", "invalid");
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(extra.toString()));
    }

    @Test
    public void configRejectsWrongZoneAndInvalidCustomSemantics() throws Exception {
        JSONObject wrongZone = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        wrongZone.getJSONArray("items").getJSONObject(1).put("zone", "top");
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(wrongZone.toString()));

        JSONObject invalidCustom = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        invalidCustom.getJSONArray("items").put(item(
                "custom:com.example.player", "main", true, "original", "original"));
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(invalidCustom.toString()));
    }

    @Test
    public void vehicleShortcutsUseFixedOriginalActionsAndDoNotCountAsApps() throws Exception {
        JSONObject raw = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray values = raw.getJSONArray("items");
        values.put(item("vehicle:fog_lamp", "main", true,
                "vehicle:fog_lamp", "vehicle:fog_lamp"));
        values.put(item("vehicle:trunk", "main", false,
                "vehicle:trunk", "vehicle:trunk"));

        SidebarFeatureBehavior.SidebarConfig config =
                SidebarFeatureBehavior.SidebarConfig.parse(raw.toString());
        assertNotNull(config);
        assertEquals(0, config.customCount());
        assertEquals("vehicle:camp_mode", config.items.get(config.items.size() - 4).id);
        assertEquals("vehicle:fog_lamp", config.items.get(config.items.size() - 3).id);
        assertEquals("vehicle:trunk", config.items.get(config.items.size() - 2).id);

        values.getJSONObject(values.length() - 1).put("action", "original");
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(raw.toString()));
    }

    @Test
    public void campModeShortcutUsesFixedIconAndAction() throws Exception {
        JSONObject raw = new JSONObject(SidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray values = raw.getJSONArray("items");
        JSONObject camp = values.getJSONObject(values.length() - 1);
        camp.put("icon", "original");
        assertNull(SidebarFeatureBehavior.SidebarConfig.parse(raw.toString()));
    }

    private static JSONObject item(String id, String zone, boolean visible,
                                   String icon, String action) throws Exception {
        JSONObject value = new JSONObject();
        value.put("id", id);
        value.put("zone", zone);
        value.put("visible", visible);
        value.put("icon", icon);
        value.put("action", action);
        return value;
    }
}

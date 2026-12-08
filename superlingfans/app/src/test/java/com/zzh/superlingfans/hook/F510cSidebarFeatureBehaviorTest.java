package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;

public final class F510cSidebarFeatureBehaviorTest {
    @Test
    public void defaultConfigRoundTripsEightBuiltins() {
        F510cSidebarFeatureBehavior.SidebarConfig config =
                F510cSidebarFeatureBehavior.SidebarConfig.parse(
                        F510cSidebarFeatureBehavior.DEFAULT_CONFIG);

        assertNotNull(config);
        assertEquals(8, config.items.size());
        assertEquals("dock_search", config.items.get(0).id);
        assertEquals("dock_split", config.items.get(7).id);
        assertEquals(7, config.visibleCount());
        assertEquals(0, config.customCount());
        assertEquals("显示 7 项 · 新增 0 项", config.summary());
        assertEquals(config, F510cSidebarFeatureBehavior.SidebarConfig.parse(config.toJson()));
    }

    @Test
    public void configPreservesAllMainItemsInUserOrder() throws Exception {
        JSONObject raw = new JSONObject(F510cSidebarFeatureBehavior.DEFAULT_CONFIG);
        JSONArray source = raw.getJSONArray("items");
        JSONArray reordered = new JSONArray();
        reordered.put(item("custom:com.example.player", true,
                "app:com.example.player", "app:com.example.player"));
        for (int index = source.length() - 1; index >= 0; index--) {
            reordered.put(source.getJSONObject(index));
        }
        raw.put("items", reordered);

        F510cSidebarFeatureBehavior.SidebarConfig config =
                F510cSidebarFeatureBehavior.SidebarConfig.parse(raw.toString());

        assertNotNull(config);
        assertEquals("custom:com.example.player", config.items.get(0).id);
        assertEquals("dock_split", config.items.get(1).id);
        assertEquals("dock_search", config.items.get(config.items.size() - 1).id);
        assertEquals(1, config.customCount());
    }

    @Test
    public void configRejectsMissingDuplicateOverflowAndWrongZone() throws Exception {
        JSONObject missing = new JSONObject(F510cSidebarFeatureBehavior.DEFAULT_CONFIG);
        missing.getJSONArray("items").remove(0);
        assertNull(F510cSidebarFeatureBehavior.SidebarConfig.parse(missing.toString()));

        JSONObject duplicate = new JSONObject(F510cSidebarFeatureBehavior.DEFAULT_CONFIG);
        duplicate.getJSONArray("items").put(duplicate.getJSONArray("items").getJSONObject(0));
        assertNull(F510cSidebarFeatureBehavior.SidebarConfig.parse(duplicate.toString()));

        JSONObject overflow = new JSONObject(F510cSidebarFeatureBehavior.DEFAULT_CONFIG);
        for (int index = 0; index < 5; index++) {
            overflow.getJSONArray("items").put(item("custom:com.example.app" + index, true,
                    "app:com.example.app" + index, "none"));
        }
        assertNull(F510cSidebarFeatureBehavior.SidebarConfig.parse(overflow.toString()));

        JSONObject wrongZone = new JSONObject(F510cSidebarFeatureBehavior.DEFAULT_CONFIG);
        wrongZone.getJSONArray("items").getJSONObject(0).put("zone", "top");
        assertNull(F510cSidebarFeatureBehavior.SidebarConfig.parse(wrongZone.toString()));
    }

    @Test
    public void appReferenceValidationMatchesPublishedProtocol() {
        assertTrue(F510cSidebarFeatureBehavior.isValidAppPackageName("com.zzh.superlingfans"));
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

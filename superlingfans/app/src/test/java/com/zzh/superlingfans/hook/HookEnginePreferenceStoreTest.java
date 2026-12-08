package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public final class HookEnginePreferenceStoreTest {
    @Test
    public void topbarLegacyOrNonCanonicalValuesResolveToNormalizedV2() {
        TopbarFeatureBehavior behavior =
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_F510S);
        String defaultValue = TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S).toJson();
        assertEquals(defaultValue, HookEnginePreferenceStore.resolveValue(
                "metric_power,metric_energy", "topbar_config_f510s",
                defaultValue, behavior, true));

        String nonCanonical = "{\"hiddenElements\":[\"hide_message\",\"hide_location\"],"
                + "\"showDateWeekday\":true,\"popupAutoCloseSeconds\":5,"
                + "\"residentMetrics\":[\"metric_voltage\",\"metric_power\"],"
                + "\"schemaVersion\":2}";
        assertEquals("{\"schemaVersion\":2,\"residentMetrics\":[\"metric_power\","
                        + "\"metric_voltage\"],\"popupAutoCloseSeconds\":5,"
                        + "\"showDateWeekday\":true,\"hiddenElements\":["
                        + "\"hide_location\",\"hide_message\"]}",
                HookEnginePreferenceStore.resolveValue(nonCanonical,
                        "topbar_config_f510s", defaultValue, behavior, true));
    }
}

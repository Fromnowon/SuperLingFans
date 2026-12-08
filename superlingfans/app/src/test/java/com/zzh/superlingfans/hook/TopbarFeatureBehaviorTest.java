package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class TopbarFeatureBehaviorTest {
    private final TopbarFeatureBehavior behavior =
            new TopbarFeatureBehavior(TopbarConfig.PROFILE_F510S);

    @Test
    public void acceptsOnlyOffOrStrictV2Json() {
        String valid = TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S).toJson();
        assertTrue(behavior.accepts("off"));
        assertTrue(behavior.accepts(valid));
        assertFalse(behavior.accepts("none"));
        assertFalse(behavior.accepts("metric_power,metric_energy"));
        assertFalse(behavior.accepts(TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S)
                .toJson().replace("metric_power", "metric_energy")));
    }

    @Test
    public void configModelRejectsZeroFourDuplicateAndIllegalTimeout() {
        assertEquals(3, TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S)
                .residentMetrics().size());
        assertFalse(TopbarConfig.tryParse("{\"schemaVersion\":2,\"residentMetrics\":[],"
                + "\"popupAutoCloseSeconds\":5,\"showDateWeekday\":true,\"hiddenElements\":[]}",
                TopbarConfig.PROFILE_F510S) != null);
        assertFalse(TopbarConfig.tryParse("{\"schemaVersion\":2,\"residentMetrics\":["
                + "\"metric_power\",\"metric_energy\",\"metric_voltage\",\"metric_trip_distance\"],"
                + "\"popupAutoCloseSeconds\":5,\"showDateWeekday\":true,\"hiddenElements\":[]}",
                TopbarConfig.PROFILE_F510S) != null);
        assertFalse(TopbarConfig.tryParse("{\"schemaVersion\":2,\"residentMetrics\":["
                + "\"metric_power\"],\"popupAutoCloseSeconds\":7,\"showDateWeekday\":true,"
                + "\"hiddenElements\":[]}", TopbarConfig.PROFILE_F510S) != null);
    }

    @Test
    public void configModelRejectsUnknownProfileAndEnforcesF510cFixedFields() {
        boolean unknownProfileRejected = false;
        try {
            TopbarConfig.defaultFor("F511S");
        } catch (IllegalArgumentException expected) {
            unknownProfileRejected = true;
        }
        assertTrue(unknownProfileRejected);

        String defaultJson = TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510C).toJson();
        assertTrue(TopbarConfig.tryParse(defaultJson, TopbarConfig.PROFILE_F510C) != null);
        assertTrue(TopbarConfig.tryParse(defaultJson.replace("true", "false"),
                TopbarConfig.PROFILE_F510C) == null);
        assertTrue(TopbarConfig.tryParse(defaultJson.replace(
                "\"hide_user_center\",\"hide_message\"", "\"hide_message\""),
                TopbarConfig.PROFILE_F510C) == null);
    }

    @Test
    public void configHashMatchesRuntimeExecutorFixedVector() {
        TopbarConfig config = TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S);
        assertEquals("e50a8a8b", config.hash());
        assertEquals(config.hash(), HookPlanExecutor.configHash(config.toJson()));
        assertEquals("ab3a8a0a", HookPlanExecutor.configHash("off"));
    }

    @Test
    public void readbackValidatesJsonHashMaskProfileAndOffIdentity() {
        TopbarConfig config = TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S);
        HookFeatureReadback actual = TopbarFeatureBehavior.validateReadback(
                config.toJson(), config.hash(), config.mask(TopbarConfig.PROFILE_F510S),
                TopbarConfig.PROFILE_F510S, TopbarConfig.PROFILE_F510S);
        assertTrue(actual.valid);
        assertFalse(TopbarFeatureBehavior.validateReadback(
                config.toJson(), "00000000", config.mask(TopbarConfig.PROFILE_F510S),
                TopbarConfig.PROFILE_F510S, TopbarConfig.PROFILE_F510S).valid);
        assertFalse(TopbarFeatureBehavior.validateReadback(
                config.toJson(), config.hash(), "0", TopbarConfig.PROFILE_F510S,
                TopbarConfig.PROFILE_F510S).valid);
        assertTrue(TopbarFeatureBehavior.validateReadback(
                "off", HookPlanExecutor.configHash("off"), "0",
                TopbarConfig.PROFILE_F510S, TopbarConfig.PROFILE_F510S).valid);
        assertFalse(TopbarFeatureBehavior.validateReadback(
                "off", HookPlanExecutor.configHash("off"), "1",
                TopbarConfig.PROFILE_F510S, TopbarConfig.PROFILE_F510S).valid);
    }

    @Test
    public void discoveredMaskKeepsSevenMetricsAndOnlyFoundElements() {
        Set<String> resolved = TopbarFeatureBehavior.discoveredTokensFromMask(
                (1L << 1) | (1L << 2), TopbarFeatureBehavior.F510S_TOKENS);
        assertTrue(resolved.containsAll(TopbarConfig.METRICS));
        assertTrue(resolved.contains("hide_location"));
        assertTrue(resolved.contains("hide_voice"));
        assertFalse(resolved.contains("hide_upload"));
    }
}

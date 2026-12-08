package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class SgmwNaviOptimizationFeatureBehaviorTest {
    private final SgmwNaviOptimizationFeatureBehavior behavior =
            new SgmwNaviOptimizationFeatureBehavior();

    @Test
    public void configAcceptsOnlyTheExactBooleanField() {
        assertTrue(behavior.accepts("{\"debugOverlay\":false}"));
        assertTrue(behavior.accepts("{\"debugOverlay\":true}"));
        assertFalse(behavior.accepts("{}"));
        assertFalse(behavior.accepts("{\"debugOverlay\":1}"));
        assertFalse(behavior.accepts(
                "{\"debugOverlay\":false,\"extra\":true}"));
        assertFalse(behavior.accepts("off"));
        assertFalse(behavior.accepts(null));
    }

    @Test
    public void configUsesCanonicalSerializationAndReadableSummary() {
        SgmwNaviOptimizationFeatureBehavior.Config disabled =
                SgmwNaviOptimizationFeatureBehavior.Config.parse(
                        "{ \"debugOverlay\" : false }");
        SgmwNaviOptimizationFeatureBehavior.Config enabled =
                SgmwNaviOptimizationFeatureBehavior.Config.parse(
                        "{\"debugOverlay\":true}");

        assertNotNull(disabled);
        assertNotNull(enabled);
        assertEquals("{\"debugOverlay\":false}", disabled.toJson());
        assertEquals("调试信息已关闭", disabled.summary());
        assertEquals("调试信息已开启", enabled.summary());
        assertNull(SgmwNaviOptimizationFeatureBehavior.Config.parse("not-json"));
    }

    @Test
    public void prepareAndReadbackHashUseTheSameCanonicalValue() {
        PreparedHookRequest request = behavior.prepare(
                "{ \"debugOverlay\" : true }", null);
        assertEquals("{\"debugOverlay\":true}", request.expectedValue);
        assertEquals("{\"debugOverlay\":true}\n", request.remoteTexts.get(
                SgmwNaviOptimizationFeatureBehavior.CONFIG_PATH));

        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("runtimeConfigHash",
                HookPlanExecutor.configHash(request.expectedValue));
        HookFeatureReadback actual = new HookFeatureReadback(
                request.expectedValue, "调试信息已开启", true, attributes);
        assertTrue(behavior.actualMatches("{\"debugOverlay\":true}", actual));

        HookFeatureReadback mismatch = new HookFeatureReadback(
                request.expectedValue, "调试信息已开启", true,
                Collections.singletonMap("runtimeConfigHash", "00000000"));
        assertFalse(behavior.actualMatches("{\"debugOverlay\":true}", mismatch));
    }
}

package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class WifiAutoRecoveryFeatureBehaviorTest {
    private final WifiAutoRecoveryFeatureBehavior behavior =
            new WifiAutoRecoveryFeatureBehavior();

    @Test
    public void acceptsOffAndOnlyWholeSecondsFromFiveThroughFifteen() {
        assertTrue(behavior.accepts("off"));
        assertTrue(behavior.accepts("5"));
        assertTrue(behavior.accepts("10"));
        assertTrue(behavior.accepts("15"));
        assertFalse(behavior.accepts("4"));
        assertFalse(behavior.accepts("16"));
        assertFalse(behavior.accepts("10.0"));
        assertFalse(behavior.accepts(" 10"));
        assertFalse(behavior.accepts(null));
    }

    @Test
    public void prepareWritesCanonicalIntervalFile() {
        PreparedHookRequest request = behavior.prepare("10", null);
        assertEquals("10", request.expectedValue);
        assertEquals("10\n", request.remoteTexts.get(
                WifiAutoRecoveryFeatureBehavior.CONFIG_PATH));
    }

    @Test
    public void parserRejectsOutOfRangeAndNonCanonicalValues() {
        assertEquals(Integer.valueOf(5), WifiAutoRecoveryFeatureBehavior.parseSeconds("5"));
        assertEquals(Integer.valueOf(15), WifiAutoRecoveryFeatureBehavior.parseSeconds("15"));
        assertNull(WifiAutoRecoveryFeatureBehavior.parseSeconds("05"));
        assertNull(WifiAutoRecoveryFeatureBehavior.parseSeconds("4"));
        assertNull(WifiAutoRecoveryFeatureBehavior.parseSeconds("16"));
    }

}

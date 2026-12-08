package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.LinkedHashMap;
import java.util.Map;

public final class HookSystemPropertyStoreTest {
    @Test
    public void singleValueWriteUsesDirectExactReadback() {
        String[] commandCapture = {""};
        HookSystemPropertyStore store = new HookSystemPropertyStore(command -> {
            commandCapture[0] = command;
            return "LF_SUPERLINGFANS_PROP:1";
        });
        Map<String, String> values = new LinkedHashMap<>();
        values.put("debug.lf.enabled", "1");

        assertTrue(store.writeAll(values));
        assertTrue(commandCapture[0].contains("setprop 'debug.lf.enabled' '1'"));
        assertTrue(commandCapture[0].contains("getprop 'debug.lf.enabled'"));
        assertFalse(commandCapture[0].contains("getprop | grep"));
    }

    @Test
    public void batchWriteUsesOneCommandAndVerifiesEveryExactValue() {
        int[] calls = {0};
        String[] commandCapture = {""};
        HookSystemPropertyStore store = new HookSystemPropertyStore(command -> {
            calls[0]++;
            commandCapture[0] = command;
            return "LF_SUPERLINGFANS_PROP_BATCH_OK\n"
                    + "[debug.lf.enabled]: [0]\n"
                    + "[debug.lf.state]: []\n"
                    + "LF_SUPERLINGFANS_PROP_BATCH_END\n";
        });
        Map<String, String> values = new LinkedHashMap<>();
        values.put("debug.lf.enabled", "0");
        values.put("debug.lf.state", "");

        assertTrue(store.writeAll(values));
        assertEquals(1, calls[0]);
        assertTrue(commandCapture[0].contains("setprop 'debug.lf.enabled' '0'"));
        assertTrue(commandCapture[0].contains("setprop 'debug.lf.state' ''"));
        assertTrue(commandCapture[0].contains("getprop | grep -F"));
        assertTrue(commandCapture[0].contains("-e '[debug.lf.enabled]:'"));
    }

    @Test
    public void batchWriteRejectsMissingWrongOrAdbFailureOutput() {
        Map<String, String> values = new LinkedHashMap<>();
        values.put("debug.lf.enabled", "1");
        values.put("debug.lf.state", "ready");

        assertFalse(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP_BATCH_OK\n"
                        + "[debug.lf.enabled]: [1]\n"
                        + "LF_SUPERLINGFANS_PROP_BATCH_END\n").writeAll(values));
        assertFalse(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP_BATCH_OK\n"
                        + "[debug.lf.enabled]: [1]\n"
                        + "[debug.lf.state]: [stale]\n"
                        + "LF_SUPERLINGFANS_PROP_BATCH_END\n").writeAll(values));
        assertFalse(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP_BATCH_OK\n"
                        + "[debug.lf.enabled]: [1]\n"
                        + "[debug.lf.enabled]: [1]\n"
                        + "[debug.lf.state]: [ready]\n"
                        + "LF_SUPERLINGFANS_PROP_BATCH_END\n").writeAll(values));
        assertFalse(new HookSystemPropertyStore(command ->
                "ADB_NOT_CONNECTED").writeAll(values));
    }

    @Test
    public void singleValueWriteRequiresExactLineAndRejectsPrefixCollisions() {
        assertFalse(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP:installed").write("debug.lf.state", ""));
        assertFalse(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP:10").write("debug.lf.enabled", "1"));
        assertTrue(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP:").write("debug.lf.state", ""));
    }

    @Test
    public void batchWriteTreatsMissingClearedPropertiesAsEmpty() {
        Map<String, String> values = new LinkedHashMap<>();
        values.put("debug.lf.state", "");
        values.put("debug.lf.pid", "");

        assertTrue(new HookSystemPropertyStore(command ->
                "LF_SUPERLINGFANS_PROP_BATCH_OK\n"
                        + "[debug.lf.state]: []\n"
                        + "LF_SUPERLINGFANS_PROP_BATCH_END\n").writeAll(values));
    }
}

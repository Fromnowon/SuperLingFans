package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;

import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.Set;

public final class DiagnosticBundleCollectorTest {

    private static DiagnosticBundleCollector.Sources sources() {
        return new DiagnosticBundleCollector.Sources() {
            @Override public String stateJson() {
                return "{\"adbState\":\"READY\",\"manualVehicleModel\":\"\","
                        + "\"device\":{\"display\":\"V4.02.63\",\"product\":\"spm8666p2_64_car\"}}";
            }

            @Override public String featureCatalogJson() {
                return "[{\"id\":\"steering_key_hook\",\"state\":\"RUNNING\"},"
                        + "{\"id\":\"topbar_hook\",\"state\":\"FAILED\"}]";
            }

            @Override public String diagnosticsJson() {
                return "{\"bootId\":\"boot-1\",\"bootStartedAt\":1700000000000,"
                        + "\"vehicleConnected\":true,\"truncated\":false,"
                        + "\"entries\":[{\"eventId\":1},{\"eventId\":2},{\"eventId\":3}]}";
            }

            @Override public Set<String> diagnosticTags() {
                return new LinkedHashSet<>(Arrays.asList("LF_WIFI_RECOVERY", "bad tag; rm -rf /"));
            }

            @Override public String vehicleProfileLabel() { return "F510S"; }

            @Override public String variantId() { return "f510s"; }
        };
    }

    @Test
    public void bundleCarriesEveryLayerEvenWithoutAdb() throws Exception {
        DiagnosticBundleCollector.Result result =
                new DiagnosticBundleCollector(null).collect(sources(), "keys", "按键不对");
        assertTrue(result.exportId.matches("^[0-9A-Za-z_-]{8,64}$"));
        assertTrue(result.byteSize > 0);

        JSONObject root = new JSONObject(result.json);
        assertEquals(1, root.getInt("schema"));
        assertEquals("keys", root.getString("symptom"));
        assertEquals("按键不对", root.getString("note"));

        JSONObject meta = root.getJSONObject("meta");
        assertEquals("F510S", meta.getString("profile"));
        assertEquals("f510s", meta.getString("variantId"));
        assertEquals("V4.02.63", meta.getString("systemVersion"));
        assertEquals("boot-1", meta.getString("bootId"));

        assertEquals("READY", root.getJSONObject("state").getString("adbState"));
        assertEquals(2, root.getJSONArray("features").length());
        assertEquals(3, root.getJSONObject("timeline").getJSONArray("entries").length());
        assertEquals(result.exportId, root.getString("exportId"));
    }

    @Test
    public void missingAdbMarksSectionsFailedInsteadOfCrashing() throws Exception {
        DiagnosticBundleCollector.Result result =
                new DiagnosticBundleCollector(null).collect(sources(), "other", "");
        JSONObject collection = new JSONObject(result.json).getJSONObject("collection");
        assertFalse(collection.getBoolean("adbReady"));
        assertFalse(collection.getJSONObject("adb").getBoolean("ok"));
        assertFalse(collection.getJSONObject("logcat").getBoolean("ok"));
        assertFalse(collection.getJSONObject("kernel").getBoolean("ok"));
        assertFalse(collection.getJSONObject("remote").getBoolean("ok"));
        assertTrue(collection.getJSONObject("timeline").getBoolean("ok"));
        assertEquals(4, result.failedSections);
        assertEquals(Arrays.asList("adb", "kernel", "logcat", "remote"),
                result.failedSectionNames);
    }

    @Test
    public void unreadableSourcesDegradeToFailedSections() throws Exception {
        DiagnosticBundleCollector.Sources broken = new DiagnosticBundleCollector.Sources() {
            @Override public String stateJson() { return "not-json"; }
            @Override public String featureCatalogJson() { return ""; }
            @Override public String diagnosticsJson() { return "{}"; }
            @Override public Set<String> diagnosticTags() { return new LinkedHashSet<>(); }
            @Override public String vehicleProfileLabel() { return "HUAQIN"; }
            @Override public String variantId() { return "huaqin"; }
        };
        DiagnosticBundleCollector.Result result =
                new DiagnosticBundleCollector(null).collect(broken, "lag", "");
        JSONObject collection = new JSONObject(result.json).getJSONObject("collection");
        assertFalse(collection.getJSONObject("state").getBoolean("ok"));
        assertFalse(collection.getJSONObject("features").getBoolean("ok"));
        assertTrue(collection.getJSONObject("timeline").getBoolean("ok"));
        assertTrue(result.failedSections >= 2);
    }

    @Test
    public void tagLogcatCommandFiltersUnsafeTags() {
        Set<String> tags = new LinkedHashSet<>(Arrays.asList(
                "LF_WIFI_RECOVERY", "ok.tag-1", "bad tag", "x;y", ""));
        String command = DiagnosticBundleCollector.buildTagLogcatCommand(tags);
        assertTrue(command.contains("-s LF_WIFI_RECOVERY:V"));
        assertTrue(command.contains("-s ok.tag-1:V"));
        assertFalse(command.contains("bad tag"));
        assertFalse(command.contains("x;y"));
        assertTrue(command.endsWith("'*:S'"));
    }

    @Test
    public void limitKeepsTailAndMarksTruncation() {
        String value = "0123456789";
        assertEquals(value, DiagnosticBundleCollector.limit(value, 100));
        String limited = DiagnosticBundleCollector.limit(value, 4);
        assertTrue(limited.startsWith("6789"));
        assertTrue(limited.contains("已截断"));
    }

    @Test
    public void failureDetectionCoversAdbErrors() {
        assertTrue(DiagnosticBundleCollector.isFailure(""));
        assertTrue(DiagnosticBundleCollector.isFailure(null));
        assertTrue(DiagnosticBundleCollector.isFailure("ADB_NOT_CONNECTED"));
        assertTrue(DiagnosticBundleCollector.isFailure("ADB_ERROR: timeout"));
        assertFalse(DiagnosticBundleCollector.isFailure("normal output"));
    }

    @Test
    public void normalizeTagsDropsUnsafeInput() {
        Set<String> normalized = DiagnosticBundleCollector.normalizeTags(
                new LinkedHashSet<>(Arrays.asList("A_B", "bad tag", "", "C-1")));
        assertNotNull(normalized);
        assertEquals(2, normalized.size());
        assertTrue(normalized.contains("A_B"));
        assertTrue(normalized.contains("C-1"));
    }

    @Test
    public void featuresArrayIsPreservedVerbatim() throws Exception {
        DiagnosticBundleCollector.Result result =
                new DiagnosticBundleCollector(null).collect(sources(), "no_effect", "");
        JSONArray features = new JSONObject(result.json).getJSONArray("features");
        assertEquals("steering_key_hook", features.getJSONObject(0).getString("id"));
        assertEquals("FAILED", features.getJSONObject(1).getString("state"));
    }
}

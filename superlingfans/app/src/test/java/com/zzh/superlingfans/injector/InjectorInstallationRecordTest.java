package com.zzh.superlingfans.injector;

import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class InjectorInstallationRecordTest {
    private static final String EXECUTABLE_SHA =
            "0afe1093f49b49eff325f32aa352dbc05d9b01c0f057567dce905fbe964c7c85";

    @Test
    public void acceptsOnlyExactExecutableAndReceipt() throws Exception {
        InjectorReleaseManifest receipt = manifest(1L, "17.4.0");
        LingFansInjectorManager.InstallationRecord record =
                new LingFansInjectorManager.InstallationRecord(inspection(EXECUTABLE_SHA), receipt);

        assertTrue(record.matches(inspection(EXECUTABLE_SHA), receipt));
        assertFalse(record.matches(new LingFansInjectorManager.Inspection(
                false, 0L, "", false, ""), receipt));
        assertFalse(record.matches(inspection(
                "1afe1093f49b49eff325f32aa352dbc05d9b01c0f057567dce905fbe964c7c85"),
                receipt));
        assertFalse(record.matches(inspection(EXECUTABLE_SHA), null));
        assertFalse(record.matches(inspection(EXECUTABLE_SHA), manifest(2L, "17.4.1")));
    }

    @Test
    public void receiptFreeRecordRejectsUnexpectedReceipt() throws Exception {
        LingFansInjectorManager.InstallationRecord record =
                new LingFansInjectorManager.InstallationRecord(
                        inspection(EXECUTABLE_SHA), null);

        assertTrue(record.matches(inspection(EXECUTABLE_SHA), null));
        assertFalse(record.matches(inspection(EXECUTABLE_SHA), manifest(1L, "17.4.0")));
    }

    private static LingFansInjectorManager.Inspection inspection(String sha256) {
        return new LingFansInjectorManager.Inspection(true, 51_758_272L, sha256,
                true, "frida-inject version 17.4.0");
    }

    private static InjectorReleaseManifest manifest(long sequence, String version)
            throws Exception {
        JSONObject payload = new JSONObject()
                .put("schemaVersion", 1)
                .put("artifactType", "lingfans-inject")
                .put("releaseSequence", sequence)
                .put("publishedAt", "2026-08-05T00:00:00Z")
                .put("version", version)
                .put("abi", "arm64-v8a")
                .put("minimumShellApi", 28)
                .put("asset", "frida-inject-" + version + ".gz")
                .put("compression", "gzip")
                .put("compressedSize", 22_653_368L)
                .put("compressedSha256",
                        "2be2197945db4f59c7b4c508739c66be7d2986ec5221a3699367894c8fa8db1c")
                .put("executableSize", 51_758_272L)
                .put("executableSha256", EXECUTABLE_SHA);
        return InjectorReleaseManifest.parse(
                payload.toString().getBytes(StandardCharsets.UTF_8));
    }
}

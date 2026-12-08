package com.zzh.superlingfans.injector;

import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertThrows;

public final class InjectorReleaseManifestTest {
    @Test
    public void acceptsStrictStableArm64Manifest() throws Exception {
        InjectorReleaseManifest manifest = InjectorReleaseManifest.parse(
                validPayload().toString().getBytes(StandardCharsets.UTF_8));

        assertEquals(1L, manifest.releaseSequence);
        assertEquals("17.4.0", manifest.version);
        assertEquals(22_653_368L, manifest.compressedSize);
        assertEquals(51_758_272L, manifest.executableSize);
    }

    @Test
    public void acceptsStrictArmv7Manifest() throws Exception {
        JSONObject payload = validPayload()
                .put("abi", "armeabi-v7a")
                .put("asset", "frida-inject-17.4.0-armv7.gz");
        InjectorReleaseManifest manifest = InjectorReleaseManifest.parse(
                payload.toString().getBytes(StandardCharsets.UTF_8));
        assertEquals("armeabi-v7a", manifest.abi);
        assertEquals("frida-inject-17.4.0-armv7.gz", manifest.assetPath);
    }

    @Test
    public void rejectsUnknownFieldsAndUntrustedDownloadUrls() throws Exception {
        JSONObject unknown = validPayload().put("extra", true);
        assertThrows(SecurityException.class, () -> InjectorReleaseManifest.parse(
                unknown.toString().getBytes(StandardCharsets.UTF_8)));

        JSONObject untrusted = validPayload().put("downloadUrl",
                "https://example.invalid/frida/frida-inject.gz");
        assertThrows(SecurityException.class, () -> InjectorReleaseManifest.parse(
                untrusted.toString().getBytes(StandardCharsets.UTF_8)));
    }

    @Test
    public void rejectsWrongArtifactAndDigestShape() throws Exception {
        JSONObject wrongArtifact = validPayload().put("artifactType", "frida-inject");
        assertThrows(SecurityException.class, () -> InjectorReleaseManifest.parse(
                wrongArtifact.toString().getBytes(StandardCharsets.UTF_8)));

        JSONObject wrongDigest = validPayload().put("executableSha256", "abc");
        assertThrows(SecurityException.class, () -> InjectorReleaseManifest.parse(
                wrongDigest.toString().getBytes(StandardCharsets.UTF_8)));
    }

    private static JSONObject validPayload() throws Exception {
        return new JSONObject()
                .put("schemaVersion", 1)
                .put("artifactType", "lingfans-inject")
                .put("releaseSequence", 1)
                .put("publishedAt", "2026-08-05T00:00:00Z")
                .put("version", "17.4.0")
                .put("abi", "arm64-v8a")
                .put("minimumShellApi", 28)
                .put("asset", "frida-inject-17.4.0.gz")
                .put("compression", "gzip")
                .put("compressedSize", 22_653_368L)
                .put("compressedSha256",
                        "2be2197945db4f59c7b4c508739c66be7d2986ec5221a3699367894c8fa8db1c")
                .put("executableSize", 51_758_272L)
                .put("executableSha256",
                        "0afe1093f49b49eff325f32aa352dbc05d9b01c0f057567dce905fbe964c7c85");
    }
}

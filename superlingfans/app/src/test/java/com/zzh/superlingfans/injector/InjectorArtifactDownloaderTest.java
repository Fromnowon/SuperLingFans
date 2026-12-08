package com.zzh.superlingfans.injector;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertThrows;

import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;

public final class InjectorArtifactDownloaderTest {
    private static final String EXECUTABLE_SHA =
            "100b0be228e86f4738f7449432b8eafa8d179bdbba6b678c62effd53952cf6e9";
    private static final String COMPRESSED_SHA =
            "d20e5fbcbe13fca40ac01356dc4d3b9d3678fcce1ddda98fbe19f6a04a74b3f3";

    @Test
    public void acceptsAssetAlreadyDecompressedByPackaging() throws Exception {
        assertEquals(InjectorArtifactDownloader.AssetKind.RAW_EXECUTABLE,
                InjectorArtifactDownloader.classify(53284080L, EXECUTABLE_SHA, manifest()));
    }

    @Test
    public void acceptsGzipAssetKeptByPackaging() throws Exception {
        assertEquals(InjectorArtifactDownloader.AssetKind.GZIP,
                InjectorArtifactDownloader.classify(23447584L, COMPRESSED_SHA, manifest()));
    }

    @Test
    public void rejectsSizeOrDigestMismatch() throws Exception {
        InjectorReleaseManifest manifest = manifest();
        assertThrows(SecurityException.class,
                () -> InjectorArtifactDownloader.classify(53284080L, COMPRESSED_SHA, manifest));
        assertThrows(SecurityException.class,
                () -> InjectorArtifactDownloader.classify(23447584L, EXECUTABLE_SHA, manifest));
        assertThrows(SecurityException.class,
                () -> InjectorArtifactDownloader.classify(1L, EXECUTABLE_SHA, manifest));
    }

    private static InjectorReleaseManifest manifest() throws Exception {
        JSONObject root = new JSONObject()
                .put("schemaVersion", 1)
                .put("artifactType", "lingfans-inject")
                .put("releaseSequence", 8)
                .put("publishedAt", "2026-11-02T12:05:35Z")
                .put("version", "17.30.0")
                .put("abi", "arm64-v8a")
                .put("minimumShellApi", 28)
                .put("asset", "frida-inject-17.30.0")
                .put("compression", "gzip")
                .put("compressedSize", 23447584L)
                .put("compressedSha256", COMPRESSED_SHA)
                .put("executableSize", 53284080L)
                .put("executableSha256", EXECUTABLE_SHA);
        return InjectorReleaseManifest.parse(root.toString().getBytes(StandardCharsets.UTF_8));
    }
}

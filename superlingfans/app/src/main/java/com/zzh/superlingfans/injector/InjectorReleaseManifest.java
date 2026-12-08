package com.zzh.superlingfans.injector;

import androidx.annotation.NonNull;

import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Set;
import java.util.regex.Pattern;

/** APK 内置 lingfans-inject 清单；asset 字段只允许引用同目录受控 gzip。 */
public final class InjectorReleaseManifest {
    private static final int MAX_PAYLOAD_BYTES = 32 * 1024;
    private static final long MAX_COMPRESSED_BYTES = 128L * 1024L * 1024L;
    private static final long MAX_EXECUTABLE_BYTES = 256L * 1024L * 1024L;
    private static final Pattern SHA256 = Pattern.compile("[0-9a-f]{64}");
    private static final Pattern VERSION = Pattern.compile("[0-9]+\\.[0-9]+\\.[0-9]+");
    private static final Set<String> FIELDS = new HashSet<>(Arrays.asList(
            "schemaVersion", "artifactType", "releaseSequence", "publishedAt",
            "version", "abi", "minimumShellApi", "asset", "compression",
            "compressedSize", "compressedSha256", "executableSize", "executableSha256"));

    public final long releaseSequence;
    @NonNull public final String publishedAt;
    @NonNull public final String version;
    @NonNull public final String abi;
    public final int minimumShellApi;
    @NonNull public final String assetPath;
    public final long compressedSize;
    @NonNull public final String compressedSha256;
    public final long executableSize;
    @NonNull public final String executableSha256;

    private InjectorReleaseManifest(long releaseSequence, @NonNull String publishedAt,
                                    @NonNull String version, @NonNull String abi,
                                    int minimumShellApi, @NonNull String assetPath,
                                    long compressedSize,
                                    @NonNull String compressedSha256, long executableSize,
                                    @NonNull String executableSha256) {
        this.releaseSequence = releaseSequence;
        this.publishedAt = publishedAt;
        this.version = version;
        this.abi = abi;
        this.minimumShellApi = minimumShellApi;
        this.assetPath = assetPath;
        this.compressedSize = compressedSize;
        this.compressedSha256 = compressedSha256;
        this.executableSize = executableSize;
        this.executableSha256 = executableSha256;
    }

    @NonNull
    public static InjectorReleaseManifest parse(@NonNull byte[] payload) throws Exception {
        if (payload.length == 0 || payload.length > MAX_PAYLOAD_BYTES) {
            throw new SecurityException("运行组件清单大小无效");
        }
        JSONObject root = new JSONObject(new String(payload, StandardCharsets.UTF_8));
        Iterator<String> keys = root.keys();
        while (keys.hasNext()) {
            if (!FIELDS.contains(keys.next())) throw new SecurityException("运行组件清单含未知字段");
        }
        for (String field : FIELDS) {
            if (!root.has(field) || root.isNull(field)) {
                throw new SecurityException("运行组件清单字段不完整");
            }
        }
        if (root.getInt("schemaVersion") != 1
                || !"lingfans-inject".equals(root.getString("artifactType"))
                || !("arm64-v8a".equals(root.getString("abi"))
                || "armeabi-v7a".equals(root.getString("abi")))
                || !"gzip".equals(root.getString("compression"))) {
            throw new SecurityException("运行组件清单协议不受支持");
        }
        long sequence = root.getLong("releaseSequence");
        int minimumApi = root.getInt("minimumShellApi");
        long compressedSize = root.getLong("compressedSize");
        long executableSize = root.getLong("executableSize");
        String version = root.getString("version");
        String compressedSha = root.getString("compressedSha256");
        String executableSha = root.getString("executableSha256");
        String publishedAt = root.getString("publishedAt");
        String assetPath = root.getString("asset");
        if (sequence <= 0 || minimumApi < 28 || minimumApi > 100
                || compressedSize <= 0 || compressedSize > MAX_COMPRESSED_BYTES
                || executableSize <= 0 || executableSize > MAX_EXECUTABLE_BYTES
                || !VERSION.matcher(version).matches()
                || !SHA256.matcher(compressedSha).matches()
                || !SHA256.matcher(executableSha).matches()
                || publishedAt.trim().isEmpty()
                || !assetPath.matches("frida-inject-[0-9]+\\.[0-9]+\\.[0-9]+(?:-(?:arm64|armv7))?(?:\\.gz)?")) {
            throw new SecurityException("运行组件清单内容无效");
        }
        return new InjectorReleaseManifest(sequence, publishedAt, version,
                root.getString("abi"), minimumApi, assetPath, compressedSize, compressedSha,
                executableSize, executableSha);
    }
}

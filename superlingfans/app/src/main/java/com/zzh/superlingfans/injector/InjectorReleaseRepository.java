package com.zzh.superlingfans.injector;

import android.content.Context;
import android.content.res.AssetManager;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/** 固定读取 APK 内置运行组件清单，不保留网络或签名信封回退。 */
final class InjectorReleaseRepository {
    private static final String ASSET = "frida-inject.release.json";
    private static final String ARMV7_ASSET = "frida-inject-armv7.release.json";
    private static final int MAX_BYTES = 32 * 1024;

    @NonNull private final AssetManager assets;
    @NonNull private final ResolvedRelease bundled;
    @Nullable private final ResolvedRelease bundledArmv7;

    InjectorReleaseRepository(@NonNull Context context) {
        assets = context.getApplicationContext().getAssets();
        try {
            bundled = load(ASSET);
            bundledArmv7 = loadOptional(ARMV7_ASSET);
        } catch (Exception error) {
            throw new IllegalStateException("APK 内置运行组件清单无效", error);
        }
    }

    @NonNull
    ResolvedRelease resolve() {
        return bundled;
    }

    @Nullable
    ResolvedRelease resolveArmv7() {
        return bundledArmv7;
    }

    @NonNull
    ResolvedRelease rememberInstalled(@NonNull String envelope) throws Exception {
        return new ResolvedRelease(InjectorReleaseManifest.parse(
                envelope.getBytes(StandardCharsets.UTF_8)), envelope);
    }

    @NonNull
    ResolvedRelease verify(@NonNull String envelope) throws Exception {
        return rememberInstalled(envelope);
    }

    @Nullable
    private ResolvedRelease loadOptional(@NonNull String path) throws Exception {
        try {
            return load(path);
        } catch (java.io.FileNotFoundException error) {
            return null;
        }
    }

    @NonNull
    private ResolvedRelease load(@NonNull String path) throws Exception {
        String payload;
        try (InputStream input = assets.open(path)) {
            payload = new String(readBounded(input), StandardCharsets.UTF_8);
        }
        return rememberInstalled(payload);
    }

    @NonNull
    private static byte[] readBounded(@NonNull InputStream input) throws Exception {
        try (InputStream source = input; ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[8192];
            int count;
            while ((count = source.read(buffer)) != -1) {
                if (output.size() + count > MAX_BYTES) throw new SecurityException("运行组件清单过大");
                output.write(buffer, 0, count);
            }
            return output.toByteArray();
        }
    }

    static final class ResolvedRelease {
        @NonNull final InjectorReleaseManifest manifest;
        @NonNull final String envelopeJson;

        ResolvedRelease(@NonNull InjectorReleaseManifest manifest, @NonNull String envelopeJson) {
            this.manifest = manifest;
            this.envelopeJson = envelopeJson;
        }
    }
}

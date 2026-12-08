package com.zzh.superlingfans.injector;

import android.content.Context;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.security.MessageDigest;
import java.util.Locale;
import java.util.zip.GZIPInputStream;

/** 从 APK assets 准备运行组件；不发起任何网络请求。 */
final class InjectorArtifactDownloader {
    /** assets 中的内容形态：AGP 会自动解压 .gz 资源，也可能原样保留压缩包。 */
    enum AssetKind { RAW_EXECUTABLE, GZIP }

    @NonNull private final Context context;

    InjectorArtifactDownloader(@NonNull Context context) {
        this.context = context.getApplicationContext();
    }

    @NonNull
    static AssetKind classify(long size, @NonNull String sha256,
                              @NonNull InjectorReleaseManifest manifest) {
        if (size == manifest.executableSize
                && manifest.executableSha256.equals(sha256)) {
            return AssetKind.RAW_EXECUTABLE;
        }
        if (size == manifest.compressedSize
                && manifest.compressedSha256.equals(sha256)) {
            return AssetKind.GZIP;
        }
        throw new SecurityException("本地运行组件校验失败");
    }

    @NonNull
    File extract(@NonNull InjectorReleaseManifest manifest,
                 @Nullable ProgressListener listener) throws Exception {
        File root = new File(context.getCacheDir(), "injector");
        if (!root.isDirectory() && !root.mkdirs()) throw new IOException("无法创建运行组件缓存");
        File target = new File(root, manifest.executableSha256 + ".bin");
        if (target.isFile() && matches(target, manifest.executableSize, manifest.executableSha256)) {
            notify(listener, 100, "本地运行组件已就绪");
            return target;
        }
        File staged = File.createTempFile("injector-", ".bin", root);
        try {
            AssetKind kind = stage(manifest, staged, listener);
            if (kind == AssetKind.RAW_EXECUTABLE) {
                commit(staged, target);
            } else {
                File inflated = File.createTempFile("injector-", ".bin", root);
                try {
                    inflate(staged, inflated, manifest);
                    if (!matches(inflated, manifest.executableSize, manifest.executableSha256)) {
                        throw new SecurityException("本地运行组件解压校验失败");
                    }
                    commit(inflated, target);
                } finally {
                    inflated.delete();
                }
            }
            notify(listener, 100, "本地运行组件已就绪");
            return target;
        } finally {
            staged.delete();
        }
    }

    @NonNull
    private AssetKind stage(@NonNull InjectorReleaseManifest manifest, @NonNull File target,
                            @Nullable ProgressListener listener) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        long limit = Math.max(manifest.compressedSize, manifest.executableSize);
        long total = 0;
        try (InputStream input = context.getAssets().open(manifest.assetPath);
             FileOutputStream output = new FileOutputStream(target)) {
            byte[] buffer = new byte[65536];
            int count;
            while ((count = input.read(buffer)) != -1) {
                total += count;
                if (total > limit) throw new SecurityException("本地运行组件过大");
                digest.update(buffer, 0, count);
                output.write(buffer, 0, count);
                if (listener != null && limit > 0) {
                    int progress = (int) Math.min(45L, total * 45L / limit);
                    listener.onProgress(progress, "正在读取本地运行组件");
                }
            }
        }
        return classify(total, hex(digest.digest()), manifest);
    }

    private void inflate(@NonNull File compressed, @NonNull File target,
                         @NonNull InjectorReleaseManifest manifest) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        long total = 0;
        try (InputStream input = new GZIPInputStream(new FileInputStream(compressed));
             FileOutputStream output = new FileOutputStream(target)) {
            byte[] buffer = new byte[65536];
            int count;
            while ((count = input.read(buffer)) != -1) {
                total += count;
                if (total > manifest.executableSize) throw new SecurityException("本地运行组件解压后过大");
                digest.update(buffer, 0, count);
                output.write(buffer, 0, count);
            }
        }
        if (total != manifest.executableSize
                || !hex(digest.digest()).equals(manifest.executableSha256)) {
            throw new SecurityException("本地运行组件解压校验失败");
        }
    }

    private static void commit(@NonNull File source, @NonNull File target) throws IOException {
        if (target.exists() && !target.delete()) throw new IOException("无法替换本地运行组件");
        if (!source.renameTo(target)) throw new IOException("无法提交本地运行组件");
    }

    private static boolean matches(@NonNull File file, long bytes, @NonNull String sha256) {
        try {
            if (!file.isFile() || file.length() != bytes) return false;
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            try (InputStream input = new FileInputStream(file)) {
                byte[] buffer = new byte[65536];
                int count;
                while ((count = input.read(buffer)) != -1) digest.update(buffer, 0, count);
            }
            return hex(digest.digest()).equals(sha256);
        } catch (Exception error) {
            return false;
        }
    }

    private static void notify(@Nullable ProgressListener listener, int progress,
                               @NonNull String message) {
        if (listener != null) listener.onProgress(progress, message);
    }

    @NonNull
    private static String hex(@NonNull byte[] bytes) {
        StringBuilder result = new StringBuilder(bytes.length * 2);
        for (byte value : bytes) result.append(String.format(Locale.ROOT, "%02x", value & 0xff));
        return result.toString();
    }

    interface ProgressListener {
        void onProgress(int progress, @NonNull String message);
    }
}

package com.zzh.superlingfans.hook;

import android.content.Context;

import androidx.annotation.NonNull;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;

/** 将 APK assets 中的明文脚本校验后复制到应用缓存，供统一注入执行器使用。 */
final class LocalHookArtifactStore {
    @NonNull private final Context context;
    @NonNull private final File root;
    private final java.util.Set<String> verifiedSha256 = new java.util.HashSet<>();

    LocalHookArtifactStore(@NonNull Context context) {
        this.context = context.getApplicationContext();
        root = new File(this.context.getCacheDir(), "local_hooks");
    }

    @NonNull
    synchronized File prepare(@NonNull LocalHookManifest.Script script) throws Exception {
        if (!root.isDirectory() && !root.mkdirs()) {
            throw new IOException("无法创建本地插件缓存目录");
        }
        File target = new File(root, script.sha256 + ".js");
        if (target.isFile() && target.length() == script.bytes) {
            if (verifiedSha256.contains(script.sha256)
                    || script.sha256.equals(LocalHookManifest.sha256(readBounded(target)))) {
                verifiedSha256.add(script.sha256);
                return target;
            }
        }
        byte[] bytes;
        try (InputStream input = context.getAssets().open(script.assetPath)) {
            bytes = readBounded(input, script.bytes);
        }
        if (bytes.length != script.bytes
                || !script.sha256.equals(LocalHookManifest.sha256(bytes))) {
            throw new SecurityException("本地插件脚本校验失败 " + script.scriptId);
        }
        File temporary = File.createTempFile("hook-", ".js", root);
        try {
            try (FileOutputStream output = new FileOutputStream(temporary)) {
                output.write(bytes);
            }
            if (target.exists() && !target.delete()) throw new IOException("无法替换本地插件缓存");
            if (!temporary.renameTo(target)) throw new IOException("无法提交本地插件缓存");
            verifiedSha256.add(script.sha256);
            return target;
        } finally {
            if (temporary.exists()) temporary.delete();
        }
    }

    @NonNull
    synchronized void prepare(@NonNull LocalHookManifest.Contract contract) throws Exception {
        for (LocalHookManifest.Plan plan : contract.plans) prepare(plan.script);
    }

    @NonNull
    private static byte[] readBounded(@NonNull File file) throws IOException {
        try (InputStream input = new java.io.FileInputStream(file)) {
            return readBounded(input, 8 * 1024 * 1024);
        }
    }

    @NonNull
    private static byte[] readBounded(@NonNull InputStream input, long maxBytes) throws IOException {
        try (InputStream source = input; ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[16384];
            int count;
            while ((count = source.read(buffer)) != -1) {
                if ((long) output.size() + count > maxBytes) throw new IOException("本地插件脚本过大");
                output.write(buffer, 0, count);
            }
            return output.toByteArray();
        }
    }
}

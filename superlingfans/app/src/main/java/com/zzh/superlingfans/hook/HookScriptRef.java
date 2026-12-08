package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.MessageDigest;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** 本地明文脚本的不可变身份。 */
public final class HookScriptRef {
    private static final Pattern RUNTIME_VERSION = Pattern.compile(
            "(?:^|\\n)/\\*\\s*LINGFANS_RUNTIME_VERSION:\\s*([^\\s*]+)\\s*\\*/");
    private static final Pattern PLAN_BINDING = Pattern.compile(
            "(?:^|\\n)/\\*\\s*LINGFANS_PLAN_BINDING:\\s*([^\\s*]+)\\s*\\*/");

    @NonNull public final File plaintextFile;
    public final long releaseSequence;
    @NonNull public final String buildId;
    @NonNull public final String planId;
    @NonNull public final String runtimeContractId;
    @NonNull public final String runtimeVersion;
    @NonNull public final String sha256;
    public final long bytes;

    public HookScriptRef(@NonNull File plaintextFile, long releaseSequence,
                         @NonNull String buildId, @NonNull String planId,
                         @NonNull String runtimeContractId, @NonNull String runtimeVersion,
                         @NonNull String sha256, long bytes) {
        this.plaintextFile = plaintextFile;
        this.releaseSequence = releaseSequence;
        this.buildId = buildId;
        this.planId = planId;
        this.runtimeContractId = runtimeContractId;
        this.runtimeVersion = runtimeVersion;
        this.sha256 = sha256;
        this.bytes = bytes;
    }

    private volatile boolean contentVerified;

    public boolean verifyContent() {
        try {
            if (!plaintextFile.isFile() || plaintextFile.length() != bytes) {
                contentVerified = false;
                return false;
            }
            if (contentVerified) return true;
            byte[] data = Files.readAllBytes(plaintextFile.toPath());
            if (!verifyBytes(data)) return false;
            contentVerified = true;
            return true;
        } catch (Exception ignored) {
            contentVerified = false;
            return false;
        }
    }

    @NonNull
    public byte[] readValidated() throws Exception {
        if (!plaintextFile.isFile() || plaintextFile.length() != bytes) {
            contentVerified = false;
            throw new SecurityException("本地插件脚本校验失败");
        }
        // 单次读盘完成校验并返回字节，避免 verifyContent + readAllBytes 重复读盘与重复 SHA-256。
        byte[] data = Files.readAllBytes(plaintextFile.toPath());
        if (!contentVerified) {
            if (!verifyBytes(data)) throw new SecurityException("本地插件脚本校验失败");
            contentVerified = true;
        }
        return data;
    }

    private boolean verifyBytes(@NonNull byte[] data) throws Exception {
        if (data.length != bytes || !sha256.equals(sha256(data))) return false;
        String text = new String(data, StandardCharsets.UTF_8);
        Matcher runtime = RUNTIME_VERSION.matcher(text);
        if (!runtime.find() || !runtimeVersion.equals(runtime.group(1))) return false;
        Matcher binding = PLAN_BINDING.matcher(text);
        return binding.find() && binding.group(1).equals(planId + "|" + runtimeContractId);
    }

    @NonNull
    private static String sha256(@NonNull byte[] bytes) throws Exception {
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(bytes);
        StringBuilder result = new StringBuilder(digest.length * 2);
        for (byte value : digest) result.append(String.format("%02x", value & 0xff));
        return result.toString();
    }
}

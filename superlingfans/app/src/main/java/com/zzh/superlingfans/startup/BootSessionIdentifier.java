package com.zzh.superlingfans.startup;

import android.content.Context;
import android.os.SystemClock;
import android.provider.Settings;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * 无需 ADB 即可识别当前整机开机会话的标识生成器。
 *
 * <p>优先读取内核 {@code boot_id}，不可读时回退 {@link Settings.Global#BOOT_COUNT}，
 * 极端场景下再回退到开机时间窗口，确保同一次开机内稳定、跨整机重启变化。</p>
 */
public final class BootSessionIdentifier {
    private static final String PROC_BOOT_ID = "/proc/sys/kernel/random/boot_id";
    private static final Pattern BOOT_ID_PATTERN = Pattern.compile(
            "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-"
                    + "[0-9a-fA-F]{4}-[0-9a-fA-F]{12}");
    private static final long FALLBACK_BUCKET_MILLIS = 60_000L;

    private BootSessionIdentifier() {
    }

    @NonNull
    public static String current(@NonNull Context context) {
        String procBootId = readProcBootId();
        int bootCount = readBootCount(context.getApplicationContext());
        long bootEpochMillis = Math.max(0L,
                System.currentTimeMillis() - SystemClock.elapsedRealtime());
        return resolveToken(procBootId, bootCount, bootEpochMillis);
    }

    @NonNull
    static String resolveToken(@Nullable String procBootId,
                               int bootCount,
                               long bootEpochMillis) {
        if (procBootId != null) {
            String trimmed = procBootId.trim();
            if (BOOT_ID_PATTERN.matcher(trimmed).matches()) {
                return "boot_id:" + trimmed.toLowerCase(Locale.ROOT);
            }
        }
        if (bootCount > 0) {
            return "boot_count:" + bootCount;
        }
        long bucket = Math.max(0L, bootEpochMillis) / FALLBACK_BUCKET_MILLIS;
        return "boot_epoch:" + bucket;
    }

    @Nullable
    private static String readProcBootId() {
        File file = new File(PROC_BOOT_ID);
        if (!file.canRead()) {
            return null;
        }
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(new FileInputStream(file), StandardCharsets.UTF_8))) {
            return reader.readLine();
        } catch (Exception ignored) {
            return null;
        }
    }

    private static int readBootCount(@NonNull Context context) {
        try {
            return Settings.Global.getInt(
                    context.getContentResolver(), Settings.Global.BOOT_COUNT, -1);
        } catch (RuntimeException ignored) {
            return -1;
        }
    }
}

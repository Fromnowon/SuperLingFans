package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/** 华勤车机 Wi-Fi 自动恢复的断线扫描间隔参数与业务回读。 */
public final class WifiAutoRecoveryFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_wifi_auto_recovery_interval";
    private static final String ENABLED_PROP = "debug.lf.wifi_auto_recovery_enabled";
    static final int MIN_SECONDS = 5;
    static final int MAX_SECONDS = 15;

    @Override public boolean accepts(@Nullable String value) {
        return "off".equals(value) || parseSeconds(value) != null;
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop ro.build.version.sdk"));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return "33".equals(sdk) ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        Integer seconds = parseSeconds(value);
        if (seconds == null) throw new IllegalArgumentException("扫描间隔必须为 5 至 15 秒");
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, seconds + "\n");
        return new PreparedHookRequest(texts, Integer.toString(seconds));
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        if (!"1".equals(enabled)) {
            return new HookFeatureReadback("off", "已关闭", true, Collections.emptyMap());
        }
        String raw = firstLine(transport.shell("sed -n '1p' " + CONFIG_PATH));
        Integer seconds = parseSeconds(raw);
        if (seconds == null) {
            return new HookFeatureReadback("unknown", "无法读取扫描间隔", false,
                    Collections.emptyMap());
        }
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("intervalSeconds", Integer.toString(seconds));
        return new HookFeatureReadback(Integer.toString(seconds), seconds + " 秒", true,
                attributes);
    }

    @Override public boolean actualMatches(
            @NonNull String value, @NonNull HookFeatureReadback actual) {
        return actual.valid && value.equals(actual.value);
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @Nullable static Integer parseSeconds(@Nullable String value) {
        if (value == null || !value.matches("\\d+")) return null;
        try {
            int seconds = Integer.parseInt(value);
            return seconds >= MIN_SECONDS && seconds <= MAX_SECONDS
                    && Integer.toString(seconds).equals(value) ? seconds : null;
        } catch (NumberFormatException ignored) {
            return null;
        }
    }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }
}

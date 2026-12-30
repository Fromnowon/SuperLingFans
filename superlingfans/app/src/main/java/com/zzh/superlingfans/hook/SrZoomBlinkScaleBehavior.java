package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;

/** 智驾 SR 打灯缩放强度比例行为（0~100% 整数，或 "off"）；参数经配置文件在注入前下发与热更新。 */
public final class SrZoomBlinkScaleBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_sr_zoom_blink_pct";
    public static final String APPLIED_PCT_PROP = "debug.lf.sr_zoom_blink_pct";
    public static final String ENABLED_PROP = "debug.lf.sr_zoom_enabled";
    public static final String DEFAULT_PCT = "100";

    @Override public boolean accepts(@Nullable String value) {
        if (value == null) return false;
        String trimmed = value.trim();
        if ("off".equals(trimmed)) return true;
        return parsePct(trimmed) != null;
    }

    @NonNull @Override public String normalize(@NonNull String value) {
        String trimmed = value.trim();
        if ("off".equals(trimmed)) return "off";
        Integer pct = parsePct(trimmed);
        if (pct == null) throw new IllegalArgumentException("打灯缩放强度须为 0~100 的整数百分比");
        return Integer.toString(pct);
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value.trim());
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        return transport.connect() ? RuntimeSupport.SUPPORTED : RuntimeSupport.CONNECTION_UNAVAILABLE;
    }

    @NonNull @Override public PreparedHookRequest prepare(@NonNull String value,
                                                          @NonNull HookRuntimeTransport transport) {
        String normalized = normalize(value);
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, normalized + "\n");
        return new PreparedHookRequest(texts, normalized);
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        String applied = firstLine(transport.shell("getprop " + APPLIED_PCT_PROP));
        return validateReadback(enabled, applied);
    }

    @NonNull
    static HookFeatureReadback validateReadback(@NonNull String enabled, @NonNull String applied) {
        if ("0".equals(enabled)) {
            return offReadback();
        }
        if (!"1".equals(enabled)) {
            return HookFeatureReadback.unknown("无法读取打灯缩放参数");
        }
        Integer pct = parsePct(applied);
        if (pct == null) {
            return HookFeatureReadback.unknown("无法读取打灯缩放参数");
        }
        Map<String, String> attrs = new LinkedHashMap<>();
        attrs.put("blinkPct", Integer.toString(pct));
        return new HookFeatureReadback(Integer.toString(pct), labelFor(pct), true, attrs);
    }

    @NonNull
    private static HookFeatureReadback offReadback() {
        Map<String, String> attrs = new LinkedHashMap<>();
        attrs.put("blinkPct", "off");
        return new HookFeatureReadback("off", "已关闭", true, attrs);
    }

    @NonNull
    static String labelFor(int pct) {
        if (pct == 0) return "0%（App 原始默认比例）";
        if (pct == 100) return "100%（完整打灯缩放）";
        return String.format(Locale.ROOT, "打灯缩放强度 %d%%", pct);
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        if (!actual.valid || !accepts(value)) return false;
        return normalize(value).equals(actual.value);
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @Nullable static Integer parsePct(@Nullable String raw) {
        if (raw == null) return null;
        String s = raw.trim();
        if (s.isEmpty() || !s.matches("\\d{1,3}")) return null;
        try {
            int v = Integer.parseInt(s);
            return v >= 0 && v <= 100 ? v : null;
        } catch (NumberFormatException ignored) {
            return null;
        }
    }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }
}

package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/** 顶栏 V2 单行配置的唯一规范化模型。 */
public final class TopbarConfig {
    public static final int SCHEMA_VERSION = 2;
    public static final List<String> METRICS = Collections.unmodifiableList(Arrays.asList(
            "metric_power", "metric_energy", "metric_trip_energy",
            "metric_trip_average_energy", "metric_dynamic_range", "metric_voltage",
            "metric_trip_distance"));
    public static final List<Integer> AUTO_CLOSE_SECONDS = Collections.unmodifiableList(
            Arrays.asList(3, 5, 10));
    public static final String PROFILE_F510C = "F510C";
    public static final String PROFILE_EQ100 = "EQ100";
    public static final String PROFILE_EQ100L = "EQ100L";
    public static final String PROFILE_F510S = "f510s";
    public static final String PROFILE_F410S = "f410s";
    public static final String PROFILE_HUAQIN = "HUAQIN";

    private final List<String> residentMetrics;
    private final int popupAutoCloseSeconds;
    private final boolean showDateWeekday;
    private final List<String> hiddenElements;

    private TopbarConfig(@NonNull List<String> residentMetrics, int popupAutoCloseSeconds,
                         boolean showDateWeekday, @NonNull List<String> hiddenElements) {
        this.residentMetrics = Collections.unmodifiableList(new ArrayList<>(residentMetrics));
        this.popupAutoCloseSeconds = popupAutoCloseSeconds;
        this.showDateWeekday = showDateWeekday;
        this.hiddenElements = Collections.unmodifiableList(new ArrayList<>(hiddenElements));
    }

    @NonNull public List<String> residentMetrics() { return residentMetrics; }
    public int popupAutoCloseSeconds() { return popupAutoCloseSeconds; }
    public boolean showDateWeekday() { return showDateWeekday; }
    @NonNull public List<String> hiddenElements() { return hiddenElements; }

    @NonNull
    public static TopbarConfig defaultFor(@NonNull String profile) {
        List<String> hidden = new ArrayList<>();
        if (PROFILE_F510C.equals(profile) || PROFILE_EQ100.equals(profile)
                || PROFILE_EQ100L.equals(profile)) {
            hidden.add("hide_user_center");
            hidden.add("hide_message");
        } else if (PROFILE_F510S.equals(profile) || PROFILE_F410S.equals(profile)) {
            hidden.add("hide_location");
            hidden.add("hide_voice");
            hidden.add("hide_message");
        } else if (PROFILE_HUAQIN.equals(profile)) {
            hidden.add("hide_message");
            hidden.add("hide_microphone");
            hidden.add("hide_location");
        } else {
            throw new IllegalArgumentException("unknown topbar profile: " + profile);
        }
        return new TopbarConfig(Arrays.asList(
                "metric_power", "metric_energy", "metric_voltage"), 5, true, hidden);
    }

    @NonNull
    public static Set<String> allowedHiddenElements(@NonNull String profile) {
        if (PROFILE_F510C.equals(profile) || PROFILE_EQ100.equals(profile)
                || PROFILE_EQ100L.equals(profile)) {
            return orderedSet("hide_user_center", "hide_message");
        }
        if (PROFILE_F510S.equals(profile) || PROFILE_F410S.equals(profile)) {
            return orderedSet("hide_upload", "hide_location", "hide_voice", "hide_usb",
                    "hide_dvr", "hide_message", "hide_bluetooth", "hide_wifi",
                    "hide_traffic", "hide_time");
        }
        if (PROFILE_HUAQIN.equals(profile)) {
            return orderedSet("hide_time", "hide_traffic", "hide_wifi", "hide_bluetooth",
                    "hide_message", "hide_dvr", "hide_usb", "hide_microphone",
                    "hide_location", "hide_wireless_charging", "hide_upload", "hide_adas");
        }
        throw new IllegalArgumentException("unknown topbar profile: " + profile);
    }

    @NonNull
    private static Set<String> orderedSet(@NonNull String... values) {
        return Collections.unmodifiableSet(new LinkedHashSet<>(Arrays.asList(values)));
    }

    /** 严格解析并按固定顺序规范化；非法输入直接抛出 IllegalArgumentException。 */
    @NonNull
    public static TopbarConfig parse(@NonNull String raw, @NonNull String profile) {
        Set<String> allowed = allowedHiddenElements(profile);
        if ("off".equals(raw.trim())) throw new IllegalArgumentException("off");
        if (raw.trim().isEmpty()) throw new IllegalArgumentException("empty config");
        try {
            JSONObject object = new JSONObject(raw.trim());
            Set<String> fields = new HashSet<>();
            java.util.Iterator<String> keys = object.keys();
            while (keys.hasNext()) fields.add(keys.next());
            Set<String> expected = new HashSet<>(Arrays.asList(
                    "schemaVersion", "residentMetrics", "popupAutoCloseSeconds",
                    "showDateWeekday", "hiddenElements"));
            if (!fields.equals(expected)) throw new IllegalArgumentException("unknown fields");
            Object schema = object.get("schemaVersion");
            if (!(schema instanceof Number)
                    || ((Number) schema).intValue() != SCHEMA_VERSION
                    || ((Number) schema).doubleValue() != SCHEMA_VERSION) {
                throw new IllegalArgumentException("schemaVersion");
            }
            JSONArray metricsArray = object.getJSONArray("residentMetrics");
            if (metricsArray.length() < 1 || metricsArray.length() > 3) {
                throw new IllegalArgumentException("residentMetrics count");
            }
            Set<String> metricSet = new LinkedHashSet<>();
            for (int i = 0; i < metricsArray.length(); i++) {
                Object metricValue = metricsArray.get(i);
                if (!(metricValue instanceof String)) {
                    throw new IllegalArgumentException("residentMetrics");
                }
                String metric = (String) metricValue;
                if (!METRICS.contains(metric) || !metricSet.add(metric)) {
                    throw new IllegalArgumentException("residentMetrics");
                }
            }
            List<String> metrics = new ArrayList<>();
            for (String metric : METRICS) if (metricSet.contains(metric)) metrics.add(metric);
            Object timeoutValue = object.get("popupAutoCloseSeconds");
            if (!(timeoutValue instanceof Number)
                    || ((Number) timeoutValue).doubleValue()
                    != ((Number) timeoutValue).intValue()) {
                throw new IllegalArgumentException("timeout");
            }
            int timeout = ((Number) timeoutValue).intValue();
            if (!AUTO_CLOSE_SECONDS.contains(timeout)) throw new IllegalArgumentException("timeout");
            Object showDateWeekdayValue = object.get("showDateWeekday");
            if (!(showDateWeekdayValue instanceof Boolean)) {
                throw new IllegalArgumentException("showDateWeekday");
            }
            JSONArray hiddenArray = object.getJSONArray("hiddenElements");
            Set<String> hiddenSet = new LinkedHashSet<>();
            for (int i = 0; i < hiddenArray.length(); i++) {
                Object hiddenValue = hiddenArray.get(i);
                if (!(hiddenValue instanceof String)) {
                    throw new IllegalArgumentException("hiddenElements");
                }
                String hidden = (String) hiddenValue;
                if (!allowed.contains(hidden) || !hiddenSet.add(hidden)) {
                    throw new IllegalArgumentException("hiddenElements");
                }
            }
            boolean showDateWeekday = (Boolean) showDateWeekdayValue;
            if (PROFILE_F510C.equals(profile)
                    && (!showDateWeekday || !hiddenSet.equals(allowed))) {
                throw new IllegalArgumentException("fixed F510C config");
            }
            List<String> hidden = new ArrayList<>();
            for (String token : allowed) if (hiddenSet.contains(token)) hidden.add(token);
            return new TopbarConfig(metrics, timeout, showDateWeekday, hidden);
        } catch (JSONException error) {
            throw new IllegalArgumentException("invalid V2 JSON", error);
        }
    }

    @NonNull
    public String toJson() {
        StringBuilder json = new StringBuilder(160);
        json.append("{\"schemaVersion\":2,\"residentMetrics\":[");
        appendArray(json, residentMetrics);
        json.append("],\"popupAutoCloseSeconds\":").append(popupAutoCloseSeconds)
                .append(",\"showDateWeekday\":").append(showDateWeekday)
                .append(",\"hiddenElements\":[");
        appendArray(json, hiddenElements);
        return json.append("]}").toString();
    }

    private static void appendArray(@NonNull StringBuilder json, @NonNull List<String> values) {
        for (int i = 0; i < values.size(); i++) {
            if (i > 0) json.append(',');
            json.append(JSONObject.quote(values.get(i)));
        }
    }

    @NonNull
    public String hash() {
        int hash = 0x811c9dc5;
        String value = toJson();
        for (int index = 0; index < value.length(); index++) {
            hash ^= value.charAt(index);
            hash *= 0x01000193;
        }
        return String.format(Locale.ROOT, "%08x", hash);
    }

    @NonNull
    public String mask(@NonNull String profile) {
        List<String> tokens = new ArrayList<>(METRICS);
        if (!PROFILE_F510C.equals(profile) && !PROFILE_EQ100.equals(profile)
                && !PROFILE_EQ100L.equals(profile)) tokens.add("metric_date_weekday");
        tokens.addAll(allowedHiddenElements(profile));
        Set<String> selected = new LinkedHashSet<>(residentMetrics);
        if (!PROFILE_F510C.equals(profile) && !PROFILE_EQ100.equals(profile)
                && !PROFILE_EQ100L.equals(profile) && showDateWeekday) {
            selected.add("metric_date_weekday");
        }
        selected.addAll(hiddenElements);
        long value = 0;
        for (int i = 0; i < tokens.size(); i++) if (selected.contains(tokens.get(i))) {
            value |= 1L << i;
        }
        return Long.toUnsignedString(value, 16);
    }

    @Nullable
    public static TopbarConfig tryParse(@Nullable String raw, @NonNull String profile) {
        if (raw == null || "off".equals(raw.trim())) return null;
        try { return parse(raw, profile); } catch (IllegalArgumentException ignored) { return null; }
    }
}

package com.zzh.superlingfans.hook;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.text.TextUtils;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONException;
import org.json.JSONObject;

import java.text.Collator;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.HashSet;

/** 全屏手势动作映射、反馈设置与远端回读。 */
public final class FullscreenGestureFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_fullscreen_gesture_config.json";
    private static final String ENABLED_PROP = "debug.lf.fullscreen_gesture_enabled";
    private static final String SDK_PROP = "ro.build.version.sdk";
    private static final String MODEL_COMMAND = "settings get global tice_car_model";
    private static final String JENKINS_MODEL_COMMAND = "getprop ro.vendor.jenkins_target_device";
    private static final String PRODUCT_MODEL_COMMAND = "getprop ro.product.model";
    private static final String PACKAGE_PATTERN = "[A-Za-z0-9_]+(?:\\.[A-Za-z0-9_]+)+";

    private final PackageManager packageManager;

    public FullscreenGestureFeatureBehavior(@NonNull Context context) {
        packageManager = context.getApplicationContext().getPackageManager();
    }

    @Override public boolean accepts(@Nullable String value) {
        if ("off".equals(value)) return true;
        GestureConfig config = GestureConfig.parse(value);
        return config != null && config.enabledCount() > 0 && areSelectableTargets(config);
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop " + SDK_PROP));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String model = normalizeModel(firstLine(transport.shell(MODEL_COMMAND)));
        if (model.isEmpty()) {
            model = normalizeModel(firstLine(transport.shell(JENKINS_MODEL_COMMAND)));
        }
        if (model.isEmpty()) {
            model = normalizeModel(firstLine(transport.shell(PRODUCT_MODEL_COMMAND)));
        }
        if (model.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return supportsRuntime(sdk, model)
                ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    static boolean supportsRuntime(@NonNull String sdk, @NonNull String model) {
        if ("33".equals(sdk)) return true;
        return "28".equals(sdk) && ("F510S".equals(model)
                || "F510C".equals(model) || "EQ100".equals(model));
    }

    /** 与车型档案解析保持一致的车型归一化；settings 返回 null 时继续走属性回退。 */
    static String normalizeModel(@Nullable String raw) {
        if (raw == null) return "";
        String value = raw.trim();
        if (value.isEmpty() || "null".equalsIgnoreCase(value)
                || "unknown".equalsIgnoreCase(value) || "0".equals(value)) {
            return "";
        }
        String upper = value.toUpperCase(Locale.ROOT);
        if (upper.startsWith("F510S") || upper.startsWith("510S")) return "F510S";
        if (upper.startsWith("F510C") || upper.startsWith("510C")) return "F510C";
        if (upper.startsWith("EQ100") || upper.startsWith("Q100")) return "EQ100";
        if (upper.startsWith("F511S") || "HUAQIN".equals(upper)) return "HUAQIN";
        return upper;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        GestureConfig config = GestureConfig.parse(value);
        if (config == null || config.enabledCount() == 0 || !areSelectableTargets(config)) {
            throw new IllegalArgumentException("请至少配置一个可用的手势动作");
        }
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, config.toJson() + "\n");
        return new PreparedHookRequest(texts, config.toJson());
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        if (!"1".equals(enabled)) {
            return new HookFeatureReadback("off", "已关闭", true, Collections.emptyMap());
        }
        GestureConfig config = GestureConfig.parse(firstLine(
                transport.shell("sed -n '1p' " + CONFIG_PATH)));
        if (config == null || !areSelectableTargets(config)) {
            return new HookFeatureReadback("unknown", "无法读取手势设置", false,
                    Collections.emptyMap());
        }
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("enabledCount", String.valueOf(config.enabledCount()));
        attributes.put("sensitivity", config.sensitivity);
        attributes.put("trailEnabled", String.valueOf(config.feedback.trailEnabled));
        attributes.put("toastEnabled", String.valueOf(config.feedback.toastEnabled));
        attributes.put("runtimeConfigHash", firstLine(
                transport.shell("getprop debug.lf.fullscreen_gesture_config_hash")));
        return new HookFeatureReadback(config.toJson(), config.summary(),
                true, attributes);
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        GestureConfig expected = GestureConfig.parse(value);
        GestureConfig readback = GestureConfig.parse(actual.value);
        return actual.valid && expected != null && expected.equals(readback)
                && HookPlanExecutor.configHash(expected.toJson()).equals(
                actual.attributes.get("runtimeConfigHash"));
    }

    @Override public boolean storedConfigurationMatches(
            @NonNull String value, @NonNull HookFeatureReadback actual) {
        GestureConfig expected = GestureConfig.parse(value);
        GestureConfig readback = GestureConfig.parse(actual.value);
        return actual.valid && expected != null && expected.equals(readback);
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @Nullable @Override public List<HookCatalog.Option> resolveOptions(
            @NonNull List<HookCatalog.Option> declaredOptions,
            @NonNull HookRuntimeTransport transport) {
        Intent launcher = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> activities = packageManager.queryIntentActivities(launcher, 0);
        Map<String, HookCatalog.Option> unique = new LinkedHashMap<>();
        for (ResolveInfo resolveInfo : activities) {
            if (resolveInfo.activityInfo == null || resolveInfo.activityInfo.applicationInfo == null) {
                continue;
            }
            ApplicationInfo applicationInfo = resolveInfo.activityInfo.applicationInfo;
            String packageName = applicationInfo.packageName;
            if (packageManager.getLaunchIntentForPackage(packageName) == null) {
                continue;
            }
            unique.put(packageName, new HookCatalog.Option(
                    packageName, safeLabel(resolveInfo, applicationInfo), "启动应用"));
        }
        List<HookCatalog.Option> apps = new ArrayList<>(unique.values());
        Collator collator = Collator.getInstance(Locale.CHINA);
        apps.sort((left, right) -> collator.compare(left.label, right.label));
        List<HookCatalog.Option> options = new ArrayList<>(declaredOptions);
        options.addAll(apps);
        return Collections.unmodifiableList(options);
    }

    boolean isSelectablePackage(@Nullable String packageName) {
        if (TextUtils.isEmpty(packageName) || !packageName.matches(PACKAGE_PATTERN)) {
            return false;
        }
        try {
            packageManager.getApplicationInfo(packageName, 0);
            return packageManager.getLaunchIntentForPackage(packageName) != null;
        } catch (PackageManager.NameNotFoundException ignored) {
            return false;
        }
    }

    private boolean areSelectableTargets(@NonNull GestureConfig config) {
        for (GestureAction action : config.gestures.values()) {
            if (GestureAction.LAUNCH_APP.equals(action.type)
                    && !isSelectablePackage(action.packageName)) return false;
        }
        return true;
    }

    @NonNull private String safeLabel(@NonNull ResolveInfo resolveInfo,
                                      @NonNull ApplicationInfo applicationInfo) {
        CharSequence label = resolveInfo.loadLabel(packageManager);
        if (TextUtils.isEmpty(label)) label = applicationInfo.loadLabel(packageManager);
        return TextUtils.isEmpty(label) ? applicationInfo.packageName : label.toString().trim();
    }

    static final class GestureConfig {
        static final int SCHEMA_VERSION = 2;
        private static final String[] DIRECTIONS = {"up", "down", "left", "right"};
        @NonNull static final List<String> GESTURE_KEYS = buildGestureKeys();

        @NonNull final String sensitivity;
        @NonNull final Feedback feedback;
        @NonNull final Map<String, GestureAction> gestures;

        private GestureConfig(@NonNull String sensitivity,
                              @NonNull Feedback feedback,
                              @NonNull Map<String, GestureAction> gestures) {
            this.sensitivity = sensitivity;
            this.feedback = feedback;
            this.gestures = Collections.unmodifiableMap(new LinkedHashMap<>(gestures));
        }

        @Nullable static GestureConfig parse(@Nullable String value) {
            if (value == null || value.isEmpty() || "off".equals(value)) return null;
            try {
                JSONObject json = new JSONObject(value);
                JSONObject values = json.optJSONObject("gestures");
                JSONObject feedbackJson = json.optJSONObject("feedback");
                Object schemaVersion = json.opt("schemaVersion");
                if (json.length() != 4 || !(schemaVersion instanceof Number)
                        || ((Number) schemaVersion).doubleValue() != SCHEMA_VERSION
                        || values == null || feedbackJson == null
                        || values.length() != GESTURE_KEYS.size()) {
                    return null;
                }
                Feedback feedback = Feedback.parse(feedbackJson);
                if (feedback == null) return null;
                Map<String, GestureAction> gestures = new LinkedHashMap<>();
                for (String key : GESTURE_KEYS) {
                    if (!values.has(key)) return null;
                    GestureAction action = GestureAction.parse(values.optJSONObject(key));
                    if (action == null) return null;
                    gestures.put(key, action);
                }
                return create(json.optString("sensitivity", ""), feedback, gestures);
            } catch (JSONException ignored) {
                return null;
            }
        }

        @Nullable private static GestureConfig create(
                @Nullable String sensitivity, @NonNull Feedback feedback,
                @NonNull Map<String, GestureAction> gestures) {
            if (!("high".equals(sensitivity) || "standard".equals(sensitivity)
                    || "low".equals(sensitivity)) || gestures.size() != GESTURE_KEYS.size()) {
                return null;
            }
            for (String key : GESTURE_KEYS) {
                if (gestures.get(key) == null) return null;
            }
            return new GestureConfig(sensitivity, feedback, gestures);
        }

        @NonNull String toJson() {
            JSONObject json = new JSONObject();
            JSONObject values = new JSONObject();
            try {
                json.put("schemaVersion", SCHEMA_VERSION);
                json.put("sensitivity", sensitivity);
                json.put("feedback", feedback.toJson());
                for (String key : GESTURE_KEYS) values.put(key, gestures.get(key).toJson());
                json.put("gestures", values);
                return json.toString();
            } catch (JSONException impossible) {
                throw new IllegalStateException("无法生成手势设置", impossible);
            }
        }

        int enabledCount() {
            int count = 0;
            for (GestureAction action : gestures.values()) {
                if (!GestureAction.NONE.equals(action.type)) count++;
            }
            return count;
        }

        @NonNull String summary() {
            String sensitivityLabel = "high".equals(sensitivity) ? "高灵敏度"
                    : "low".equals(sensitivity) ? "低灵敏度" : "标准灵敏度";
            return "已启用 " + enabledCount() + " 个手势 · " + sensitivityLabel;
        }

        @NonNull private static List<String> buildGestureKeys() {
            List<String> keys = new ArrayList<>();
            for (int fingers = 2; fingers <= 5; fingers++) {
                for (String direction : DIRECTIONS) {
                    keys.add(fingers + "_" + direction);
                }
            }
            return Collections.unmodifiableList(keys);
        }

        @Override public boolean equals(@Nullable Object other) {
            if (this == other) return true;
            if (!(other instanceof GestureConfig)) return false;
            GestureConfig config = (GestureConfig) other;
            return sensitivity.equals(config.sensitivity)
                    && feedback.equals(config.feedback)
                    && gestures.equals(config.gestures);
        }

        @Override public int hashCode() {
            int result = sensitivity.hashCode();
            result = 31 * result + feedback.hashCode();
            return 31 * result + gestures.hashCode();
        }
    }

    static final class Feedback {
        final boolean trailEnabled;
        final boolean toastEnabled;

        Feedback(boolean trailEnabled, boolean toastEnabled) {
            this.trailEnabled = trailEnabled;
            this.toastEnabled = toastEnabled;
        }

        @Nullable static Feedback parse(@NonNull JSONObject json) {
            if (json.length() != 2 || !json.has("trailEnabled") || !json.has("toastEnabled")
                    || !(json.opt("trailEnabled") instanceof Boolean)
                    || !(json.opt("toastEnabled") instanceof Boolean)) return null;
            return new Feedback(json.optBoolean("trailEnabled"), json.optBoolean("toastEnabled"));
        }

        @NonNull JSONObject toJson() throws JSONException {
            JSONObject json = new JSONObject();
            json.put("trailEnabled", trailEnabled);
            json.put("toastEnabled", toastEnabled);
            return json;
        }

        @Override public boolean equals(@Nullable Object other) {
            if (this == other) return true;
            if (!(other instanceof Feedback)) return false;
            Feedback value = (Feedback) other;
            return trailEnabled == value.trailEnabled && toastEnabled == value.toastEnabled;
        }

        @Override public int hashCode() {
            return (trailEnabled ? 1 : 0) * 31 + (toastEnabled ? 1 : 0);
        }
    }

    static final class GestureAction {
        static final String NONE = "none";
        static final String LAUNCH_APP = "launch_app";
        private static final Set<String> TYPES = new HashSet<>();
        static {
            Collections.addAll(TYPES, NONE, LAUNCH_APP, "back", "home",
                    "force_stop_foreground", "restart_foreground",
                    "media_play_pause", "media_previous", "media_next");
        }

        @NonNull final String type;
        @Nullable final String packageName;

        private GestureAction(@NonNull String type, @Nullable String packageName) {
            this.type = type;
            this.packageName = packageName;
        }

        @NonNull static GestureAction none() { return new GestureAction(NONE, null); }

        @Nullable static GestureAction launchApp(@Nullable String packageName) {
            String value = packageName == null ? "" : packageName.trim();
            return value.matches(PACKAGE_PATTERN) ? new GestureAction(LAUNCH_APP, value) : null;
        }

        @Nullable static GestureAction parse(@Nullable JSONObject json) {
            if (json == null) return null;
            String type = json.optString("type", "").trim();
            if (!TYPES.contains(type)) return null;
            if (LAUNCH_APP.equals(type)) {
                if (json.length() != 2) return null;
                return launchApp(json.optString("packageName", ""));
            }
            return json.length() == 1 ? new GestureAction(type, null) : null;
        }

        @NonNull JSONObject toJson() throws JSONException {
            JSONObject json = new JSONObject();
            json.put("type", type);
            if (LAUNCH_APP.equals(type)) json.put("packageName", packageName);
            return json;
        }

        @Override public boolean equals(@Nullable Object other) {
            if (this == other) return true;
            if (!(other instanceof GestureAction)) return false;
            GestureAction action = (GestureAction) other;
            return type.equals(action.type) && java.util.Objects.equals(packageName, action.packageName);
        }

        @Override public int hashCode() {
            return 31 * type.hashCode() + (packageName == null ? 0 : packageName.hashCode());
        }
    }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }
}

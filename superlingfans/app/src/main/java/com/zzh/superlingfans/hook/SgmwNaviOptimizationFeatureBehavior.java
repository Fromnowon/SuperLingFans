package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/** 原厂地图优化的严格配置、运行支持与远端回读。 */
public final class SgmwNaviOptimizationFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_sgmw_navi_optimization_config.json";
    public static final String DEFAULT_CONFIG = "{\"debugOverlay\":false}";
    static final String SUPPORTED_MAP_VERSION = "650.2.0.0.409.1752213266727";

    private static final String ENABLED_PROP = "debug.lf.sgmw_navi_opt_enabled";
    private static final String CONFIG_HASH_PROP = "debug.lf.sgmw_navi_opt_config_hash";

    @Override public boolean accepts(@Nullable String value) {
        return Config.parse(value) != null;
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return Config.parse(value) != null;
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop ro.build.version.sdk"));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        if (!"33".equals(sdk)) return RuntimeSupport.UNSUPPORTED;
        String packagePath = firstLine(transport.shell("pm path com.sgmw.navi"));
        if (packagePath.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        if (!packagePath.startsWith("package:")) return RuntimeSupport.UNSUPPORTED;
        String version = firstLine(transport.shell(
                "dumpsys package com.sgmw.navi | sed -n 's/.*versionName=//p' | head -n 1"));
        if (version.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return SUPPORTED_MAP_VERSION.equals(version)
                ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        Config config = Config.parse(value);
        if (config == null) throw new IllegalArgumentException("调试信息设置无效");
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, config.toJson() + "\n");
        return new PreparedHookRequest(texts, config.toJson());
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        if (!"1".equals(enabled)) {
            return new HookFeatureReadback("off", "已关闭", true,
                    Collections.emptyMap());
        }
        Config config = Config.parse(firstLine(
                transport.shell("sed -n '1p' " + CONFIG_PATH)));
        if (config == null) {
            return new HookFeatureReadback("unknown", "无法读取调试信息设置", false,
                    Collections.emptyMap());
        }
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("runtimeConfigHash", firstLine(
                transport.shell("getprop " + CONFIG_HASH_PROP)));
        return new HookFeatureReadback(config.toJson(), config.summary(), true, attributes);
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        Config expected = Config.parse(value);
        Config readback = Config.parse(actual.value);
        return actual.valid && expected != null && expected.equals(readback)
                && HookPlanExecutor.configHash(expected.toJson()).equals(
                actual.attributes.get("runtimeConfigHash"));
    }

    @Override public boolean storedConfigurationMatches(
            @NonNull String value, @NonNull HookFeatureReadback actual) {
        Config expected = Config.parse(value);
        Config readback = Config.parse(actual.value);
        return actual.valid && expected != null && expected.equals(readback);
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @NonNull private static String firstLine(@Nullable String output) {
        if (output == null) return "";
        String normalized = output.replace("\r", "").trim();
        int newline = normalized.indexOf('\n');
        return newline >= 0 ? normalized.substring(0, newline).trim() : normalized;
    }

    static final class Config {
        final boolean debugOverlay;

        private Config(boolean debugOverlay) {
            this.debugOverlay = debugOverlay;
        }

        @Nullable static Config parse(@Nullable String value) {
            if (value == null || value.isEmpty() || "off".equals(value)) return null;
            try {
                JSONObject json = new JSONObject(value);
                if (json.length() != 1 || !json.has("debugOverlay")
                        || !(json.get("debugOverlay") instanceof Boolean)) {
                    return null;
                }
                return new Config(json.getBoolean("debugOverlay"));
            } catch (JSONException ignored) {
                return null;
            }
        }

        @NonNull String toJson() {
            return "{\"debugOverlay\":" + debugOverlay + "}";
        }

        @NonNull String summary() {
            return debugOverlay ? "调试信息已开启" : "调试信息已关闭";
        }

        @Override public boolean equals(@Nullable Object other) {
            return other instanceof Config
                    && debugOverlay == ((Config) other).debugOverlay;
        }

        @Override public int hashCode() {
            return debugOverlay ? 1 : 0;
        }
    }
}

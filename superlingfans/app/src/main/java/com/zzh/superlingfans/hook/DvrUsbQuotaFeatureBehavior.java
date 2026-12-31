package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/** 行车记录仪 U 盘配额比例配置行为：协议接受 "off" 或单行规范化 JSON，注入前下发配置文件。 */
public final class DvrUsbQuotaFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_dvr_usb_quota_config";
    public static final String CONFIG_HASH_PROP = "debug.lf.dvr_usb_quota_config_hash";
    public static final String ENABLED_PROP = "debug.lf.dvr_usb_quota_enabled";
    public static final String PROFILE_PROP = "debug.lf.dvr_usb_quota_profile";
    public static final String EXPECTED_PROFILE = "F410S";
    private static final String SDK_PROP = "ro.build.version.sdk";

    @Override public boolean accepts(@Nullable String value) {
        if (value == null) return false;
        String normalized = value.trim();
        if ("off".equals(normalized)) return true;
        if (normalized.isEmpty() || "none".equals(normalized)) return false;
        return DvrUsbQuotaConfig.tryParse(normalized) != null;
    }

    @NonNull @Override public String normalize(@NonNull String value) {
        if ("off".equals(value.trim())) return "off";
        return DvrUsbQuotaConfig.parse(value).toJson();
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value.trim());
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop " + SDK_PROP));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return "28".equals(sdk) ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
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
        String raw = firstLine(transport.shell("cat " + CONFIG_PATH + " 2>/dev/null"));
        String hash = firstLine(transport.shell("getprop " + CONFIG_HASH_PROP));
        String actualProfile = firstLine(transport.shell("getprop " + PROFILE_PROP));
        return validateReadback(enabled, raw, hash, actualProfile);
    }

    @NonNull
    static HookFeatureReadback validateReadback(@NonNull String enabled, @NonNull String raw,
                                                 @NonNull String hash,
                                                 @NonNull String actualProfile) {
        // 热开关被置 0 时插件已在运行时释放并交回原厂配额，直接视为干净的关闭态
        if ("0".equals(enabled)) {
            return offReadback();
        }
        if ("off".equals(raw)) {
            String expectedOffHash = HookPlanExecutor.configHash("off");
            if (!expectedOffHash.equalsIgnoreCase(hash)) {
                return HookFeatureReadback.unknown("无法读取当前配额比例");
            }
            return offReadback();
        }
        DvrUsbQuotaConfig config = DvrUsbQuotaConfig.tryParse(raw);
        if (config == null || !"1".equals(enabled)
                || !config.hash().equalsIgnoreCase(hash)
                || !EXPECTED_PROFILE.equals(actualProfile)) {
            return HookFeatureReadback.unknown("无法读取当前配额比例");
        }
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("hash", config.hash());
        attributes.put("profile", EXPECTED_PROFILE);
        attributes.put("normal", Integer.toString(config.normal()));
        attributes.put("emergent", Integer.toString(config.emergent()));
        attributes.put("album", Integer.toString(config.album()));
        return new HookFeatureReadback(config.toJson(), config.summary(), true, attributes);
    }

    @NonNull
    private static HookFeatureReadback offReadback() {
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("hash", HookPlanExecutor.configHash("off"));
        return new HookFeatureReadback("off", "已关闭", true, attributes);
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        if (!actual.valid) return false;
        if ("off".equals(value.trim())) return "off".equals(actual.value);
        DvrUsbQuotaConfig expected = DvrUsbQuotaConfig.tryParse(value);
        DvrUsbQuotaConfig observed = DvrUsbQuotaConfig.tryParse(actual.value);
        return expected != null && observed != null && expected.toJson().equals(observed.toJson());
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }
}

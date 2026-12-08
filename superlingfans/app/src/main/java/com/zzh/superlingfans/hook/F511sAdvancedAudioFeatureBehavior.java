package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.audio.F511sAdvancedAudioMode;

import java.util.LinkedHashMap;
import java.util.Map;

/** 华勤车机高级音效行为；类名保留既有 F511S 协议资产标识。 */
public final class F511sAdvancedAudioFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH = "/data/local/tmp/lf_superlingfans_advanced_audio_mode";
    private static final String EXPECTED_APK = "SGMWSystemSetting_F511S";
    private static final String EXPECTED_F520M0_APK = "SGMWSystemSetting_F520MA";
    private static final String HARDWARE_ENABLED_PROP =
            "debug.lf.advanced_audio_hardware_enabled";
    private static final int INVALID = Integer.MIN_VALUE;

    @Override public boolean accepts(@Nullable String value) {
        return F511sAdvancedAudioMode.parse(value) != null;
    }
    @Override public boolean desiredEnabled(@NonNull String value) { return !"off".equals(value); }
    @Override public boolean requiresReconciliation(@NonNull String value) {
        return desiredEnabled(value);
    }
    @NonNull @Override public RuntimeSupport checkRuntimeSupport(@NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = transport.shell("getprop ro.build.version.sdk").trim();
        String path = transport.shell("pm path com.sgmw.systemsettings");
        return path.startsWith("ADB_") || sdk.startsWith("ADB_")
                ? RuntimeSupport.CONNECTION_UNAVAILABLE
                : ("33".equals(firstLine(sdk)) && isExpectedSystemSettingsApk(path)
                ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED);
    }
    @NonNull @Override public PreparedHookRequest prepare(@NonNull String value,
            @NonNull HookRuntimeTransport transport) {
        return prepareRequest(value);
    }

    @NonNull PreparedHookRequest prepareRequest(@NonNull String value) {
        F511sAdvancedAudioMode mode = F511sAdvancedAudioMode.parse(value);
        if (mode == null) throw new IllegalArgumentException("非法高级音效模式");
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, value + "\n");
        if (mode == F511sAdvancedAudioMode.OFF) {
            return new PreparedHookRequest(texts, value, "actual=off",
                    "hardware_enabled=false", "enable_global=0", "ui_hooks=");
        }
        int target = mode.type3d;
        return new PreparedHookRequest(texts, value, "actual=" + value,
                "hardware_enabled=true", "enable_global=1", "car_type=" + target,
                "global_type=" + target, "ui_hooks=");
    }
    @NonNull @Override public HookFeatureReadback readActual(@NonNull HookRuntimeTransport transport) {
        Boolean hardwareEnabled = parseHardwareEnabled(
                transport.shell("getprop " + HARDWARE_ENABLED_PROP));
        int enableGlobal = parseInt(transport.shell("settings get global android.car.3D_OR_EFFECT"));
        int carType = parseInt(transport.shell("settings get global android.car.VOLUME_3D_TYPE"));
        int globalType = parseInt(transport.shell("settings get global effect_3d"));
        if (enableGlobal != 0 && enableGlobal != 1) {
            return HookFeatureReadback.unknown("无法读取原车音效");
        }
        String value = resolveValue(hardwareEnabled, enableGlobal, carType, globalType);
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("hardwareEnabled", hardwareEnabled == null
                ? "unavailable" : Boolean.toString(hardwareEnabled));
        attributes.put("enableGlobal", Integer.toString(enableGlobal));
        attributes.put("carType", Integer.toString(carType));
        attributes.put("globalType", Integer.toString(globalType));
        attributes.put("agentMode", firstLine(transport.shell("getprop debug.lf.advanced_audio_mode")));
        if ("unknown".equals(value)) {
            return new HookFeatureReadback(value, "原车音效状态不一致", false, attributes);
        }
        String label = "off".equals(value) ? "已关闭"
                : ("dts".equals(value) ? "DTS" : "Arkamys");
        return new HookFeatureReadback(value, label, true, attributes);
    }
    @Override public boolean actualMatches(@NonNull String value, @NonNull HookFeatureReadback actual) {
        return actual.valid && value.equals(actual.value);
    }
    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    static boolean isExpectedSystemSettingsApk(@NonNull String path) {
        return path.contains(EXPECTED_APK) || path.contains(EXPECTED_F520M0_APK);
    }

    @NonNull static String resolveValue(@Nullable Boolean hardwareEnabled, int enableGlobal,
                                        int carType, int globalType) {
        if (enableGlobal == 0) {
            return hardwareEnabled == null || !hardwareEnabled ? "off" : "unknown";
        }
        if (hardwareEnabled == null || !hardwareEnabled
                || enableGlobal != 1 || carType != globalType) return "unknown";
        if (carType == F511sAdvancedAudioMode.DTS.type3d) return "dts";
        if (carType == F511sAdvancedAudioMode.ARKAMYS.type3d) return "arkamys";
        return "unknown";
    }

    @Nullable private static Boolean parseHardwareEnabled(@NonNull String raw) {
        if ("true".equals(firstLine(raw))) return true;
        if ("false".equals(firstLine(raw))) return false;
        return null;
    }

    private static int parseInt(@NonNull String raw) {
        try { return Integer.parseInt(raw.trim().split("\\s+")[0]); }
        catch (Exception ignored) { return INVALID; }
    }

    @NonNull private static String firstLine(@NonNull String raw) {
        int newline = raw.indexOf('\n');
        return (newline < 0 ? raw : raw.substring(0, newline)).trim();
    }
}

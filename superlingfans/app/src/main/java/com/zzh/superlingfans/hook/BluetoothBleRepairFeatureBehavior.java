package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.LinkedHashMap;
import java.util.Map;

/** BLE 修复的运行环境校验与业务状态回读。 */
public final class BluetoothBleRepairFeatureBehavior implements HookFeatureBehavior {
    static final String SYSTEM_JNI_SHA256 =
            "26c3c1778f4af9001033747c183ca63818784db158628c888e8f32b605a70cd7";
    static final String RAW_JNI_SHA256 =
            "80e13e1039fb1ef5ab8b008cfcdd3de7817db06d947678ecf636153426871592";
    private static final String SYSTEM_JNI = "/system/lib64/libbluetooth_jni.so";
    private static final String RAW_JNI = "/system/lib64/libbluetooth_jni_raw.so";
    private static final String STATE_PROP = "debug.lf.bluetooth_ble_repair_state";
    private static final String PHASE_PROP = "debug.lf.bluetooth_ble_repair_phase";
    private static final String ENABLED_PROP = "debug.lf.bluetooth_ble_repair_enabled";
    private static final String VERSION_PROP = "debug.lf.bluetooth_ble_repair_version";
    private static final String PROFILE_PROP = "debug.lf.bluetooth_ble_repair_profile";

    @Override public boolean accepts(@Nullable String value) {
        return "true".equals(value) || "false".equals(value);
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return "true".equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop ro.build.version.sdk"));
        if (sdk.startsWith("ADB_") || sdk.isEmpty()) {
            return RuntimeSupport.CONNECTION_UNAVAILABLE;
        }
        if ("33".equals(sdk)) return RuntimeSupport.SUPPORTED;
        if (!"28".equals(sdk)) return RuntimeSupport.UNSUPPORTED;
        return hashesMatch(readSha256(transport, SYSTEM_JNI), readSha256(transport, RAW_JNI))
                ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        return PreparedHookRequest.empty();
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String state = readProp(transport, STATE_PROP);
        String phase = readProp(transport, PHASE_PROP);
        String enabled = readProp(transport, ENABLED_PROP);
        String version = readProp(transport, VERSION_PROP);
        String profile = readProp(transport, PROFILE_PROP);
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("state", state);
        attributes.put("phase", phase);
        attributes.put("version", version);
        attributes.put("profile", profile);
        boolean active = "1".equals(enabled) && "ready".equals(state);
        boolean valid = "0".equals(enabled) || active;
        return new HookFeatureReadback(active ? "true" : "false",
                active ? "已启用" : "已关闭", valid, attributes);
    }

    @Override public boolean actualMatches(
            @NonNull String value, @NonNull HookFeatureReadback actual) {
        return actual.valid && value.equals(actual.value);
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    static boolean hashesMatch(@Nullable String systemHash, @Nullable String rawHash) {
        return SYSTEM_JNI_SHA256.equals(systemHash) && RAW_JNI_SHA256.equals(rawHash);
    }

    @NonNull
    private static String readSha256(@NonNull HookRuntimeTransport transport,
                                     @NonNull String path) {
        String output = transport.shell("sha256sum " + path + " 2>/dev/null");
        String line = firstLine(output);
        if (!line.matches("[0-9a-f]{64}\\s+\\S+")) return "";
        return line.substring(0, 64);
    }

    @NonNull
    private static String readProp(@NonNull HookRuntimeTransport transport,
                                   @NonNull String property) {
        return firstLine(transport.shell("getprop " + property));
    }

    @NonNull
    private static String firstLine(@NonNull String raw) {
        int newline = raw.indexOf('\n');
        return (newline < 0 ? raw : raw.substring(0, newline)).trim();
    }
}

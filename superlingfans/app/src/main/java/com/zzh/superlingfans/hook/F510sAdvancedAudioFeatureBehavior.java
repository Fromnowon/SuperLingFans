package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.audio.F510sAdvancedAudioMode;
import com.zzh.superlingfans.audio.F510sAdvancedAudioRestoreState;
import com.zzh.superlingfans.audio.F510sAdvancedAudioRestoreStore;
import com.zzh.superlingfans.audio.F510sAdvancedAudioSnapshot;

import org.json.JSONObject;

import java.util.LinkedHashMap;
import java.util.Map;

/** 星光 S 24 款 Android 9 AKM 3D 参数、快照和真实回读规则。 */
public final class F510sAdvancedAudioFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_f510s_advanced_audio_mode";
    private static final String PACKAGE = "com.sgmw.lingos.setting";
    private static final String EQ_KEY = "sgmw_key_eq_type";
    private static final String AKM_KEY = "sgmw_key_akm_value";
    private static final String FADER_KEY = "sgmw_effect_filed_fader";
    private static final String BALANCE_KEY = "sgmw_effect_filed_balance";
    private static final int DEFAULT_AKM_POSITION = 1;
    private static final int VERIFIED_AKM_POSITION = 1;
    private final F510sAdvancedAudioRestoreState restoreStore;

    public F510sAdvancedAudioFeatureBehavior(@NonNull F510sAdvancedAudioRestoreStore store) {
        restoreStore = store;
    }
    F510sAdvancedAudioFeatureBehavior(@NonNull F510sAdvancedAudioRestoreState store) {
        restoreStore = store;
    }

    @Override public boolean accepts(@Nullable String value) {
        return F510sAdvancedAudioMode.parse(value) != null;
    }
    @Override public boolean desiredEnabled(@NonNull String value) {
        return F510sAdvancedAudioMode.AKM_3D.value.equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(@NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String path = transport.shell("pm path " + PACKAGE);
        return path.startsWith("ADB_") ? RuntimeSupport.CONNECTION_UNAVAILABLE
                : (path.startsWith("package:") ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED);
    }

    @NonNull @Override public PreparedHookRequest prepare(@NonNull String value,
            @NonNull HookRuntimeTransport transport) {
        F510sAdvancedAudioMode mode = F510sAdvancedAudioMode.parse(value);
        if (mode == null) throw new IllegalArgumentException("非法高级音效模式");
        HookFeatureReadback current = readActual(transport);
        if (!current.valid) throw new IllegalStateException("无法读取当前原车音效");
        F510sAdvancedAudioSnapshot snapshot = resolveRestoreSnapshot(current, transport);
        if (snapshot == null) {
            throw new IllegalStateException("没有可恢复的原车状态");
        }
        if (snapshot.eq == 7 && snapshot.akm != VERIFIED_AKM_POSITION) {
            throw new IllegalStateException("原车 3D 参数未验证，无法安全恢复");
        }
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, configJson(mode.value, snapshot));
        boolean alreadyMatching = actualMatches(mode.value, current);
        if (alreadyMatching) {
            return new PreparedHookRequest(texts, mode.value,
                    "f510s_advanced_audio_result success",
                    "audio_write=skipped_already_matching",
                    "ui_hooks=installed", "ui_refresh visible=", "failed=0",
                    "final_readback=matched");
        }
        if (mode == F510sAdvancedAudioMode.AKM_3D) {
            return new PreparedHookRequest(texts, mode.value,
                    "f510s_advanced_audio_result success",
                    "hidl_evidence calls=", "target_matched=true",
                    "write_readback=matched", "ui_hooks=installed",
                    "ui_refresh visible=", "failed=0", "final_readback=matched");
        }
        return new PreparedHookRequest(texts, mode.value,
                "f510s_advanced_audio_result success", "hidl_evidence calls=",
                "write_readback=matched", "ui_hooks=installed", "ui_refresh visible=",
                "failed=0", "final_readback=matched");
    }

    @NonNull @Override public HookFeatureReadback readActual(@NonNull HookRuntimeTransport transport) {
        int eq = readSystem(transport, EQ_KEY);
        String akmRaw = readSystemRaw(transport, AKM_KEY);
        int akm = parseAkmValue(akmRaw);
        boolean akmPresent = hasPersistedAkmValue(akmRaw);
        int fader = readSystem(transport, FADER_KEY);
        int balance = readSystem(transport, BALANCE_KEY);
        if (!inRange(eq, 0, 7) || !inRange(akm, 0, 3)
                || !inRange(fader, -7, 7) || !inRange(balance, -7, 7)) {
            return HookFeatureReadback.unknown("无法读取原车音效");
        }
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("eq", Integer.toString(eq));
        attributes.put("akmPresent", Boolean.toString(akmPresent));
        attributes.put("akm", Integer.toString(akm));
        attributes.put("fader", Integer.toString(fader));
        attributes.put("balance", Integer.toString(balance));
        if (eq == 7 && akm != VERIFIED_AKM_POSITION) {
            return new HookFeatureReadback("unknown", "原车 3D 参数未验证", false, attributes);
        }
        boolean akm3d = eq == 7 && akm == VERIFIED_AKM_POSITION;
        return new HookFeatureReadback(akm3d ? "akm_3d" : "off",
                akm3d ? akm3dLabel() : originalEqLabel(eq), true, attributes);
    }

    @Override public boolean actualMatches(@NonNull String value, @NonNull HookFeatureReadback actual) {
        if (!actual.valid) return false;
        if (F510sAdvancedAudioMode.AKM_3D.value.equals(value)) {
            return "7".equals(actual.attributes.get("eq"))
                    && parseAttribute(actual, "akm") == VERIFIED_AKM_POSITION;
        }
        F510sAdvancedAudioSnapshot snapshot = restoreStore.snapshot();
        return snapshot != null
                && snapshot.eq == parseAttribute(actual, "eq")
                && snapshot.akmPresent == parseBooleanAttribute(actual, "akmPresent")
                && snapshot.akm == parseAttribute(actual, "akm")
                && snapshot.fader == parseAttribute(actual, "fader")
                && snapshot.balance == parseAttribute(actual, "balance");
    }

    @Override public boolean restoreAvailable() { return restoreStore.hasSnapshot(); }
    @Override public void commitSuccess(@NonNull String value) { if ("off".equals(value)) restoreStore.clear(); }

    @Nullable
    private F510sAdvancedAudioSnapshot resolveRestoreSnapshot(
            @NonNull HookFeatureReadback current,
            @NonNull HookRuntimeTransport transport) {
        F510sAdvancedAudioSnapshot snapshot = restoreStore.snapshot();
        if (snapshot != null) return snapshot;

        snapshot = safeCurrentSnapshot(current);
        if (snapshot == null) {
            snapshot = parsePersistedRestore(transport.shell("cat " + CONFIG_PATH));
        }
        if (snapshot == null || !restoreStore.saveIfAbsent(snapshot)) return null;
        return restoreStore.snapshot();
    }

    @Nullable
    static F510sAdvancedAudioSnapshot parsePersistedRestore(@Nullable String raw) {
        if (raw == null || raw.trim().isEmpty() || raw.startsWith("ADB_")) return null;
        try {
            JSONObject root = new JSONObject(raw.trim());
            int schema = root.getInt("schema");
            if ((schema != 1 && schema != F510sAdvancedAudioSnapshot.SCHEMA)
                    || !"F510S".equals(root.getString("model"))) {
                return null;
            }
            String mode = root.getString("mode");
            if (!"off".equals(mode) && !"akm_3d".equals(mode)) return null;
            JSONObject restore = root.getJSONObject("restore");
            int eq = restore.getInt("eq");
            boolean akmPresent = schema == 1 || restore.getBoolean("akmPresent");
            int akm = restore.getInt("akm");
            int fader = restore.getInt("fader");
            int balance = restore.getInt("balance");
            if (!inRange(eq, 0, 7) || !inRange(akm, 0, 3)
                    || !inRange(fader, -7, 7) || !inRange(balance, -7, 7)
                    || (!akmPresent && akm != DEFAULT_AKM_POSITION)
                    || (eq == 7 && akm != VERIFIED_AKM_POSITION)) {
                return null;
            }
            return new F510sAdvancedAudioSnapshot(eq, akmPresent, akm, fader, balance);
        } catch (Exception ignored) {
            return null;
        }
    }

    @Nullable
    static F510sAdvancedAudioSnapshot safeCurrentSnapshot(
            @NonNull HookFeatureReadback current) {
        if (!current.valid || "akm_3d".equals(current.value)) return null;
        return snapshotFrom(current);
    }

    @NonNull private static F510sAdvancedAudioSnapshot snapshotFrom(@NonNull HookFeatureReadback actual) {
        return new F510sAdvancedAudioSnapshot(parseAttribute(actual, "eq"),
                parseBooleanAttribute(actual, "akmPresent"),
                parseAttribute(actual, "akm"), parseAttribute(actual, "fader"),
                parseAttribute(actual, "balance"));
    }

    @NonNull private static String configJson(@NonNull String mode,
                                               @NonNull F510sAdvancedAudioSnapshot snapshot) {
        return "{\"schema\":" + F510sAdvancedAudioSnapshot.SCHEMA
                + ",\"model\":\"F510S\",\"mode\":\"" + mode
                + "\",\"restore\":{\"eq\":" + snapshot.eq
                + ",\"akmPresent\":" + snapshot.akmPresent + ",\"akm\":" + snapshot.akm
                + ",\"fader\":" + snapshot.fader + ",\"balance\":" + snapshot.balance + "}}\n";
    }

    private static int readSystem(@NonNull HookRuntimeTransport transport, @NonNull String key) {
        try { return Integer.parseInt(readSystemRaw(transport, key)); }
        catch (Exception ignored) { return Integer.MIN_VALUE; }
    }
    @NonNull private static String readSystemRaw(@NonNull HookRuntimeTransport transport,
                                                 @NonNull String key) {
        String raw = transport.shell("settings get system " + key).trim();
        return raw.isEmpty() ? "" : raw.split("\\s+")[0];
    }
    static int parseAkmValue(@Nullable String raw) {
        String value = raw == null ? "" : raw.trim();
        if ("null".equals(value)) return DEFAULT_AKM_POSITION;
        try { return Integer.parseInt(value); }
        catch (Exception ignored) { return Integer.MIN_VALUE; }
    }
    static boolean hasPersistedAkmValue(@Nullable String raw) {
        return raw != null && !"null".equals(raw.trim());
    }
    private static int parseAttribute(@NonNull HookFeatureReadback actual, @NonNull String key) {
        try { return Integer.parseInt(actual.attributes.get(key)); }
        catch (Exception ignored) { return Integer.MIN_VALUE; }
    }
    private static boolean parseBooleanAttribute(@NonNull HookFeatureReadback actual,
                                                 @NonNull String key) {
        return Boolean.parseBoolean(actual.attributes.get(key));
    }
    private static boolean inRange(int value, int min, int max) { return value >= min && value <= max; }
    @NonNull private static String akm3dLabel() {
        return "原车 AKM 3D";
    }
    @NonNull private static String originalEqLabel(int eq) {
        String[] labels = {"标准", "流行", "摇滚", "古典", "爵士", "自定义", "自定义", "3D"};
        return "原车音效 · " + labels[eq];
    }
}

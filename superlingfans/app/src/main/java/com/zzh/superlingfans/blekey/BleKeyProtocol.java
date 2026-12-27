package com.zzh.superlingfans.blekey;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Locale;

/**
 * 菱粉蓝牙钥匙（LingFen-Key-S3）USB CDC 串口单行 JSON 协议编解码与边界约束。
 */
public final class BleKeyProtocol {
    public static final int DEFAULT_UNLOCK_RSSI = -72;
    public static final int DEFAULT_LOCK_RSSI = -85;
    public static final int DEFAULT_LOCK_DELAY_SEC = 8;
    public static final int MIN_UNLOCK_RSSI = -85;
    public static final int MAX_UNLOCK_RSSI = -55;
    public static final int MIN_LOCK_RSSI = -95;
    public static final int MAX_LOCK_RSSI = -75;
    public static final int MIN_HYSTERESIS_DB = 10;
    public static final int MIN_LOCK_DELAY_SEC = 5;
    public static final int MAX_LOCK_DELAY_SEC = 25;

    private BleKeyProtocol() {
    }

    /** 车辆蓝牙数字钥匙凭据（仅在内存与硬件写入期间流转）。 */
    public static final class CarKeyCredentials {
        @NonNull public final String carMac;
        @NonNull public final String bleKey;
        @NonNull public final String masterKey;
        @NonNull public final String masterRandom;
        @NonNull public final String vin;
        @NonNull public final String carName;

        public CarKeyCredentials(@NonNull String carMac,
                                 @NonNull String bleKey,
                                 @NonNull String masterKey,
                                 @NonNull String masterRandom,
                                 @NonNull String vin,
                                 @NonNull String carName) {
            this.carMac = carMac;
            this.bleKey = bleKey;
            this.masterKey = masterKey;
            this.masterRandom = masterRandom;
            this.vin = vin;
            this.carName = carName;
        }

        public boolean isValid() {
            return !carMac.isEmpty() && !bleKey.isEmpty()
                    && !masterKey.isEmpty() && !masterRandom.isEmpty();
        }
    }

    /** ESP32-C3 / ESP32-S3 无感感应配置参数（兼容 v0.3.x 与 v0.4.x hidMode）。 */
    public static final class ProximitySettings {
        public static final int HID_MODE_MEDIA = 0;
        public static final int HID_MODE_KEYBOARD_COMPAT = 1;

        public final boolean enabled;
        public final int unlockRssi;
        public final int lockRssi;
        public final int lockDelaySec;
        public final int hidMode;

        public ProximitySettings(boolean enabled, int unlockRssi, int lockRssi, int lockDelaySec) {
            this(enabled, unlockRssi, lockRssi, lockDelaySec, HID_MODE_MEDIA);
        }

        public ProximitySettings(boolean enabled, int unlockRssi, int lockRssi, int lockDelaySec, int hidMode) {
            this.enabled = enabled;
            int clampedUnlock = clamp(unlockRssi, MIN_UNLOCK_RSSI, MAX_UNLOCK_RSSI);
            int clampedLock = clamp(lockRssi, MIN_LOCK_RSSI, MAX_LOCK_RSSI);
            if (clampedUnlock - clampedLock < MIN_HYSTERESIS_DB) {
                clampedLock = Math.max(MIN_LOCK_RSSI, clampedUnlock - 12);
            }
            this.unlockRssi = clampedUnlock;
            this.lockRssi = clampedLock;
            this.lockDelaySec = clamp(lockDelaySec, MIN_LOCK_DELAY_SEC, MAX_LOCK_DELAY_SEC);
            this.hidMode = (hidMode == HID_MODE_KEYBOARD_COMPAT) ? HID_MODE_KEYBOARD_COMPAT : HID_MODE_MEDIA;
        }
    }

    /** ESP32-C3 / ESP32-S3 实时状态快照（兼容 v0.3.x 与 v0.4.x 五菱盟主协议）。 */
    public static final class DeviceStatus {
        @NonNull public final String fwVersion;
        @NonNull public final String deviceName;
        @NonNull public final String chipType;
        @NonNull public final String chipMac;
        public final int flashMb;
        public final boolean hasLicenseField;
        public final boolean licensed;
        @NonNull public final String licenseTier;
        public final boolean hasHidModeField;
        public final int hidMode;
        public final boolean hasKey;
        @NonNull public final String carName;
        @NonNull public final String vin;
        @NonNull public final String carMac;
        @NonNull public final String bleKey;
        public final boolean isCarConnected;
        public final boolean isAuthenticated;
        public final boolean isUnlocked;
        public final boolean lastActionFailed;
        public final long rollingCounter;
        public final int bleTxPowerDbm;
        public final boolean proxEnabled;
        public final int unlockRssi;
        public final int lockRssi;
        public final int lockDelaySec;
        public final boolean phoneConnected;
        public final boolean ownerVerified;
        public final boolean pairingLocked;
        public final int liveRssi;
        @NonNull public final String state;
        public final int countdown;
        public final long freeHeap;

        private DeviceStatus(@NonNull JSONObject json) {
            this.fwVersion = json.optString("fwVersion", "");
            this.deviceName = json.optString("deviceName", "LingFen-Key-S3");
            this.chipType = json.optString("chipType", "");
            this.chipMac = formatMac(json.optString("chipMac", ""));
            this.flashMb = json.optInt("flashMb", 0);
            this.hasLicenseField = json.has("licensed");
            this.licensed = json.optBoolean("licensed", false);
            this.licenseTier = json.optString("licenseTier", "");
            this.hasHidModeField = json.has("hidMode");
            this.hidMode = json.optInt("hidMode", ProximitySettings.HID_MODE_MEDIA);
            this.hasKey = json.optBoolean("hasKey", false);
            this.carName = json.optString("carName", "");
            this.vin = json.optString("vin", "");
            this.carMac = json.optString("carMac", "");
            this.bleKey = json.optString("bleKey", "");
            this.isCarConnected = json.optBoolean("isCarConnected", false);
            this.isAuthenticated = json.optBoolean("isAuthenticated", false);
            this.isUnlocked = json.optBoolean("isUnlocked", false);
            this.lastActionFailed = json.optBoolean("lastActionFailed", false);
            this.rollingCounter = json.optLong("rollingCounter", 0L);
            this.bleTxPowerDbm = json.optInt("bleTxPowerDbm", 0);
            this.proxEnabled = json.optBoolean("proxEnabled", true);
            this.unlockRssi = json.optInt("unlockRssi", DEFAULT_UNLOCK_RSSI);
            this.lockRssi = json.optInt("lockRssi", DEFAULT_LOCK_RSSI);
            this.lockDelaySec = json.optInt("lockDelaySec", DEFAULT_LOCK_DELAY_SEC);
            this.phoneConnected = json.optBoolean("phoneConnected", false);
            this.ownerVerified = json.optBoolean("ownerVerified", false);
            this.pairingLocked = json.optBoolean("pairingLocked", false);
            this.liveRssi = json.optInt("liveRssi", 0);
            this.state = json.optString("state", "AWAY");
            this.countdown = json.optInt("countdown", 0);
            this.freeHeap = json.optLong("freeHeap", 0L);
        }

        @NonNull
        public ProximitySettings toProximitySettings() {
            return new ProximitySettings(proxEnabled, unlockRssi, lockRssi, lockDelaySec, hidMode);
        }
    }

    /** 通用指令回包。 */
    public static final class CommandReply {
        public final boolean ok;
        @NonNull public final String message;
        @NonNull public final JSONObject raw;

        public CommandReply(boolean ok, @NonNull String message, @NonNull JSONObject raw) {
            this.ok = ok;
            this.message = message;
            this.raw = raw;
        }
    }

    @NonNull
    public static String buildGetStatusCommand() {
        return "{\"cmd\":\"get_status\"}";
    }

    @NonNull
    public static String buildSetKeyCommand(@NonNull CarKeyCredentials creds, long unixTimeSec) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("cmd", "set_key");
            obj.put("carMac", formatMac(creds.carMac));
            obj.put("bleKey", formatBleKey(creds.bleKey));
            obj.put("masterKey", creds.masterKey.trim().toUpperCase(Locale.US));
            obj.put("masterRandom", creds.masterRandom.trim().toUpperCase(Locale.US));
            obj.put("vin", creds.vin.trim().toUpperCase(Locale.US));
            obj.put("carName", creds.carName.trim());
            if (unixTimeSec > 1700000000L) {
                obj.put("unixTime", unixTimeSec);
            }
            return obj.toString();
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    public static String buildSetConfigCommand(@NonNull ProximitySettings settings) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("cmd", "set_config");
            obj.put("enabled", settings.enabled);
            obj.put("unlockRssi", settings.unlockRssi);
            obj.put("lockRssi", settings.lockRssi);
            obj.put("lockDelaySec", settings.lockDelaySec);
            obj.put("hidMode", settings.hidMode);
            return obj.toString();
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    public static String buildSetLicenseCommand(@NonNull String sigHex, @NonNull String tier) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("cmd", "set_license");
            obj.put("sig", sigHex.trim().toUpperCase(Locale.US));
            String cleanTier = tier.trim().toLowerCase(Locale.US);
            obj.put("tier", cleanTier.isEmpty() ? "diy" : cleanTier);
            return obj.toString();
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    public static String buildActionCommand(@NonNull String actionType) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("cmd", "action");
            obj.put("type", actionType);
            return obj.toString();
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    public static String buildOpenPairingCommand(int durationSec) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("cmd", "open_pairing");
            obj.put("sec", clamp(durationSec, 10, 300));
            return obj.toString();
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    public static String buildClearBondsCommand() {
        return "{\"cmd\":\"clear_bonds\"}";
    }

    @NonNull
    public static String buildGetLogsCommand() {
        return "{\"cmd\":\"get_logs\"}";
    }

    @NonNull
    public static String buildClearLogsCommand() {
        return "{\"cmd\":\"clear_logs\"}";
    }

    @NonNull
    public static String buildResetKeyCommand() {
        return "{\"cmd\":\"reset_key\"}";
    }

    @NonNull
    public static String buildRebootCommand() {
        return "{\"cmd\":\"reboot\"}";
    }

    @Nullable
    public static DeviceStatus parseStatus(@Nullable String jsonLine) {
        if (jsonLine == null) return null;
        String trimmed = jsonLine.trim();
        if (!trimmed.startsWith("{")) return null;
        try {
            JSONObject obj = new JSONObject(trimmed);
            if (!obj.optBoolean("ok", false) || !"status".equals(obj.optString("type"))) {
                return null;
            }
            return new DeviceStatus(obj);
        } catch (JSONException e) {
            return null;
        }
    }

    @Nullable
    public static CommandReply parseCommandReply(@Nullable String jsonLine) {
        if (jsonLine == null) return null;
        String trimmed = jsonLine.trim();
        if (!trimmed.startsWith("{")) return null;
        try {
            JSONObject obj = new JSONObject(trimmed);
            if (!obj.has("ok")) return null;
            return new CommandReply(obj.optBoolean("ok", false), obj.optString("msg", ""), obj);
        } catch (JSONException e) {
            return null;
        }
    }

    @NonNull
    public static String formatMac(@Nullable String raw) {
        if (raw == null) return "";
        String clean = raw.replace(":", "").replace("-", "").replace(" ", "").trim().toUpperCase(Locale.US);
        if (clean.length() != 12) return raw.trim().toUpperCase(Locale.US);
        StringBuilder sb = new StringBuilder(17);
        for (int i = 0; i < 12; i += 2) {
            if (i > 0) sb.append(':');
            sb.append(clean, i, i + 2);
        }
        return sb.toString();
    }

    /** 格式化 8 位大写十六进制 bleKey（幂等，绝不对已转好的十六进制再按十进制解析）。 */
    @NonNull
    public static String formatBleKey(@Nullable String raw) {
        if (raw == null) return "";
        String clean = raw.trim().replace(" ", "").replace("-", "").toUpperCase(Locale.US);
        if (clean.startsWith("0X")) {
            clean = clean.substring(2);
        }
        if (clean.isEmpty()) return "";
        while (clean.length() < 8) {
            clean = "0" + clean;
        }
        return clean.length() > 8 ? clean.substring(clean.length() - 8) : clean;
    }

    /** 将五菱云端返回的十进制 keyId（如 1223629）转换为 8 位大写十六进制 bleKey（如 0012ABCD）。 */
    @NonNull
    public static String formatCloudKeyId(@Nullable String raw) {
        if (raw == null) return "";
        String trimmed = raw.trim();
        if (trimmed.isEmpty()) return "";
        if (trimmed.matches("^[0-9]+$")) {
            try {
                long num = Long.parseLong(trimmed);
                if (num > 0) {
                    return String.format(Locale.US, "%08X", num & 0xFFFFFFFFL);
                }
            } catch (NumberFormatException ignored) {
            }
        }
        return formatBleKey(trimmed);
    }

    private static int clamp(int value, int min, int max) {
        return Math.max(min, Math.min(max, value));
    }
}

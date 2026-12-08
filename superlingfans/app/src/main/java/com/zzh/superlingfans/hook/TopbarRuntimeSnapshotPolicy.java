package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.LinkedHashMap;
import java.util.Map;

/** 严格校验顶栏 Hook 的批量只读运行快照。 */
final class TopbarRuntimeSnapshotPolicy {
    static final class Expected {
        @NonNull final String bootId;
        @NonNull final String version;
        @NonNull final String profile;

        Expected(@NonNull String bootId, @NonNull String version, @NonNull String profile) {
            this.bootId = bootId;
            this.version = version;
            this.profile = profile;
        }
    }

    static final class Snapshot {
        @NonNull final String bootId;
        @NonNull final String elementsMask;
        @NonNull final String configHash;
        @NonNull final String configValue;

        Snapshot(@NonNull String bootId, @NonNull String elementsMask,
                 @NonNull String configHash, @NonNull String configValue) {
            this.bootId = bootId;
            this.elementsMask = elementsMask;
            this.configHash = configHash;
            this.configValue = configValue;
        }
    }

    private TopbarRuntimeSnapshotPolicy() { }

    @Nullable
    static Snapshot parse(@Nullable String output, @NonNull Expected expected) {
        if (output == null || output.startsWith("ADB_")
                || !HookBootCyclePolicy.isValidBootId(expected.bootId)) return null;
        Map<String, String> values = new LinkedHashMap<>();
        for (String line : output.split("\\r?\\n")) {
            int separator = line.indexOf('=');
            if (separator <= 0) continue;
            String key = line.substring(0, separator).trim();
            if (values.put(key, line.substring(separator + 1).trim()) != null) return null;
        }
        String bootId = value(values, "boot");
        String state = value(values, "state").toLowerCase(java.util.Locale.ROOT);
        String version = value(values, "version");
        String profile = value(values, "profile");
        String markerPid = value(values, "marker_pid");
        String elements = value(values, "elements");
        String configHash = value(values, "config_hash");
        String configMask = value(values, "config_mask");
        String rawConfig = value(values, "config");
        if (!expected.bootId.equalsIgnoreCase(bootId)
                || !expected.version.equals(version) || !expected.profile.equals(profile)
                || state.isEmpty() || "0".equals(state) || "disabled".equals(state)
                || state.contains("failed") || state.contains("error")
                || !isPositivePid(markerPid) || !containsPid(value(values, "target_pids"), markerPid)
                || !isHex(elements) || !isHash(configHash)) return null;
        String normalizedConfig;
        String expectedHash;
        String expectedMask;
        if ("off".equals(rawConfig)) {
            normalizedConfig = "off";
            expectedHash = HookPlanExecutor.configHash("off");
            expectedMask = "0";
        } else {
            TopbarConfig config = TopbarConfig.tryParse(rawConfig, expected.profile);
            if (config == null) return null;
            normalizedConfig = config.toJson();
            expectedHash = config.hash();
            expectedMask = config.mask(expected.profile);
        }
        if (!expectedHash.equalsIgnoreCase(configHash)
                || !expectedMask.equalsIgnoreCase(configMask)) return null;
        return new Snapshot(bootId, elements, configHash.toLowerCase(java.util.Locale.ROOT),
                normalizedConfig);
    }

    @NonNull
    private static String value(@NonNull Map<String, String> values, @NonNull String key) {
        String value = values.get(key);
        return value == null ? "" : value;
    }

    private static boolean isPositivePid(@NonNull String value) {
        try { return Integer.parseInt(value) > 0; } catch (NumberFormatException ignored) { return false; }
    }

    private static boolean containsPid(@NonNull String pids, @NonNull String expected) {
        for (String pid : pids.split("\\s+")) if (expected.equals(pid)) return true;
        return false;
    }

    private static boolean isHex(@NonNull String value) {
        return value.matches("[0-9a-fA-F]+");
    }

    private static boolean isHash(@NonNull String value) {
        return value.matches("[0-9a-fA-F]{8}");
    }
}

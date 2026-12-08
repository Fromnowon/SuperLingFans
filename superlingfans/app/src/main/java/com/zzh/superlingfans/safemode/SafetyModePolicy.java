package com.zzh.superlingfans.safemode;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Collection;
import java.util.Locale;

/**
 * 纯函数崩溃归因与安全模式计数规则。
 *
 * <p>只接受强证据，任何缺失、模糊或不可读的证据一律不计数，避免误判。</p>
 */
public final class SafetyModePolicy {
    public static final int THRESHOLD = 3;

    public static final String SYSTEM_SERVER = "system_server";
    public static final String SYSTEM_UI = "com.android.systemui";

    private static final String[] ABNORMAL_BOOT_REASON_TOKENS = {
            "watchdog", "kernel_panic", "kpanic", "wdt", "panic"
    };
    private static final String[] AGENT_MARKERS = {
            "frida-agent", "frida-gum", "memfd:frida", "lf_superlingfans", "lingfans"
    };

    private SafetyModePolicy() {
    }

    /** 崩溃证据的只读投影；process 为空表示无法识别进程，text 为空表示没有可读内容。 */
    public static final class Evidence {
        @NonNull public final String source;
        @NonNull public final String process;
        @NonNull public final String text;
        public final long wallTimeMillis;
        @NonNull public final String signature;

        public Evidence(@NonNull String source, @NonNull String process,
                        @NonNull String text, long wallTimeMillis) {
            this.source = source;
            this.process = process;
            this.text = text;
            this.wallTimeMillis = wallTimeMillis;
            this.signature = signatureOf(text, source);
        }
    }

    /** 整机重启的异常 bootreason 白名单；normalize 后包含任一 token 即视为异常。 */
    public static boolean isAbnormalBootReason(@Nullable String reason) {
        String normalized = reason == null ? "" : reason.toLowerCase(Locale.ROOT).trim();
        if (normalized.isEmpty()) return false;
        for (String token : ABNORMAL_BOOT_REASON_TOKENS) {
            if (normalized.contains(token)) return true;
        }
        return false;
    }

    /** 崩溃内容是否出现 Frida / 超级菱粉 agent 标记或插件专属诊断 tag。 */
    public static boolean containsAgentMarker(@Nullable String text,
                                              @Nullable Collection<String> extraMarkers) {
        String normalized = text == null ? "" : text.toLowerCase(Locale.ROOT);
        if (normalized.isEmpty()) return false;
        for (String marker : AGENT_MARKERS) {
            if (normalized.contains(marker)) return true;
        }
        if (extraMarkers != null) {
            for (String marker : extraMarkers) {
                if (marker != null && !marker.trim().isEmpty()
                        && normalized.contains(marker.trim().toLowerCase(Locale.ROOT))) {
                    return true;
                }
            }
        }
        return false;
    }

    public static boolean isCriticalSystemProcess(@Nullable String process) {
        return SYSTEM_SERVER.equals(process) || SYSTEM_UI.equals(process);
    }

    /**
     * 上一 boot 的强证据判定：
     * 崩溃进程必须是该 boot 已注入的插件目标进程，且内容含 agent 标记，
     * 或进程为 system_server/SystemUI 且本次开机 bootreason 异常。
     */
    public static boolean isStrongPreviousBootIncident(@Nullable Evidence evidence,
                                                       @NonNull Collection<String> injectionProcesses,
                                                       boolean abnormalBootReason) {
        return isStrongPreviousBootIncident(evidence, injectionProcesses,
                abnormalBootReason, null);
    }

    /**
     * 上一 boot 的强证据判定：
     * 崩溃进程必须是该 boot 已注入的插件目标进程，且内容含 agent 标记或插件诊断 tag，
     * 或进程为 system_server/SystemUI 且本次开机 bootreason 异常。
     */
    public static boolean isStrongPreviousBootIncident(@Nullable Evidence evidence,
                                                       @NonNull Collection<String> injectionProcesses,
                                                       boolean abnormalBootReason,
                                                       @Nullable Collection<String> extraMarkers) {
        if (evidence == null || !injectionProcesses.contains(evidence.process)) return false;
        if (containsAgentMarker(evidence.text, extraMarkers)) return true;
        return abnormalBootReason && isCriticalSystemProcess(evidence.process);
    }

    /**
     * 同一次开机内进程崩溃循环的强证据判定：
     * 崩溃进程必须是本 boot 已注入的插件目标进程，且内容必须含 agent 标记。
     */
    public static boolean isStrongSameBootIncident(@Nullable Evidence evidence,
                                                   @NonNull Collection<String> injectionProcesses) {
        return isStrongSameBootIncident(evidence, injectionProcesses, null);
    }

    /**
     * 同一次开机内进程崩溃循环的强证据判定：
     * 崩溃进程必须是本 boot 已注入的插件目标进程，且内容必须含 agent 标记或插件诊断 tag。
     */
    public static boolean isStrongSameBootIncident(@Nullable Evidence evidence,
                                                   @NonNull Collection<String> injectionProcesses,
                                                   @Nullable Collection<String> extraMarkers) {
        return evidence != null
                && injectionProcesses.contains(evidence.process)
                && containsAgentMarker(evidence.text, extraMarkers);
    }

    /** 连续计数：有归因崩溃 +1，干净周期清零。 */
    public static int nextConsecutiveCount(int current, boolean incident) {
        return incident ? current + 1 : 0;
    }

    public static boolean shouldEnterSafetyMode(int consecutiveCrashCount) {
        return consecutiveCrashCount >= THRESHOLD;
    }

    /** 同一 boot 内按 bootId + 进程 + 崩溃签名去重，防止同一事件重复计数。 */
    @NonNull
    public static String incidentKey(@NonNull String bootId, @NonNull Evidence evidence) {
        return bootId + "|" + evidence.process + "|" + evidence.signature;
    }

    /** 恢复快照中记录的插件数量；损坏或空 JSON 一律按 0 处理，不抛异常。 */
    public static int snapshotCount(@Nullable String snapshotJson) {
        if (snapshotJson == null || snapshotJson.trim().isEmpty()) return 0;
        try {
            return new JSONObject(snapshotJson).length();
        } catch (Exception ignored) {
            return 0;
        }
    }

    /** 快照 JSON 由引擎按 featureId 生成；校验最小结构，损坏时返回 0。 */
    public static boolean isValidSnapshot(@Nullable String snapshotJson) {
        if (snapshotJson == null || snapshotJson.trim().isEmpty()) return false;
        try {
            JSONObject root = new JSONObject(snapshotJson);
            if (root.length() == 0) return true;
            JSONArray ids = root.names();
            for (int index = 0; index < ids.length(); index++) {
                String id = ids.optString(index);
                if (id.isEmpty() || id.length() > 96) return false;
                JSONObject entry = root.optJSONObject(id);
                if (entry == null) return false;
                if (!entry.has("enabled") && !entry.has("value")) return false;
            }
            return true;
        } catch (Exception ignored) {
            return false;
        }
    }

    @NonNull
    private static String signatureOf(@NonNull String text, @NonNull String source) {
        if (text.trim().isEmpty()) return "empty:" + source;
        String firstLine = text.trim().split("\\r?\\n", 2)[0].trim();
        if (firstLine.length() > 200) firstLine = firstLine.substring(0, 200);
        return firstLine;
    }
}

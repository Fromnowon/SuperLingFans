package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbShellClient;

import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** 使用目录声明的 tag 同步车机日志，并转换为不含敏感字段的用户可读记录。 */
public final class FeatureDiagnosticLogCollector {
    private static final Pattern EPOCH_BRIEF_LINE = Pattern.compile(
            "^([0-9]+(?:\\.[0-9]+)?)\\s+[VDIWEF]/([^ (]+).*?:\\s?(.*)$");
    private static final Pattern EPOCH_THREAD_LINE = Pattern.compile(
            "^([0-9]+(?:\\.[0-9]+)?)\\s+[0-9]+\\s+[0-9]+\\s+[VDIWEF]\\s+([^ :]+)\\s*:\\s?(.*)$");
    private static final Pattern SSID = Pattern.compile("(?:ssid|SSID)=\\\"?([^, }\\\"]+)");
    private static final Pattern NETWORK_ID = Pattern.compile("networkId=(-?[0-9]+)");
    private static final Pattern SENSITIVE = Pattern.compile(
            "(?i)(password|psk|bssid|mac|gateway|ipAddress)=([^\\s,}]*)");

    private final AdbShellClient adbClient;

    public FeatureDiagnosticLogCollector(@NonNull AdbShellClient adbClient) {
        this.adbClient = adbClient;
    }

    public void synchronize(@NonNull PluginDiagnosticLogStore store,
                            @NonNull String featureId,
                            @NonNull String featureName,
                            @NonNull List<String> tags) {
        if (tags.isEmpty()) return;
        String bootId = adbClient.execute("cat /proc/sys/kernel/random/boot_id").trim();
        if (isFailure(bootId)) {
            store.record(featureId, featureName, "日志同步", PluginDiagnosticLogStore.Level.ERROR,
                    "暂时无法连接车机，日志同步未完成", bootId, 0);
            return;
        }
        store.ensureBoot(bootId);
        String output = adbClient.execute(buildLogcatCommand(tags));
        if (isFailure(output)) {
            store.record(featureId, featureName, "日志同步", PluginDiagnosticLogStore.Level.ERROR,
                    "日志同步失败，请稍后重试", output, 0);
            return;
        }
        for (String line : output.split("\\r?\\n")) {
            Matcher matcher = EPOCH_THREAD_LINE.matcher(line.trim());
            if (!matcher.matches()) matcher = EPOCH_BRIEF_LINE.matcher(line.trim());
            if (!matcher.matches() || !tags.contains(matcher.group(2))) continue;
            long timestamp = (long) (Double.parseDouble(matcher.group(1)) * 1000D);
            String raw = redact(matcher.group(3));
            Presentation presentation = present(raw);
            store.recordExternal(timestamp, featureId, featureName, presentation.action,
                    presentation.level, presentation.result, raw,
                    matcher.group(2) + '|' + matcher.group(1) + '|' + raw);
        }
    }

    @NonNull
    static String buildLogcatCommand(@NonNull List<String> tags) {
        StringBuilder command = new StringBuilder("logcat -d -t 200 -v epoch");
        for (String tag : tags) command.append(" -s ").append(tag).append(":V");
        return command.append(" '*:S'").toString();
    }

    @NonNull
    static String redact(@NonNull String raw) {
        return PluginDiagnosticLogStore.redact(
                SENSITIVE.matcher(raw).replaceAll("$1=[已隐藏]"));
    }

    @NonNull
    static Presentation present(@NonNull String raw) {
        String lower = raw.toLowerCase(Locale.ROOT);
        PluginDiagnosticLogStore.Level level = lower.contains("fatal")
                || lower.contains("failed") || lower.contains("exception")
                ? PluginDiagnosticLogStore.Level.ERROR
                : lower.contains("unavailable") || lower.contains("mismatch")
                || lower.contains("rejected") || lower.contains("skipped")
                ? PluginDiagnosticLogStore.Level.ATTENTION
                : PluginDiagnosticLogStore.Level.NORMAL;
        String action = "运行";
        String result = "状态已更新";
        if (lower.contains("java_available")) { action = "初始化"; result = "运行环境已就绪"; }
        else if (lower.contains("hooks_already_installed")) { action = "初始化"; result = "功能已安装，无需重复处理"; }
        else if (lower.contains("hooks_installed")) { action = "初始化"; result = "功能已安装" + pidSuffix(raw); }
        else if (lower.contains("wifi_task_queued")) { action = "任务"; result = "恢复任务已排队"; }
        else if (lower.contains("wifi_task_started")) { action = "任务"; result = "恢复任务开始执行"; }
        else if (lower.contains("wifi_task_finished")) { action = "任务"; result = "恢复任务执行完成"; }
        else if (lower.contains("wifi_task")) { action = "任务"; result = level == PluginDiagnosticLogStore.Level.ERROR ? "恢复任务执行失败" : "恢复任务未能执行"; }
        else if (lower.contains("saved_network") || lower.contains("configured_network")) { action = "保存网络"; result = readableNetworkResult(raw); }
        else if (lower.contains("network_reenabled")) { action = "恢复网络"; result = "已恢复保存网络" + networkIdSuffix(raw); }
        else if (lower.contains("recovery_complete")) { action = "恢复网络"; result = countResult(raw, "本次已恢复 ", " 个网络"); }
        else if (lower.contains("scan_callback")) { action = "扫描结果"; result = lower.contains("unavailable") ? "扫描回调未到达" : countResult(raw, "已收到扫描结果，共 ", " 个网络"); }
        else if (lower.contains("scan") && lower.contains("failed")) { action = "扫描"; result = "扫描未能完成"; }
        else if (lower.contains("scan")) { action = "扫描"; result = "已触发扫描"; }
        else if (lower.contains("connection_state")) { action = "连接"; result = "连接状态已变化" + networkIdSuffix(raw); }
        else if (lower.contains("validation")) { action = "网络验证"; result = lower.contains("forced") ? "网络验证已通过" + networkIdSuffix(raw) : "网络验证结果已更新"; }
        else if (lower.contains("disabled") || lower.contains("feature_off")) { action = "功能开关"; result = "功能已关闭，已跳过本次动作"; }
        else if (level == PluginDiagnosticLogStore.Level.ERROR) { action = "异常"; result = "运行出现异常，请刷新后重试"; }
        else if (lower.contains("diagnostic_observer_unavailable")) { action = "状态观察"; result = "部分状态观察暂不可用，不影响自动恢复"; }
        Matcher ssid = SSID.matcher(raw);
        return new Presentation(level, action, result, ssid.find() ? stripQuotes(ssid.group(1)) : "");
    }

    private static boolean isFailure(@NonNull String value) {
        return value.isEmpty() || value.startsWith("ADB_NOT_CONNECTED") || value.startsWith("ADB_ERROR:");
    }

    @NonNull private static String pidSuffix(@NonNull String raw) {
        Matcher matcher = Pattern.compile("(?:pid|PID)=([0-9]+)").matcher(raw);
        return matcher.find() ? "，进程 " + matcher.group(1) : "";
    }

    @NonNull private static String networkIdSuffix(@NonNull String raw) {
        Matcher matcher = NETWORK_ID.matcher(raw);
        return matcher.find() ? "（编号 " + matcher.group(1) + "）" : "";
    }

    @NonNull private static String countResult(@NonNull String raw, @NonNull String prefix,
                                               @NonNull String suffix) {
        Matcher matcher = Pattern.compile("(?:count|recovered)=([0-9]+)").matcher(raw);
        return matcher.find() ? prefix + matcher.group(1) + suffix : prefix + "0" + suffix;
    }

    @NonNull private static String readableNetworkResult(@NonNull String raw) {
        String lower = raw.toLowerCase(Locale.ROOT);
        if (lower.contains("eligible=true")) return "可用于自动恢复" + networkIdSuffix(raw);
        if (lower.contains("excluded") || lower.contains("eligible=false")) return "已排除：不符合自动恢复条件" + networkIdSuffix(raw);
        return countResult(raw, "已检查 ", " 个保存网络");
    }

    @NonNull private static String stripQuotes(@NonNull String value) {
        return value.replace("\\\"", "").replace("\"", "").trim();
    }

    static final class Presentation {
        final PluginDiagnosticLogStore.Level level;
        final String action;
        final String result;
        final String networkName;
        Presentation(PluginDiagnosticLogStore.Level level, String action, String result,
                     String networkName) {
            this.level = level; this.action = action; this.result = result;
            this.networkName = networkName;
        }
    }
}

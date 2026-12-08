package com.zzh.superlingfans.hook;

import android.content.Context;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.runtime.FeatureDiagnosticLogCollector;
import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

/** Owns diagnostic storage, collection and user-safe diagnostic wording. */
final class HookEngineDiagnostics {
    private final PluginDiagnosticLogStore store;
    private final FeatureDiagnosticLogCollector collector;

    HookEngineDiagnostics(@NonNull Context context, @NonNull AdbShellClient adbClient) {
        collector = new FeatureDiagnosticLogCollector(adbClient);
        store = new PluginDiagnosticLogStore(new File(context.getFilesDir(),
                "plugin-diagnostics"));
    }

    void synchronize(@NonNull HookCatalog.Feature feature,
                     @NonNull HookCatalog.Variant variant) {
        List<String> tags = diagnosticTags(variant);
        if (!tags.isEmpty()) {
            collector.synchronize(store, feature.id, feature.title, tags);
        }
    }

    void ensureBoot(@NonNull String bootId, long startedAt) {
        store.ensureBoot(bootId, startedAt);
    }

    /** 导出当前启动周期的诊断时间线；只读，不触发刷新或落盘。 */
    @NonNull
    String toJson(boolean vehicleConnected) {
        return store.toJson(null, null, vehicleConnected);
    }

    void recordSystem(@NonNull PluginDiagnosticLogStore.Level level,
                      @NonNull String stage, @NonNull String summary) {
        store.recordSystem(level, stage, summary);
    }

    void record(@NonNull HookCatalog.Feature feature, @NonNull String stage,
                @NonNull PluginDiagnosticLogStore.Level level,
                @NonNull String summary, @Nullable String detail, int retryAttempt) {
        store.record(feature.id, feature.title, stage, level, summary, detail, retryAttempt);
    }

    @NonNull
    static PluginDiagnosticLogStore.Level levelForState(@NonNull String state) {
        if ("FAILED".equals(state) || "INJECTOR_MISSING".equals(state)
                || "VERIFICATION_FAILED".equals(state) || "CLEAR_FAILED".equals(state)
                || "RESTART_FAILED".equals(state)) {
            return PluginDiagnosticLogStore.Level.ERROR;
        }
        if ("RUNNING".equals(state) || "DISABLED".equals(state)) {
            return PluginDiagnosticLogStore.Level.NORMAL;
        }
        return PluginDiagnosticLogStore.Level.ATTENTION;
    }

    @NonNull
    static String stageForState(@NonNull String state) {
        if ("RUNNING".equals(state) || "RUNNING_PARTIAL".equals(state)
                || "PENDING".equals(state)) return "运行确认";
        if ("DISABLED".equals(state) || "CLEARING".equals(state)
                || "CLEAR_FAILED".equals(state)) return "关闭清除";
        if ("RESTARTING".equals(state) || "RESTART_FAILED".equals(state)) return "重启应用";
        if ("WAITING_TARGET".equals(state)) return "目标进程检查";
        return "运行检查";
    }

    @NonNull
    static String safeFeatureReason(@NonNull String state, @Nullable String message) {
        if ("RUNNING".equals(state)) return "插件运行正常";
        if ("RUNNING_PARTIAL".equals(state)) return "部分服务仍在等待连接";
        if ("INJECTOR_MISSING".equals(state)) return "插件未安装";
        if ("WAITING_TARGET".equals(state)) return "等待原车服务启动";
        if ("WAITING_CONNECTION".equals(state)) return "正在连接车机";
        if ("DISABLED".equals(state)) return "插件已关闭并清除";
        if ("PENDING".equals(state)) return "正在等待运行确认";
        if ("REAPPLY_REQUIRED".equals(state)) return "当前服务需要重新应用";
        if ("UNSUPPORTED".equals(state)) return "当前车机或系统不适用";
        String safe = message == null ? "" : message.trim();
        return safe.isEmpty() ? "插件状态需要关注" : safe;
    }

    @NonNull
    static String profileDetail(@NonNull VehicleProfileResolver.Profile profile) {
        return "known=" + profile.known + "; model=" + profile.modelLabel
                + "; display=" + profile.display;
    }

    @NonNull
    private static List<String> diagnosticTags(@NonNull HookCatalog.Variant variant) {
        List<String> tags = new ArrayList<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.diagnosticTag != null && !plan.diagnosticTag.isEmpty()) {
                tags.add(plan.diagnosticTag);
            }
        }
        return tags;
    }
}

package com.zzh.superlingfans.safemode;

import android.util.Log;

import androidx.annotation.NonNull;

import org.json.JSONObject;

import java.util.Collection;
import java.util.List;

/**
 * 安全模式编排：跨 boot 崩溃归因、连续计数、进入/解除与注入事件登记。
 */
public final class SafetyModeCoordinator implements SafetyModeEventSink {
    public static final String METHOD_GET = "safetyMode.get";
    public static final String METHOD_RELEASE = "safetyMode.release";

    public interface SnapshotProvider {
        @NonNull
        String snapshotJson();
    }

    public static final class BootTransitionResult {
        public final boolean safetyEntered;

        private BootTransitionResult(boolean safetyEntered) {
            this.safetyEntered = safetyEntered;
        }
    }

    private static final String TAG = "SuperLingFansSafety";

    private final SafetyModePersistence store;
    private final SafetyModeEvidenceSource evidenceSource;
    private volatile SnapshotProvider snapshotProvider;

    public SafetyModeCoordinator(@NonNull SafetyModePersistence store,
                                 @NonNull SafetyModeEvidenceSource evidenceSource) {
        this.store = store;
        this.evidenceSource = evidenceSource;
    }

    public void setSnapshotProvider(@NonNull SnapshotProvider snapshotProvider) {
        this.snapshotProvider = snapshotProvider;
    }

    public boolean isActive() {
        return store.isActive();
    }

    public boolean cleanupCompleted() {
        return store.cleanupCompleted();
    }

    public void markCleanupCompleted() {
        store.setCleanupCompleted(true);
    }

    public void markExpectedShutdown() {
        store.markExpectedShutdown();
    }

    /**
     * 启动周期确认后调用一次：
     * 有上一 boot 台账且存在强证据崩溃则连续计数 +1，否则清零；
     * 无上一 boot 台账（应用未运行或证据不可读）一律清零，宁可不触发也不误判。
     */
    @NonNull
    public BootTransitionResult onBootTransition(@NonNull String previousBootId,
                                                 @NonNull String currentBootId,
                                                 long currentStartedAtMillis,
                                                 @NonNull Collection<String> enabledFeatureIds,
                                                 @NonNull Collection<String> diagnosticTags) {
        SafetyModeStore.Ledger previous = previousBootId.isEmpty()
                ? null : store.findLedger(previousBootId);
        int count = store.consecutiveCrashCount();
        boolean entered = false;
        if (previous != null) {
            boolean incident = false;
            if (previous.pluginsActive && !previous.expectedShutdown) {
                List<SafetyModePolicy.Evidence> evidence = evidenceSource.previousBootEvidence(
                        previous.startedAtMillis, currentStartedAtMillis);
                boolean abnormalReason = SafetyModePolicy.isAbnormalBootReason(
                        evidenceSource.currentBootReason());
                incident = hasStrongPreviousBootIncident(
                        evidence, previous.injectionProcesses(), abnormalReason,
                        diagnosticTags);
            }
            count = SafetyModePolicy.nextConsecutiveCount(count, incident);
            store.setConsecutiveCrashCount(count);
            if (SafetyModePolicy.shouldEnterSafetyMode(count)) {
                enterSafetyMode("reboot_crash_attribution");
                entered = true;
            }
        } else {
            store.setConsecutiveCrashCount(0);
            count = 0;
        }
        boolean expectedShutdown = store.consumePendingExpectedShutdown();
        store.beginBoot(currentBootId, currentStartedAtMillis,
                !enabledFeatureIds.isEmpty(), expectedShutdown);
        return new BootTransitionResult(entered);
    }

    /** 同 boot 内目标进程崩溃循环检测：只认 crash buffer 中含 agent 标记的强证据。 */
    public void scanAndRecordCurrentBootIncidents(
            @NonNull Collection<String> diagnosticTags) {
        if (store.isActive()) return;
        SafetyModeStore.Ledger current = store.currentLedger();
        if (current == null || !current.pluginsActive) return;
        List<SafetyModePolicy.Evidence> evidenceList =
                evidenceSource.currentCrashBufferEvidence();
        for (SafetyModePolicy.Evidence evidence : evidenceList) {
            if (!SafetyModePolicy.isStrongSameBootIncident(
                    evidence, current.injectionProcesses(), diagnosticTags)) continue;
            String key = SafetyModePolicy.incidentKey(current.bootId, evidence);
            if (store.hasIncidentKey(current.bootId, key)) continue;
            store.recordIncidentKey(current.bootId, key);
            int count = SafetyModePolicy.nextConsecutiveCount(
                    store.consecutiveCrashCount(), true);
            store.setConsecutiveCrashCount(count);
            Log.w(TAG, "同启动周期归因崩溃: process=" + evidence.process
                    + ", count=" + count);
            if (SafetyModePolicy.shouldEnterSafetyMode(count)) {
                enterSafetyMode("process_crash_loop");
                return;
            }
        }
    }

    @Override
    public void recordInjection(@NonNull String featureId,
                                @NonNull String planId,
                                @NonNull List<String> processes,
                                @NonNull List<Integer> pids) {
        SafetyModeStore.Ledger current = store.currentLedger();
        if (current == null) return;
        long now = System.currentTimeMillis();
        int size = Math.min(processes.size(), pids.size());
        for (int index = 0; index < size; index++) {
            String process = processes.get(index);
            Integer pid = pids.get(index);
            if (process == null || process.isEmpty() || pid == null) continue;
            store.recordInjection(current.bootId, featureId, planId,
                    process, pid, now);
        }
    }

    /** 用户解除：清空门禁、快照与计数，由调用方触发守护巡检恢复插件。 */
    public boolean release() {
        boolean wasActive = store.isActive();
        store.release();
        Log.i(TAG, "用户解除安全模式 wasActive=" + wasActive);
        return wasActive;
    }

    @NonNull
    public String snapshotJson() {
        JSONObject root = new JSONObject();
        try {
            root.put("active", store.isActive());
            root.put("enteredAtMillis", store.enteredAtMillis());
            root.put("consecutiveCrashCount", store.consecutiveCrashCount());
            root.put("threshold", SafetyModePolicy.THRESHOLD);
            root.put("cleanupCompleted", store.cleanupCompleted());
            root.put("lastReason", store.lastReason());
            root.put("restoreSnapshotCount", store.restoreSnapshotCount());
        } catch (Exception ignored) {
            // 字段均为基础类型，正常不会失败。
        }
        return root.toString();
    }

    private boolean hasStrongPreviousBootIncident(
            @NonNull List<SafetyModePolicy.Evidence> evidenceList,
            @NonNull Collection<String> injectionProcesses,
            boolean abnormalBootReason,
            @NonNull Collection<String> diagnosticTags) {
        for (SafetyModePolicy.Evidence evidence : evidenceList) {
            if (SafetyModePolicy.isStrongPreviousBootIncident(
                    evidence, injectionProcesses, abnormalBootReason, diagnosticTags)) {
                Log.w(TAG, "上一启动周期归因崩溃: process=" + evidence.process
                        + ", source=" + evidence.source);
                return true;
            }
        }
        return false;
    }

    private void enterSafetyMode(@NonNull String reason) {
        String snapshot = snapshotProvider == null ? "{}" : snapshotProvider.snapshotJson();
        store.enter(snapshot, reason);
        Log.w(TAG, "进入安全模式: " + reason);
    }
}

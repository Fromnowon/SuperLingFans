package com.zzh.superlingfans.safemode;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 安全模式持久化的窄接口，便于纯 JVM 测试。 */
public interface SafetyModePersistence {
    boolean isActive();

    long enteredAtMillis();

    int consecutiveCrashCount();

    void setConsecutiveCrashCount(int count);

    @NonNull
    String lastReason();

    boolean cleanupCompleted();

    void setCleanupCompleted(boolean completed);

    @Nullable
    String restoreSnapshotJson();

    int restoreSnapshotCount();

    void enter(@NonNull String restoreSnapshotJson, @NonNull String reason);

    void release();

    void markExpectedShutdown();

    boolean consumePendingExpectedShutdown();

    @Nullable
    SafetyModeStore.Ledger currentLedger();

    @Nullable
    SafetyModeStore.Ledger findLedger(@NonNull String bootId);

    void beginBoot(@NonNull String bootId, long startedAtMillis,
                   boolean pluginsActive, boolean expectedShutdown);

    void recordInjection(@NonNull String bootId, @NonNull String featureId,
                         @NonNull String planId, @NonNull String process,
                         int pid, long wallTimeMillis);

    boolean hasIncidentKey(@NonNull String bootId, @NonNull String key);

    void recordIncidentKey(@NonNull String bootId, @NonNull String key);
}

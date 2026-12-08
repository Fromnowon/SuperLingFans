package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.Set;

/**
 * 保存用户操作期间到达的目标进程事件，避免事件回调在用户任务期间被直接丢弃。
 * 该类只处理时序决策，不负责调和、注入或线程调度。
 */
final class ProcessEventReconciliationBuffer {
    enum Action { IGNORE, DEFERRED, SUBMIT_NOW }

    private final Object lock = new Object();
    private final LinkedHashSet<String> pending = new LinkedHashSet<>();

    @NonNull
    Action onTargetProcessStarted(@NonNull Set<String> featureIds,
                                  boolean userWorkPending,
                                  boolean paused,
                                  boolean safetyMode) {
        if (featureIds.isEmpty()) return Action.IGNORE;
        synchronized (lock) {
            if (paused || safetyMode) {
                pending.clear();
                return Action.IGNORE;
            }
            if (userWorkPending) {
                pending.addAll(featureIds);
                return Action.DEFERRED;
            }
            return Action.SUBMIT_NOW;
        }
    }

    @NonNull
    Set<String> drainAfterUserOperation(boolean userWorkPending,
                                        boolean paused,
                                        boolean safetyMode) {
        synchronized (lock) {
            if (paused || safetyMode) {
                pending.clear();
                return Collections.emptySet();
            }
            if (userWorkPending || pending.isEmpty()) {
                return Collections.emptySet();
            }
            LinkedHashSet<String> drained = new LinkedHashSet<>(pending);
            pending.clear();
            return drained;
        }
    }

    @NonNull
    Set<String> snapshot() {
        synchronized (lock) {
            return new LinkedHashSet<>(pending);
        }
    }

    void clear() {
        synchronized (lock) {
            pending.clear();
        }
    }
}

package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import java.util.LinkedHashSet;
import java.util.Set;
import java.util.function.Consumer;

/** 去重保存待恢复插件，每次只提交一项，让用户任务可在插件边界抢占。 */
public final class FeatureReconciliationQueue {
    private final Object lock = new Object();
    private final LinkedHashSet<String> pending = new LinkedHashSet<>();
    private final RuntimeWorkScheduler scheduler;
    private final Consumer<String> reconciler;
    private boolean taskScheduled;
    private String runningFeatureId;

    public FeatureReconciliationQueue(@NonNull RuntimeWorkScheduler scheduler,
                                      @NonNull Consumer<String> reconciler) {
        this.scheduler = scheduler;
        this.reconciler = reconciler;
    }

    public void offerAll(@NonNull Set<String> featureIds) {
        synchronized (lock) {
            for (String featureId : featureIds) {
                if (!featureId.equals(runningFeatureId)) pending.add(featureId);
            }
            scheduleNextLocked();
        }
    }

    public void offerFirst(@NonNull String featureId) {
        synchronized (lock) {
            if (featureId.equals(runningFeatureId)) return;
            LinkedHashSet<String> reordered = new LinkedHashSet<>();
            reordered.add(featureId);
            reordered.addAll(pending);
            pending.clear();
            pending.addAll(reordered);
            scheduleNextLocked();
        }
    }

    public void cancel(@NonNull String featureId) {
        synchronized (lock) { pending.remove(featureId); }
    }

    public void clear() {
        synchronized (lock) { pending.clear(); }
    }

    public Set<String> pendingSnapshot() {
        synchronized (lock) { return new LinkedHashSet<>(pending); }
    }

    private void scheduleNextLocked() {
        if (taskScheduled || pending.isEmpty()) return;
        taskScheduled = true;
        scheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN, this::runOne);
    }

    private void runOne() {
        String featureId;
        synchronized (lock) {
            taskScheduled = false;
            if (pending.isEmpty()) return;
            featureId = pending.iterator().next();
            pending.remove(featureId);
            runningFeatureId = featureId;
        }
        try {
            reconciler.accept(featureId);
        } finally {
            synchronized (lock) {
                runningFeatureId = null;
                scheduleNextLocked();
            }
        }
    }
}

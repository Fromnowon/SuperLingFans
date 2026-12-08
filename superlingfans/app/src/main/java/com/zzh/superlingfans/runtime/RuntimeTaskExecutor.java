package com.zzh.superlingfans.runtime;

import android.util.Log;

import androidx.annotation.NonNull;

/** Shared error boundary over the runtime's single prioritized work scheduler. */
final class RuntimeTaskExecutor {
    interface Callbacks {
        void publishRuntimeSnapshot();

        void record(@NonNull PluginDiagnosticLogStore.Level level,
                    @NonNull String category,
                    @NonNull String message);
    }

    private static final String TAG = "SuperLingFansRuntime";

    private final RuntimeWorkScheduler workScheduler;
    private final RuntimeStatePublisher statePublisher;
    private final Callbacks callbacks;

    RuntimeTaskExecutor(@NonNull RuntimeWorkScheduler workScheduler,
                        @NonNull RuntimeStatePublisher statePublisher,
                        @NonNull Callbacks callbacks) {
        this.workScheduler = workScheduler;
        this.statePublisher = statePublisher;
        this.callbacks = callbacks;
    }

    boolean execute(@NonNull String failureMessage, @NonNull Runnable operation) {
        return execute(RuntimeWorkScheduler.Priority.USER, failureMessage, operation);
    }

    boolean execute(@NonNull RuntimeWorkScheduler.Priority priority,
                    @NonNull String failureMessage,
                    @NonNull Runnable operation) {
        try {
            workScheduler.execute(priority, () -> {
                try {
                    operation.run();
                } catch (Exception error) {
                    Log.w(TAG, failureMessage, error);
                    statePublisher.setRecoveringEnabledFeatures(false);
                    callbacks.record(PluginDiagnosticLogStore.Level.ERROR,
                            "异常", failureMessage);
                    publish("disconnected", failureMessage);
                }
            });
            return true;
        } catch (Exception error) {
            Log.w(TAG, "提交运行时任务失败", error);
            callbacks.record(PluginDiagnosticLogStore.Level.ERROR, "异常",
                    "无法安排后台任务，请稍后重试");
            return false;
        }
    }

    void publish(@NonNull String state, @NonNull String message) {
        statePublisher.updateState(state, message);
        callbacks.publishRuntimeSnapshot();
    }

    void notifyStateListeners() {
        statePublisher.notifyListeners();
    }

    void publishRuntimeSnapshot() {
        callbacks.publishRuntimeSnapshot();
    }
}

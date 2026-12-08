package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.hook.HookEngine;

/** Shared callback adapter from package coordinators to the runtime facade. */
final class RuntimeFacadeCallbacks implements
        RuntimeConnectionCoordinator.Callbacks,
        RuntimeGuardianCoordinator.Callbacks,
        RuntimeHookReconciliationCoordinator.Callbacks,
        RuntimeTaskExecutor.Callbacks {
    private final SuperLingFansRuntime runtime;

    RuntimeFacadeCallbacks(@NonNull SuperLingFansRuntime runtime) {
        this.runtime = runtime;
    }

    @Override
    public void publish(@NonNull String state, @NonNull String message) {
        runtime.publishFromCoordinator(state, message);
    }

    @Override
    public void publishRuntimeSnapshot() {
        runtime.publishRuntimeSnapshotFromCoordinator();
    }

    @Override
    public void record(@NonNull PluginDiagnosticLogStore.Level level,
                       @NonNull String category,
                       @NonNull String message) {
        runtime.recordSystemLog(level, category, message);
    }

    @Override
    public void refreshProcessEventTargets() {
        runtime.refreshProcessEventTargetsFromCoordinator();
    }

    @Override
    public void startProcessEventStream() {
        runtime.startProcessEventStreamFromCoordinator();
    }

    @Override
    public boolean isGuardianTokenActive(long token) {
        return runtime.isGuardianTokenActiveFromCoordinator(token);
    }

    @NonNull
    @Override
    public HookEngine.OperationResult prepareAndReconcileFeature(
            @NonNull String featureId) {
        return runtime.prepareAndReconcileFeatureFromCoordinator(featureId);
    }
}

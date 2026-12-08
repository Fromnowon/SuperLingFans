package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

/** Narrow guardian contract used by feature operations and native PiP checks. */
interface RuntimeGuardianControl {
    void beginUserOperation(@NonNull String featureId);

    default void finishUserOperation(@NonNull String featureId) {
        finishUserOperation(featureId, true);
    }

    void finishUserOperation(@NonNull String featureId, boolean reconcileSource);

    void requestCheck(@NonNull String reason);

    boolean isAutomaticWorkPaused();
}

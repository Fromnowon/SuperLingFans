package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.Map;
import java.util.Set;

/** Bridges process lifecycle events into a foreground restart operation. */
public interface ProcessRestartObserver {
    interface Watch { }

    @Nullable
    Watch begin(@NonNull Map<String, Set<Integer>> oldPids);

    boolean awaitReplacement(@NonNull Watch watch, long timeoutMillis);

    void close(@NonNull Watch watch);
}

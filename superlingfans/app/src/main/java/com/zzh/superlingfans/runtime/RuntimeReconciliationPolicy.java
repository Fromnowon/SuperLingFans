package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** Pure classification rules shared by runtime feature operations and reconciliation. */
final class RuntimeReconciliationPolicy {
    private RuntimeReconciliationPolicy() {}

    static boolean isRuntimeApplied(@Nullable String state) {
        return "RUNNING".equals(state) || "READY".equals(state);
    }

    static boolean shouldPrepareMissingDesiredFeature(@NonNull String state) {
        return "SCRIPT_UNAVAILABLE".equals(state);
    }

    static boolean isRetryablePreparationState(@NonNull String state) {
        return "SCRIPT_UNAVAILABLE".equals(state)
                || "RETRYABLE_DOWNLOAD_FAILED".equals(state);
    }

    @NonNull
    static String reconciliationOutcome(@NonNull String state) {
        if ("RUNNING".equals(state) || "READY".equals(state)
                || "RUNNING_PARTIAL".equals(state)) return "注入完成";
        if ("WAITING_TARGET".equals(state) || "PENDING".equals(state)) return "等待目标";
        return "注入失败";
    }
}

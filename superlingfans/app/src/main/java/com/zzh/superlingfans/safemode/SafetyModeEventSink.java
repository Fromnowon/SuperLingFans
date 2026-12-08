package com.zzh.superlingfans.safemode;

import androidx.annotation.NonNull;

import java.util.List;

/** 注入成功事件的只读通知入口，供 Hook 执行器登记崩溃归因依据。 */
public interface SafetyModeEventSink {
    void recordInjection(@NonNull String featureId,
                         @NonNull String planId,
                         @NonNull List<String> processes,
                         @NonNull List<Integer> pids);
}

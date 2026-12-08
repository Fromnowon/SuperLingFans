package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/** 领域行为交给统一执行器的动态参数与成功条件。 */
public final class PreparedHookRequest {
    @NonNull public final Map<String, String> remoteTexts;
    @NonNull public final String expectedValue;
    @NonNull public final String[] requiredOutputTokens;

    public PreparedHookRequest(@NonNull Map<String, String> remoteTexts,
                               @NonNull String expectedValue,
                               @NonNull String... requiredOutputTokens) {
        this.remoteTexts = Collections.unmodifiableMap(new LinkedHashMap<>(remoteTexts));
        this.expectedValue = expectedValue;
        this.requiredOutputTokens = requiredOutputTokens;
    }

    @NonNull
    public static PreparedHookRequest empty() {
        return new PreparedHookRequest(Collections.emptyMap(), "");
    }
}

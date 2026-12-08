package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/** 功能从原车链路读取到的不可变真实状态。 */
public final class HookFeatureReadback {
    @NonNull public final String value;
    @NonNull public final String label;
    public final boolean valid;
    @NonNull public final Map<String, String> attributes;

    public HookFeatureReadback(@NonNull String value,
                               @NonNull String label,
                               boolean valid,
                               @NonNull Map<String, String> attributes) {
        this.value = value;
        this.label = label;
        this.valid = valid;
        this.attributes = Collections.unmodifiableMap(new LinkedHashMap<>(attributes));
    }

    @NonNull
    public static HookFeatureReadback empty() {
        return new HookFeatureReadback("", "", true, Collections.emptyMap());
    }

    /** 回读不可用（通用）：实际状态未知，由页面回退到状态标签展示。 */
    @NonNull
    public static HookFeatureReadback unknown() {
        return unknown("无法读取当前设置");
    }

    /** 回读不可用（带语义化文案）：供音效、顶栏等场景保留专属提示。 */
    @NonNull
    public static HookFeatureReadback unknown(@NonNull String label) {
        return new HookFeatureReadback("unknown", label, false,
                Collections.emptyMap());
    }
}

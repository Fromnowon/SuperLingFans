package com.zzh.superlingfans.audio;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 华勤车机高级音效的受控输入；类名保留既有 F511S 协议资产标识。 */
public enum F511sAdvancedAudioMode {
    OFF("off", null), DTS("dts", 0), ARKAMYS("arkamys", 3);

    @NonNull public final String value;
    @Nullable public final Integer type3d;

    F511sAdvancedAudioMode(@NonNull String value, @Nullable Integer type3d) {
        this.value = value;
        this.type3d = type3d;
    }

    @Nullable public static F511sAdvancedAudioMode parse(@Nullable String value) {
        if (value == null) return null;
        for (F511sAdvancedAudioMode mode : values()) {
            if (mode.value.equals(value.trim())) return mode;
        }
        return null;
    }
}

package com.zzh.superlingfans.audio;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 星光 S 24 款只允许恢复原车或已验证的 AKM 3D 链路。 */
public enum F510sAdvancedAudioMode {
    OFF("off"), AKM_3D("akm_3d");

    @NonNull public final String value;
    F510sAdvancedAudioMode(@NonNull String value) { this.value = value; }

    @Nullable public static F510sAdvancedAudioMode parse(@Nullable String value) {
        if (value == null) return null;
        for (F510sAdvancedAudioMode mode : values()) {
            if (mode.value.equals(value.trim())) return mode;
        }
        return null;
    }
}

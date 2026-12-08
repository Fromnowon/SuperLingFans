package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.audio.F510sAdvancedAudioRestoreState;

/** 车型尚未识别时仅保留用户意图和待恢复快照，不执行任何远端操作。 */
final class PendingAdvancedAudioBehavior implements HookFeatureBehavior {
    private final F510sAdvancedAudioRestoreState f510s;

    PendingAdvancedAudioBehavior(@NonNull F510sAdvancedAudioRestoreState f510s) {
        this.f510s = f510s;
    }
    @Override public boolean accepts(@Nullable String value) {
        return "off".equals(value) || "dts".equals(value)
                || "arkamys".equals(value) || "akm_3d".equals(value);
    }
    @Override public boolean desiredEnabled(@NonNull String value) { return !"off".equals(value); }
    @NonNull @Override public RuntimeSupport checkRuntimeSupport(@NonNull HookRuntimeTransport transport) {
        return RuntimeSupport.UNSUPPORTED;
    }
    @NonNull @Override public PreparedHookRequest prepare(@NonNull String value,
            @NonNull HookRuntimeTransport transport) { throw new IllegalStateException("车型尚未识别"); }
    @NonNull @Override public HookFeatureReadback readActual(@NonNull HookRuntimeTransport transport) {
        return HookFeatureReadback.unknown("无法读取原车音效");
    }
    @Override public boolean actualMatches(@NonNull String value, @NonNull HookFeatureReadback actual) {
        return false;
    }
    @Override public boolean restoreAvailable() { return f510s.hasSnapshot(); }
    @Override public void commitSuccess(@NonNull String value) { }
}

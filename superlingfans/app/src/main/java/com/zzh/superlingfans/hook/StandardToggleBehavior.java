package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 现有布尔插件的无参数行为。 */
public final class StandardToggleBehavior implements HookFeatureBehavior {
    @Override public boolean accepts(@Nullable String value) {
        return "true".equals(value) || "false".equals(value);
    }
    @Override public boolean desiredEnabled(@NonNull String value) { return "true".equals(value); }
    @NonNull @Override public RuntimeSupport checkRuntimeSupport(@NonNull HookRuntimeTransport transport) {
        return RuntimeSupport.SUPPORTED;
    }
    @NonNull @Override public PreparedHookRequest prepare(@NonNull String value,
            @NonNull HookRuntimeTransport transport) { return PreparedHookRequest.empty(); }
    @NonNull @Override public HookFeatureReadback readActual(@NonNull HookRuntimeTransport transport) {
        return HookFeatureReadback.empty();
    }
    @Override public boolean actualMatches(@NonNull String value, @NonNull HookFeatureReadback actual) {
        return true;
    }
    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }
}

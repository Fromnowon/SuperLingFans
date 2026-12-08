package com.zzh.superlingfans.hook;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** Owns HookEngine desired-value preferences. */
final class HookEnginePreferenceStore {
    private static final String PREFS = "superlingfans_hook_runtime";
    private static final String LAST_OBSERVED_BOOT_ID = "last_observed_boot_id";

    private final SharedPreferences preferences;

    HookEnginePreferenceStore(@NonNull Context context) {
        preferences = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    @NonNull
    SharedPreferences preferences() {
        return preferences;
    }

    void setEnabled(@NonNull String featureId, boolean enabled) {
        preferences.edit().putBoolean(enabledKey(featureId), enabled).apply();
    }

    void persistDesired(@NonNull String featureId, boolean enabled) {
        preferences.edit().putBoolean(enabledKey(featureId), enabled)
                .putString(valueKey(featureId), enabled ? "true" : "false").apply();
    }

    void persistDesiredValue(@NonNull String featureId, @NonNull String value) {
        preferences.edit().putString(valueKey(featureId), value).apply();
    }

    boolean isEnabled(@NonNull String featureId) {
        return preferences.getBoolean(enabledKey(featureId), false);
    }

    boolean hasEnabledValue(@NonNull String featureId) {
        return preferences.contains(enabledKey(featureId));
    }

    boolean hasDesiredValue(@NonNull String featureId) {
        return preferences.contains(valueKey(featureId));
    }

    @Nullable
    String desiredValueOrNull(@NonNull String featureId) {
        return preferences.getString(valueKey(featureId), null);
    }

    @NonNull
    String resolveDesiredValue(@NonNull HookCatalog.Feature feature,
                               @NonNull String behaviorKey,
                               @NonNull String defaultValue,
                               @NonNull HookFeatureBehavior behavior) {
        String stored = desiredValueOrNull(feature.id);
        String resolved = resolveValue(stored, behaviorKey, defaultValue, behavior,
                isEnabled(feature.id));
        if (behaviorKey.startsWith("topbar_config_") && stored != null
                && !resolved.equals(stored)) {
            preferences.edit().putString(valueKey(feature.id), resolved).apply();
        }
        return resolved;
    }

    @NonNull
    static String resolveValue(@Nullable String stored, @NonNull String behaviorKey,
                               @NonNull String defaultValue,
                               @NonNull HookFeatureBehavior behavior, boolean enabled) {
        if (stored != null && behavior.accepts(stored)) return behavior.normalize(stored);
        if ("standard_toggle".equals(behaviorKey)) return enabled ? "true" : "false";
        return behavior.accepts(defaultValue) ? behavior.normalize(defaultValue) : defaultValue;
    }

    @NonNull
    String lastObservedBootId() {
        String value = preferences.getString(LAST_OBSERVED_BOOT_ID, "");
        return value == null ? "" : value;
    }

    boolean saveLastObservedBootId(@NonNull String bootId) {
        return preferences.edit().putString(LAST_OBSERVED_BOOT_ID, bootId).commit();
    }

    @NonNull
    private static String enabledKey(@NonNull String featureId) {
        return "enabled_" + featureId;
    }

    @NonNull
    private static String valueKey(@NonNull String featureId) {
        return "value_" + featureId;
    }

}

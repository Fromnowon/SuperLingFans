package com.zzh.superlingfans.hook;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import androidx.annotation.NonNull;

import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** 从旧版升级时，关闭原共享功能，避免旧意图继续冲突。 */
public final class OpenSourceMigration {
    private static final String TAG = "SuperLingFansMigration";
    private static final String PREFS = "superlingfans_open_source";
    private static final String MIGRATED = "shared_lite_disabled_v1";
    private static final String PENDING_CLEANUP = "pending_shared_lite_cleanup_v1";
    private static final List<String> FORMER_SHARED_FEATURES = Arrays.asList(
            "advanced_audio",
            "floating_activityview_hook",
            "steering_key_hook",
            "systemui_home_button_rework_hook",
            "systemui_navbar_white_hook",
            "systemui_topbar_theme_hook",
            "systemui_topbar_clock_hook",
            "systemui_topbar_car_hook",
            "systemui_topbar_temperature_hook",
            "systemui_statusbar_icon_hook",
            "appops_visibility_hook",
            "appops_network_hook");

    private OpenSourceMigration() {}

    public static void run(@NonNull Context context) {
        SharedPreferences marker = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (marker.getBoolean(MIGRATED, false)) return;
        SharedPreferences runtime = context.getSharedPreferences(
                "superlingfans_hook_runtime", Context.MODE_PRIVATE);
        SharedPreferences legacyOwnership = context.getSharedPreferences(
                "shared_lite_ownership", Context.MODE_PRIVATE);
        boolean hasLegacyState = legacyOwnership.getAll().size() > 0;
        for (String featureId : FORMER_SHARED_FEATURES) {
            if (runtime.contains("enabled_" + featureId)
                    || runtime.contains("value_" + featureId)) {
                hasLegacyState = true;
                break;
            }
        }
        if (!hasLegacyState) {
            marker.edit().putBoolean(MIGRATED, true).apply();
            return;
        }
        SharedPreferences.Editor editor = runtime.edit();
        for (String featureId : FORMER_SHARED_FEATURES) {
            editor.putBoolean("enabled_" + featureId, false);
            editor.putString("value_" + featureId, "false");
        }
        boolean committed = editor.commit();
        if (committed) {
            marker.edit().putBoolean(MIGRATED, true)
                    .putStringSet(PENDING_CLEANUP, new HashSet<>(FORMER_SHARED_FEATURES)).apply();
        }
        Log.i(TAG, "开源版共管迁移完成=" + committed
                + "，原共享功能已关闭；主页键共管设置保留");
    }

    @NonNull
    public static Set<String> pendingCleanup(@NonNull Context context) {
        SharedPreferences marker = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        Set<String> pending = marker.getStringSet(PENDING_CLEANUP, null);
        return pending == null ? new HashSet<>() : new HashSet<>(pending);
    }

    public static void markCleanupAttempted(@NonNull Context context) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .remove(PENDING_CLEANUP).apply();
    }
}

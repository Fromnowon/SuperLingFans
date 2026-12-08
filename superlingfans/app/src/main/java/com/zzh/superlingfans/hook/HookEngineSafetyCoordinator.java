package com.zzh.superlingfans.hook;

import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;

import java.util.ArrayList;
import java.util.List;

/** 本地安全模式与兼容性协调。 */
final class HookEngineSafetyCoordinator {
    private static final String TAG = "SuperLingFansHook";

    private final HookEngineRuntimeState runtimeState;
    private final HookFeatureStateResolver featureStateResolver;
    private final HookLifecycleActionCoordinator lifecycleActionCoordinator;
    private final HookEngineReconciliationCoordinator reconciliationCoordinator;
    private final HookEngineResultRecorder resultRecorder;
    private final SafetyModeCoordinator safetyModeCoordinator;
    private final AdbShellClient adbClient;
    private final HookEnginePreferenceStore preferenceStore;
    private final HookEngineProfileCoordinator profileCoordinator;

    HookEngineSafetyCoordinator(
            @NonNull HookEngineRuntimeState runtimeState,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookLifecycleActionCoordinator lifecycleActionCoordinator,
            @NonNull HookEngineReconciliationCoordinator reconciliationCoordinator,
            @NonNull HookEngineResultRecorder resultRecorder,
            @NonNull SafetyModeCoordinator safetyModeCoordinator,
            @NonNull AdbShellClient adbClient,
            @NonNull HookEnginePreferenceStore preferenceStore,
            @NonNull HookEngineProfileCoordinator profileCoordinator) {
        this.runtimeState = runtimeState;
        this.featureStateResolver = featureStateResolver;
        this.lifecycleActionCoordinator = lifecycleActionCoordinator;
        this.reconciliationCoordinator = reconciliationCoordinator;
        this.resultRecorder = resultRecorder;
        this.safetyModeCoordinator = safetyModeCoordinator;
        this.adbClient = adbClient;
        this.preferenceStore = preferenceStore;
        this.profileCoordinator = profileCoordinator;
    }

    boolean cleanupForSafetyMode() {
        if (!safetyModeCoordinator.isActive() || safetyModeCoordinator.cleanupCompleted()
                || !adbClient.isConnected()) {
            return false;
        }
        VehicleProfileResolver.Profile current = profileCoordinator.prepareProfile();
        List<HookCatalog.Feature> attempted = new ArrayList<>();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!preferenceStore.hasEnabledValue(feature.id)
                    && !preferenceStore.hasDesiredValue(feature.id)) {
                continue;
            }
            HookCatalog.Variant variant = feature.resolve(current);
            if (variant == null) continue;
            attempted.add(feature);
            try {
                lifecycleActionCoordinator.setHotDisableValues(feature, variant);
            } catch (Exception error) {
                Log.w(TAG, "安全模式热清理失败 feature=" + feature.id, error);
            }
        }
        if (!attempted.isEmpty()) {
            Log.i(TAG, "安全模式热清理完成 features=" + attempted.size());
        }
        safetyModeCoordinator.markCleanupCompleted();
        return true;
    }

    void releaseSafetyMode() {
        safetyModeCoordinator.release();
        profileCoordinator.prepareProfile();
        reconciliationCoordinator.refresh();
    }

    static boolean isSafetyTransitionState(@Nullable String state) {
        return "CHECKING".equals(state)
                || "BLOCKED_PENDING_USER_ACTION".equals(state);
    }

    @NonNull
    private static String supportReason(@NonNull VehicleProfileResolver.Profile profile) {
        return profile.known ? "当前车机或系统不适用" : profile.supportReason();
    }
}

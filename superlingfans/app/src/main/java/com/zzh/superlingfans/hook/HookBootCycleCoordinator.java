package com.zzh.superlingfans.hook;

import android.util.Log;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;

import java.util.LinkedHashSet;
import java.util.Set;

/** Detects confirmed system boot transitions and authorizes one recovery cycle. */
final class HookBootCycleCoordinator {
    interface ProfileProvider {
        @NonNull VehicleProfileResolver.Profile currentProfile();
    }

    private static final String TAG = "SuperLingFansHook";

    private final AdbShellClient adbClient;
    private final HookEngineDiagnostics diagnostics;
    private final HookEnginePreferenceStore preferenceStore;
    private final HookEngineConfigurationCoordinator configurationCoordinator;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookFeatureStateResolver featureStateResolver;
    private final ProfileProvider profileProvider;
    private final HookInjectionCoordinator.DiagnosticSink diagnosticSink;
    private final SafetyModeCoordinator safetyModeCoordinator;

    HookBootCycleCoordinator(
            @NonNull AdbShellClient adbClient,
            @NonNull HookEngineDiagnostics diagnostics,
            @NonNull HookEnginePreferenceStore preferenceStore,
            @NonNull HookEngineConfigurationCoordinator configurationCoordinator,
            @NonNull HookProcessIdentityRegistry identityRegistry,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull ProfileProvider profileProvider,
            @NonNull HookInjectionCoordinator.DiagnosticSink diagnosticSink,
            @NonNull SafetyModeCoordinator safetyModeCoordinator) {
        this.adbClient = adbClient;
        this.diagnostics = diagnostics;
        this.preferenceStore = preferenceStore;
        this.configurationCoordinator = configurationCoordinator;
        this.identityRegistry = identityRegistry;
        this.featureStateResolver = featureStateResolver;
        this.profileProvider = profileProvider;
        this.diagnosticSink = diagnosticSink;
        this.safetyModeCoordinator = safetyModeCoordinator;
    }

    @NonNull
    String synchronize(@NonNull String confirmedBootId) {
        String value = adbClient.execute("cat /proc/sys/kernel/random/boot_id").trim();
        if (value.isEmpty() || value.startsWith("ADB_")) return confirmedBootId;
        String bootId = HookSystemPropertyStore.firstLine(value);
        if (!HookBootCyclePolicy.isValidBootId(bootId)) return confirmedBootId;
        long startedAt = System.currentTimeMillis();
        String uptime = adbClient.execute("cat /proc/uptime").trim();
        if (!uptime.isEmpty() && !uptime.startsWith("ADB_")) {
            try {
                double seconds = Double.parseDouble(
                        HookSystemPropertyStore.firstLine(uptime).split("\\s+")[0]);
                startedAt -= (long) (seconds * 1000D);
            } catch (Exception ignored) {
                startedAt = System.currentTimeMillis();
            }
        }
        diagnostics.ensureBoot(bootId, startedAt);

        String previousBootId = preferenceStore.lastObservedBootId();
        boolean bootChanged = HookBootCyclePolicy.isConfirmedTransition(previousBootId, bootId);
        boolean firstObserved = previousBootId.isEmpty();
        boolean authorizationSaved = true;
        if (bootChanged || firstObserved) {
            safetyModeCoordinator.onBootTransition(
                    previousBootId, bootId, startedAt, desiredEnabledFeatureIds(),
                    diagnosticTags());
        }
        if (bootChanged && !safetyModeCoordinator.isActive()) {
            configurationCoordinator.clearTopbarState();
            VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
            for (HookCatalog.Feature feature : HookCatalog.all()) {
                HookCatalog.Variant variant = feature.resolve(profile);
                if (variant == null || !featureStateResolver.isManagedDesired(feature)) continue;
                boolean featureAuthorized =
                        identityRegistry.authorizeNextInstance(feature.id, variant);
                authorizationSaved &= featureAuthorized;
                diagnosticSink.record(feature, "系统启动", featureAuthorized
                                ? PluginDiagnosticLogStore.Level.NORMAL
                                : PluginDiagnosticLogStore.Level.ERROR,
                        featureAuthorized
                                ? "检测到新的系统启动周期，准备恢复已开启插件"
                                : "系统启动恢复状态保存失败，将在下次检查时重试",
                        "bootTransition=true", 0);
            }
        }
        if ((!bootChanged || authorizationSaved)
                && !preferenceStore.saveLastObservedBootId(bootId)) {
            Log.w(TAG, "保存系统启动周期失败");
        }
        return bootId;
    }

    @NonNull
    private Set<String> desiredEnabledFeatureIds() {
        LinkedHashSet<String> ids = new LinkedHashSet<>();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (featureStateResolver.isManagedDesired(feature)) ids.add(feature.id);
        }
        return ids;
    }

    @NonNull
    private Set<String> diagnosticTags() {
        LinkedHashSet<String> tags = new LinkedHashSet<>();
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!featureStateResolver.isManagedDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                if (plan.diagnosticTag != null && !plan.diagnosticTag.isEmpty()) {
                    tags.add(plan.diagnosticTag);
                }
            }
        }
        return tags;
    }
}

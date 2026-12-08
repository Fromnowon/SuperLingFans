package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;

/** Prepares the vehicle profile, injector path, boot cycle, and cached configuration state. */
final class HookEngineProfileCoordinator {
    private final VehicleProfileResolver profileResolver;
    private final HookEngine.InjectorExecutableProvider injectorExecutableProvider;
    private final HookEngineRuntimeState runtimeState;
    private final HookBootCycleCoordinator bootCycleCoordinator;
    private final HookEngineConfigurationCoordinator configurationCoordinator;
    private final SafetyModeCoordinator safetyModeCoordinator;
    private final HookEngineDiagnostics diagnostics;

    HookEngineProfileCoordinator(
            @NonNull VehicleProfileResolver profileResolver,
            @NonNull HookEngine.InjectorExecutableProvider injectorExecutableProvider,
            @NonNull HookEngineRuntimeState runtimeState,
            @NonNull HookBootCycleCoordinator bootCycleCoordinator,
            @NonNull HookEngineConfigurationCoordinator configurationCoordinator,
            @NonNull SafetyModeCoordinator safetyModeCoordinator,
            @NonNull HookEngineDiagnostics diagnostics) {
        this.profileResolver = profileResolver;
        this.injectorExecutableProvider = injectorExecutableProvider;
        this.runtimeState = runtimeState;
        this.bootCycleCoordinator = bootCycleCoordinator;
        this.configurationCoordinator = configurationCoordinator;
        this.safetyModeCoordinator = safetyModeCoordinator;
        this.diagnostics = diagnostics;
    }

    void setManualModel(@Nullable String model) {
        profileResolver.setManualModel(model);
    }

    @NonNull
    String manualModel() {
        return profileResolver.manualModel();
    }

    @NonNull
    VehicleProfileResolver.Profile profileForUserOperation() {
        VehicleProfileResolver.Profile current = runtimeState.profile();
        if (canReusePreparedRuntime(current, runtimeState.injectorExecutable(),
                runtimeState.confirmedBootId())) {
            return current;
        }
        return prepareProfile();
    }

    @NonNull
    VehicleProfileResolver.Profile prepareProfile() {
        VehicleProfileResolver.Profile current = profileResolver.resolve();
        runtimeState.setProfile(current);
        runtimeState.setInjectorExecutable(injectorExecutableProvider.verifiedExecutablePath());
        String bootId = synchronizeBootCycle();
        configurationCoordinator.restoreCachedResolvedOptions(current, bootId);
        configurationCoordinator.refreshLocalResolvedOptions(current);
        return current;
    }

    @NonNull
    String synchronizeBootCycle() {
        boolean wasSafetyActive = safetyModeCoordinator.isActive();
        String bootId = bootCycleCoordinator.synchronize(runtimeState.confirmedBootId());
        runtimeState.setConfirmedBootId(bootId);
        if (!wasSafetyActive && safetyModeCoordinator.isActive()) {
            diagnostics.recordSystem(PluginDiagnosticLogStore.Level.ERROR, "安全模式",
                    "检测到多次异常系统崩溃，已自动暂停全部插件");
        }
        return bootId;
    }

    static boolean canReusePreparedRuntime(
            @NonNull VehicleProfileResolver.Profile current,
            @NonNull String executable,
            @NonNull String bootId) {
        return current.known && !executable.isEmpty() && !bootId.isEmpty();
    }
}

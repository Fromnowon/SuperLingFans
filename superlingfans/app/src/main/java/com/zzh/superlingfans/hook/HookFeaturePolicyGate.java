package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 只按车型/系统兼容性判断。 */
final class HookFeaturePolicyGate {
    interface ProfileProvider {
        @NonNull VehicleProfileResolver.Profile currentProfile();
    }

    @NonNull private final ProfileProvider profileProvider;
    @NonNull private final HookInjectionCoordinator.ResultFactory resultFactory;

    HookFeaturePolicyGate(@NonNull ProfileProvider profileProvider,
                          @NonNull HookInjectionCoordinator.ResultFactory resultFactory) {
        this.profileProvider = profileProvider;
        this.resultFactory = resultFactory;
    }

    @Nullable
    HookEngine.OperationResult blockingResult(@NonNull HookCatalog.Feature feature) {
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        if (feature.resolve(profile) == null) {
            return resultFactory.create(feature, false, "INCOMPATIBLE",
                    "当前车机不支持此功能", true);
        }
        return null;
    }

    boolean isBlocked(@NonNull HookCatalog.Feature feature,
                      @NonNull VehicleProfileResolver.Profile profile) {
        return feature.resolve(profile) == null;
    }
}

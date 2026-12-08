package com.zzh.superlingfans.hook;

import android.os.SystemClock;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** Resolves verified scripts and maps repository availability to engine results. */
final class HookScriptAccess {
    private static final String TAG = "SuperLingFansHook";
    interface ProfileProvider {
        @NonNull VehicleProfileResolver.Profile currentProfile();
    }

    interface VariantResolver {
        @NonNull HookScriptRepository.Result resolve(
                @NonNull HookCatalog.Feature feature,
                @NonNull HookCatalog.Variant variant,
                @NonNull VehicleProfileResolver.Profile profile);
    }

    private final VariantResolver variantResolver;
    private final ProfileProvider profileProvider;
    private final HookInjectionCoordinator.ResultFactory resultFactory;
    @Nullable private HookCatalog.Feature preparedFeature;
    @Nullable private VehicleProfileResolver.Profile preparedProfile;
    @Nullable private HookScriptRepository.Result preparedResult;

    HookScriptAccess(@NonNull HookScriptRepository scriptRepository,
                     @NonNull ProfileProvider profileProvider,
                     @NonNull HookInjectionCoordinator.ResultFactory resultFactory) {
        this(scriptRepository::resolveVariant, profileProvider, resultFactory);
    }

    HookScriptAccess(@NonNull VariantResolver variantResolver,
                     @NonNull ProfileProvider profileProvider,
                     @NonNull HookInjectionCoordinator.ResultFactory resultFactory) {
        this.variantResolver = variantResolver;
        this.profileProvider = profileProvider;
        this.resultFactory = resultFactory;
    }

    @Nullable
    HookEngine.OperationResult blockingResult(@NonNull HookCatalog.Feature feature,
                                               @NonNull HookCatalog.Variant variant) {
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        long startedAt = SystemClock.elapsedRealtime();
        boolean reused = preparedFeature == feature && preparedProfile == profile
                && preparedResult != null;
        HookScriptRepository.Result resolved;
        if (reused) {
            resolved = preparedResult;
        } else {
            clearPreparedVariant();
            resolved = variantResolver.resolve(feature, variant, profile);
        }
        Log.i(TAG, "脚本整组校验 feature=" + feature.id
                + ", status=" + resolved.status
                + ", plans=" + resolved.scripts.size()
                + ", elapsedMs=" + (SystemClock.elapsedRealtime() - startedAt)
                + ", reused=" + reused);
        if (resolved.status == HookScriptRepository.Status.VERIFIED_FILE) {
            preparedFeature = feature;
            preparedProfile = profile;
            preparedResult = resolved;
        }
        switch (resolved.status) {
            case VERIFIED_FILE:
                return null;
            case INCOMPATIBLE:
                return resultFactory.create(feature, false, "INCOMPATIBLE",
                        "当前车机没有可用的插件版本", true);
            case MISSING_ARTIFACT:
                return resultFactory.create(feature, false, "SCRIPT_UNAVAILABLE",
                        "APK 缺少本地插件文件", false);
            case INVALID_ARTIFACT:
            default:
                return resultFactory.create(feature, false, "SCRIPT_UNAVAILABLE",
                        "本地插件文件校验失败", false);
        }
    }

    @Nullable
    HookScriptRef resolve(@NonNull HookCatalog.Feature feature,
                          @NonNull HookCatalog.HookPlan plan) {
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        HookCatalog.Variant variant = feature.resolve(profile);
        if (variant == null) return null;
        HookScriptRepository.Result resolved = preparedFeature == feature
                && preparedProfile == profile
                ? preparedResult : null;
        if (resolved == null) {
            resolved = variantResolver.resolve(feature, variant, profile);
        }
        if (resolved.status != HookScriptRepository.Status.VERIFIED_FILE) return null;
        return resolved.scripts.get(plan.planId);
    }

    void clearPreparedVariant() {
        preparedFeature = null;
        preparedProfile = null;
        preparedResult = null;
    }

    @NonNull
    String expectedProtocolVersion(@NonNull HookCatalog.Feature feature,
                                   @NonNull HookCatalog.HookPlan plan) {
        HookScriptRef script = resolve(feature, plan);
        if (script != null) return script.runtimeVersion;
        return "";
    }
}

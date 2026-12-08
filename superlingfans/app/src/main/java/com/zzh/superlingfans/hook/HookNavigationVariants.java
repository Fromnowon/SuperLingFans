package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookNavigationPlans.*;
import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Variant;

/** Resolves navigation plans for the selected vehicle. */
final class HookNavigationVariants {
    private HookNavigationVariants() {
    }

    @Nullable
    static Variant resolveNaviFullscreen(@NonNull VehicleProfileResolver.Profile profile) {
        if (usesHuaqinHookFamily(profile)) {
            return profile.sdkInt == 33 ? new Variant(NAV_FULLSCREEN_HUAQIN) : null;
        }
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(NAV_FULLSCREEN_F410S);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return new Variant(SGMW_NAVI_FULLSCREEN_EQ100);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(SGMW_NAVI_FULLSCREEN_EQ100L);
        }
        if (isModel(profile, "F510S")) return new Variant(NAV_FULLSCREEN_F510S);
        if (isModel(profile, "BINGO_SERIES")) return new Variant(NAV_FULLSCREEN_BINGO);
        return isModel(profile, "E260S") ? new Variant(NAV_FULLSCREEN_E260S) : null;
    }

    @Nullable
    static Variant resolveSgmwNaviOptimization(
            @NonNull VehicleProfileResolver.Profile profile) {
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(SGMW_NAVI_OPTIMIZATION_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveAmapautoImmersive(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F510S") && profile.sdkInt == 28) {
            return new Variant(AMAPAUTO_IMMERSIVE_F510S);
        }
        if (isModel(profile, "F510C") && profile.sdkInt == 28) {
            return new Variant(AMAPAUTO_IMMERSIVE_F510C);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return new Variant(AMAPAUTO_IMMERSIVE_EQ100);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(AMAPAUTO_IMMERSIVE_EQ100L);
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(AMAPAUTO_IMMERSIVE_HUAQIN) : null;
    }
}

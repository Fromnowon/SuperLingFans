package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookApplicationPlans.*;
import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Variant;


/** Resolves application and multi-window plans for the selected vehicle. */
final class HookApplicationVariants {
    private HookApplicationVariants() {
    }

    @Nullable
    static Variant resolveFloatingActivityView(
            @NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(FLOATING_ACTIVITY_VIEW_F520M_PERMISSION,
                    FLOATING_ACTIVITY_VIEW_HUAQIN_HOST);
        }
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return new Variant(FLOATING_ACTIVITY_VIEW_HUAQIN_PERMISSION,
                    FLOATING_ACTIVITY_VIEW_HUAQIN_HOST);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F510C")) {
            return new Variant(FLOATING_ACTIVITY_VIEW_F510C_PRIMARY,
                    FLOATING_ACTIVITY_VIEW_F510C_PERMISSION,
                    FLOATING_ACTIVITY_VIEW_F510C_HOST);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return new Variant(FLOATING_ACTIVITY_VIEW_EQ100_PRIMARY,
                    FLOATING_ACTIVITY_VIEW_EQ100_PERMISSION,
                    FLOATING_ACTIVITY_VIEW_EQ100_HOST);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(FLOATING_ACTIVITY_VIEW_EQ100L_PRIMARY,
                    FLOATING_ACTIVITY_VIEW_EQ100L_PERMISSION,
                    FLOATING_ACTIVITY_VIEW_EQ100L_HOST);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F410S")) {
            return new Variant(FLOATING_ACTIVITY_VIEW_F410S_PERMISSION,
                    FLOATING_ACTIVITY_VIEW_F410S_HOST);
        }
        return profile.sdkInt == 28 && isModel(profile, "F510S")
                ? new Variant(FLOATING_ACTIVITY_VIEW_F510S_PERMISSION,
                FLOATING_ACTIVITY_VIEW_F510S_HOST) : null;
    }

    @Nullable
    static Variant resolveOriginalLauncher(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(ORIGINAL_LAUNCHER_F520M0);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F510C")) {
            return new Variant(ORIGINAL_LAUNCHER_F510C);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F410S")) {
            return new Variant(ORIGINAL_LAUNCHER_F410S);
        }
        if (isModel(profile, "F510S")) return new Variant(ORIGINAL_LAUNCHER_F510S);
        return isModel(profile, "BINGO_SERIES") ? new Variant(ORIGINAL_LAUNCHER_BINGO) : null;
    }
}

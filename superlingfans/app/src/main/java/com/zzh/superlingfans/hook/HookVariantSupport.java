package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

/** Shared pure helpers for vehicle-specific catalog variant resolution. */
final class HookVariantSupport {
    private HookVariantSupport() {
    }

    @NonNull
    static HookCatalog.Option option(@NonNull String value, @NonNull String label) {
        return new HookCatalog.Option(value, label, "");
    }

    @NonNull
    static HookCatalog.Option option(@NonNull String value,
                                     @NonNull String label,
                                     @NonNull String group) {
        return new HookCatalog.Option(value, label, group);
    }

    static boolean isKnownNon2xx(@NonNull VehicleProfileResolver.Profile profile) {
        return !profile.systemVersionCode.isEmpty()
                && !profile.systemVersionCode.startsWith("2");
    }

    static boolean isLegacyPateo(@NonNull VehicleProfileResolver.Profile profile) {
        return isModel(profile, "F510S") || isModel(profile, "F410S")
                || isModel(profile, "BINGO_SERIES") || isModel(profile, "E260S");
    }

    static boolean isXgOrCloud(@NonNull VehicleProfileResolver.Profile profile) {
        return isModel(profile, "F510C") || isCloud(profile);
    }

    static boolean isCloud(@NonNull VehicleProfileResolver.Profile profile) {
        return isModel(profile, "EQ100") || isModel(profile, "EQ100L");
    }

    static boolean usesHuaqinHookFamily(@NonNull VehicleProfileResolver.Profile profile) {
        return isModel(profile, HookCatalog.HUAQIN_MODEL);
    }

    static boolean isF520M0(@NonNull VehicleProfileResolver.Profile profile) {
        return usesHuaqinHookFamily(profile) && "F520M0".equals(profile.modelCode);
    }

    static boolean hasF520mPlan(@NonNull HookCatalog.Variant variant) {
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.scriptId.contains("f520m") || plan.hostServiceComponent != null) return true;
        }
        return false;
    }

    static boolean isModel(@NonNull VehicleProfileResolver.Profile profile,
                           @NonNull String expected) {
        return expected.equals(profile.model);
    }
}

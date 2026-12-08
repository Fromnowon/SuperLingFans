package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookMaintenancePlans.*;
import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Variant;

/** Resolves maintenance and authorization plans for the selected vehicle. */
final class HookMaintenanceVariants {
    private HookMaintenanceVariants() {
    }

    @Nullable
    static Variant resolveInstallConfirm(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(INSTALL_CONFIRM_F410S);
        }
        if (isModel(profile, "F510S")) return new Variant(INSTALL_CONFIRM_F510S);
        return isModel(profile, "BINGO_SERIES")
                ? new Variant(INSTALL_CONFIRM_BINGO_LEGACY) : null;
    }

    @Nullable
    static Variant resolveLogAccess(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(LOG_ACCESS_F520M);
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(LOG_ACCESS_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveUsbGrant(@NonNull VehicleProfileResolver.Profile profile) {
        if (!profile.known) return null;
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(USB_GRANT_F520M);
        }
        if (usesHuaqinHookFamily(profile)) {
            return profile.sdkInt == 33 ? new Variant(USB_GRANT_HUAQIN) : null;
        }
        if (isModel(profile, "F510S")) return new Variant(USB_GRANT_F510S);
        if (isModel(profile, "F410S")) return new Variant(USB_GRANT_F410S);
        if (isModel(profile, "BINGO_SERIES")) return new Variant(USB_GRANT_BINGO);
        if (isModel(profile, "E260S")) return new Variant(USB_GRANT_E260S);
        if (isModel(profile, "F510C")) return new Variant(USB_GRANT_F510C);
        if (isModel(profile, "EQ100")) return new Variant(USB_GRANT_EQ100);
        return isModel(profile, "EQ100L") ? new Variant(USB_GRANT_EQ100L) : null;
    }
}

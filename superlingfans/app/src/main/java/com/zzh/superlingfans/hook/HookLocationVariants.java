package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Variant;

/** 定位优化的车型分流：Android 13 华勤车机锁位，Android 9（F510C / SPM8666）做跳点守卫。 */
final class HookLocationVariants {
    private HookLocationVariants() {
    }

    @Nullable
    static Variant resolveLocationStability(@NonNull VehicleProfileResolver.Profile profile) {
        if (profile.sdkInt == 33 && usesHuaqinHookFamily(profile)) {
            return new Variant(HookLocationPlans.LOCATION_STABILITY_F510S);
        }
        if (profile.sdkInt == 28 && isA9LocationTarget(profile)) {
            // A9 不锁位，只拦行驶跳点；列表描述跟实际行为对齐
            return new Variant(HookLocationPlans.LOCATION_STABILITY_F510C_A9,
                    null, "抑制直行时明显的单帧横向跳点，转弯和低速保持原样",
                    null, (java.util.List<HookCatalog.Option>) null);
        }
        return null;
    }

    /** Android 9 目标机型：星光 S 24 款（F510S）、星光系列（F510C）与同 ROM 的 spm8666p2_64_mce。 */
    private static boolean isA9LocationTarget(@NonNull VehicleProfileResolver.Profile profile) {
        String model = profile.model.trim().toUpperCase(java.util.Locale.ROOT);
        return model.contains("F510S") || model.contains("F510C") || model.contains("SPM8666");
    }
}

package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.regex.Pattern;

/** 仅在两个可验证的 boot_id 不同时确认发生了整机重启。 */
final class HookBootCyclePolicy {
    private static final Pattern BOOT_ID = Pattern.compile(
            "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-"
                    + "[0-9a-fA-F]{4}-[0-9a-fA-F]{12}");

    private HookBootCyclePolicy() {
    }

    static boolean isValidBootId(@NonNull String bootId) {
        return BOOT_ID.matcher(bootId).matches();
    }

    static boolean isConfirmedTransition(@NonNull String previousBootId,
                                         @NonNull String currentBootId) {
        return isValidBootId(previousBootId)
                && isValidBootId(currentBootId)
                && !previousBootId.equalsIgnoreCase(currentBootId);
    }
}

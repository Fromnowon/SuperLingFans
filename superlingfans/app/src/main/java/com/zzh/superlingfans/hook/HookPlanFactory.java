package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

/** Creates immutable Hook plans for domain catalog modules. */
final class HookPlanFactory {
    private HookPlanFactory() {
    }

    @NonNull
    static HookCatalog.HookPlanBuilder plan(@NonNull String scriptId,
                                            @NonNull String... targetProcesses) {
        return new HookCatalog.HookPlanBuilder(scriptId, targetProcesses);
    }
}

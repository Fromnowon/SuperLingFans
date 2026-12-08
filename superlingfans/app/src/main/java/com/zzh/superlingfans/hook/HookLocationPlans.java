package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** 定位优化插件的注入计划：system_server 里原地改写 GNSS 上报的 Location。 */
final class HookLocationPlans {
    private HookLocationPlans() {
    }

    static final HookPlan LOCATION_STABILITY_F510S = plan(
            "location_stability_f510s_hook", "system_server")
            .props("debug.lf.location_stability_state",
                    "debug.lf.location_stability_pid",
                    "debug.lf.location_stability_version")
            .profile("debug.lf.location_stability_profile", "trinket_510s00_a13")
            .hotDisable("debug.lf.location_stability_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("hooks_installed profile=trinket_510s00_a13")
            .forbidsOutput("hook_install_failed", "target_mismatch")
            .diagnosticTag("LOCATION_STABILITY")
            .build();

    /** Android 9（F510C / spm8666p2_64_mce）：不锁位，只做行驶跳点守卫。 */
    static final HookPlan LOCATION_STABILITY_F510C_A9 = plan(
            "location_stability_f510s_hook", "system_server")
            .props("debug.lf.location_stability_a9_state",
                    "debug.lf.location_stability_pid",
                    "debug.lf.location_stability_version")
            .profile("debug.lf.location_stability_profile", "f510c_a9")
            .hotDisable("debug.lf.location_stability_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("hooks_installed profile=f510c_a9")
            .forbidsOutput("hook_install_failed", "target_mismatch")
            .diagnosticTag("LOCATION_STABILITY")
            .build();
}

package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for floating PiP and original-launcher applications. */
final class HookApplicationPlans {
    private HookApplicationPlans() {
    }

    static final HookPlan FLOATING_ACTIVITY_VIEW_F510C_PRIMARY = plan(
            "activityview_permission_a9_f510c_hook", "system_server")
            .props("debug.lf.av_hook_state", "debug.lf.av_hook_pid", "debug.lf.av_hook_version")
            .profile("debug.lf.av_hook_profile", "A9_F510C")
            .requiredMethods("debug.lf.av_hook_methods",
                    "d", "bd", "vbd", "a|w", "i", "ip")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=A9_F510C version=__LINGFANS_RUNTIME_VERSION__")
            .build();

    static final HookPlan FLOATING_ACTIVITY_VIEW_HUAQIN_PERMISSION = plan(
            "activityview_permission_huaqin_hook", "system_server")
            .props("debug.lf.av_hook_state", "debug.lf.av_hook_pid",
                    "debug.lf.av_hook_version")
            .profile("debug.lf.av_hook_profile", "HUAQIN")
            .requiredMethods("debug.lf.av_hook_methods",
                    "di", "dl", "dr", "db", "at", "r", "i", "it", "gt", "rt")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=13",
                    "shared_hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("existing_activityview_runtime_requires_migration_restart",
                    "shared_activityview_runtime_already_installed")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F520M_PERMISSION = plan(
            "activityview_permission_f520m_hook", "system_server")
            .props("debug.lf.av_f520m_hook_state", "debug.lf.av_f520m_hook_pid",
                    "debug.lf.av_f520m_hook_version")
            .profile("debug.lf.av_f520m_hook_profile", "F520M")
            .requiredMethods("debug.lf.av_f520m_hook_methods",
                    "di", "dl", "dr", "db", "at", "r", "i", "it", "gt", "rt")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=13",
                    "shared_hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("existing_activityview_runtime_requires_migration_restart",
                    "shared_activityview_runtime_already_installed")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_HUAQIN_HOST = plan(
            "system_alert_activityview_huaqin_hook", "com.zzh.superlingfans:floating")
            .applicationHost("com.zzh.superlingfans",
                    "com.zzh.superlingfans/.floating.FloatingActivityViewHostService")
            .hostAppOps("SYSTEM_ALERT_WINDOW", "WRITE_SETTINGS")
            .props("debug.lf.floating_av_state", "debug.lf.floating_av_pid",
                    "debug.lf.floating_av_version")
            .profile("debug.lf.floating_av_profile", "HUAQIN")
            .waiting("等待悬浮应用")
            .requiresOutput("java_available android=13",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F510S_PERMISSION = plan(
            "activityview_permission_a9_f510s_hook", "system_server")
            .props("debug.lf.av_hook_state", "debug.lf.av_hook_pid", "debug.lf.av_hook_version")
            .profile("debug.lf.av_hook_profile", "A9_F510S")
            .requiredMethods("debug.lf.av_hook_methods",
                    "d", "a|w", "i", "ip", "u", "r")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=A9_F510S version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F510S_HOST = plan(
            "system_alert_activityview_f510s_hook", "com.zzh.superlingfans:floating")
            .applicationHost("com.zzh.superlingfans",
                    "com.zzh.superlingfans/.floating.FloatingActivityViewHostService")
            .props("debug.lf.floating_av_state", "debug.lf.floating_av_pid",
                    "debug.lf.floating_av_version")
            .profile("debug.lf.floating_av_profile", "F510S")
            .waiting("等待悬浮应用")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F410S_PERMISSION = plan(
            "activityview_permission_a9_f410s_hook", "system_server")
            .props("debug.lf.av_hook_state", "debug.lf.av_hook_pid", "debug.lf.av_hook_version")
            .profile("debug.lf.av_hook_profile", "A9_F410S")
            .requiredMethods("debug.lf.av_hook_methods",
                    "d", "a|w", "i", "ip", "u", "r")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=A9_F410S version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F410S_HOST = plan(
            "system_alert_activityview_f410s_hook", "com.zzh.superlingfans:floating")
            .applicationHost("com.zzh.superlingfans",
                    "com.zzh.superlingfans/.floating.FloatingActivityViewHostService")
            .props("debug.lf.floating_av_state", "debug.lf.floating_av_pid",
                    "debug.lf.floating_av_version")
            .profile("debug.lf.floating_av_profile", "F410S")
            .waiting("等待悬浮应用")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F510C_PERMISSION = plan(
            "floating_activityview_permission_f510c_hook", "system_server")
            .props("debug.lf.floating_av_permission_state",
                    "debug.lf.floating_av_permission_pid",
                    "debug.lf.floating_av_permission_version")
            .profile("debug.lf.floating_av_permission_profile", "F510C")
            .requiredMethods("debug.lf.floating_av_permission_methods",
                    "d", "bd", "vbd", "a|w", "i", "ip", "r", "f", "c", "t")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "shared_hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("existing_activityview_runtime_requires_migration_restart")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_F510C_HOST = plan(
            "system_alert_activityview_f510c_hook", "com.zzh.superlingfans:floating")
            .applicationHost("com.zzh.superlingfans",
                    "com.zzh.superlingfans/.floating.FloatingActivityViewHostService")
            .props("debug.lf.floating_av_state", "debug.lf.floating_av_pid",
                    "debug.lf.floating_av_version")
            .profile("debug.lf.floating_av_profile", "F510C")
            .adoptableRuntime()
            .waiting("等待悬浮应用")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .build();

    static final HookPlan FLOATING_ACTIVITY_VIEW_EQ100_PRIMARY = plan(
            "activityview_permission_a9_eq100_hook", "system_server")
            .contractIds("plan.av_hook_eq100", "runtime.av_hook_eq100.59bd8469fc232e20")
            .props("debug.lf.av_hook_state", "debug.lf.av_hook_pid",
                    "debug.lf.av_hook_version")
            .profile("debug.lf.av_hook_profile", "A9_EQ100")
            .requiredMethods("debug.lf.av_hook_methods",
                    "d", "bd", "vbd", "a|w", "i", "ip")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=A9_EQ100 version=__LINGFANS_RUNTIME_VERSION__")
            .build();

    static final HookPlan FLOATING_ACTIVITY_VIEW_EQ100_PERMISSION = plan(
            "floating_activityview_permission_eq100_hook", "system_server")
            .contractIds("plan.floating_av_permission_eq100", "runtime.floating_av_permission_eq100.fa22f6b1990b1f1e")
            .props("debug.lf.floating_av_permission_state",
                    "debug.lf.floating_av_permission_pid",
                    "debug.lf.floating_av_permission_version")
            .profile("debug.lf.floating_av_permission_profile", "EQ100")
            .requiredMethods("debug.lf.floating_av_permission_methods",
                    "d", "bd", "vbd", "a|w", "i", "ip", "r", "f", "c", "t")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "shared_hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("existing_activityview_runtime_requires_migration_restart")
            .build();

    static final HookPlan FLOATING_ACTIVITY_VIEW_EQ100_HOST = plan(
            "system_alert_activityview_eq100_hook", "com.zzh.superlingfans:floating")
            .contractIds("plan.floating_av_eq100", "runtime.floating_av_eq100.c86f362908c26493")
            .applicationHost("com.zzh.superlingfans",
                    "com.zzh.superlingfans/.floating.FloatingActivityViewHostService")
            .props("debug.lf.floating_av_state",
                    "debug.lf.floating_av_pid",
                    "debug.lf.floating_av_version")
            .profile("debug.lf.floating_av_profile", "EQ100")
            .adoptableRuntime()
            .waiting("等待悬浮应用")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_EQ100L_PRIMARY = plan(
            "activityview_permission_a9_eq100l_hook", "system_server")
            .contractIds("plan.av_hook_eq100", "runtime.av_hook_eq100.dbac1684a3c844")
            .props("debug.lf.av_hook_state", "debug.lf.av_hook_pid",
                    "debug.lf.av_hook_version")
            .profile("debug.lf.av_hook_profile", "A9_EQ100L")
            .requiredMethods("debug.lf.av_hook_methods",
                    "d", "bd", "vbd", "a|w", "i", "ip")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=A9_EQ100L version=__LINGFANS_RUNTIME_VERSION__")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_EQ100L_PERMISSION = plan(
            "floating_activityview_permission_eq100l_hook", "system_server")
            .contractIds("plan.floating_av_permission_eq100", "runtime.floating_av_permission_eq100.9dda21c75b514536")
            .props("debug.lf.floating_av_permission_state",
                    "debug.lf.floating_av_permission_pid",
                    "debug.lf.floating_av_permission_version")
            .profile("debug.lf.floating_av_permission_profile", "EQ100L")
            .requiredMethods("debug.lf.floating_av_permission_methods",
                    "d", "bd", "vbd", "a|w", "i", "ip", "r", "f", "c", "t")
            .hotDisable("debug.lf.floating_av_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "shared_hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("existing_activityview_runtime_requires_migration_restart")
            .build();
    static final HookPlan FLOATING_ACTIVITY_VIEW_EQ100L_HOST = plan(
            "system_alert_activityview_eq100l_hook", "com.zzh.superlingfans:floating")
            .contractIds("plan.floating_av_eq100", "runtime.floating_av_eq100.6e087c850dbf3011")
            .applicationHost("com.zzh.superlingfans",
                    "com.zzh.superlingfans/.floating.FloatingActivityViewHostService")
            .props("debug.lf.floating_av_state",
                    "debug.lf.floating_av_pid",
                    "debug.lf.floating_av_version")
            .profile("debug.lf.floating_av_profile", "EQ100L")
            .adoptableRuntime()
            .waiting("等待悬浮应用")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .build();

    static final HookPlan ORIGINAL_LAUNCHER_F510S = plan(
            "original_launcher_f510s_hook", "com.sgmw.lingos.launcher")
            .props("debug.lf.original_launcher_hook_state", "debug.lf.original_launcher_hook_pid",
                    "debug.lf.original_launcher_hook_version")
            .mode("debug.lf.original_launcher_hook_mode", "f510s_third_app_force")
            .runtimeContractMode("f510s_icon_fix")
            .waiting("等待原车桌面")
            .build();
    static final HookPlan ORIGINAL_LAUNCHER_BINGO = plan(
            "original_launcher_bingo_third_app_hook", "com.sgmw.lingos.launcher")
            .props("debug.lf.original_launcher_hook_state", "debug.lf.original_launcher_hook_pid",
                    "debug.lf.original_launcher_hook_version")
            .mode("debug.lf.original_launcher_hook_mode", "bingo_third_app_list")
            .runtimeContractMode("bingo_third_app_list")
            .waiting("等待原车桌面")
            .build();
    static final HookPlan ORIGINAL_LAUNCHER_F410S = plan(
            "original_launcher_f410s_hook", "com.sgmw.lingos.launcher")
            .props("debug.lf.original_launcher_hook_state",
                    "debug.lf.original_launcher_hook_pid",
                    "debug.lf.original_launcher_hook_version")
            .profile("debug.lf.original_launcher_hook_profile", "F410S")
            .mode("debug.lf.original_launcher_hook_mode", "f410s_third_app_force")
            .runtimeContractMode("f410s_icon_fix")
            .requiresOutput(
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .waiting("等待原车桌面")
            .build();
    static final HookPlan ORIGINAL_LAUNCHER_F510C = plan(
            "original_launcher_f510c_hook", "com.sgmw.lingos.eq100.launcher")
            .props("debug.lf.original_launcher_hook_state", "debug.lf.original_launcher_hook_pid",
                    "debug.lf.original_launcher_hook_version")
            .mode("debug.lf.original_launcher_hook_mode", "f510c_third_app_force")
            .runtimeContractMode("f510c_icon_fix")
            .waiting("等待原车桌面")
            .build();
    static final HookPlan ORIGINAL_LAUNCHER_F520M0 = plan(
            "original_launcher_f520m0_hook", "com.sgmw.launcher")
            .props("debug.lf.original_launcher_hook_state",
                    "debug.lf.original_launcher_hook_pid",
                    "debug.lf.original_launcher_hook_version")
            .mode("debug.lf.original_launcher_hook_mode", "f520m0_third_app_filter")
            .runtimeContractMode("f520m0_third_app_filter")
            .waiting("等待原车桌面")
            .build();
}

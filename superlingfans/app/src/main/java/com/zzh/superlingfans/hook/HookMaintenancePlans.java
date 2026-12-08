package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for installation, logging, and USB authorization. */
final class HookMaintenancePlans {
    private HookMaintenancePlans() {
    }

    static final HookPlan INSTALL_CONFIRM_F510S = plan(
            "packageinstaller_touch_unblock_f510s_hook",
            "com.android.packageinstaller", "com.android.settings")
            .allRunningTargets()
            .verifyTargetCoverage()
            .props("debug.lf.packageinstaller_touch_unblock_state",
                    "debug.lf.packageinstaller_touch_unblock_pid",
                    "debug.lf.packageinstaller_touch_unblock_version")
            .mode("debug.lf.packageinstaller_touch_unblock_mode", "install_confirm_assist")
            .hotDisable("debug.lf.packageinstaller_touch_unblock_enabled", "true", "false")
            .requiresOutput("java_available android=28",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("target_mismatch", "install_failed")
            .waiting("等待安装或授权界面")
            .build();
    static final HookPlan INSTALL_CONFIRM_F410S = plan(
            "packageinstaller_touch_unblock_f410s_hook",
            "com.android.packageinstaller")
            .props("debug.lf.packageinstaller_touch_unblock_state",
                    "debug.lf.packageinstaller_touch_unblock_pid",
                    "debug.lf.packageinstaller_touch_unblock_version")
            .profile("debug.lf.packageinstaller_touch_unblock_profile", "F410S")
            .mode("debug.lf.packageinstaller_touch_unblock_mode", "install_confirm_assist")
            .hotDisable("debug.lf.packageinstaller_touch_unblock_enabled", "true", "false")
            .requiresOutput("java_available android=28",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("target_mismatch", "install_failed")
            .waiting("等待安装或授权界面")
            .build();
    static final HookPlan INSTALL_CONFIRM_BINGO_LEGACY = plan(
            "packageinstaller_touch_unblock_bingo_hook", "com.android.packageinstaller")
            .props("debug.lf.packageinstaller_touch_unblock_state",
                    "debug.lf.packageinstaller_touch_unblock_pid",
                    "debug.lf.packageinstaller_touch_unblock_version")
            .mode("debug.lf.packageinstaller_touch_unblock_mode", "install_confirm_assist")
            .hotDisable("debug.lf.packageinstaller_touch_unblock_enabled", "true", "false")
            .waiting("等待安装确认界面")
            .build();
    static final HookPlan LOG_ACCESS_HUAQIN = plan(
            "log_access_huaqin_hook", "system_server")
            .props("debug.lf.log_access_hook_state", "debug.lf.log_access_hook_pid",
                    "debug.lf.log_access_hook_version")
            .hotDisable("debug.lf.log_access_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan LOG_ACCESS_F520M = plan(
            "log_access_f520m_hook", "system_server")
            .props("debug.lf.log_access_f520m_hook_state",
                    "debug.lf.log_access_f520m_hook_pid",
                    "debug.lf.log_access_f520m_hook_version")
            .hotDisable("debug.lf.log_access_hook_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("fatal error=", "java_bridge_loaded_but_vm_unavailable")
            .build();
    static final HookPlan USB_GRANT_HUAQIN = plan(
            "usb_grant_huaqin_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "huaqin")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_F520M = plan(
            "usb_grant_f520m_hook", "system_server")
            .props("debug.lf.usb_grant_f520m_hook_state",
                    "debug.lf.usb_grant_f520m_hook_pid",
                    "debug.lf.usb_grant_f520m_hook_version")
            .mode("debug.lf.usb_grant_f520m_hook_mode", "f520m")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统服务")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=f520m")
            .forbidsOutput("fatal error=", "java_bridge_loaded_but_vm_unavailable")
            .build();
    static final HookPlan USB_GRANT_F510S = plan(
            "usb_grant_f510s_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "f510s")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_F410S = plan(
            "usb_grant_f410s_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "f410s")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_BINGO = plan(
            "usb_grant_bingo_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "bingo")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_E260S = plan(
            "usb_grant_e260s_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "e260s")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_F510C = plan(
            "usb_grant_f510c_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "f510c")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_EQ100 = plan(
            "usb_grant_eq100_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "eq100")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan USB_GRANT_EQ100L = plan(
            "usb_grant_eq100l_hook", "system_server")
            .props("debug.lf.usb_grant_hook_state", "debug.lf.usb_grant_hook_pid",
                    "debug.lf.usb_grant_hook_version")
            .mode("debug.lf.usb_grant_hook_mode", "eq100l")
            .hotDisable("debug.lf.usb_grant_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
}

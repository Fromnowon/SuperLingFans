package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for System UI, bars, gestures, and sidebars. */
final class HookSystemUiPlans {
    private HookSystemUiPlans() {
    }

    static final HookPlan CHARGE_POPUP_F510S = plan(
            "systemui_charge_popup_block_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_charge_popup_block_f510s_state",
                    "debug.lf.systemui_charge_popup_block_f510s_pid",
                    "debug.lf.systemui_charge_popup_block_f510s_version")
            .waiting("等待系统界面")
            .build();
    static final HookPlan CHARGE_POPUP_HUAQIN = plan(
            "systemui_charge_popup_block_huaqin_hook", "com.android.systemui")
            .props("debug.lf.systemui_charge_popup_block_huaqin_state",
                    "debug.lf.systemui_charge_popup_block_huaqin_pid",
                    "debug.lf.systemui_charge_popup_block_huaqin_version")
            .waiting("等待系统界面")
            .build();
    static final HookPlan CHARGE_POPUP_F520M0 = plan(
            "systemui_charge_popup_block_f520m0_hook", "com.android.systemui")
            .props("debug.lf.systemui_charge_popup_block_f520m0_state",
                    "debug.lf.systemui_charge_popup_block_f520m0_pid",
                    "debug.lf.systemui_charge_popup_block_f520m0_version")
            .profile("debug.lf.systemui_charge_popup_block_f520m0_profile",
                    "huaqin_sgmw_f520m0")
            .adoptableRuntime()
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=huaqin_sgmw_f520m0")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "hook_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan TRAFFIC_SIGNAL_HUAQIN = plan(
            "systemui_traffic_signal_f511s_hook", "com.android.systemui")
            .props("debug.lf.systemui_traffic_signal_state",
                    "debug.lf.systemui_traffic_signal_pid",
                    "debug.lf.systemui_traffic_signal_version")
            .mode("debug.lf.systemui_traffic_signal_mode", "f511s_a13")
            .hotDisable("debug.lf.systemui_traffic_signal_enabled", "1", "0")
            .waiting("等待系统界面")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "target_mismatch", "fatal")
            .build();
    static final HookPlan TRAFFIC_SIGNAL_F520M = plan(
            "systemui_traffic_signal_f520m_hook", "com.android.systemui")
            .props("debug.lf.traffic_signal_f520m_hook_state",
                    "debug.lf.traffic_signal_f520m_hook_pid",
                    "debug.lf.traffic_signal_f520m_hook_version")
            .mode("debug.lf.traffic_signal_f520m_hook_mode", "f520m")
            .requiredMethods("debug.lf.traffic_signal_f520m_hook_methods", "tsignal.update")
            .hotDisable("debug.lf.systemui_traffic_signal_enabled", "1", "0")
            .waiting("等待系统界面")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=f520m")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "target_mismatch", "fatal")
            .build();
    static final HookPlan IDLE_LOAD_F510S = plan(
            "systemui_idle_load_opt_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_idle_opt_state", "debug.lf.systemui_idle_opt_pid",
                    "debug.lf.systemui_idle_opt_version")
            .runtimeContractMode("f510s")
            .waiting("等待系统界面")
            .build();
    static final HookPlan IDLE_LOAD_F410S = plan(
            "systemui_idle_load_opt_f410s_hook", "com.android.systemui")
            .props("debug.lf.systemui_idle_opt_state", "debug.lf.systemui_idle_opt_pid",
                    "debug.lf.systemui_idle_opt_version")
            .runtimeContractMode("f410s")
            .waiting("等待系统界面")
            .build();
    static final HookPlan IDLE_LOAD_E260S = plan(
            "systemui_idle_load_opt_e260s_hook", "com.android.systemui")
            .props("debug.lf.systemui_idle_opt_state", "debug.lf.systemui_idle_opt_pid",
                    "debug.lf.systemui_idle_opt_version")
            .runtimeContractMode("e260s")
            .waiting("等待系统界面")
            .build();
    static final HookPlan THIRD_PARTY_MUSIC_F520M0 = plan(
            "systemui_third_party_music_f520m0_hook", "com.android.systemui")
            .props("debug.lf.systemui_3p_music_f520m0_state",
                    "debug.lf.systemui_3p_music_f520m0_pid",
                    "debug.lf.systemui_3p_music_f520m0_version")
            .hotDisable("debug.lf.systemui_3p_music_f520m0_enabled", "1", "0")
            .adoptableRuntime()
            .requiresOutput("java_available", "systemui-third-party-music-f520m0-v6")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan THIRD_PARTY_MUSIC_F510S = plan(
            "systemui_third_party_music_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_3p_music_state", "debug.lf.systemui_3p_music_pid",
                    "debug.lf.systemui_3p_music_version")
            .runtimeContractMode("f510s")
            .hotDisable("debug.lf.systemui_3p_music_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan THIRD_PARTY_MUSIC_BINGO = plan(
            "systemui_third_party_music_bingo_hook", "com.android.systemui")
            .props("debug.lf.systemui_3p_music_state", "debug.lf.systemui_3p_music_pid",
                    "debug.lf.systemui_3p_music_version")
            .runtimeContractMode("bingo")
            .hotDisable("debug.lf.systemui_3p_music_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan THIRD_PARTY_MUSIC_F410S = plan(
            "systemui_third_party_music_f410s_hook", "com.android.systemui")
            .props("debug.lf.systemui_3p_music_state", "debug.lf.systemui_3p_music_pid",
                    "debug.lf.systemui_3p_music_version")
            .profile("debug.lf.systemui_3p_music_profile", "F410S")
            .hotDisable("debug.lf.systemui_3p_music_enabled", "1", "0")
            .requiresOutput(
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan THIRD_PARTY_MUSIC_HUAQIN = plan(
            "systemui_third_party_music_huaqin_hook", "com.android.systemui")
            .props("debug.lf.systemui_3p_music_huaqin_state",
                    "debug.lf.systemui_3p_music_huaqin_pid",
                    "debug.lf.systemui_3p_music_huaqin_version")
            .hotDisable("debug.lf.systemui_3p_music_huaqin_enabled", "1", "0")
            .requiresOutput("java_available", "systemui-third-party-music-huaqin-v6")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan HOME_REWORK_F510C = plan(
            "systemui_home_button_xg510c_hook", "com.android.systemui")
            .props("debug.lf.systemui_home_xg510c_state", "debug.lf.systemui_home_xg510c_pid",
                    "debug.lf.systemui_home_xg510c_version")
            .mode("debug.lf.systemui_home_xg510c_mode", "home_button_xg510c")
            .hotDisable("debug.lf.systemui_home_xg510c_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan HOME_REWORK_EQ100 = plan(
            "systemui_home_button_eq100_hook", "com.android.systemui")
            .contractIds("plan.systemui_home_cloud",
                    "runtime.systemui_home_cloud.b2f330ae0744eb90")
            .props("debug.lf.systemui_home_eq100_state", "debug.lf.systemui_home_eq100_pid",
                    "debug.lf.systemui_home_eq100_version")
            .mode("debug.lf.systemui_home_eq100_mode", "home_button_eq100")
            .hotDisable("debug.lf.systemui_home_eq100_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan HOME_REWORK_EQ100L = plan(
            "systemui_home_button_eq100l_hook", "com.android.systemui")
            .contractIds("plan.systemui_home_cloud",
                    "runtime.systemui_home_cloud.57f0a3b659ed9f94")
            .props("debug.lf.systemui_home_eq100l_state", "debug.lf.systemui_home_eq100l_pid",
                    "debug.lf.systemui_home_eq100l_version")
            .mode("debug.lf.systemui_home_eq100l_mode", "home_button_eq100l")
            .hotDisable("debug.lf.systemui_home_eq100l_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan TOPBAR_F510C = plan(
            "systemui_topbar_f510c_hook", "com.android.systemui")
            .props("debug.lf.systemui_topbar_state", "debug.lf.systemui_topbar_pid",
                    "debug.lf.systemui_topbar_version")
            .profile("debug.lf.systemui_topbar_profile", "F510C")
            .runtimeConfig("com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_topbar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510C")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan TOPBAR_EQ100 = plan(
            "systemui_topbar_eq100_hook", "com.android.systemui")
            .props("debug.lf.systemui_topbar_eq100_state", "debug.lf.systemui_topbar_eq100_pid",
                    "debug.lf.systemui_topbar_eq100_version")
            .profile("debug.lf.systemui_topbar_profile", "EQ100")
            .runtimeConfig("com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_topbar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan TOPBAR_EQ100L = plan(
            "systemui_topbar_eq100l_hook", "com.android.systemui")
            .props("debug.lf.systemui_topbar_eq100_state", "debug.lf.systemui_topbar_eq100_pid",
                    "debug.lf.systemui_topbar_eq100_version")
            .profile("debug.lf.systemui_topbar_profile", "EQ100L")
            .runtimeConfig("com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_topbar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();

    static final HookPlan TOPBAR_F510S = plan(
            "systemui_topbar_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_topbar_state", "debug.lf.systemui_topbar_pid",
                    "debug.lf.systemui_topbar_version")
            .profile("debug.lf.systemui_topbar_profile", "f510s")
            .runtimeConfig("com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_topbar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=f510s")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan TOPBAR_F410S = plan(
            "systemui_topbar_f410s_hook", "com.android.systemui")
            .props("debug.lf.systemui_topbar_state", "debug.lf.systemui_topbar_pid",
                    "debug.lf.systemui_topbar_version")
            .profile("debug.lf.systemui_topbar_profile", "f410s")
            .runtimeConfig("com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_topbar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=f410s")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan TOPBAR_HUAQIN = plan(
            "systemui_topbar_f511s_hook", "com.android.systemui")
            .props("debug.lf.systemui_topbar_state", "debug.lf.systemui_topbar_pid",
                    "debug.lf.systemui_topbar_version")
            .profile("debug.lf.systemui_topbar_profile", "HUAQIN")
            .runtimeConfig("com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_topbar_config_hash")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_F510C = plan(
            "system_server_fullscreen_gesture_f510c_hook", "system_server")
            .props("debug.lf.fullscreen_gesture_state", "debug.lf.fullscreen_gesture_pid",
                    "debug.lf.fullscreen_gesture_version")
            .profile("debug.lf.fullscreen_gesture_profile", "F510C")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "android", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510C")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "listener_register_failed")
            .waiting("等待系统服务")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_EQ100 = plan(
            "system_server_fullscreen_gesture_eq100_hook", "system_server")
            .props("debug.lf.fullscreen_gesture_eq100_state",
                    "debug.lf.fullscreen_gesture_eq100_pid",
                    "debug.lf.fullscreen_gesture_eq100_version")
            .profile("debug.lf.fullscreen_gesture_eq100_profile", "EQ100")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "android", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "listener_register_failed")
            .waiting("等待系统服务")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_EQ100L = plan(
            "system_server_fullscreen_gesture_eq100l_hook", "system_server")
            .props("debug.lf.fullscreen_gesture_eq100_state",
                    "debug.lf.fullscreen_gesture_eq100_pid",
                    "debug.lf.fullscreen_gesture_eq100_version")
            .profile("debug.lf.fullscreen_gesture_eq100_profile", "EQ100L")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "android", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "listener_register_failed")
            .waiting("等待系统服务")
            .build();

    static final HookPlan FULLSCREEN_GESTURE_F510S = plan(
            "system_server_fullscreen_gesture_f510s_hook", "system_server")
            .props("debug.lf.fullscreen_gesture_state", "debug.lf.fullscreen_gesture_pid",
                    "debug.lf.fullscreen_gesture_version")
            .profile("debug.lf.fullscreen_gesture_profile", "F510S")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "android", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "listener_register_failed")
            .waiting("等待系统服务")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_F410S = plan(
            "system_server_fullscreen_gesture_f410s_hook", "system_server")
            .props("debug.lf.fullscreen_gesture_state", "debug.lf.fullscreen_gesture_pid",
                    "debug.lf.fullscreen_gesture_version")
            .profile("debug.lf.fullscreen_gesture_profile", "F410S")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "android", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "listener_register_failed")
            .waiting("等待系统服务")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_HUAQIN = plan(
            "systemui_fullscreen_gesture_huaqin_hook", "com.android.systemui")
            .props("debug.lf.fullscreen_gesture_state", "debug.lf.fullscreen_gesture_pid",
                    "debug.lf.fullscreen_gesture_version")
            .profile("debug.lf.fullscreen_gesture_profile", "HUAQIN")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_HUAQIN_ACTION = plan(
            "system_server_fullscreen_gesture_huaqin_action_hook", "system_server")
            .props("debug.lf.fullscreen_gesture_action_state",
                    "debug.lf.fullscreen_gesture_action_pid",
                    "debug.lf.fullscreen_gesture_action_version")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统服务")
            .build();
    static final HookPlan FULLSCREEN_GESTURE_F520M0 = plan(
            "systemui_fullscreen_gesture_f520m0_hook", "com.android.systemui")
            .props("debug.lf.fullscreen_gesture_state",
                    "debug.lf.fullscreen_gesture_pid",
                    "debug.lf.fullscreen_gesture_version")
            .profile("debug.lf.fullscreen_gesture_profile", "F520M0")
            .hotDisable("debug.lf.fullscreen_gesture_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.fullscreen_gesture_config_hash")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F520M0")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_HUAQIN = plan(
            "systemui_sidebar_huaqin_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_state", "debug.lf.systemui_sidebar_pid",
                    "debug.lf.systemui_sidebar_version")
            .profile("debug.lf.systemui_sidebar_profile", "HUAQIN")
            .mode("debug.lf.systemui_sidebar_mode", "sidebar_config")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_F520M0 = plan(
            "systemui_sidebar_f520m0_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_f520m0_state",
                    "debug.lf.systemui_sidebar_f520m0_pid",
                    "debug.lf.systemui_sidebar_f520m0_version")
            .profile("debug.lf.systemui_sidebar_f520m0_profile", "F520M0")
            .mode("debug.lf.systemui_sidebar_f520m0_mode", "sidebar_config_f520m0")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F520M0")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_F510C = plan(
            "systemui_sidebar_f510c_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_state", "debug.lf.systemui_sidebar_pid",
                    "debug.lf.systemui_sidebar_version")
            .profile("debug.lf.systemui_sidebar_profile", "F510C")
            .mode("debug.lf.systemui_sidebar_mode", "sidebar_config")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510C")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_EQ100 = plan(
            "systemui_sidebar_eq100_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_eq100_state",
                    "debug.lf.systemui_sidebar_eq100_pid",
                    "debug.lf.systemui_sidebar_eq100_version")
            .profile("debug.lf.systemui_sidebar_eq100_profile", "EQ100")
            .mode("debug.lf.systemui_sidebar_eq100_mode", "sidebar_config_eq100")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_EQ100L = plan(
            "systemui_sidebar_eq100l_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_eq100_state",
                    "debug.lf.systemui_sidebar_eq100_pid",
                    "debug.lf.systemui_sidebar_eq100_version")
            .profile("debug.lf.systemui_sidebar_eq100_profile", "EQ100L")
            .mode("debug.lf.systemui_sidebar_eq100_mode", "sidebar_config_eq100l")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();

    static final HookPlan SIDEBAR_F510S = plan(
            "systemui_sidebar_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_state", "debug.lf.systemui_sidebar_pid",
                    "debug.lf.systemui_sidebar_version")
            .profile("debug.lf.systemui_sidebar_profile", "F510S")
            .mode("debug.lf.systemui_sidebar_mode", "sidebar_config")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_F410S = plan(
            "systemui_sidebar_f410s_hook", "com.android.systemui")
            .props("debug.lf.systemui_sidebar_state", "debug.lf.systemui_sidebar_pid",
                    "debug.lf.systemui_sidebar_version")
            .profile("debug.lf.systemui_sidebar_profile", "F410S")
            .mode("debug.lf.systemui_sidebar_mode", "sidebar_config")
            .hotDisable("debug.lf.systemui_sidebar_enabled", "1", "0")
            .runtimeConfig("com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",
                    "com.android.systemui", "debug.lf.systemui_sidebar_config_hash")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
    static final HookPlan SIDEBAR_LAUNCHER_VEHICLE_ACTION_HUAQIN = plan(
            "launcher_sidebar_vehicle_action_huaqin_hook", "com.sgmw.launcher")
            .props("debug.lf.sidebar_vehicle_action_state",
                    "debug.lf.sidebar_vehicle_action_pid",
                    "debug.lf.sidebar_vehicle_action_version")
            .profile("debug.lf.sidebar_vehicle_action_profile", "HUAQIN")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待原厂桌面")
            .build();
    static final HookPlan LEFT_SIDEBAR_F510S = plan(
            "systemui_left_sidebar_remove_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_left_sidebar_remove_state",
                    "debug.lf.systemui_left_sidebar_remove_pid",
                    "debug.lf.systemui_left_sidebar_remove_version")
            .mode("debug.lf.systemui_left_sidebar_remove_mode", "left_sidebar_remove_f510s")
            .hotDisable("debug.lf.systemui_left_sidebar_remove_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan LEFT_SIDEBAR_BINGO = plan(
            "systemui_left_sidebar_remove_bingo_hook", "com.android.systemui")
            .props("debug.lf.systemui_left_sidebar_remove_state",
                    "debug.lf.systemui_left_sidebar_remove_pid",
                    "debug.lf.systemui_left_sidebar_remove_version")
            .mode("debug.lf.systemui_left_sidebar_remove_mode", "left_sidebar_remove_bingo")
            .hotDisable("debug.lf.systemui_left_sidebar_remove_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan LEFT_SIDEBAR_F410S = plan(
            "systemui_left_sidebar_remove_f410s_hook", "com.android.systemui")
            .props("debug.lf.systemui_left_sidebar_remove_state",
                    "debug.lf.systemui_left_sidebar_remove_pid",
                    "debug.lf.systemui_left_sidebar_remove_version")
            .profile("debug.lf.systemui_left_sidebar_remove_profile", "F410S")
            .mode("debug.lf.systemui_left_sidebar_remove_mode", "left_sidebar_remove_f410s")
            .hotDisable("debug.lf.systemui_left_sidebar_remove_enabled", "1", "0")
            .requiresOutput(
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan NAVBAR_WHITE_F520M0 = plan(
            "systemui_navbar_white_f520m0_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_f520m0_state",
                    "debug.lf.systemui_navbar_white_f520m0_pid",
                    "debug.lf.systemui_navbar_white_f520m0_version")
            .profile("debug.lf.systemui_navbar_white_f520m0_profile", "F520M0")
            .mode("debug.lf.systemui_navbar_white_f520m0_mode", "bottom_navbar_white_f520m0")
            .adoptableRuntime()
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F520M0 mode=bottom_navbar_white_f520m0")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan NAVBAR_WHITE_F510S = plan(
            "systemui_navbar_white_f510s_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_state", "debug.lf.systemui_navbar_white_pid",
                    "debug.lf.systemui_navbar_white_version")
            .mode("debug.lf.systemui_navbar_white_mode", "bottom_navbar_white_f510s")
            .waiting("等待系统界面")
            .build();
    static final HookPlan NAVBAR_WHITE_BINGO = plan(
            "systemui_navbar_white_bingo_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_state", "debug.lf.systemui_navbar_white_pid",
                    "debug.lf.systemui_navbar_white_version")
            .mode("debug.lf.systemui_navbar_white_mode", "bottom_navbar_white_bingo")
            .waiting("等待系统界面")
            .build();
    static final HookPlan LEFT_SIDEBAR_EQ100 = plan(
            "systemui_left_sidebar_remove_eq100_hook", "com.android.systemui")
            .props("debug.lf.systemui_left_sidebar_remove_eq100_state",
                    "debug.lf.systemui_left_sidebar_remove_eq100_pid",
                    "debug.lf.systemui_left_sidebar_remove_eq100_version")
            .mode("debug.lf.systemui_left_sidebar_remove_eq100_mode", "left_sidebar_remove_eq100")
            .hotDisable("debug.lf.systemui_left_sidebar_remove_eq100_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan LEFT_SIDEBAR_EQ100L = plan(
            "systemui_left_sidebar_remove_eq100l_hook", "com.android.systemui")
            .props("debug.lf.systemui_left_sidebar_remove_eq100_state",
                    "debug.lf.systemui_left_sidebar_remove_eq100_pid",
                    "debug.lf.systemui_left_sidebar_remove_eq100_version")
            .mode("debug.lf.systemui_left_sidebar_remove_eq100_mode", "left_sidebar_remove_eq100l")
            .hotDisable("debug.lf.systemui_left_sidebar_remove_eq100_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();

    static final HookPlan NAVBAR_WHITE_EQ100 = plan(
            "systemui_navbar_white_eq100_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_eq100_state",
                    "debug.lf.systemui_navbar_white_eq100_pid",
                    "debug.lf.systemui_navbar_white_eq100_version")
            .mode("debug.lf.systemui_navbar_white_eq100_mode", "bottom_navbar_white_eq100")
            .waiting("等待系统界面")
            .build();
    static final HookPlan NAVBAR_WHITE_EQ100L = plan(
            "systemui_navbar_white_eq100l_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_eq100_state",
                    "debug.lf.systemui_navbar_white_eq100_pid",
                    "debug.lf.systemui_navbar_white_eq100_version")
            .mode("debug.lf.systemui_navbar_white_eq100_mode", "bottom_navbar_white_eq100l")
            .waiting("等待系统界面")
            .build();

    static final HookPlan NAVBAR_WHITE_F410S = plan(
            "systemui_navbar_white_f410s_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_state",
                    "debug.lf.systemui_navbar_white_pid",
                    "debug.lf.systemui_navbar_white_version")
            .profile("debug.lf.systemui_navbar_white_profile", "F410S")
            .mode("debug.lf.systemui_navbar_white_mode", "bottom_navbar_white_f410s")
            .requiresOutput("hooks_installed version=__LINGFANS_RUNTIME_VERSION__ "
                    + "mode=bottom_navbar_white_f410s profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待系统界面")
            .build();
    static final HookPlan NAVBAR_WHITE_HUAQIN = plan(
            "systemui_navbar_white_huaqin_hook", "com.android.systemui")
            .props("debug.lf.systemui_navbar_white_huaqin_state",
                    "debug.lf.systemui_navbar_white_huaqin_pid",
                    "debug.lf.systemui_navbar_white_huaqin_version")
            .profile("debug.lf.systemui_navbar_white_huaqin_profile", "HUAQIN")
            .mode("debug.lf.systemui_navbar_white_huaqin_mode", "bottom_navbar_white_huaqin")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN mode=bottom_navbar_white_huaqin")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed")
            .waiting("等待系统界面")
            .build();
}

package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for original and third-party navigation. */
final class HookNavigationPlans {
    private HookNavigationPlans() {
    }

    static final HookPlan NAV_FULLSCREEN_F510S = plan(
            "sgmw_navi_fullscreen_f510s_hook", "com.sgmw.psmap")
            .props("debug.lf.sgmw_navi_fullscreen_state", "debug.lf.sgmw_navi_fullscreen_pid",
                    "debug.lf.sgmw_navi_fullscreen_version")
            .runtimeContractMode("f510s")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan NAV_FULLSCREEN_BINGO = plan(
            "sgmw_navi_fullscreen_bingo_hook", "com.sgmw.psmap")
            .props("debug.lf.sgmw_navi_fullscreen_state", "debug.lf.sgmw_navi_fullscreen_pid",
                    "debug.lf.sgmw_navi_fullscreen_version")
            .runtimeContractMode("bingo")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan NAV_FULLSCREEN_E260S = plan(
            "sgmw_navi_fullscreen_e260s_hook", "com.sgmw.psmap")
            .props("debug.lf.sgmw_navi_fullscreen_state", "debug.lf.sgmw_navi_fullscreen_pid",
                    "debug.lf.sgmw_navi_fullscreen_version")
            .runtimeContractMode("e260s")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan NAV_FULLSCREEN_F410S = plan(
            "sgmw_navi_fullscreen_f410s_hook", "com.sgmw.psmap")
            .props("debug.lf.sgmw_navi_fullscreen_state",
                    "debug.lf.sgmw_navi_fullscreen_pid",
                    "debug.lf.sgmw_navi_fullscreen_version")
            .profile("debug.lf.sgmw_navi_fullscreen_profile", "F410S")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan NAV_FULLSCREEN_HUAQIN = plan(
            "sgmw_navi_fullscreen_huaqin_hook", "com.sgmw.navi")
            .props("debug.lf.sgmw_navi_fullscreen_state", "debug.lf.sgmw_navi_fullscreen_pid",
                    "debug.lf.sgmw_navi_fullscreen_version")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan SGMW_NAVI_FULLSCREEN_EQ100 = plan(
            "sgmw_navi_fullscreen_eq100_hook", "com.desaysv.psmap")
            .props("debug.lf.sgmw_navi_fullscreen_eq100_state",
                    "debug.lf.sgmw_navi_fullscreen_eq100_pid",
                    "debug.lf.sgmw_navi_fullscreen_eq100_version")
            .profile("debug.lf.sgmw_navi_fullscreen_eq100_profile", "EQ100")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan SGMW_NAVI_FULLSCREEN_EQ100L = plan(
            "sgmw_navi_fullscreen_eq100l_hook", "com.desaysv.psmap")
            .props("debug.lf.sgmw_navi_fullscreen_eq100_state",
                    "debug.lf.sgmw_navi_fullscreen_eq100_pid",
                    "debug.lf.sgmw_navi_fullscreen_eq100_version")
            .profile("debug.lf.sgmw_navi_fullscreen_eq100_profile", "EQ100L")
            .requiresOutput("java_available", "hook_setMapLeftTop_installed",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待原厂地图")
            .build();

    static final HookPlan SGMW_NAVI_OPTIMIZATION_HUAQIN = plan(
            "sgmw_navi_optimization_huaqin_hook", "com.sgmw.navi")
            .props("debug.lf.sgmw_navi_opt_state", "debug.lf.sgmw_navi_opt_pid",
                    "debug.lf.sgmw_navi_opt_version")
            .hotDisable("debug.lf.sgmw_navi_opt_enabled", "1", "0")
            .runtimeConfig(
                    "com.zzh.superlingfans.action.SGMW_NAVI_OPTIMIZATION_CONFIG_CHANGED",
                    "com.sgmw.navi", "debug.lf.sgmw_navi_opt_config_hash")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed",
                    "target_map_version_mismatch")
            .diagnosticTag("LINGFANS_SGMW_NAVI_OPT")
            .waiting("等待原厂地图")
            .build();
    static final HookPlan AMAPAUTO_IMMERSIVE_HUAQIN = plan(
            "amapauto_immersive_huaqin_hook", "com.autonavi.amapauto")
            .props("debug.lf.amapauto_immersive_state", "debug.lf.amapauto_immersive_pid",
                    "debug.lf.amapauto_immersive_version")
            .profile("debug.lf.amapauto_immersive_profile", "HUAQIN")
            .requiresOutput("java_available android=13", "cross_hooks_installed inset=88,80",
                    "main_looper_callback_enter", "edge_overlays_ready",
                    "top_gradient=192 left_fill=88", "ui=android.view.SurfaceView raised=true",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed",
                    "geometry_rejected", "apply_failed", "cross_hook_failed")
            .waitsOnOutput("hook_waiting_target")
            .completeOnVerifiedOutput()
            .diagnosticTag("LINGFANS_AMAP_IMMERSIVE")
            .waiting("等待高德地图")
            .build();
    static final HookPlan AMAPAUTO_IMMERSIVE_F510S = plan(
            "amapauto_immersive_f510s_hook", "com.autonavi.amapauto")
            .props("debug.lf.amapauto_immersive_state", "debug.lf.amapauto_immersive_pid",
                    "debug.lf.amapauto_immersive_version")
            .profile("debug.lf.amapauto_immersive_profile", "F510S")
            .requiresOutput("java_available android=9", "cross_hooks_installed inset=88,80",
                    "main_looper_callback_enter", "edge_overlays_ready",
                    "top_gradient=80 left_fill=88", "ui=android.view.SurfaceView raised=true",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed",
                    "geometry_rejected", "apply_failed", "cross_hook_failed")
            .waitsOnOutput("hook_waiting_target")
            .completeOnVerifiedOutput()
            .diagnosticTag("LINGFANS_AMAP_IMMERSIVE")
            .waiting("等待高德地图")
            .build();
    static final HookPlan AMAPAUTO_IMMERSIVE_EQ100 = plan(
            "amapauto_immersive_eq100_hook", "com.autonavi.amapauto")
            .props("debug.lf.amapauto_immersive_eq100_state", "debug.lf.amapauto_immersive_eq100_pid",
                    "debug.lf.amapauto_immersive_eq100_version")
            .profile("debug.lf.amapauto_immersive_eq100_profile", "EQ100")
            .requiresOutput("java_available android=9", "cross_hooks_installed inset=88,96",
                    "main_looper_callback_enter", "top_gradient_ready mode=",
                    "system_bars mode=", "immersive_applied geometry=1920x1080:88,96,0,102",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed",
                    "apply_failed", "cross_hook_failed")
            .waitsOnOutput("hook_waiting_target")
            .completeOnVerifiedOutput()
            .diagnosticTag("LINGFANS_AMAP_IMMERSIVE")
            .waiting("等待高德地图")
            .build();
    static final HookPlan AMAPAUTO_IMMERSIVE_EQ100L = plan(
            "amapauto_immersive_eq100l_hook", "com.autonavi.amapauto")
            .props("debug.lf.amapauto_immersive_eq100_state",
                    "debug.lf.amapauto_immersive_eq100_pid",
                    "debug.lf.amapauto_immersive_eq100_version")
            .profile("debug.lf.amapauto_immersive_eq100_profile", "EQ100L")
            .requiresOutput("java_available android=9", "cross_hooks_installed inset=88,96",
                    "main_looper_callback_enter", "top_gradient_ready mode=",
                    "system_bars mode=", "immersive_applied geometry=1920x1080:88,96,0,102",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed",
                    "apply_failed", "cross_hook_failed")
            .waitsOnOutput("hook_waiting_target")
            .completeOnVerifiedOutput()
            .diagnosticTag("LINGFANS_AMAP_IMMERSIVE")
            .waiting("等待高德地图")
            .build();

    static final HookPlan AMAPAUTO_IMMERSIVE_F510C = plan(
            "amapauto_immersive_f510c_hook", "com.autonavi.amapauto")
            .props("debug.lf.amapauto_immersive_state", "debug.lf.amapauto_immersive_pid",
                    "debug.lf.amapauto_immersive_version")
            .profile("debug.lf.amapauto_immersive_profile", "F510C")
            .requiresOutput("java_available android=9", "cross_hooks_installed inset=88,96",
                    "main_looper_callback_enter", "top_gradient_ready mode=",
                    "system_bars mode=", "immersive_applied geometry=1920x1080:88,96,0,102",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510C")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "install_failed",
                    "apply_failed", "cross_hook_failed")
            .waitsOnOutput("hook_waiting_target")
            .completeOnVerifiedOutput()
            .diagnosticTag("LINGFANS_AMAP_IMMERSIVE")
            .waiting("等待高德地图")
            .build();
}

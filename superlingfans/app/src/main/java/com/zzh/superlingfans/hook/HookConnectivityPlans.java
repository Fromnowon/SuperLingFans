package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for Wi-Fi and Bluetooth connectivity. */
final class HookConnectivityPlans {
    private HookConnectivityPlans() {
    }

    static final HookPlan WIFI_AUTO_RECOVERY_HUAQIN = plan(
            "wifi_auto_recovery_huaqin_hook", "system_server")
            .props("debug.lf.wifi_auto_recovery_state", "debug.lf.wifi_auto_recovery_pid",
                    "debug.lf.wifi_auto_recovery_version")
            .profile("debug.lf.wifi_auto_recovery_profile", "trinket_tkq1_231110_001")
            .hotDisable("debug.lf.wifi_auto_recovery_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("java_available android=13",
                    "hooks_installed profile=trinket_tkq1_231110_001 version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "target_mismatch",
                    "signature_check_failed", "wifi_class_loader_not_found")
            .diagnosticTag("LF_WIFI_RECOVERY")
            .build();
    static final HookPlan WIFI_AUTO_RECOVERY_F510S = plan(
            "wifi_auto_recovery_f510s_hook", "system_server")
            .props("debug.lf.wifi_a9_state", "debug.lf.wifi_a9_pid",
                    "debug.lf.wifi_a9_version")
            .profile("debug.lf.wifi_a9_profile", "spm8666p1_64_pq2a190405_09101616")
            .hotDisable("debug.lf.wifi_a9_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=spm8666p1_64_pq2a190405_09101616 "
                            + "version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "target_mismatch",
                    "signature_check_failed", "instance_count_mismatch")
            .build();
    static final HookPlan WIFI_AUTO_RECOVERY_F410S = plan(
            "wifi_auto_recovery_f410s_hook", "system_server")
            .props("debug.lf.wifi_a9_state", "debug.lf.wifi_a9_pid",
                    "debug.lf.wifi_a9_version")
            .profile("debug.lf.wifi_a9_profile", "spm8666p2_64_mce")
            .hotDisable("debug.lf.wifi_a9_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed profile=spm8666p2_64_mce "
                            + "version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "target_mismatch",
                    "signature_check_failed", "instance_count_mismatch")
            .build();
    static final HookPlan WIFI_LATENCY_FIX_SGMW = plan(
            "sgmw_wifi_scan_suppress_f510s_hook", "com.sgmw.lingos.setting")
            .props("debug.lf.wifi_latency_fix_sgmw_state",
                    "debug.lf.wifi_latency_fix_sgmw_pid",
                    "debug.lf.wifi_latency_fix_sgmw_version")
            .profile("debug.lf.wifi_latency_fix_sgmw_profile", "F510S")
            .hotDisable("debug.lf.wifi_latency_fix_enabled", "1", "0")
            .waiting("等待原车设置服务")
            .requiresOutput("java_available android=9", "profile=F510S",
                    "hooks_installed class=com.pateo.sgmw.settingservice.impl"
                            + ".SgmwWifiManagerImpl$1")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable",
                    "target_mismatch", "hook_install_failed")
            .diagnosticTag("WIFI_LATENCY_FIX_SGMW")
            .build();
    static final HookPlan WIFI_LATENCY_FIX_AMAP = plan(
            "wifi_scan_block_amap_system_f510s_hook", "system_server")
            .props("debug.lf.wifi_latency_fix_amap_state",
                    "debug.lf.wifi_latency_fix_amap_pid",
                    "debug.lf.wifi_latency_fix_amap_version")
            .profile("debug.lf.wifi_latency_fix_amap_profile", "F510S")
            .hotDisable("debug.lf.wifi_latency_fix_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9", "profile=F510S",
                    "hooks_installed class=com.android.server.wifi.WifiServiceImpl",
                    "hooks_installed class=com.android.server.wifi.WifiConnectivityManager")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable",
                    "target_mismatch", "hook_install_failed")
            .diagnosticTag("WIFI_LATENCY_FIX_AMAP")
            .build();
    static final HookPlan BLUETOOTH_BLE_REPAIR_HUAQIN = plan(
            "bluetooth_ble_repair_huaqin_hook", "com.android.bluetooth")
            .props("debug.lf.bluetooth_ble_repair_state",
                    "debug.lf.bluetooth_ble_repair_pid",
                    "debug.lf.bluetooth_ble_repair_version")
            .profile("debug.lf.bluetooth_ble_repair_profile", "HUAQIN")
            .hotDisable("debug.lf.bluetooth_ble_repair_enabled", "1", "0")
            .runtimeTransition("bluetooth_ble_repair_huaqin")
            .waiting("等待蓝牙服务")
            .requiresOutput("java_available android=33", "fingerprint_verified",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal reason=",
                    "fingerprint_rejected", "target_mismatch")
            .diagnosticTag("BLE_REPAIR_HUAQIN")
            .build();
    static final HookPlan BLUETOOTH_BLE_REPAIR_HUAQIN_GOCSDK = plan(
            "bluetooth_ble_repair_huaqin_gocsdk_hook", "gocsdk")
            .props("debug.lf.bluetooth_ble_repair_gocsdk_state",
                    "debug.lf.bluetooth_ble_repair_gocsdk_pid",
                    "debug.lf.bluetooth_ble_repair_gocsdk_version")
            .profile("debug.lf.bluetooth_ble_repair_gocsdk_profile", "HUAQIN")
            .hotDisable("debug.lf.bluetooth_ble_repair_enabled", "1", "0")
            .allRunningTargets()
            .waiting("等待原车蓝牙服务")
            .requiresOutput(
                    "fingerprint_verified buildId=e72f554570df624c042d4057940c946eb73b8ae9",
                    "patches_verified count=6",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("fatal reason=", "fingerprint_rejected",
                    "build_id_rejected", "patch_preflight_failed", "patch_verify_failed")
            .verifiedStateValue("ready")
            .verifyTargetCoverage()
            .completeOnVerifiedOutput()
            .diagnosticTag("BLE_REPAIR_HUAQIN_GOC")
            .build();
    static final HookPlan BLUETOOTH_BLE_REPAIR_F510S = plan(
            "bluetooth_ble_repair_f510s_hook", "com.android.bluetooth")
            .props("debug.lf.bluetooth_ble_repair_state",
                    "debug.lf.bluetooth_ble_repair_pid",
                    "debug.lf.bluetooth_ble_repair_version")
            .profile("debug.lf.bluetooth_ble_repair_profile", "F510S")
            .hotDisable("debug.lf.bluetooth_ble_repair_enabled", "1", "0")
            .runtimeTransition("bluetooth_ble_repair_f510s")
            .waiting("等待蓝牙服务")
            // GATT entrypoints are installed only after the runtime transition trigger.
            .requiresOutput("fingerprint_verified", "raw_jni_method_names_verified count=19",
                    "java_available android=28",
                    "ble_repair_waiting version=__LINGFANS_RUNTIME_VERSION__ profile=F510S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal reason=",
                    "fingerprint_rejected", "raw_jni_method_names_rejected")
            .diagnosticTag("BLE_REPAIR_F510S")
            .build();
    static final HookPlan WIFI_SAVED_NETWORK_VALIDATION = plan(
            "wifi_saved_network_validation_hook", "com.android.networkstack.process")
            .props("debug.lf.wifi_validation_state", "debug.lf.wifi_validation_pid",
                    "debug.lf.wifi_validation_version")
            .profile("debug.lf.wifi_validation_profile", "trinket_tkq1_231110_001")
            .diagnosticTag("LF_WIFI_VALIDATION")
            .waiting("等待网络服务")
            .requiresOutput("java_available android=13",
                    "hooks_installed profile=trinket_tkq1_231110_001 "
                            + "version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "target_mismatch",
                    "signature_check_failed", "network_test_result_parcelable_missing")
            .build();
}

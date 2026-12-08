package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookConnectivityPlans.*;
import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Variant;

import java.util.Arrays;

/** Resolves Wi-Fi and Bluetooth plans for the selected vehicle. */
final class HookConnectivityVariants {
    private HookConnectivityVariants() {
    }

    @Nullable
    static Variant resolveWifiAutoRecovery(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(WIFI_AUTO_RECOVERY_F410S);
        }
        if (isModel(profile, "F510S") && profile.sdkInt == 28) {
            return new Variant(WIFI_AUTO_RECOVERY_F510S);
        }
        return isModel(profile, HookCatalog.HUAQIN_MODEL) && profile.sdkInt == 33
                ? new Variant(WIFI_AUTO_RECOVERY_HUAQIN,
                "range_slider", "wifi_auto_recovery_interval", null,
                "off", "10", Arrays.asList(
                option("5", "5 秒"), option("6", "6 秒"),
                option("7", "7 秒"), option("8", "8 秒"),
                option("9", "9 秒"), option("10", "10 秒"),
                option("11", "11 秒"), option("12", "12 秒"),
                option("13", "13 秒"), option("14", "14 秒"),
                option("15", "15 秒")), WIFI_SAVED_NETWORK_VALIDATION) : null;
    }

    @Nullable
    static Variant resolveWifiLatencyFix(@NonNull VehicleProfileResolver.Profile profile) {
        return isModel(profile, "F510S") && profile.sdkInt == 28
                && "V4.02.63".equals(profile.display)
                ? new Variant(WIFI_LATENCY_FIX_SGMW, WIFI_LATENCY_FIX_AMAP) : null;
    }

    @Nullable
    static Variant resolveBluetoothBleRepair(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, HookCatalog.HUAQIN_MODEL) && profile.sdkInt == 33) {
            return new Variant(BLUETOOTH_BLE_REPAIR_HUAQIN,
                    BLUETOOTH_BLE_REPAIR_HUAQIN_GOCSDK);
        }
        if (isModel(profile, "F510S") && profile.sdkInt == 28
                && "V4.02.63".equals(profile.display)) {
            return new Variant(BLUETOOTH_BLE_REPAIR_F510S);
        }
        return null;
    }
}

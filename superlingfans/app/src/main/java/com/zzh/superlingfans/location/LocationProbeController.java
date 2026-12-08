package com.zzh.superlingfans.location;

import android.content.Context;
import android.content.Intent;

import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;

/** 「定位优化」开着就采集，关掉就停：采集服务只由插件状态驱动。 */
public final class LocationProbeController {

    /** 对应的插件 ID。 */
    public static final String FEATURE_ID = "location_stability_hook";

    private LocationProbeController() {
    }

    public static void sync(@NonNull Context context, boolean enabled) {
        Intent intent = new Intent(context, LocationProbeService.class);
        try {
            if (enabled) {
                ContextCompat.startForegroundService(context, intent);
            } else {
                context.stopService(intent);
            }
        } catch (Throwable ignored) {
            // 采集失败不影响插件本身
        }
    }

    /** 读 agent 写的热停属性：1 表示插件启用中。 */
    public static boolean readEnabledProperty() {
        return "1".equals(readProperty("debug.lf.location_stability_enabled", "0"));
    }

    static String readProperty(String name, String fallback) {
        try {
            Class<?> props = Class.forName("android.os.SystemProperties");
            Object value = props.getMethod("get", String.class, String.class)
                    .invoke(null, name, fallback);
            return value == null ? fallback : value.toString();
        } catch (Throwable ignored) {
            return fallback;
        }
    }
}

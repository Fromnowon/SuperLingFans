package com.zzh.superlingfans.location;

import android.content.Context;
import android.os.Handler;
import android.os.IBinder;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.lang.reflect.Method;

/**
 * 超级菱粉自己读四轮地速（不依赖外部桌面，也不需要 android.car 依赖）。
 *
 * <p>通过系统服务管理器的反射路径：{@code ServiceManager.getService("car_service")} →
 * {@code ICarProperty$Stub.asInterface()} → {@code getProperty(int,int)}。该路径在应用进程内是安全的；
 * **禁止在 system_server 的 agent 里调用**（2026-11-03 实测会导致 system_server 崩溃）。</p>
 *
 * <p>权限：需要 {@code android.car.permission.CAR_SPEED}（dangerous，可 pm grant）。</p>
 */
public final class WheelSpeedReader {

    public enum StillState { UNKNOWN, STILL, MOVING }

    /** 四轮地速（km/h）：左前、右前、左后、右后。 */
    private static final int[] WHEEL_PROPERTIES = {
            0x216004CC, 0x216004CE, 0x216004D2, 0x216004D4
    };

    /** 全部 ≤ 该值（km/h）视为静止。 */
    private static final float STILL_KMH = 0.1f;
    /** 任一轮 > 该值（km/h）视为在动。 */
    private static final float MOVING_KMH = 0.5f;
    /** GNSS 速度回落阀值（m/s），与上面的 km/h 阀值同一量级。 */
    private static final float STILL_MPS = 0.35f;
    private static final float MOVING_MPS = 0.5f;

    private final Context appContext;
    private Object propertyService;
    private Method getProperty;
    private boolean unavailable;

    public WheelSpeedReader(@NonNull Context context) {
        this.appContext = context.getApplicationContext();
    }
    private String lastError = "";

    /** 最近一次失败原因（诊断用）。 */
    @NonNull
    public String lastError() {
        return lastError;
    }

    /** 读取四轮地速；成功返回 4 个 double，失败返回 null。 */
    @Nullable
    public double[] readWheels() {
        if (unavailable) {
            return null;
        }
        if (propertyService == null && !connect()) {
            unavailable = true;
            return null;
        }
        double[] values = new double[WHEEL_PROPERTIES.length];
        int valid = 0;
        for (int i = 0; i < WHEEL_PROPERTIES.length; i++) {
            try {
                Object value = getProperty.invoke(propertyService, WHEEL_PROPERTIES[i], 0);
                if (value == null) {
                    continue;
                }
                Object raw = value.getClass().getMethod("getValue").invoke(value);
                if (raw instanceof Number) {
                    values[i] = ((Number) raw).doubleValue();
                    valid++;
                }
            } catch (Throwable error) {
                Throwable cause = error instanceof java.lang.reflect.InvocationTargetException
                        && error.getCause() != null ? error.getCause() : error;
                if (lastError.isEmpty() || !lastError.startsWith("prop:")) {
                    lastError = "prop:" + cause.getClass().getSimpleName() + ":" + cause.getMessage();
                }
            }
        }
        if (valid < 3) {
            return null;
        }
        for (int i = 0; i < values.length; i++) {
            if (Float.isNaN((float) values[i])) {
                values[i] = 0;
            }
        }
        return values;
    }

    @NonNull
    public StillState resolveStillState(@Nullable double[] wheels, float gnssSpeedMps) {
        boolean gnssKnown = !Float.isNaN(gnssSpeedMps) && gnssSpeedMps >= 0;
        if (wheels != null && wheels.length == WHEEL_PROPERTIES.length) {
            boolean allStill = true;
            for (double v : wheels) {
                if (v > MOVING_KMH) {
                    return StillState.MOVING;
                }
                if (v > STILL_KMH) {
                    allStill = false;
                }
            }
            if (allStill) {
                // 部分 Android 9 车型没有真实轮速，属性直接回 0（而不是 null）。
                // 这时如果 GNSS 速度明显在动，以 GNSS 为准，否则会把行驶中的车一直判成静止。
                if (gnssKnown && gnssSpeedMps >= MOVING_MPS) {
                    return StillState.MOVING;
                }
                return StillState.STILL;
            }
        }
        // 轮速不可用：退化为 GNSS 速度
        if (gnssKnown) {
            return gnssSpeedMps < STILL_MPS ? StillState.STILL : StillState.MOVING;
        }
        return StillState.UNKNOWN;
    }

    private boolean connect() {
        if (connectCarManager()) {
            return true;
        }
        return connectStub();
    }

    /** 系统属性读取路径：android.car.Car + CarPropertyManager（全部反射，无编译期依赖）。 */
    private boolean connectCarManager() {
        try {
            Class<?> carClass = Class.forName("android.car.Car");
            Object car = carClass.getMethod("createCar", Context.class, Handler.class)
                    .invoke(null, appContext, null);
            if (car == null) {
                lastError = "car_null";
                return false;
            }
            try {
                carClass.getMethod("connect").invoke(car);
            } catch (Throwable ignored) {
                // createCar 已经处于已连接状态时 connect() 会抛 IllegalStateException，忽略即可
            }
            Object manager = carClass.getMethod("getCarManager", String.class).invoke(car, "property");
            if (manager == null) {
                lastError = "car_manager_null";
                return false;
            }
            Method method = manager.getClass().getMethod("getProperty", int.class, int.class);
            method.setAccessible(true);
            propertyService = manager;
            getProperty = method;
            lastError = "manager=" + manager.getClass().getName();
            return true;
        } catch (Throwable error) {
            Throwable cause = error instanceof java.lang.reflect.InvocationTargetException
                    && error.getCause() != null ? error.getCause() : error;
            lastError = "car_manager:" + cause.getClass().getSimpleName() + ":" + cause.getMessage();
            return false;
        }
    }

    private boolean connectStub() {
        try {
            Class<?> serviceManager = Class.forName("android.os.ServiceManager");
            Object binder = serviceManager.getMethod("getService", String.class).invoke(null, "car_service");
            Object property = Class.forName("android.car.hardware.property.ICarProperty$Stub")
                    .getMethod("asInterface", IBinder.class).invoke(null, binder);
            return bind(property);
        } catch (Throwable error) {
            lastError += " | stub:" + error.getClass().getSimpleName() + ":" + error.getMessage();
            return false;
        }
    }

    private boolean bind(Object service) throws Exception {
        if (service == null) {
            lastError = "null_service";
            return false;
        }
        Method method = service.getClass().getMethod("getProperty", int.class, int.class);
        method.setAccessible(true);
        propertyService = service;
        getProperty = method;
        lastError = "";
        return true;
    }
}

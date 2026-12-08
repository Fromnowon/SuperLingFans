package com.zzh.superlingfans.location;

import android.net.LocalSocket;
import android.net.LocalSocketAddress;
import android.os.IBinder;
import android.os.Parcel;
import android.os.Parcelable;
import android.os.SystemClock;
import android.util.Log;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicBoolean;

/** 定位优化自己的 Android 9 车辆读取器，由既有 root 通道启动短进程，不进入 system_server。 */
public final class VehicleMotionReader {
    private static final String ICAR = "android.car.ICar";
    private static final String PROPERTY = "android.car.hardware.property.ICarProperty";
    private static final int SPEED_KMH = 0x2160E339;
    private static final int STEERING_DEG = 0x21605129;

    private IBinder propertyBinder;
    private int getPropertyCode;
    private Parcelable.Creator<?> creator;
    private Method getValue;
    private Method getStatus;
    private Method getPropertyId;
    private Method getAreaId;
    private String lastFailure = "";

    static final class Reading {
        final double value;
        final int status;
        final String error;

        Reading(double value, int status, String error) {
            this.value = value;
            this.status = status;
            this.error = error;
        }

        static Reading failed(String error) {
            return new Reading(Double.NaN, -1, error);
        }
    }

    static final class Sample {
        final long elapsedMs;
        final Reading speed;
        final Reading steering;

        Sample(long elapsedMs, Reading speed, Reading steering) {
            this.elapsedMs = elapsedMs;
            this.speed = speed;
            this.steering = steering;
        }

        String encode() {
            return elapsedMs + "," + number(speed.value / 3.6) + "," + number(steering.value);
        }

        String error() {
            return speed.error.isEmpty() && steering.error.isEmpty() ? ""
                    : "speed=" + speed.error + ",steer=" + steering.error;
        }

        private static String number(double value) {
            return Double.isFinite(value) ? Double.toString(value) : "na";
        }
    }

    /**
     * 既有 root 命令内运行，最长5秒后退出（仍受 AdbShellClient 整组超时回收）。
     * IMU由应用原生线程采集，经私有socket流入；这里只做短属性转发，绝不注册传感器。
     */
    public static void main(String[] args) {
        LocalSocket socket = null;
        AtomicBoolean running = new AtomicBoolean(true);
        int exitCode = 0;
        try {
            if (android.os.Process.myUid() != 0) throw new SecurityException("root_required");
            final Method set = Class.forName("android.os.SystemProperties")
                    .getMethod("set", String.class, String.class);
            final Method get = Class.forName("android.os.SystemProperties")
                    .getMethod("get", String.class, String.class);
            if (args.length != 2 || !args[0].startsWith("lf-location-imu-")
                    || !args[1].matches("[0-9]+-[0-9]+")) throw new IllegalArgumentException("imu_endpoint");
            final long deadline = SystemClock.elapsedRealtime() + 5000L;
            socket = new LocalSocket();
            socket.connect(new LocalSocketAddress(args[0], LocalSocketAddress.Namespace.ABSTRACT));
            socket.setSoTimeout(500);
            socket.getOutputStream().write((args[1] + "\n").getBytes(StandardCharsets.US_ASCII));
            socket.getOutputStream().flush();
            Thread vehicle = new Thread(() -> {
                VehicleMotionReader reader = new VehicleMotionReader();
                while (running.get() && SystemClock.elapsedRealtime() < deadline) {
                    try {
                        if (!"1".equals(get.invoke(null, "debug.lf.location_stability_enabled", "0"))) break;
                    } catch (Exception error) { break; }
                    Sample sample = reader.read();
                    if (!running.get() || SystemClock.elapsedRealtime() >= deadline) break;
                    try {
                        if (!"1".equals(get.invoke(null, "debug.lf.location_stability_enabled", "0"))) break;
                        set.invoke(null, "debug.lf.location_stability_vehicle", sample.encode());
                        set.invoke(null, "debug.lf.location_stability_vehicle_err", sample.error());
                        System.out.println("LF_LOC_VEHICLE=" + sample.encode() + "|" + sample.speed.status
                                + "|" + sample.steering.status + "|" + sample.error());
                    } catch (Exception error) {
                        System.err.println("LF_LOC_VEHICLE_FAILED=" + error.getClass().getSimpleName());
                        break;
                    }
                    SystemClock.sleep(200L);
                }
            }, "lf-location-root-vehicle");
            vehicle.setDaemon(true);
            boolean vehicleStarted = false;
            BufferedReader input = new BufferedReader(new InputStreamReader(
                    socket.getInputStream(), StandardCharsets.US_ASCII));
            String last = "";
            long lastInfo = 0;
            while (SystemClock.elapsedRealtime() < deadline
                    && "1".equals(get.invoke(null, "debug.lf.location_stability_enabled", "0"))) {
                String[] packet = LocationImuCollector.readLine(input, 512).split("\\|", -1);
                if (packet.length != 3 || !packet[0].equals(args[1])
                        || !packet[1].startsWith(args[1] + ".") || packet[1].length() > 90) {
                    throw new IllegalArgumentException("imu_packet");
                }
                if (!vehicleStarted) {
                    if (!"1".equals(get.invoke(null, "debug.lf.location_stability_enabled", "0"))) break;
                    vehicle.start();
                    vehicleStarted = true;
                }
                if (!packet[1].equals(last)) {
                    set.invoke(null, "debug.lf.location_stability_imu", packet[1]);
                    last = packet[1];
                }
                if (SystemClock.elapsedRealtime() - lastInfo >= 1000L) {
                    set.invoke(null, "debug.lf.location_stability_imu_info",
                            packet[2].substring(0, Math.min(90, packet[2].length())));
                    lastInfo = SystemClock.elapsedRealtime();
                }
            }
        } catch (Throwable error) {
            exitCode = 1;
            System.err.println("LF_LOC_VEHICLE_FAILED=" + error.getClass().getSimpleName() + ":" + error.getMessage());
            // socket所属应用已停止/更换时立即退出；不另开车辆兜底，也不清空共享新会话属性。
            running.set(false);
        } finally {
            running.set(false);
            if (socket != null) try { socket.close(); } catch (Exception ignored) { }
        }
        // 即使厂商同步Binder卡住，退出也只终止本读取器；不等待、不杀系统服务。
        System.exit(exitCode);
    }

    Sample read() {
        // 使用开始时刻：Binder 慢读不能在完成后被误标成新鲜数据。
        long started = SystemClock.elapsedRealtime();
        try {
            connect();
        } catch (Exception error) {
            propertyBinder = null;
            Reading failed = failure(error);
            return new Sample(started, failed, failed);
        }
        Reading speed = readValue(SPEED_KMH);
        Reading steering = readValue(STEERING_DEG);
        return new Sample(started, speed, steering);
    }

    private void connect() throws Exception {
        if (propertyBinder != null && propertyBinder.isBinderAlive()) return;
        Class<?> manager = Class.forName("android.os.ServiceManager");
        IBinder car = (IBinder) manager.getMethod("getService", String.class)
                .invoke(null, "car_service");
        if (car == null) throw new IllegalStateException("car_service_missing");
        IBinder candidate;
        Parcel data = Parcel.obtain();
        Parcel reply = Parcel.obtain();
        try {
            data.writeInterfaceToken(ICAR);
            data.writeString("property");
            if (!car.transact(transactionCode(ICAR, "getCarService", 2), data, reply, 0)) {
                throw new IllegalStateException("get_car_service_rejected");
            }
            reply.readException();
            candidate = reply.readStrongBinder();
        } finally {
            reply.recycle();
            data.recycle();
        }
        if (candidate == null) throw new IllegalStateException("property_service_missing");
        Class<?> valueClass = Class.forName("android.car.hardware.CarPropertyValue");
        creator = (Parcelable.Creator<?>) valueClass.getField("CREATOR").get(null);
        getValue = valueClass.getMethod("getValue");
        getStatus = valueClass.getMethod("getStatus");
        getPropertyId = valueClass.getMethod("getPropertyId");
        getAreaId = valueClass.getMethod("getAreaId");
        getPropertyCode = transactionCode(PROPERTY, "getProperty", 4);
        propertyBinder = candidate;
    }

    private Reading readValue(int propertyId) {
        Parcel data = Parcel.obtain();
        Parcel reply = Parcel.obtain();
        try {
            data.writeInterfaceToken(PROPERTY);
            data.writeInt(propertyId);
            data.writeInt(0);
            if (!propertyBinder.transact(getPropertyCode, data, reply, 0)) {
                return Reading.failed("transact_rejected");
            }
            reply.readException();
            Object property = reply.readInt() == 0 ? null : creator.createFromParcel(reply);
            if (property == null) return Reading.failed("no_value");
            if (((Number) getPropertyId.invoke(property)).intValue() != propertyId
                    || ((Number) getAreaId.invoke(property)).intValue() != 0) {
                return Reading.failed("metadata_mismatch");
            }
            int status = ((Number) getStatus.invoke(property)).intValue();
            Object raw = getValue.invoke(property);
            double value = raw instanceof Number ? ((Number) raw).doubleValue() : Double.NaN;
            // 这台 A9 的厂商 HAL 带非标准 status；与已验证的桌面读取规则一致。
            if (status >= 1 && status <= 2) return new Reading(Double.NaN, status, "status_" + status);
            return new Reading(value, status, Double.isFinite(value) ? "" : "not_numeric");
        } catch (Exception error) {
            if (propertyBinder != null && !propertyBinder.isBinderAlive()) propertyBinder = null;
            return failure(error);
        } finally {
            reply.recycle();
            data.recycle();
        }
    }

    private Reading failure(Exception error) {
        Throwable cause = error.getCause() == null ? error : error.getCause();
        String detail = cause.toString();
        if (!detail.equals(lastFailure)) {
            lastFailure = detail;
            Log.w("LF_LOC_PROBE", "vehicle_read_failed " + detail, cause);
        }
        return Reading.failed(cause.getClass().getSimpleName());
    }

    private static int transactionCode(String descriptor, String method, int a9Fallback) {
        try {
            Field field = Class.forName(descriptor + "$Stub").getDeclaredField("TRANSACTION_" + method);
            field.setAccessible(true);
            int value = field.getInt(null);
            return value > 0 ? value : a9Fallback;
        } catch (Exception ignored) {
            return a9Fallback;
        }
    }
}

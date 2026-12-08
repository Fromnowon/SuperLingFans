package com.zzh.superlingfans.location;

import java.util.Locale;

/** 应用侧三轴处理；不访问 Android、Binder、文件或 shell，供 JVM 定向测试。 */
final class LocationImuMath {
    static final long GAP_NS = 100_000_000L;
    static final long CALIBRATION_NS = 5_000_000_000L;
    // 沿用原600秒的保守边界，但计量“无可信采样”而非“校准年龄”。
    static final long BIAS_MAX_SAMPLE_GAP_NS = 600_000_000_000L;
    private long epoch = 1, gyroCount, accelCount, duplicates, gaps;
    private long rawGyro, rawAccel, gyroAt, accelAt, calibrationAt;
    private long trustedGyroAt, trustedAccelAt;
    private long vehicleAtMs;
    private double vehicleSpeed = Double.NaN;
    private double ax, ay, az, gx, gy, gz, yaw, turnTravel, rate, bias;
    private double sum, sumSquares, clockOffset = Double.NaN;
    private int calibrationCount, accuracy;
    private boolean gravityKnown, calibrated, accelStable;
    private String fault = "warming", timeSource = "unknown", lastReset = "none";

    static final class Time {
        final long nanos;
        final String source;
        Time(long nanos, String source) { this.nanos = nanos; this.source = source; }
    }

    static Time time(long raw, long receivedNs, long wallMs) {
        if (raw <= 0 || receivedNs <= 0) return new Time(0, "missing");
        long nanos;
        String source;
        if (Math.abs(raw - receivedNs) < 5_000_000_000L) {
            nanos = raw; source = "boot_ns";
        } else if (raw <= Long.MAX_VALUE / 1000L
                && Math.abs(raw * 1000L - receivedNs) < 5_000_000_000L) {
            nanos = raw * 1000L; source = "boot_us";
        } else if (wallMs > 0 && Math.abs(raw - wallMs * 1000L) < 5_000_000L) {
            // 显式利用接收双时钟映射 Unix 微秒，不只做单位缩放。跳时会使整段失效。
            nanos = receivedNs + (raw - wallMs * 1000L) * 1000L; source = "unix_us";
        } else return new Time(0, "unknown");
        long age = receivedNs - nanos;
        return age < -2_000_000L || age > GAP_NS
                ? new Time(0, "delayed") : new Time(Math.min(nanos, receivedNs), source);
    }

    synchronized void vehicle(long elapsedMs, double speedMps) {
        vehicleAtMs = elapsedMs;
        vehicleSpeed = speedMps;
    }

    private boolean stationary(long nowNs) {
        double age = nowNs / 1e6 - vehicleAtMs;
        return vehicleAtMs > 0 && age >= 0 && age <= 3000
                && Double.isFinite(vehicleSpeed) && Math.abs(vehicleSpeed) < 0.2;
    }

    private boolean clock(long receivedNs, long wallMs) {
        double offset = wallMs - receivedNs / 1e6;
        if (Double.isFinite(clockOffset) && Math.abs(offset - clockOffset) > 20) {
            clockOffset = offset;
            reset("clock", true);
            return false;
        }
        clockOffset = offset;
        return true;
    }

    synchronized void accel(long raw, long receivedNs, long wallMs,
                            double x, double y, double z) {
        accelCount++;
        if (!clock(receivedNs, wallMs)) return;
        Time t = time(raw, receivedNs, wallMs);
        if (t.nanos == 0 || !finite(x, y, z)) { reset("accel_time", !t.source.equals("delayed") || !finite(x,y,z)); return; }
        if (raw == rawAccel) { duplicates++; return; }
        if (raw < rawAccel) { rawAccel = raw; reset("accel_order", true); return; }
        rawAccel = raw;
        checkCalibrationContinuity(t.nanos);
        accelAt = t.nanos;
        double norm = Math.sqrt(x*x + y*y + z*z);
        accelStable = norm >= 8.8 && norm <= 10.8;
        if (!accelStable) {
            calibrationAt = 0; calibrationCount = 0;
            return;
        }
        trustedAccelAt = t.nanos;
        if (stationary(receivedNs)) {
            double alpha = gravityKnown ? 0.03 : 1.0;
            ax += alpha * (x - ax); ay += alpha * (y - ay); az += alpha * (z - az);
            gravityKnown = true;
        }
    }

    synchronized void gyro(long raw, long receivedNs, long wallMs, int sensorAccuracy,
                           double x, double y, double z) {
        gyroCount++;
        accuracy = sensorAccuracy;
        gx = x; gy = y; gz = z;
        if (!clock(receivedNs, wallMs)) return;
        Time t = time(raw, receivedNs, wallMs);
        if (t.nanos == 0 || !finite(x, y, z)) { reset("gyro_time", !t.source.equals("delayed") || !finite(x,y,z)); return; }
        if (raw == rawGyro) { duplicates++; return; }
        if (raw < rawGyro) { rawGyro = raw; reset("gyro_order", true); return; }
        rawGyro = raw;
        if (!timeSource.equals("unknown") && !timeSource.equals(t.source)) reset("time_domain", true);
        timeSource = t.source;
        if (sensorAccuracy <= 0) { reset("accuracy", false); return; }
        // 短时回调积压只切断积分代际，不抹掉本次传感器会话的停车零偏。
        if (!gravityKnown || receivedNs - accelAt > 150_000_000L) { reset("gravity", false); return; }
        checkCalibrationContinuity(t.nanos);
        trustedGyroAt = t.nanos;
        long dt = gyroAt == 0 ? 0 : t.nanos - gyroAt;
        if (dt < 0 || dt > GAP_NS) { gaps++; reset("gap", false); dt = 0; }
        double norm = Math.sqrt(ax*ax + ay*ay + az*az);
        double projected = (x*ax + y*ay + z*az) / norm;
        // 零偏属于本次传感器会话：不因连续行驶达到固定时长而失效。
        // 消费端只用新鲜样本的短窗角差，不将累计角度作为绝对航向或位置。
        // 停车时继续重估；跳钟、时序/来源错误、非有限数和采集失败仍使校准失效。
        if (stationary(receivedNs) && accelStable && Math.abs(projected) < 0.1) {
            if (calibrationAt == 0) {
                calibrationAt = t.nanos; sum = 0; sumSquares = 0; calibrationCount = 0;
            }
            sum += projected; sumSquares += projected * projected; calibrationCount++;
            if (t.nanos - calibrationAt >= CALIBRATION_NS && calibrationCount >= 100) {
                double mean = sum / calibrationCount;
                double variance = Math.max(0, sumSquares / calibrationCount - mean * mean);
                if (variance <= 0.005 * 0.005) {
                    boolean firstCalibration = !calibrated;
                    bias = mean; calibrated = true;
                    // 正常停车重估只更新后续速率，不把已连续积分的角度突然归零。
                    // 断流/跳时/首次校准仍通过epoch隔离，不能跨未知区间作差。
                    if (firstCalibration) { epoch++; yaw = 0; turnTravel = 0; dt = 0; }
                }
                calibrationAt = 0; calibrationCount = 0;
            }
        } else { calibrationAt = 0; calibrationCount = 0; }
        // Android 右手坐标投影正向与 Core 北为0、顺时针正向相反。
        double corrected = -(projected - bias);
        if (calibrated && dt > 0) {
            yaw += (rate + corrected) * 0.5 * dt / 1e9;
            // 累计绝对转角：先左后右不会相互抵消，用于变道取消保护。
            turnTravel += (Math.abs(rate) + Math.abs(corrected)) * 0.5 * dt / 1e9;
        }
        gyroAt = t.nanos;
        rate = corrected;
        fault = calibrated ? "ready" : "calibrating";
    }

    private void checkCalibrationContinuity(long nowNs) {
        // 与积分epoch分开保存：短时reset、无效/重复/迟到样本不得给零偏续期。
        if (calibrated && ((trustedGyroAt > 0 && nowNs - trustedGyroAt > BIAS_MAX_SAMPLE_GAP_NS)
                || (trustedAccelAt > 0 && nowNs - trustedAccelAt > BIAS_MAX_SAMPLE_GAP_NS))) {
            reset("bias_sample_gap", true);
        }
    }

    private void reset(String reason, boolean dropBias) {
        lastReset = reason;
        if (gyroAt != 0 || !fault.equals(reason)) epoch++;
        gyroAt = 0; yaw = 0; turnTravel = 0; rate = 0;
        calibrationAt = 0; calibrationCount = 0;
        if (dropBias) calibrated = false;
        fault = reason;
    }

    private static boolean finite(double x, double y, double z) {
        return Double.isFinite(x) && Double.isFinite(y) && Double.isFinite(z);
    }

    static final class Snapshot {
        final long epoch, nanos;
        final double angle, rate, turnTravel, offsetMs;
        final String state, info;
        Snapshot(long epoch, long nanos, double angle, double rate, double turnTravel, double offsetMs, String state, String info) {
            this.epoch=epoch; this.nanos=nanos; this.angle=angle; this.rate=rate;
            this.turnTravel=turnTravel; this.offsetMs=offsetMs; this.state=state; this.info=info;
        }
        String encode(String session) {
            return session + "." + epoch + "," + (nanos / 1_000_000L)
                    + "," + (state.equals("ready") ? String.format(Locale.US, "%.4f,%.4f,%.4f", angle, rate, turnTravel) : "na,na,na")
                    + "," + Math.round(offsetMs) + "," + state;
        }
    }

    synchronized void unavailable(String reason) { reset(reason, true); }

    synchronized Snapshot snapshot(long nowNs) {
        String state = gyroAt > 0 && nowNs - gyroAt > GAP_NS ? "stale" : fault;
        String info = String.format(Locale.US, "g=%d,a=%d,dup=%d,gap=%d,t=%s,b=%.6f,acc=%d,r=%s",
                gyroCount, accelCount, duplicates, gaps, timeSource, bias, accuracy, lastReset);
        return new Snapshot(epoch, gyroAt, yaw, rate, turnTravel, clockOffset, state, info);
    }
}

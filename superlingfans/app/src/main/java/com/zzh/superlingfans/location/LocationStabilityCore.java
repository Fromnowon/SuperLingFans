package com.zzh.superlingfans.location;

/**
 * 停车静止时的定位锁定算法（纯 Java，无 Android 依赖，可直接单测）。
 *
 * <p>状态机：IDLE →（连续 3 帧判静止）→ LOCKED →（检测到运动 / 离锚点过远）→ RELEASE → IDLE。</p>
 *
 * <p>设计要点：</p>
 * <ul>
 *   <li>锁定点取最近 5 帧坐标的中位数，避免锁在噪声峰值上；进入锁定后输出从当前位置平滑收敛到锚点，
 *       不做瞬移。</li>
 *   <li>锁定期间输出坐标固定、速度为 0；帧间抖动降为 0。</li>
 *   <li>解锁后按“真实速度 + 0.5 m/s”限速收敛到实时解，避免用户看到跳点。</li>
 *   <li>锁定超过 60 秒仍在静止时，用最近 5 帧中位数平滑重锚，避免长期钉在漂移的一侧。</li>
 *   <li>任何非法输入一律 fail-open：原样放行并回到 IDLE，绝不抛给上层。</li>
 * </ul>
 */
public final class LocationStabilityCore {

    public enum State { IDLE, LOCKED, RELEASE }

    /** 四轮地速判定结果，由宿主应用（超级菱粉自身）读取后传入。 */
    public enum WheelState { UNKNOWN, STILL, MOVING }

    public static final class Config {
        public final double stillSpeedMps;
        public final int stillFrames;
        public final int anchorSamples;
        public final double unlockDistanceM;
        public final long reanchorAfterNanos;
        public final double movingSpeedMps;
        public final double lockConvergeMps;
        public final double releaseExtraMps;
        public final double settleEpsilonM;

        public Config(double stillSpeedMps, int stillFrames, int anchorSamples,
                      double unlockDistanceM, long reanchorAfterNanos, double movingSpeedMps,
                      double lockConvergeMps, double releaseExtraMps, double settleEpsilonM) {
            this.stillSpeedMps = stillSpeedMps;
            this.stillFrames = stillFrames;
            this.anchorSamples = anchorSamples;
            this.unlockDistanceM = unlockDistanceM;
            this.reanchorAfterNanos = reanchorAfterNanos;
            this.movingSpeedMps = movingSpeedMps;
            this.lockConvergeMps = lockConvergeMps;
            this.releaseExtraMps = releaseExtraMps;
            this.settleEpsilonM = settleEpsilonM;
        }

        /**
         * 默认参数（2026-11-03 用真实停车段回放校准后修正）：
         * <ul>
         *   <li>{@code unlockDistanceM = 50}：只作异常安全阈值。8 m 那种"距离守卫"会把 13 m 的多径慢漂
         *       误判成"被拖走"，导致停车中途解锁重锁，与该功能目标相反；真实位移一定有轮速/速度证据，
         *       由 {@code movingSpeedMps} 与轮速捕获。</li>
         *   <li>{@code reanchorAfterNanos = 0}：默认**不重锚**。实测重锚会跟着多径漂走（锚点向漂移的
         *       一侧移动），反而更不准；机制保留，供后续有参考真值时再启用。</li>
         * </ul>
         */
        public static Config defaults() {
            return new Config(0.35, 3, 5, 50.0, 0L, 0.5, 0.5, 0.5, 0.05);
        }
    }

    public static final class Frame {
        public final long elapsedNanos;
        public final double latitude;
        public final double longitude;
        public final double speedMps;
        public final boolean hasSpeed;
        public final WheelState wheels;

        public Frame(long elapsedNanos, double latitude, double longitude,
                     double speedMps, boolean hasSpeed, WheelState wheels) {
            this.elapsedNanos = elapsedNanos;
            this.latitude = latitude;
            this.longitude = longitude;
            this.speedMps = speedMps;
            this.hasSpeed = hasSpeed;
            this.wheels = wheels == null ? WheelState.UNKNOWN : wheels;
        }

        public static Frame of(long elapsedNanos, double latitude, double longitude,
                               double speedMps, WheelState wheels) {
            return new Frame(elapsedNanos, latitude, longitude, speedMps, true, wheels);
        }
    }

    public static final class Output {
        public final double latitude;
        public final double longitude;
        public final double speedMps;
        public final State state;
        public final boolean rewritten;
        public final String reason;

        Output(double latitude, double longitude, double speedMps,
               State state, boolean rewritten, String reason) {
            this.latitude = latitude;
            this.longitude = longitude;
            this.speedMps = speedMps;
            this.state = state;
            this.rewritten = rewritten;
            this.reason = reason;
        }
    }

    private static final double METERS_PER_DEG_LAT = 110540.0;
    private static final double METERS_PER_DEG_LON_EQUATOR = 111320.0;

    private final Config config;

    private State state = State.IDLE;
    private int stillFrames;
    private long lastNanos;
    private long lockStartNanos;

    /** 最近 anchorSamples 帧的实时坐标（环形缓冲）。 */
    private final double[] ringLat;
    private final double[] ringLon;
    private int ringCount;
    private int ringIndex;

    /** 锚点（锁定目标）。 */
    private double anchorLat;
    private double anchorLon;
    /** 当前输出坐标。 */
    private double outLat;
    private double outLon;
    /** 平滑重锚的目标。 */
    private double targetLat;
    private double targetLon;

    public LocationStabilityCore() {
        this(Config.defaults());
    }

    public LocationStabilityCore(Config config) {
        this.config = config;
        this.ringLat = new double[Math.max(1, config.anchorSamples)];
        this.ringLon = new double[Math.max(1, config.anchorSamples)];
    }

    public State state() {
        return state;
    }

    public boolean isLocked() {
        return state == State.LOCKED;
    }

    public double anchorLatitude() {
        return anchorLat;
    }

    public double anchorLongitude() {
        return anchorLon;
    }

    public void reset() {
        state = State.IDLE;
        stillFrames = 0;
        ringCount = 0;
        ringIndex = 0;
        lastNanos = 0L;
        lockStartNanos = 0L;
    }

    public Output onFrame(Frame frame) {
        if (frame == null || !finite(frame.latitude, frame.longitude)) {
            reset();
            double lat = frame == null ? 0 : frame.latitude;
            double lon = frame == null ? 0 : frame.longitude;
            return new Output(lat, lon, 0, State.IDLE, false, "invalid_input");
        }
        double speed = finiteNumber(frame.speedMps) && frame.speedMps >= 0 ? frame.speedMps : 0;
        boolean hasSpeed = frame.hasSpeed && finiteNumber(frame.speedMps);

        pushRing(frame.latitude, frame.longitude);

        switch (state) {
            case IDLE:
                return idle(frame, speed, hasSpeed);
            case LOCKED:
                return locked(frame, speed, hasSpeed);
            case RELEASE:
                return release(frame, speed, hasSpeed);
            default:
                return passThrough(frame, speed, "unknown_state");
        }
    }

    private Output idle(Frame f, double speed, boolean hasSpeed) {
        if (isStill(speed, hasSpeed, f.wheels)) {
            stillFrames++;
        } else {
            stillFrames = 0;
        }
        if (stillFrames >= config.stillFrames) {
            // 锁定：锚点取最近 N 帧中位，输出从当前位置平滑靠过去，不瞬移
            anchorLat = median(ringLat, ringCount);
            anchorLon = median(ringLon, ringCount);
            targetLat = anchorLat;
            targetLon = anchorLon;
            outLat = f.latitude;
            outLon = f.longitude;
            state = State.LOCKED;
            lockStartNanos = f.elapsedNanos;
            stepToward(speed, 1.0, config.lockConvergeMps);
            return output(State.LOCKED, 0, true, "locked");
        }
        return passThrough(f, speed, "idle");
    }

    private Output locked(Frame f, double speed, boolean hasSpeed) {
        double distToLive = meters(outLat, outLon, f.latitude, f.longitude);
        if (isMoving(speed, hasSpeed, f.wheels) || distToLive > config.unlockDistanceM) {
            state = State.RELEASE;
            lockStartNanos = 0L;
            return release(f, speed, hasSpeed);
        }
        if (config.reanchorAfterNanos > 0L
                && f.elapsedNanos - lockStartNanos >= config.reanchorAfterNanos) {
            // 仍然静止且锁了很久：平滑重锚，禁止瞬移
            lockStartNanos = f.elapsedNanos;
            targetLat = median(ringLat, ringCount);
            targetLon = median(ringLon, ringCount);
        }
        stepToward(speed, frameDeltaSeconds(f), config.lockConvergeMps);
        return output(State.LOCKED, 0, true, "locked");
    }

    private Output release(Frame f, double speed, boolean hasSpeed) {
        double dt = frameDeltaSeconds(f);
        // 释放阶段的目标是“实时解”，不是锚点；否则会一直停在锚点上永远收敛不回去
        targetLat = f.latitude;
        targetLon = f.longitude;
        stepToward(speed, dt, Math.max(config.lockConvergeMps, speed + config.releaseExtraMps));
        double remaining = meters(outLat, outLon, f.latitude, f.longitude);
        if (remaining <= config.settleEpsilonM) {
            outLat = f.latitude;
            outLon = f.longitude;
            state = State.IDLE;
            stillFrames = 0;
            return passThrough(f, speed, "released");
        }
        return output(State.RELEASE, speed, true, "releasing");
    }

    /** 以 mps 上限逼近 target（锁定用锚点，解锁用实时位置）。 */
    private void stepToward(double speed, double dt, double mps) {
        double maxStep = Math.max(0.02, mps) * Math.max(0.02, dt);
        double dLat = targetLat - outLat;
        double dLon = targetLon - outLon;
        double north = dLat * METERS_PER_DEG_LAT;
        double east = dLon * metersPerDegLon(outLat);
        double dist = Math.hypot(north, east);
        if (!finiteNumber(dist) || dist <= 1e-9) {
            outLat = targetLat;
            outLon = targetLon;
            return;
        }
        double k = Math.min(1.0, maxStep / dist);
        outLat += dLat * k;
        outLon += dLon * k;
    }

    private double frameDeltaSeconds(Frame f) {
        double dt = lastNanos == 0L ? 1.0 : (f.elapsedNanos - lastNanos) / 1e9;
        if (!finiteNumber(dt) || dt <= 0 || dt > 5.0) {
            dt = 1.0;
        }
        lastNanos = f.elapsedNanos;
        return dt;
    }

    private Output passThrough(Frame f, double speed, String reason) {
        return new Output(f.latitude, f.longitude, speed, State.IDLE, false, reason);
    }

    private Output output(State s, double speed, boolean rewritten, String reason) {
        return new Output(outLat, outLon, speed, s, rewritten, reason);
    }

    private void pushRing(double lat, double lon) {
        ringLat[ringIndex] = lat;
        ringLon[ringIndex] = lon;
        ringIndex = (ringIndex + 1) % ringLat.length;
        if (ringCount < ringLat.length) {
            ringCount++;
        }
    }

    private boolean isStill(double speed, boolean hasSpeed, WheelState wheels) {
        if (wheels == WheelState.MOVING) {
            return false;
        }
        if (wheels == WheelState.STILL) {
            // 轮速已确认静止；GNSS 速度只需不与之矛盾
            return !hasSpeed || speed < config.stillSpeedMps;
        }
        return hasSpeed && speed < config.stillSpeedMps;
    }

    private boolean isMoving(double speed, boolean hasSpeed, WheelState wheels) {
        if (wheels == WheelState.MOVING) {
            return true;
        }
        return hasSpeed && speed >= config.movingSpeedMps;
    }

    private static double meters(double lat0, double lon0, double lat1, double lon1) {
        double north = (lat1 - lat0) * METERS_PER_DEG_LAT;
        double east = (lon1 - lon0) * metersPerDegLon(lat0);
        return Math.hypot(north, east);
    }

    private static double metersPerDegLon(double lat) {
        return METERS_PER_DEG_LON_EQUATOR * Math.cos(Math.toRadians(lat));
    }

    private static double median(double[] values, int count) {
        if (count <= 0) {
            return 0;
        }
        double[] copy = new double[count];
        System.arraycopy(values, 0, copy, 0, count);
        java.util.Arrays.sort(copy);
        return copy[count / 2];
    }

    private static boolean finite(double a, double b) {
        return finiteNumber(a) && finiteNumber(b);
    }

    private static boolean finiteNumber(double v) {
        return !Double.isNaN(v) && !Double.isInfinite(v);
    }
}

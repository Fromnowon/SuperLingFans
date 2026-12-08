package com.zzh.superlingfans.location;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

/** {@link LocationStabilityCore} 的边界与状态机测试。 */
public class LocationStabilityCoreTest {

    private static final double LAT0 = 30.0000000;
    private static final double LON0 = 110.0000000;
    /** 纬度 1e-5 度 ≈ 1.105 m */
    private static final double METERS_PER_DEG_LAT = 110540.0;
    private static final long SEC = 1_000_000_000L;

    private static LocationStabilityCore.Frame frame(long sec, double northM, double speed,
                                                     LocationStabilityCore.WheelState wheels) {
        double lat = LAT0 + northM / METERS_PER_DEG_LAT;
        return LocationStabilityCore.Frame.of(sec * SEC, lat, LON0, speed, wheels);
    }

    private static double meters(double lat0, double lon0, double lat1, double lon1) {
        double north = (lat1 - lat0) * METERS_PER_DEG_LAT;
        double east = (lon1 - lon0) * 111320.0 * Math.cos(Math.toRadians(lat0));
        return Math.hypot(north, east);
    }

    @Test
    public void locksAfterThreeStillFrames() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        assertFalse(core.onFrame(frame(0, 0, 0.05, still)).rewritten);
        assertFalse(core.onFrame(frame(1, 0, 0.06, still)).rewritten);
        LocationStabilityCore.Output out = core.onFrame(frame(2, 0, 0.04, still));
        assertTrue(out.rewritten);
        assertEquals(LocationStabilityCore.State.LOCKED, out.state);
        assertEquals(0.0, out.speedMps, 1e-9);
    }

    @Test
    public void neverLocksWhileMoving() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState moving = LocationStabilityCore.WheelState.MOVING;
        for (int i = 0; i < 60; i++) {
            LocationStabilityCore.Output out = core.onFrame(frame(i, i * 3.0, 8.0, moving));
            assertFalse(out.rewritten);
            assertEquals(LocationStabilityCore.State.IDLE, out.state);
        }
    }

    @Test
    public void wheelMovingBlocksLockEvenWhenGnssLooksStill() {
        LocationStabilityCore core = new LocationStabilityCore();
        for (int i = 0; i < 20; i++) {
            assertFalse(core.onFrame(frame(i, 0, 0.02, LocationStabilityCore.WheelState.MOVING)).rewritten);
        }
        assertEquals(LocationStabilityCore.State.IDLE, core.state());
    }

    @Test
    public void wheelStillLocksEvenWithoutGnssSpeed() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(new LocationStabilityCore.Frame(i * SEC, LAT0, LON0, Double.NaN, false, still));
        }
        assertEquals(LocationStabilityCore.State.LOCKED, core.state());
    }

    @Test
    public void wheelUnknownFallsBackToGnssSpeed() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState unknown = LocationStabilityCore.WheelState.UNKNOWN;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.05, unknown));
        }
        assertEquals(LocationStabilityCore.State.LOCKED, core.state());

        LocationStabilityCore fast = new LocationStabilityCore();
        for (int i = 0; i < 10; i++) {
            assertFalse(fast.onFrame(frame(i, i * 5.0, 6.0, unknown)).rewritten);
        }
        assertEquals(LocationStabilityCore.State.IDLE, fast.state());
    }

    @Test
    public void anchorIsMedianOfSamplesNotLastFix() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        // 三帧：0.10 / 0.30 / 0.00 m → 中位 0.10（第一帧），绝不是最后一帧的 0.00
        core.onFrame(frame(0, 0.10, 0.03, still));
        core.onFrame(frame(1, 0.30, 0.03, still));
        LocationStabilityCore.Output out = core.onFrame(frame(2, 0.00, 0.03, still));
        assertTrue(out.rewritten);
        double anchorNorth = (core.anchorLatitude() - LAT0) * METERS_PER_DEG_LAT;
        assertEquals(0.10, anchorNorth, 1e-6);
        // 进入锁定后不是瞬移到锚点，而是朝锚点限速收敛
        double outNorth = (out.latitude - LAT0) * METERS_PER_DEG_LAT;
        assertTrue("first locked frame should move at most 0.5 m: " + outNorth,
                outNorth >= 0.0 && outNorth <= 0.5 + 1e-6);
    }

    @Test
    public void unlocksWhenRealMotionAppears() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.02, still));
        }
        assertTrue(core.isLocked());

        // 真的开走：一步 30 m / 12 m/s（轮速同步 MOVING）→ 必须进入限速释放，而不是瞬移
        LocationStabilityCore.Output out = core.onFrame(frame(3, 30.0, 12.0, LocationStabilityCore.WheelState.MOVING));
        assertEquals(LocationStabilityCore.State.RELEASE, out.state);
        assertTrue(out.rewritten);
        double step = meters(LAT0, LON0, out.latitude, out.longitude);
        assertTrue("release must be rate limited, moved " + step, step <= 12.5 + 1e-6);
    }

    @Test
    public void slowMultipathDriftNeverUnlocks() {
        // 真实场景：停车 139 秒，原始解一路慢漂 13 m，全程轮速 0、速度 <0.35
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.05, still));
        }
        for (int i = 3; i <= 140; i++) {
            double north = (i - 3) * 0.09; // 约 13 m / 140 s
            LocationStabilityCore.Output out = core.onFrame(frame(i, north, 0.05, still));
            assertEquals("must stay locked during slow drift at " + i, LocationStabilityCore.State.LOCKED, out.state);
        }
    }

    @Test
    public void releaseIsRateLimitedNotInstant() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.02, still));
        }
        LocationStabilityCore.Output out = core.onFrame(frame(3, 10.0, 3.0, LocationStabilityCore.WheelState.MOVING));
        assertEquals(LocationStabilityCore.State.RELEASE, out.state);
        double step = meters(LAT0, LON0, out.latitude, out.longitude);
        assertTrue("first release frame must be limited: " + step, step <= 3.5 + 1e-6);
        assertTrue("must have moved at all: " + step, step > 0.0);
    }

    @Test
    public void releaseSettlesBackToIdle() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.02, still));
        }
        LocationStabilityCore.Output out = null;
        for (int i = 3; i < 40; i++) {
            out = core.onFrame(frame(i, i * 6.0, 8.0, LocationStabilityCore.WheelState.MOVING));
        }
        assertEquals(LocationStabilityCore.State.IDLE, out.state);
        assertFalse(out.rewritten);
    }

    @Test
    public void reanchorAfterTimeoutMovesSmoothly() {
        LocationStabilityCore core = new LocationStabilityCore(new LocationStabilityCore.Config(
                0.35, 3, 5, 50.0, 60_000_000_000L, 0.5, 0.5, 0.5, 0.05));
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.02, still));
        }
        // 显式开启重锚后：静止缓慢漂移 5 m，超过 60 s 应平滑重锚（默认配置下不重锚）
        double prevNorth = (core.anchorLatitude() - LAT0) * METERS_PER_DEG_LAT;
        double maxJump = 0;
        for (int i = 3; i <= 90; i++) {
            double north = Math.min(5.0, (i - 3) * 0.05);
            LocationStabilityCore.Output out = core.onFrame(frame(i, north, 0.02, still));
            double nowNorth = (out.latitude - LAT0) * METERS_PER_DEG_LAT;
            maxJump = Math.max(maxJump, Math.abs(nowNorth - prevNorth));
            prevNorth = nowNorth;
        }
        assertTrue("re-anchor must stay rate limited, max jump=" + maxJump, maxJump <= 0.5 + 1e-6);
        assertTrue("should have moved toward the recent median: " + prevNorth, prevNorth > 0.5);
    }

    @Test
    public void failOpenOnInvalidInput() {
        LocationStabilityCore core = new LocationStabilityCore();
        LocationStabilityCore.WheelState still = LocationStabilityCore.WheelState.STILL;
        for (int i = 0; i < 3; i++) {
            core.onFrame(frame(i, 0, 0.02, still));
        }
        assertTrue(core.isLocked());

        LocationStabilityCore.Output out = core.onFrame(
                new LocationStabilityCore.Frame(3 * SEC, Double.NaN, LON0, 0.02, true, still));
        assertFalse(out.rewritten);
        assertEquals(LocationStabilityCore.State.IDLE, core.state());

        LocationStabilityCore.Output again = core.onFrame(frame(4, 0, 0.02, still));
        assertFalse("after fail-open the counter restarts", again.rewritten);
    }
}

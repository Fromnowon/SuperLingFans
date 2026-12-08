package com.zzh.superlingfans.location;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** 片段识别、指标口径与本地存储。 */
public class LocationStopTrackerTest {

    @Rule
    public final TemporaryFolder folder = new TemporaryFolder();

    private static final double LAT0 = 30.0000000000;
    private static final double LON0 = 110.0000000000;

    /** 把米换算成纬度偏移，便于构造已知包围盒的数据。 */
    private static double north(double lat0, double meters) {
        return lat0 + meters / LocationStopMetrics.METERS_PER_DEG_LAT;
    }

    @Test
    public void bboxOfUnitSquareIsDiagonal() {
        List<double[]> square = new ArrayList<>();
        square.add(new double[]{LAT0, LON0});
        square.add(new double[]{north(LAT0, 1), LON0});
        square.add(new double[]{LAT0, LON0 + 1 / (111320.0 * Math.cos(Math.toRadians(LAT0)))});
        assertEquals(1.4142, LocationStopMetrics.bbox(square), 0.001);
    }

    @Test
    public void maxDistanceFromAnchorMatchesNorthwardDrift() {
        List<double[]> points = new ArrayList<>();
        points.add(new double[]{north(LAT0, 3), LON0});
        points.add(new double[]{north(LAT0, 12.9), LON0});
        assertEquals(12.9, LocationStopMetrics.maxDistanceFrom(points, LAT0, LON0), 0.01);
    }

    @Test
    public void medianIgnoresSingleOutlier() {
        List<Double> values = new ArrayList<>();
        for (int i = 0; i < 9; i++) {
            values.add(1.0);
        }
        values.add(9.0);
        assertEquals(1.0, LocationStopMetrics.median(values), 1e-9);
    }

    /** 连续静止 30 帧后出现运动 → 产出一个可用片段。 */
    @Test
    public void stillThenMotionProducesSegment() {
        LocationStopTracker tracker = new LocationStopTracker();
        long t0 = 1_700_000_000_000L;
        for (int i = 0; i < 30; i++) {
            long wall = t0 + i * 1000L;
            // 优化后流被锁死在一个点上，原始流每秒向北漂 1 秒
            tracker.onOpt(wall, LAT0, LON0, true);
            tracker.onRaw(wall, north(LAT0, i * 1.0), LON0);
        }
        assertTrue(tracker.inStop());
        // 真实顺序：先来一帧运动定位，再结算
        tracker.onOpt(t0 + 30_000L, LAT0, LON0, false);
        LocationStopTracker.Segment segment = tracker.onMotion(t0 + 30_000L);
        assertNotNull(segment);
        assertTrue(segment.isUsable());
        assertEquals(30, segment.opt.size());
        assertEquals(30, segment.raw.size());
        assertEquals(29.0, LocationStopMetrics.bbox(segment.raw), 0.2);
        assertEquals(0.0, LocationStopMetrics.bbox(segment.opt), 0.05);
    }

    /** 从没静止过就不该有片段。 */
    @Test
    public void movingOnlyProducesNoSegment() {
        LocationStopTracker tracker = new LocationStopTracker();
        long t0 = 1_700_000_000_000L;
        for (int i = 0; i < 40; i++) {
            tracker.onOpt(t0 + i * 1000L, north(LAT0, i), LON0, false);
        }
        assertNull(tracker.onMotion(t0 + 40_000L));
        assertNull(tracker.finish(t0 + 40_000L));
    }

    /** 静止不足 3 帧不算片段（防止单帧抖动起段）。 */
    @Test
    public void twoStillFramesAreNotEnough() {
        LocationStopTracker tracker = new LocationStopTracker();
        long t0 = 1_700_000_000_000L;
        tracker.onOpt(t0, LAT0, LON0, true);
        tracker.onOpt(t0 + 1000L, LAT0, LON0, true);
        assertTrue(!tracker.inStop());
        tracker.onOpt(t0 + 2000L, LAT0, LON0, true);
        assertTrue(tracker.inStop());
        tracker.onOpt(t0 + 3000L, LAT0, LON0, false);
        tracker.onMotion(t0 + 3000L);
    }

    /** 超长停车只截取前 180 秒。 */
    @Test
    public void longStopIsClampedToDisplayWindow() {
        LocationStopTracker tracker = new LocationStopTracker();
        long t0 = 1_700_000_000_000L;
        for (int i = 0; i < 400; i++) {
            long wall = t0 + i * 1000L;
            tracker.onOpt(wall, LAT0, LON0, true);
            tracker.onRaw(wall, LAT0, LON0);
        }
        LocationStopTracker.Segment segment = tracker.finish(t0 + 400_000L);
        assertNotNull(segment);
        assertEquals(LocationStopTracker.DISPLAY_WINDOW_MS, segment.durationMs());
        assertTrue(segment.opt.size() <= 181);
    }

    /** 存储只保留最近 5 段，且能原样读回。 */
    @Test
    public void storeKeepsLastFiveSegments() throws Exception {
        File dir = folder.newFolder("stops");
        LocationStopStore store = new LocationStopStore(dir);
        for (int i = 0; i < 7; i++) {
            List<double[]> raw = new ArrayList<>();
            List<double[]> opt = new ArrayList<>();
            for (int k = 0; k < 25; k++) {
                raw.add(new double[]{LAT0 + i * 0.0001, LON0});
                opt.add(new double[]{LAT0 + i * 0.0001, LON0});
            }
            store.append(new LocationStopTracker.Segment(
                    1_700_000_000_000L + i * 100_000L, 1_700_000_000_000L + i * 100_000L + 60_000L,
                    raw, opt));
        }
        List<LocationStopTracker.Segment> loaded = store.load();
        assertEquals(LocationStopStore.MAX_SEGMENTS, loaded.size());
        double expected = LAT0 + 2 * 0.0001;
        assertEquals(String.format(Locale.US, "%.7f", expected),
                String.format(Locale.US, "%.7f", loaded.get(0).raw.get(0)[0]));
    }
}

package com.zzh.superlingfans.location;

import androidx.annotation.NonNull;

import java.util.List;

/** 停车片段的指标口径：全部用最保守的定义，避免图表夸大。 */
public final class LocationStopMetrics {

    public static final double METERS_PER_DEG_LAT = 110540.0;
    private static final double METERS_PER_DEG_LON_EQUATOR = 111320.0;

    private LocationStopMetrics() {
    }

    /** 两点间距离（米，局部等距近似；片段尺度只有几十米）。 */
    public static double distance(double lat0, double lon0, double lat1, double lon1) {
        double north = (lat1 - lat0) * METERS_PER_DEG_LAT;
        double east = (lon1 - lon0) * METERS_PER_DEG_LON_EQUATOR * Math.cos(Math.toRadians(lat0));
        return Math.hypot(north, east);
    }

    /** 包围盒：所有点两两距离的最大值（最保守口径，不用标准差）。 */
    public static double bbox(@NonNull List<double[]> points) {
        double best = 0;
        for (int i = 0; i < points.size(); i++) {
            for (int j = i + 1; j < points.size(); j++) {
                double[] a = points.get(i);
                double[] b = points.get(j);
                best = Math.max(best, distance(a[0], a[1], b[0], b[1]));
            }
        }
        return best;
    }

    /** 距某点的最大距离（用于"跑了多远"）。 */
    public static double maxDistanceFrom(@NonNull List<double[]> points, double lat0, double lon0) {
        double best = 0;
        for (double[] p : points) {
            best = Math.max(best, distance(lat0, lon0, p[0], p[1]));
        }
        return best;
    }

    public static double median(@NonNull List<Double> values) {
        if (values.isEmpty()) {
            return 0;
        }
        double[] copy = new double[values.size()];
        for (int i = 0; i < copy.length; i++) {
            copy[i] = values.get(i);
        }
        java.util.Arrays.sort(copy);
        return copy[copy.length / 2];
    }

    /** 中心偏差：两套点各自中位之间的距离。 */
    public static double centerBias(@NonNull List<double[]> raw, @NonNull List<double[]> opt) {
        if (raw.isEmpty() || opt.isEmpty()) {
            return 0;
        }
        java.util.List<Double> rawLat = new java.util.ArrayList<>();
        java.util.List<Double> rawLon = new java.util.ArrayList<>();
        java.util.List<Double> optLat = new java.util.ArrayList<>();
        java.util.List<Double> optLon = new java.util.ArrayList<>();
        for (double[] p : raw) {
            rawLat.add(p[0]);
            rawLon.add(p[1]);
        }
        for (double[] p : opt) {
            optLat.add(p[0]);
            optLon.add(p[1]);
        }
        return distance(median(rawLat), median(rawLon), median(optLat), median(optLon));
    }
}

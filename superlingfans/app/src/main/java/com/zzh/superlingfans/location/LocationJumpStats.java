package com.zzh.superlingfans.location;

import android.location.Location;

import androidx.annotation.NonNull;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

/**
 * A9 行驶跳点统计：按守卫公式判定的真实跳点，供页面展示。
 * <p>判定与 agent 守卫一致：位移 &gt; max(v_i, v_{i-1}) × dt × 2 + 3 m。
 */
public final class LocationJumpStats {
    /** 跳点阈值常数，与 agent 的 jumpSlackM 保持一致。 */
    private static final double SLACK_M = 3.0;
    private static final double FACTOR = 2.0;
    /** 相邻帧间隔上限，超过视为断流，不参与判定。 */
    private static final long MAX_GAP_MS = 5000L;

    public static final class Jump {
        public final long wallMs;
        public final double meters;
        /** 是否被守卫丢弃（插件开启时才有意义）。 */
        public final boolean dropped;

        Jump(long wallMs, double meters, boolean dropped) {
            this.wallMs = wallMs;
            this.meters = meters;
            this.dropped = dropped;
        }
    }

    public long startWallMs;
    public long endWallMs;
    public double distanceMeters;
    public int frames;
    public int jumps;
    public double farthestJumpMeters;
    public final List<Jump> points = new ArrayList<>();

    private double lastLat = Double.NaN;
    private double lastLon = Double.NaN;
    private double lastSpeed;
    private long lastWallMs;

    public void reset(long wallMs, boolean enabled) {
        startWallMs = wallMs;
        endWallMs = wallMs;
        distanceMeters = 0;
        frames = 0;
        jumps = 0;
        farthestJumpMeters = 0;
        points.clear();
        lastLat = Double.NaN;
        lastLon = Double.NaN;
        lastSpeed = 0;
        lastWallMs = 0;
        this.enabledAtStart = enabled;
    }

    public boolean enabledAtStart;
    public boolean hasData;

    /** 输入一帧定位，返回本帧是否被判为跳点。 */
    public boolean accept(@NonNull Location location) {
        long wall = location.getTime() > 0 ? location.getTime() : System.currentTimeMillis();
        double lat = location.getLatitude();
        double lon = location.getLongitude();
        double speed = location.hasSpeed() ? location.getSpeed() : 0.0;
        if (Double.isNaN(lastLat)) {
            lastLat = lat;
            lastLon = lon;
            lastSpeed = speed;
            lastWallMs = wall;
            frames = 1;
            endWallMs = wall;
            hasData = true;
            return false;
        }
        long dtMs = wall - lastWallMs;
        if (dtMs <= 0 || dtMs > MAX_GAP_MS) {
            lastLat = lat;
            lastLon = lon;
            lastSpeed = speed;
            lastWallMs = wall;
            endWallMs = wall;
            return false;
        }
        double meters = distanceMeters(lastLat, lastLon, lat, lon);
        double dtSec = dtMs / 1000.0;
        double limit = Math.max(speed, lastSpeed) * dtSec * FACTOR + SLACK_M;
        boolean jump = meters > limit;
        distanceMeters += meters;
        frames++;
        endWallMs = wall;
        if (jump) {
            jumps++;
            farthestJumpMeters = Math.max(farthestJumpMeters, meters);
            points.add(new Jump(wall, meters, enabledAtStart));
        }
        lastLat = lat;
        lastLon = lon;
        lastSpeed = speed;
        lastWallMs = wall;
        return jump;
    }

    private static double distanceMeters(double lat1, double lon1, double lat2, double lon2) {
        double dLat = (lat2 - lat1) * 111320.0;
        double dLon = (lon2 - lon1) * 111320.0 * Math.cos(Math.toRadians(lat1));
        return Math.hypot(dLat, dLon);
    }

    @NonNull
    public JSONObject toJson() {
        JSONObject root = new JSONObject();
        try {
            root.put("startWallMs", startWallMs);
            root.put("endWallMs", endWallMs);
            root.put("distanceMeters", round(distanceMeters));
            root.put("frames", frames);
            root.put("jumps", jumps);
            root.put("farthestJumpMeters", round(farthestJumpMeters));
            root.put("enabled", enabledAtStart);
            JSONArray array = new JSONArray();
            for (Jump jump : points) {
                JSONArray item = new JSONArray();
                item.put(jump.wallMs);
                item.put(round(jump.meters));
                array.put(item);
            }
            root.put("points", array);
        } catch (Exception ignored) {
        }
        return root;
    }

    private static double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}

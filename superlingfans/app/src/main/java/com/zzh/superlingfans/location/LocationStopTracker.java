package com.zzh.superlingfans.location;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/**
 * 停车片段识别（纯逻辑，可单测）。
 *
 * <p>输入两路 1 Hz 采样：{@code onOpt}（Location，插件生效时是优化后的）与 {@code onRaw}（NMEA GGA，原始解）。
 * 连续 3 帧判静止即开始一个片段，出现运动证据即结束；片段最多保留 180 秒用于展示，内存最多 300 秒。</p>
 */
public final class LocationStopTracker {

    /** 单段展示窗口上限（实测：中位漂移 90 秒饱和、长尾 120–180 秒展开）。 */
    public static final long DISPLAY_WINDOW_MS = 180_000L;
    /** 内存里最多保留的片段长度。 */
    private static final long MEMORY_WINDOW_MS = 420_000L;
    /** 判定静止需要连续帧数。 */
    private static final int STILL_FRAMES = 3;

    public static final class Segment {
        public final long startWallMs;
        public final long endWallMs;
        public final List<double[]> raw;
        public final List<double[]> opt;

        Segment(long startWallMs, long endWallMs, List<double[]> raw, List<double[]> opt) {
            this.startWallMs = startWallMs;
            this.endWallMs = endWallMs;
            this.raw = raw;
            this.opt = opt;
        }

        public long durationMs() {
            return Math.max(0, endWallMs - startWallMs);
        }

        public boolean isUsable() {
            return raw.size() >= 20 && opt.size() >= 20;
        }
    }

    private static final class Sample {
        final long wallMs;
        final double lat;
        final double lon;

        Sample(long wallMs, double lat, double lon) {
            this.wallMs = wallMs;
            this.lat = lat;
            this.lon = lon;
        }
    }

    private final List<Sample> optSamples = new ArrayList<>();
    private final List<Sample> rawSamples = new ArrayList<>();

    private boolean inStop;
    private int stillFrames;
    private long stopStartWallMs;
    private boolean lastStill;
    private long lastStillWallMs;

    /** 优化后流（Location）。 */
    public synchronized void onOpt(long wallMs, double lat, double lon, boolean still) {
        optSamples.add(new Sample(wallMs, lat, lon));
        trim(optSamples, wallMs);

        if (still) {
            stillFrames++;
            lastStill = true;
            lastStillWallMs = wallMs;
            if (!inStop && stillFrames >= STILL_FRAMES) {
                inStop = true;
                // 片段起点回退到连续静止的第一帧
                stopStartWallMs = wallMs - (long) (STILL_FRAMES - 1) * 1000L;
            }
        } else {
            stillFrames = 0;
            lastStill = false;
        }
    }

    /** 原始流（NMEA GGA），只需要经纬度与到达时刻。 */
    public synchronized void onRaw(long wallMs, double lat, double lon) {
        rawSamples.add(new Sample(wallMs, lat, lon));
        trim(rawSamples, wallMs);
    }

    /** 当前是否在停车片段内。 */
    public synchronized boolean inStop() {
        return inStop;
    }

    public synchronized long stopStartWallMs() {
        return stopStartWallMs;
    }

    /**
     * 结束片段并返回结果；未在片段内或数据不足时返回 null。
     *
     * @param endWallMs 结束时刻（运动帧的时间戳）
     */
    @Nullable
    public synchronized Segment endStop(long endWallMs) {
        if (!inStop) {
            return null;
        }
        inStop = false;
        stillFrames = 0;
        long start = stopStartWallMs;
        // 片段只统计到最后一个静止帧，运动帧不算进漂移
        long stillEnd = lastStillWallMs > start ? lastStillWallMs : endWallMs;
        long end = Math.min(Math.min(endWallMs, stillEnd), start + DISPLAY_WINDOW_MS);
        if (end <= start) {
            end = start + 1;
        }
        List<double[]> raw = slice(rawSamples, start, end);
        List<double[]> opt = slice(optSamples, start, end);
        Segment segment = new Segment(start, end, raw, opt);
        return segment.isUsable() ? segment : null;
    }

    /** 强制结算（UI 的"当前片段"按钮、进程退出前落盘）。 */
    @Nullable
    public synchronized Segment finish(long nowWallMs) {
        return endStop(nowWallMs);
    }

    /** 当前片段最近的展示窗口（滚动）：停车越久也要一直有新点，不能钉在开头 180 秒。 */
    @NonNull
    public synchronized Segment current(long nowWallMs) {
        return current(nowWallMs, DISPLAY_WINDOW_MS);
    }

    /** 指定窗口的当前片段（实时快照用 5 分钟滚动窗口）。 */
    @NonNull
    public synchronized Segment current(long nowWallMs, long windowMs) {
        long end = nowWallMs;
        long start = Math.max(0, nowWallMs - windowMs);
        if (inStop && stopStartWallMs > start) start = stopStartWallMs;
        return new Segment(start, end, slice(rawSamples, start, end), slice(optSamples, start, end));
    }

    /** 运动证据出现时调用（轮速 MOVING 或 GNSS 速度 >= 0.5 m/s）。 */
    @Nullable
    public synchronized Segment onMotion(long wallMs) {
        if (!inStop || lastStill) {
            return null;
        }
        return endStop(wallMs);
    }

    public synchronized void reset() {
        optSamples.clear();
        rawSamples.clear();
        inStop = false;
        stillFrames = 0;
        stopStartWallMs = 0;
        lastStill = false;
        lastStillWallMs = 0;
    }

    private static List<double[]> slice(List<Sample> samples, long start, long end) {
        List<double[]> out = new ArrayList<>();
        for (Sample s : samples) {
            if (s.wallMs >= start && s.wallMs <= end) {
                out.add(new double[]{s.lat, s.lon});
            }
        }
        return out;
    }

    private static void trim(List<Sample> samples, long nowWallMs) {
        long cutoff = nowWallMs - MEMORY_WINDOW_MS;
        Iterator<Sample> it = samples.iterator();
        while (it.hasNext()) {
            if (it.next().wallMs < cutoff) {
                it.remove();
            } else {
                break;
            }
        }
    }
}

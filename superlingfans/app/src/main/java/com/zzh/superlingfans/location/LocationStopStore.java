package com.zzh.superlingfans.location;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/** 最近若干次停车片段的本地存储（仅本机 App 私有目录，不上传）。 */
public final class LocationStopStore {

    /** 只保留最近 5 段，单段点数上限 200。 */
    public static final int MAX_SEGMENTS = 5;
    private static final int MAX_POINTS = 200;
    private static final String FILE_NAME = "location_stops.json";
    /** 当前这段停车（还没结束）的快照，进页面就靠它出图并持续更新。 */
    private static final String LIVE_FILE_NAME = "location_live.json";

    private final File file;

    private final File liveFile;

    public LocationStopStore(@NonNull File dir) {
        this.file = new File(dir, FILE_NAME);
        this.liveFile = new File(dir, LIVE_FILE_NAME);
    }

    /** 写入"正在停车"的实时快照；points 为相对停车点的米数。 */
    public synchronized void saveLive(@NonNull List<double[]> points, long durationMs,
                                      double maxMeters, long wallMs,
                                      @Nullable double[] farPoint, double farMeters) {
        try {
            JSONObject root = new JSONObject();
            root.put("durationMs", durationMs);
            root.put("maxMeters", maxMeters);
            root.put("wallMs", wallMs);
            if (farPoint != null) {
                JSONArray pair = new JSONArray();
                pair.put((Object) round(farPoint[0]));
                pair.put((Object) round(farPoint[1]));
                root.put("far", pair);
                root.put("farMeters", farMeters);
            }
            root.put("points", toJson(points));
            writeText(liveFile, root.toString());
        } catch (Throwable ignored) {
        }
    }

    /** 删除实时快照（片段结束或关闭插件时）。 */
    public synchronized void clearLive() {
        if (liveFile.isFile()) {
            //noinspection ResultOfMethodCallIgnored
            liveFile.delete();
        }
    }

    @Nullable
    public synchronized JSONObject loadLive() {
        if (!liveFile.isFile()) {
            return null;
        }
        try {
            JSONObject root = new JSONObject(readText(liveFile));
            return root.optLong("wallMs", 0) > 0 ? root : null;
        } catch (Throwable error) {
            return null;
        }
    }

    private static String readText(File target) throws java.io.IOException {
        try (InputStreamReader reader = new InputStreamReader(
                new FileInputStream(target), StandardCharsets.UTF_8)) {
            StringBuilder text = new StringBuilder();
            char[] buffer = new char[4096];
            int read;
            while ((read = reader.read(buffer)) > 0) {
                text.append(buffer, 0, read);
            }
            return text.toString();
        }
    }

    private static void writeText(File target, String text) throws java.io.IOException {
        File parent = target.getParentFile();
        if (parent != null && !parent.isDirectory() && !parent.mkdirs()) {
            return;
        }
        try (OutputStreamWriter writer = new OutputStreamWriter(
                new FileOutputStream(target), StandardCharsets.UTF_8)) {
            writer.write(text);
        }
    }

    @NonNull
    public File file() {
        return file;
    }

    /** 追加一段并落盘，返回落盘后的历史列表。 */
    @NonNull
    public synchronized List<LocationStopTracker.Segment> append(@Nullable LocationStopTracker.Segment segment) {
        List<LocationStopTracker.Segment> all = load();
        if (segment != null && segment.isUsable()) {
            all.add(segment);
        }
        while (all.size() > MAX_SEGMENTS) {
            all.remove(0);
        }
        write(all);
        return all;
    }

    @NonNull
    public synchronized List<LocationStopTracker.Segment> load() {
        List<LocationStopTracker.Segment> out = new ArrayList<>();
        if (!file.isFile()) {
            return out;
        }
        try (InputStreamReader reader = new InputStreamReader(
                new FileInputStream(file), StandardCharsets.UTF_8)) {
            StringBuilder text = new StringBuilder();
            char[] buffer = new char[4096];
            int read;
            while ((read = reader.read(buffer)) > 0) {
                text.append(buffer, 0, read);
            }
            JSONObject root = new JSONObject(text.toString());
            JSONArray segments = root.optJSONArray("segments");
            if (segments == null) {
                return out;
            }
            for (int i = 0; i < segments.length(); i++) {
                JSONObject item = segments.optJSONObject(i);
                if (item == null) {
                    continue;
                }
                LocationStopTracker.Segment segment = new LocationStopTracker.Segment(
                        item.optLong("start"), item.optLong("end"),
                        points(item.optJSONArray("raw")), points(item.optJSONArray("opt")));
                if (segment.isUsable()) {
                    out.add(segment);
                }
            }
        } catch (Throwable ignored) {
            // 文件损坏不影响主流程
        }
        return out;
    }

    private void write(List<LocationStopTracker.Segment> segments) {
        JSONObject root = new JSONObject();
        JSONArray array = new JSONArray();
        try {
            for (LocationStopTracker.Segment segment : segments) {
                JSONObject item = new JSONObject();
                item.put("start", segment.startWallMs);
                item.put("end", segment.endWallMs);
                item.put("raw", toJson(segment.raw));
                item.put("opt", toJson(segment.opt));
                array.put(item);
            }
            root.put("segments", array);
            File parent = file.getParentFile();
            if (parent != null && !parent.isDirectory() && !parent.mkdirs()) {
                return;
            }
            try (OutputStreamWriter writer = new OutputStreamWriter(
                    new FileOutputStream(file), StandardCharsets.UTF_8)) {
                writer.write(root.toString());
            }
        } catch (Throwable ignored) {
            // 写盘失败不抛出
        }
    }

    private static JSONArray toJson(List<double[]> points) {
        JSONArray array = new JSONArray();
        int step = Math.max(1, points.size() / MAX_POINTS);
        for (int i = 0; i < points.size(); i += step) {
            double[] p = points.get(i);
            JSONArray pair = new JSONArray();
            pair.put((Object) round(p[0]));
            pair.put((Object) round(p[1]));
            array.put(pair);
        }
        return array;
    }

    private static List<double[]> points(@Nullable JSONArray array) {
        List<double[]> out = new ArrayList<>();
        if (array == null) {
            return out;
        }
        for (int i = 0; i < array.length(); i++) {
            JSONArray pair = array.optJSONArray(i);
            if (pair == null || pair.length() < 2) {
                continue;
            }
            out.add(new double[]{pair.optDouble(0), pair.optDouble(1)});
        }
        return out;
    }

    private static double round(double v) {
        return Math.round(v * 1e7) / 1e7;
    }
}

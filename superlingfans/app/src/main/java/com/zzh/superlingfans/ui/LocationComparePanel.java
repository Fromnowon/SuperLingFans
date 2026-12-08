package com.zzh.superlingfans.ui;

import android.content.Context;
import android.view.View;
import android.widget.LinearLayout;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.location.LocationCompareChartView;
import com.zzh.superlingfans.location.LocationProbeController;
import com.zzh.superlingfans.location.LocationStopMetrics;
import com.zzh.superlingfans.location.LocationStopStore;
import com.zzh.superlingfans.location.LocationStopTracker;

import org.json.JSONArray;
import com.zzh.superlingfans.location.LocationJumpChartView;
import com.zzh.superlingfans.location.LocationJumpStore;

import org.json.JSONObject;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * 「定位优化」效果图：只回答一个问题——车停着的时候，车机会把自己报到哪里。
 *
 * <p>圆心是车位（真实位置），每个点是车机某一秒报的位置，全部用真实停车数据画，不画任何连线。
 * 没有本机数据时用 11 月 3 日 10 段实车停车的统计（每 8 秒取一个点）并标「示例」。</p>
 */
public final class LocationComparePanel {

    /** 展示时每 8 秒取一个点，点与点之间才分得开。 */
    private static final int DISPLAY_STEP = 8;
    /** 图上最多 10 个点。 */
    private static final int MAX_POINTS = 10;

    private LocationComparePanel() {
    }

    static final class Data {
        final List<double[]> points = new ArrayList<>();
        final long durationMs;
        final int stops;
        final double maxMeters;
        final boolean example;
        /** 这一段还在停着、还在采集中。 */
        boolean live;
        /** 本段最远点（米，相对停车点），撤出窗口也保留。 */
        @Nullable double[] far;

        Data(long durationMs, int stops, double maxMeters, boolean example) {
            this.durationMs = durationMs;
            this.stops = stops;
            this.maxMeters = maxMeters;
            this.example = example;
        }
    }

    public static void render(@NonNull NativeViews ui, @NonNull Context context,
                              @NonNull LinearLayout body, @NonNull JSONObject feature) {
        boolean enabled = feature.optBoolean("desiredEnabled");
        // Android 9（A9 车机）的缺陷是行驶中瞬移，用独立的跳点页，不复用停车漂移页
        if (android.os.Build.VERSION.SDK_INT <= 28) {
            renderJumpPage(ui, context, body, enabled);
            return;
        }
        if (enabled) {
            // 自愈：功能本来就开着（没经过切换）或进程被重建时，打开页面即补启动采集
            LocationProbeController.sync(context, true);
        }
        // 未开启时用内置示例：那时候采到的片段本来就没有「开启后」，硬画会变成 12.9 vs 12.9
        Data data = load(context, enabled);

        LinearLayout compare = ui.row();
        compare.addView(columnValue(ui, "开启前 · 最远", fmt(data.maxMeters), "#B4471E", false), cell());
        compare.addView(columnValue(ui, "开启后", "0.0", "#1765C5", true), cell());
        body.addView(compare);
        ui.space(body, 16);

        LocationCompareChartView chart = new LocationCompareChartView(context);
        chart.setPoints(limitPoints(data.points));
        chart.setFarPoint(data.far);
        chart.setExample(data.example);
        body.addView(chart, new LinearLayout.LayoutParams(-1, ui.px(330)));
        ui.space(body, 12);

        LinearLayout chips = ui.row();
        if (data.live) {
            chips.addView(chip(ui, "正在采集 · 已停 " + duration(data.durationMs)));
        } else {
            chips.addView(chip(ui, data.stops > 1 ? data.stops + " 段停车" : "停车 " + duration(data.durationMs)));
            if (data.stops > 1) {
                chips.addView(chip(ui, "共 " + duration(data.durationMs)));
            }
        }
        chips.addView(chip(ui, "每 " + DISPLAY_STEP + " 秒一个点"));
        body.addView(chips);
        ui.space(body, 12);

        // 停车途中持续刷新：5 秒重建一次，时长与点集跟着 live 快照走
        body.postDelayed(new Runnable() {
            @Override
            public void run() {
                if (!body.isAttachedToWindow()) return;
                body.removeAllViews();
                render(ui, context, body, feature);
            }
        }, 5000L);

        body.addView(ui.label(data.example
                ? "等红灯或临时停下时车没动，所以车标应该一直停在●处；橙点是车机当时报的位置。"
                + "示例取自 11 月 3 日实车停车，开启并停车一段时间后会换成本机数据。"
                : "等红灯或临时停下时车没动，所以车标应该一直停在●处；橙点是车机当时报的位置。"
                + "开启后橙点会全部压在●上，关掉开关就恢复原样。", 15, ui.muted, false));
    }

    /** 只留最多 MAX_POINTS 个点，均匀取样。 */
    private static List<double[]> limitPoints(List<double[]> points) {
        if (points.size() <= MAX_POINTS) {
            return points;
        }
        List<double[]> out = new ArrayList<>();
        double step = points.size() / (double) MAX_POINTS;
        for (int i = 0; i < MAX_POINTS; i++) {
            out.add(points.get(Math.min(points.size() - 1, (int) Math.round(i * step))));
        }
        return out;
    }

    /** A9 页：显示本机真实行程的跳点统计；没有数据只显示空态，不画任何假数据。 */
    private static void renderJumpPage(@NonNull NativeViews ui, @NonNull Context context,
                                       @NonNull LinearLayout body, boolean enabled) {
        if (enabled) LocationProbeController.sync(context, true);
        org.json.JSONObject trip = LocationJumpStore.latest(context);
        if (trip == null || trip.optInt("frames", 0) <= 0) {
            body.addView(ui.label("还没有记录到行程", 19f, 0xFFE8EDF5, true));
            body.addView(ui.label("开着这个功能正常开车，跑完一段就会出现在这里。", 14f, 0xFF8E9BB0, false));
            return;
        }
        int jumps = trip.optInt("jumps", 0);
        double farthest = trip.optDouble("farthestJumpMeters", 0);
        double km = trip.optDouble("distanceMeters", 0) / 1000.0;
        LinearLayout row = ui.row();
        row.addView(columnValue(ui, "本段行驶", String.format(java.util.Locale.US, "%.1f", km) + " 公里",
                "#1765C5", false), cell());
        row.addView(columnValue(ui, "车机报过瞬移", String.valueOf(jumps) + " 次", "#B4471E", false), cell());
        row.addView(columnValue(ui, "最远一次", String.format(java.util.Locale.US, "%.0f", farthest) + " 米",
                "#B4471E", false), cell());
        body.addView(row);

        LocationJumpChartView chart = new LocationJumpChartView(context);
        chart.setTrip(trip, enabled);
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, (int) (210 * context.getResources().getDisplayMetrics().density));
        params.topMargin = (int) (12 * context.getResources().getDisplayMetrics().density);
        body.addView(chart, params);

        body.addView(ui.label(enabled
                ? "橙点是车机报的瞬移位置，蓝点是开启后实际给到导航的位置。"
                : "橙点是车机报的瞬移位置。开启后这些点不再出现在导航里。", 13f, 0xFF8E9BB0, false));
    }

    private static LinearLayout.LayoutParams cell() {
        return new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
    }

    private static LinearLayout columnValue(NativeViews ui, String label, String value,
                                            String color, boolean highlight) {
        LinearLayout column = ui.column();
        column.addView(ui.label(label, 16, ui.muted, false));
        ui.space(column, 4);
        column.addView(ui.label(value + " 米", 32, NativeViews.color(color), highlight));
        return column;
    }

    private static View chip(NativeViews ui, String text) {
        LinearLayout chip = ui.row();
        ui.pad(chip, 12, 7, 12, 7);
        chip.setBackground(ui.background(ui.dark ? NativeViews.color("#1B2532") : NativeViews.color("#EEF3F9"), 20));
        chip.addView(ui.label(text, 15, ui.body, false));
        LinearLayout spacer = new LinearLayout(chip.getContext());
        spacer.setLayoutParams(new LinearLayout.LayoutParams(ui.px(8), 1));
        chip.addView(spacer);
        return chip;
    }

    /** 优先用本机最近一段实车数据，没有（或未开启）则用内置示例。 */
    @NonNull
    static Data load(@NonNull Context context, boolean enabled) {
        LocationStopStore store = new LocationStopStore(context.getFilesDir());
        if (enabled) {
            Data live = readLive(store);
            if (live != null) {
                return live;
            }
        }
        List<LocationStopTracker.Segment> stored = enabled
                ? store.load()
                : java.util.Collections.emptyList();
        if (!stored.isEmpty()) {
            LocationStopTracker.Segment segment = stored.get(stored.size() - 1);
            Data data = new Data(segment.durationMs(), 1, 0, false);
            double max = 0;
            if (!segment.raw.isEmpty()) {
                double lat0 = segment.raw.get(0)[0];
                double lon0 = segment.raw.get(0)[1];
                for (int i = 0; i < segment.raw.size(); i += DISPLAY_STEP) {
                    double[] p = segment.raw.get(i);
                    double north = (p[0] - lat0) * LocationStopMetrics.METERS_PER_DEG_LAT;
                    double east = (p[1] - lon0) * 111320.0 * Math.cos(Math.toRadians(lat0));
                    data.points.add(new double[]{east, north});
                    max = Math.max(max, Math.hypot(east, north));
                }
            }
            Data withMax = new Data(data.durationMs, 1, max, false);
            withMax.points.addAll(data.points);
            return withMax;
        }
        Data example = readExample(context);
        if (example != null) {
            return example;
        }
        return new Data(0, 0, 0, true);
    }

    /** 当前正在停车时的实时快照（5 秒一刷）；超过 2 分钟没更新就当作已过期。 */
    @Nullable
    private static Data readLive(@NonNull LocationStopStore store) {
        JSONObject live = store.loadLive();
        if (live == null) {
            return null;
        }
        if (System.currentTimeMillis() - live.optLong("wallMs", 0) > 120_000L) {
            return null;
        }
        JSONArray points = live.optJSONArray("points");
        if (points == null || points.length() < 5) {
            return null;
        }
        Data data = new Data(live.optLong("durationMs", 0), 1, live.optDouble("maxMeters", 0), false);
        data.live = true;
        JSONArray far = live.optJSONArray("far");
        if (far != null && far.length() >= 2) {
            data.far = new double[]{far.optDouble(0), far.optDouble(1)};
        }
        for (int i = 0; i < points.length(); i++) {
            JSONArray pair = points.optJSONArray(i);
            if (pair == null || pair.length() < 2) {
                continue;
            }
            data.points.add(new double[]{pair.optDouble(0), pair.optDouble(1)});
        }
        return data.points.isEmpty() ? null : data;
    }

    @Nullable
    private static Data readExample(@NonNull Context context) {
        try (InputStream input = context.getAssets().open("location_example.json")) {
            return parseExample(input);
        } catch (Throwable error) {
            return null;
        }
    }

    /** 解析内置示例资产（单元测试直接喂文件流）。 */
    @Nullable
    static Data parseExample(@NonNull InputStream input) {
        try {
            byte[] buffer = new byte[64 * 1024];
            int length = input.read(buffer);
            if (length <= 0) {
                return null;
            }
            JSONObject root = new JSONObject(new String(buffer, 0, length, StandardCharsets.UTF_8));
            Data data = new Data(root.optLong("durationMs", 0), root.optInt("stops", 1),
                    root.optDouble("maxMeters", 0), true);
            JSONArray points = root.optJSONArray("points");
            if (points != null) {
                for (int i = 0; i < points.length(); i++) {
                    JSONArray pair = points.optJSONArray(i);
                    if (pair == null || pair.length() < 2) {
                        continue;
                    }
                    data.points.add(new double[]{pair.optDouble(0), pair.optDouble(1)});
                }
            }
            return data;
        } catch (Throwable error) {
            return null;
        }
    }

    private static String duration(long millis) {
        long seconds = Math.max(1, Math.round(millis / 1000.0));
        long minutes = seconds / 60;
        long rest = seconds % 60;
        return minutes > 0 ? minutes + " 分 " + rest + " 秒" : rest + " 秒";
    }

    private static String fmt(double meters) {
        return String.format(Locale.US, "%.1f", meters);
    }
}

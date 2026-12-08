package com.zzh.superlingfans.location;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.util.AttributeSet;
import android.view.View;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.List;

/**
 * 停车漂移分布图：只画点，不画任何连线。
 *
 * <p>圆心是车真正停的位置（真实定位），每个点是一次「车机把自己报到了哪里」。
 * 点全在圆心 ＝ 定位稳；点散到几米外 ＝ 没开插件时会飘。坐标系为相对停车点的东北向米数。</p>
 */
public final class LocationCompareChartView extends View {

    private static final int COLOR_BG = Color.parseColor("#F8FAFD");
    private static final int COLOR_RING = Color.parseColor("#D3DCE8");
    private static final int COLOR_DOT = Color.parseColor("#E08A1E");
    private static final int COLOR_CENTER = Color.parseColor("#1765C5");
    private static final int COLOR_LABEL = Color.parseColor("#8496AB");
    private static final int COLOR_NOTE = Color.parseColor("#7A8AA0");
    private static final int COLOR_FAR = Color.parseColor("#D93A2B");

    private final List<double[]> points = new ArrayList<>();
    private double[] farPoint;
    private boolean example;

    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint text = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final RectF rect = new RectF();

    public LocationCompareChartView(Context context) {
        this(context, null);
    }

    public LocationCompareChartView(Context context, @Nullable AttributeSet attrs) {
        super(context, attrs);
        text.setTextSize(dp(11.5f));
    }

    /** @param meters 相对车位（圆心）的 {东向米, 北向米} */
    public void setPoints(@NonNull List<double[]> meters) {
        points.clear();
        points.addAll(meters);
        invalidate();
    }

    /** 这一段里离停车点最远的那个点，始终画出来并标红。 */
    public void setFarPoint(@Nullable double[] meters) {
        this.farPoint = meters;
        invalidate();
    }

    public void setExample(boolean example) {
        this.example = example;
        invalidate();
    }

    @Override
    protected void onDraw(@NonNull Canvas canvas) {
        super.onDraw(canvas);
        float w = getWidth();
        float h = getHeight();
        if (w <= 0 || h <= 0) {
            return;
        }
        paint.setStyle(Paint.Style.FILL);
        paint.setColor(COLOR_BG);
        rect.set(0, 0, w, h);
        canvas.drawRoundRect(rect, dp(12f), dp(12f), paint);

        float cx = w / 2f;
        float cy = h / 2f;
        float radius = Math.min(w, h) / 2f - dp(34f);

        if (points.isEmpty()) {
            drawLabel(canvas, "正在采集，停车几十秒后这里就会出图", cx, cy, COLOR_NOTE, Paint.Align.CENTER);
            return;
        }

        double maxMeters = 0.5;
        for (double[] p : points) {
            maxMeters = Math.max(maxMeters, Math.hypot(p[0], p[1]));
        }
        float scale = (float) (radius / (maxMeters * 1.04));

        // 距离刻度圈（只做参考，不是数据）
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(dp(1f));
        paint.setColor(COLOR_RING);
        for (double ring : rings(maxMeters)) {
            float r = (float) (ring * scale);
            canvas.drawCircle(cx, cy, r, paint);
            // 刻度标在左下 45°，避开数据点和「车位」标注
            float diag = r * 0.707f;
            drawLabel(canvas, trim(ring) + " 米", cx - diag - dp(2f), cy + diag + dp(10f), COLOR_LABEL, Paint.Align.RIGHT);
        }

        // 全部定位点：只有点，没有线
        paint.setStyle(Paint.Style.FILL);
        for (double[] p : points) {
            paint.setColor(COLOR_DOT);
            paint.setAlpha(150);
            canvas.drawCircle((float) (cx + p[0] * scale), (float) (cy - p[1] * scale), dp(3.2f), paint);
        }

        // 最远点：红点，撤出窗口也保留
        if (farPoint != null) {
            float fx = (float) (cx + farPoint[0] * scale);
            float fy = (float) (cy - farPoint[1] * scale);
            paint.setColor(COLOR_FAR);
            paint.setAlpha(255);
            canvas.drawCircle(fx, fy, dp(4.6f), paint);
        }

        // 圆心＝车位（真实位置）
        paint.setColor(COLOR_CENTER);
        paint.setAlpha(28);
        canvas.drawCircle(cx, cy, dp(26f), paint);
        paint.setAlpha(255);
        canvas.drawCircle(cx, cy, dp(7f), paint);
        paint.setColor(Color.WHITE);
        canvas.drawCircle(cx, cy, dp(2.8f), paint);

        // 图例放在左下：圆心是什么、点是什么，避免文字压住数据点
        paint.setColor(COLOR_CENTER);
        paint.setAlpha(255);
        canvas.drawCircle(dp(18f), h - dp(34f), dp(4f), paint);
        drawLabel(canvas, "停车点（车一直没有离开）", dp(28f), h - dp(30f), COLOR_CENTER, Paint.Align.LEFT);
        drawLabel(canvas, "橙点＝车机报的位置 · 红点＝本段最远 · 虚线圈＝离停车点的距离",
                dp(14f), h - dp(12f), COLOR_NOTE, Paint.Align.LEFT);
        if (example) {
            drawLabel(canvas, "示例 · 实车数据", w - dp(14f), dp(20f), COLOR_LABEL, Paint.Align.RIGHT);
        }
    }

    /** 选 2~3 个整数刻度圈，最多到 10 米，避免刻度太密。 */
    private static double[] rings(double maxMeters) {
        if (maxMeters <= 2) return new double[]{0.5, 1, 2};
        if (maxMeters <= 5) return new double[]{1, 2, 5};
        return new double[]{2, 5, 10};
    }

    private void drawLabel(Canvas canvas, String value, float x, float y, int color, Paint.Align align) {
        text.setColor(color);
        text.setTextAlign(align);
        canvas.drawText(value, x, y, text);
        text.setTextAlign(Paint.Align.LEFT);
    }

    private static String trim(double value) {
        return value == Math.rint(value) ? String.valueOf((int) value) : String.valueOf(value);
    }

    private float dp(float value) {
        return value * getResources().getDisplayMetrics().density;
    }
}

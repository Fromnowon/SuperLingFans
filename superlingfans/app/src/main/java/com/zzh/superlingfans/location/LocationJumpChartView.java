package com.zzh.superlingfans.location;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Typeface;
import android.util.AttributeSet;
import android.view.View;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

/**
 * A9 行驶跳点图：横轴＝本次行程时间，纵轴＝该帧位移距离。
 * 只画点，不画轨迹连线；红点半径随瞬移距离增大。
 */
public final class LocationJumpChartView extends View {
    private static final int COLOR_AXIS = Color.parseColor("#DDE5EE");
    private static final int COLOR_NORMAL = Color.parseColor("#2C6BD8");
    private static final int COLOR_JUMP = Color.parseColor("#D93A2B");
    private static final int COLOR_TEXT = Color.parseColor("#7A8AA0");
    /** 正常范围（米）：与守卫的 3 米余量一致。 */
    private static final double NORMAL_METERS = 3.0;

    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path = new Path();

    private final List<double[]> jumps = new ArrayList<>();
    private long startWallMs;
    private long endWallMs;
    private double maxMeters = NORMAL_METERS;
    private boolean showNormalFrames;

    public LocationJumpChartView(Context context) {
        this(context, null);
    }

    public LocationJumpChartView(Context context, @Nullable AttributeSet attrs) {
        super(context, attrs);
        textPaint.setColor(COLOR_TEXT);
        textPaint.setTextSize(dp(11f));
        textPaint.setTypeface(Typeface.DEFAULT);
    }

    /** @param trip 本机真实行程统计；null 表示还没有数据。 */
    public void setTrip(@Nullable JSONObject trip, boolean showNormalFrames) {
        jumps.clear();
        this.showNormalFrames = showNormalFrames;
        maxMeters = NORMAL_METERS;
        if (trip != null) {
            startWallMs = trip.optLong("startWallMs", 0L);
            endWallMs = trip.optLong("endWallMs", 0L);
            for (double[] point : LocationJumpStore.points(trip)) {
                jumps.add(point);
                maxMeters = Math.max(maxMeters, point[1]);
            }
        }
        invalidate();
    }

    @Override
    protected void onDraw(@NonNull Canvas canvas) {
        super.onDraw(canvas);
        float left = dp(34f);
        float right = getWidth() - dp(9f);
        float top = dp(12f);
        float bottom = getHeight() - dp(22f);
        if (right <= left || bottom <= top) return;
        float baseY = bottom;

        // 正常范围虚线
        float normalY = baseY - (float) (NORMAL_METERS / maxMeters) * (baseY - top);
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(dp(1f));
        paint.setColor(COLOR_AXIS);
        path.reset();
        float x = left;
        while (x < right) {
            path.moveTo(x, normalY);
            path.lineTo(Math.min(x + dp(4f), right), normalY);
            x += dp(9f);
        }
        canvas.drawPath(path, paint);
        canvas.drawText("正常范围 " + (int) NORMAL_METERS + " 米", left + dp(2f), normalY - dp(4f), textPaint);

        // 时间轴
        paint.setStyle(Paint.Style.STROKE);
        paint.setColor(COLOR_AXIS);
        canvas.drawLine(left, baseY, right, baseY, paint);
        canvas.drawText("行程开始", left, baseY + dp(14f), textPaint);
        String tail = "现在";
        canvas.drawText(tail, right - textPaint.measureText(tail), baseY + dp(14f), textPaint);

        if (jumps.isEmpty()) return;

        long span = Math.max(1L, endWallMs - startWallMs);
        paint.setStyle(Paint.Style.FILL);
        for (double[] jump : jumps) {
            float ratio = (float) Math.min(1.0, Math.max(0.0, (jump[0] - startWallMs) / (double) span));
            float cx = left + ratio * (right - left);
            float height = (float) Math.min(1.0, jump[1] / maxMeters) * (baseY - top);
            float cy = baseY - Math.max(height, dp(6f));
            paint.setColor(COLOR_JUMP);
            paint.setAlpha(235);
            canvas.drawCircle(cx, cy, dp(3.4f) + dp(9f) * (float) Math.min(1.0, jump[1] / maxMeters), paint);
            if (showNormalFrames) {
                // 插件已开启：同一时刻纠正后的定位点贴在轴线上
                paint.setColor(COLOR_NORMAL);
                paint.setAlpha(150);
                canvas.drawCircle(cx, baseY - dp(3f), dp(2.6f), paint);
            }
        }
    }

    private float dp(float value) {
        return value * getResources().getDisplayMetrics().density;
    }
}

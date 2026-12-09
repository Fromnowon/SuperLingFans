package com.zzh.superlingfans.startup;

import android.content.Context;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.content.res.Resources;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.hardware.display.DisplayManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.DisplayMetrics;
import android.util.Log;
import android.util.TypedValue;
import android.view.Display;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.R;

/**
 * 车机重启后在屏幕右上角展示 5 秒倒计时防软砖浮窗。
 *
 * <p>点击“强制关闭”与倒计时自然结束严格互斥；若当前尚未授予悬浮窗权限，仍保留完整的
 * 5 秒等待期并通过回调驱动前台通知显示倒计时和“强制关闭”按钮。</p>
 */
final class BootCountdownOverlayController {
    interface Callbacks {
        void onTick(int remainingSeconds, boolean overlayVisible);

        void onCountdownCompleted();

        void onForceCloseRequested();
    }

    private static final String TAG = "SuperLingFansBootGate";

    private final Context appContext;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @Nullable
    private Callbacks activeCallbacks;
    @Nullable
    private WindowManager windowManager;
    @Nullable
    private View overlayView;
    @Nullable
    private TextView countdownBadge;
    @Nullable
    private View progressFill;
    private long deadlineElapsedMillis;
    private int lastReportedSeconds = -1;
    private boolean active;
    private boolean finished;
    private boolean overlayVisible;

    private final Runnable tickRunnable = new Runnable() {
        @Override
        public void run() {
            if (!active || finished) {
                return;
            }
            long remainingMillis = deadlineElapsedMillis - SystemClock.elapsedRealtime();
            if (remainingMillis <= 0L) {
                completeCountdown();
                return;
            }
            updateCountdownUi(remainingMillis);
            mainHandler.postDelayed(this, SuperLingFansBootGatePolicy.COUNTDOWN_TICK_INTERVAL_MILLIS);
        }
    };

    BootCountdownOverlayController(@NonNull Context context) {
        this.appContext = context.getApplicationContext();
    }

    boolean isActive() {
        return active && !finished;
    }

    void startIfIdle(@NonNull Callbacks callbacks) {
        if (Looper.myLooper() == Looper.getMainLooper()) {
            startOnMain(callbacks);
        } else {
            mainHandler.post(() -> startOnMain(callbacks));
        }
    }

    void dismiss() {
        if (Looper.myLooper() == Looper.getMainLooper()) {
            dismissOnMain();
        } else {
            mainHandler.post(this::dismissOnMain);
        }
    }

    private void startOnMain(@NonNull Callbacks callbacks) {
        if (active && !finished) {
            activeCallbacks = callbacks;
            return;
        }
        activeCallbacks = callbacks;
        active = true;
        finished = false;
        lastReportedSeconds = -1;
        deadlineElapsedMillis = SystemClock.elapsedRealtime()
                + SuperLingFansBootGatePolicy.COUNTDOWN_DURATION_MILLIS;
        overlayVisible = attachOverlayWindow();
        updateCountdownUi(SuperLingFansBootGatePolicy.COUNTDOWN_DURATION_MILLIS);
        mainHandler.removeCallbacks(tickRunnable);
        mainHandler.postDelayed(tickRunnable, SuperLingFansBootGatePolicy.COUNTDOWN_TICK_INTERVAL_MILLIS);
    }

    private void completeCountdown() {
        if (finished) {
            return;
        }
        finished = true;
        active = false;
        mainHandler.removeCallbacks(tickRunnable);
        detachOverlayWindow();
        Callbacks callbacks = activeCallbacks;
        activeCallbacks = null;
        if (callbacks != null) {
            callbacks.onCountdownCompleted();
        }
    }

    private void handleForceCloseClick() {
        if (finished) {
            return;
        }
        finished = true;
        active = false;
        mainHandler.removeCallbacks(tickRunnable);
        detachOverlayWindow();
        Callbacks callbacks = activeCallbacks;
        activeCallbacks = null;
        if (callbacks != null) {
            callbacks.onForceCloseRequested();
        }
    }

    private void dismissOnMain() {
        finished = true;
        active = false;
        activeCallbacks = null;
        mainHandler.removeCallbacks(tickRunnable);
        detachOverlayWindow();
    }

    private void updateCountdownUi(long remainingMillis) {
        int remainingSeconds = SuperLingFansBootGatePolicy.remainingSeconds(remainingMillis);
        if (countdownBadge != null) {
            countdownBadge.setText(remainingSeconds + "s");
        }
        if (progressFill != null) {
            float fraction = Math.max(0f, Math.min(1f,
                    remainingMillis / (float) SuperLingFansBootGatePolicy.COUNTDOWN_DURATION_MILLIS));
            progressFill.setScaleX(fraction);
        }
        if (remainingSeconds != lastReportedSeconds) {
            lastReportedSeconds = remainingSeconds;
            Callbacks callbacks = activeCallbacks;
            if (callbacks != null) {
                callbacks.onTick(remainingSeconds, overlayVisible);
            }
        }
    }

    private boolean attachOverlayWindow() {
        detachOverlayWindow();
        if (!Settings.canDrawOverlays(appContext)) {
            Log.w(TAG, "缺少悬浮窗权限，保留 5 秒等待并通过通知提供强制关闭入口");
            return false;
        }
        Context windowContext = createOverlayContext();
        WindowManager wm = (WindowManager) windowContext.getSystemService(Context.WINDOW_SERVICE);
        if (wm == null) {
            Log.w(TAG, "无法获取 WindowManager，降级为仅通知倒计时");
            return false;
        }
        View card = buildOverlayView(windowContext);
        WindowManager.LayoutParams params = buildLayoutParams(windowContext);
        try {
            wm.addView(card, params);
            windowManager = wm;
            overlayView = card;
            return true;
        } catch (RuntimeException error) {
            Log.w(TAG, "显示开机倒计时悬浮窗失败，降级为仅通知倒计时", error);
            countdownBadge = null;
            progressFill = null;
            windowManager = null;
            overlayView = null;
            return false;
        }
    }

    private void detachOverlayWindow() {
        View view = overlayView;
        WindowManager wm = windowManager;
        overlayView = null;
        windowManager = null;
        countdownBadge = null;
        progressFill = null;
        overlayVisible = false;
        if (view != null && wm != null) {
            try {
                wm.removeViewImmediate(view);
            } catch (RuntimeException error) {
                Log.w(TAG, "移除开机倒计时悬浮窗失败", error);
            }
        }
    }

    @NonNull
    private Context createOverlayContext() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            try {
                DisplayManager displayManager = appContext.getSystemService(DisplayManager.class);
                Display display = displayManager == null
                        ? null : displayManager.getDisplay(Display.DEFAULT_DISPLAY);
                if (display != null) {
                    return appContext.createDisplayContext(display)
                            .createWindowContext(WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, null);
                }
            } catch (RuntimeException error) {
                Log.w(TAG, "创建 WindowContext 失败，回退应用上下文", error);
            }
        }
        return appContext;
    }

    @NonNull
    private WindowManager.LayoutParams buildLayoutParams(@NonNull Context context) {
        WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.WRAP_CONTENT,
                WindowManager.LayoutParams.WRAP_CONTENT,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
                PixelFormat.TRANSLUCENT);
        params.gravity = Gravity.TOP | Gravity.END;
        params.x = px(context, 20);
        params.y = resolveStatusBarHeight(context) + px(context, 16);
        params.setTitle("SuperLingFansBootCountdown");
        return params;
    }

    @NonNull
    private View buildOverlayView(@NonNull Context context) {
        boolean dark = (context.getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;

        int cardBgColor = Color.parseColor(dark ? "#F54A2022" : "#F8FAD4D4");
        int borderColor = Color.parseColor(dark ? "#E56B6F" : "#E05252");
        int titleColor = Color.parseColor(dark ? "#FFF5F5" : "#7A1414");
        int bodyColor = Color.parseColor(dark ? "#F7D4D4" : "#8C2D2D");
        int badgeBgColor = Color.parseColor(dark ? "#D93832" : "#E53935");
        int badgeTextColor = Color.WHITE;
        int trackColor = Color.parseColor(dark ? "#753538" : "#F2B0B0");
        int progressColor = Color.parseColor(dark ? "#FF8A85" : "#D93025");
        int dangerBgColor = Color.parseColor(dark ? "#D32F2F" : "#C62828");
        int dangerRippleColor = Color.parseColor(dark ? "#55FFFFFF" : "#44FFFFFF");

        DisplayMetrics dm = context.getResources().getDisplayMetrics();
        int cardWidth = Math.min(px(context, 376),
                Math.max(px(context, 300), dm.widthPixels / 3));

        LinearLayout card = new LinearLayout(context);
        card.setOrientation(LinearLayout.VERTICAL);
        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setColor(cardBgColor);
        cardBg.setCornerRadius(px(context, 10));
        cardBg.setStroke(Math.max(2, px(context, 2f)), borderColor);
        card.setBackground(cardBg);
        card.setElevation(px(context, 10));
        int padH = px(context, 18);
        int padV = px(context, 16);
        card.setPadding(padH, padV, padH, padV);
        card.setMinimumWidth(cardWidth);
        card.setLayoutParams(new FrameLayout.LayoutParams(
                cardWidth, WindowManager.LayoutParams.WRAP_CONTENT));

        // 顶部行：标题 + 右侧倒计时徽章
        LinearLayout headerRow = new LinearLayout(context);
        headerRow.setOrientation(LinearLayout.HORIZONTAL);
        headerRow.setGravity(Gravity.CENTER_VERTICAL);

        TextView titleView = new TextView(context);
        titleView.setText(context.getString(R.string.super_lingfans_boot_countdown_title));
        titleView.setTextColor(titleColor);
        titleView.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 19);
        titleView.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        titleView.setIncludeFontPadding(false);
        LinearLayout.LayoutParams titleParams = new LinearLayout.LayoutParams(
                0, WindowManager.LayoutParams.WRAP_CONTENT, 1f);
        titleParams.setMarginEnd(px(context, 12));
        headerRow.addView(titleView, titleParams);

        TextView badge = new TextView(context);
        badge.setText("5s");
        badge.setTextColor(badgeTextColor);
        badge.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 18);
        badge.setTypeface(Typeface.create(Typeface.MONOSPACE, Typeface.BOLD));
        badge.setGravity(Gravity.CENTER);
        badge.setIncludeFontPadding(false);
        badge.setMinWidth(px(context, 54));
        GradientDrawable badgeBg = new GradientDrawable();
        badgeBg.setColor(badgeBgColor);
        badgeBg.setCornerRadius(px(context, 6));
        badge.setBackground(badgeBg);
        badge.setPadding(px(context, 10), px(context, 5), px(context, 10), px(context, 5));
        headerRow.addView(badge, new LinearLayout.LayoutParams(
                WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT));
        countdownBadge = badge;

        card.addView(headerRow, new LinearLayout.LayoutParams(
                cardWidth - padH * 2, WindowManager.LayoutParams.WRAP_CONTENT));

        // 副提示文案
        TextView messageView = new TextView(context);
        messageView.setText(context.getString(R.string.super_lingfans_boot_countdown_message));
        messageView.setTextColor(bodyColor);
        messageView.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 14);
        messageView.setIncludeFontPadding(false);
        messageView.setLineSpacing(px(context, 2), 1f);
        LinearLayout.LayoutParams messageParams = new LinearLayout.LayoutParams(
                cardWidth - padH * 2, WindowManager.LayoutParams.WRAP_CONTENT);
        messageParams.topMargin = px(context, 8);
        card.addView(messageView, messageParams);

        // 动态倒计时进度条
        FrameLayout progressTrack = new FrameLayout(context);
        GradientDrawable trackBg = new GradientDrawable();
        trackBg.setColor(trackColor);
        trackBg.setCornerRadius(px(context, 3));
        progressTrack.setBackground(trackBg);
        LinearLayout.LayoutParams trackParams = new LinearLayout.LayoutParams(
                cardWidth - padH * 2, px(context, 5));
        trackParams.topMargin = px(context, 12);

        View fill = new View(context);
        GradientDrawable fillBg = new GradientDrawable();
        fillBg.setColor(progressColor);
        fillBg.setCornerRadius(px(context, 3));
        fill.setBackground(fillBg);
        fill.setPivotX(0f);
        progressTrack.addView(fill, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        progressFill = fill;
        card.addView(progressTrack, trackParams);

        // 车机大热区“强制关闭”按钮
        TextView forceCloseButton = new TextView(context);
        forceCloseButton.setText(context.getString(R.string.super_lingfans_boot_countdown_force_close));
        forceCloseButton.setTextColor(Color.WHITE);
        forceCloseButton.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 18);
        forceCloseButton.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        forceCloseButton.setGravity(Gravity.CENTER);
        forceCloseButton.setIncludeFontPadding(false);
        forceCloseButton.setMinHeight(px(context, 56));
        GradientDrawable btnShape = new GradientDrawable();
        btnShape.setColor(dangerBgColor);
        btnShape.setCornerRadius(px(context, 6));
        forceCloseButton.setBackground(new RippleDrawable(
                ColorStateList.valueOf(dangerRippleColor), btnShape, null));
        forceCloseButton.setPadding(px(context, 16), px(context, 12), px(context, 16), px(context, 12));
        forceCloseButton.setClickable(true);
        forceCloseButton.setFocusable(false);
        forceCloseButton.setOnClickListener(v -> handleForceCloseClick());
        LinearLayout.LayoutParams buttonParams = new LinearLayout.LayoutParams(
                cardWidth - padH * 2, WindowManager.LayoutParams.WRAP_CONTENT);
        buttonParams.topMargin = px(context, 14);
        card.addView(forceCloseButton, buttonParams);

        return card;
    }

    private static int resolveStatusBarHeight(@NonNull Context context) {
        Resources resources = context.getResources();
        int resId = resources.getIdentifier("status_bar_height", "dimen", "android");
        if (resId > 0) {
            int height = resources.getDimensionPixelSize(resId);
            if (height > 0) {
                return height;
            }
        }
        return px(context, 40);
    }

    private static int px(@NonNull Context context, float dp) {
        return Math.round(dp * context.getResources().getDisplayMetrics().density);
    }
}

package com.zzh.superlingfans.ui;

import android.app.Activity;
import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Build;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.widget.FrameLayout;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.R;
import com.zzh.superlingfans.disclaimer.DisclaimerView;

/** Owns system bars, theme colors, and View vehicle inset handling. */
public final class VehicleWindowController {
    private static final String TAG = "SLF_NATIVE_UI";

    private final Activity activity;
    private int leftFallbackPx;

    public VehicleWindowController(@NonNull Activity activity) {
        this.activity = activity;
    }

    public void initialize() {
        leftFallbackPx = resolveLeftFallbackPx();
        applySystemBarMode();
        applyWindowColors(null, null);
        activity.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    public void applySystemBarMode() {
        Window window = activity.getWindow();
        View decorView = window.getDecorView();
        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        int visibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !isNightMode()) {
            visibility |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        }
        decorView.setSystemUiVisibility(visibility);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false);
            showVehicleSystemBars(window, decorView);
        }
    }

    public void applyWindowColors(@Nullable FrameLayout contentRoot,
                                  @Nullable View contentView) {
        int backgroundColor = activity.getColor(R.color.super_lingfans_background);
        activity.getWindow().setStatusBarColor(Color.TRANSPARENT);
        activity.getWindow().setNavigationBarColor(Color.BLACK);
        if (contentRoot != null) contentRoot.setBackgroundColor(backgroundColor);
        if (contentView != null) contentView.setBackgroundColor(backgroundColor);
    }

    /** 左侧避让偏好变化后重新读取并重新应用，无需重建页面。 */
    public void refreshContentInsets(@Nullable View contentView) {
        leftFallbackPx = resolveLeftFallbackPx();
        if (contentView != null) contentView.requestApplyInsets();
    }

    public void configureContentInsets(@NonNull View contentView) {
        contentView.setOnApplyWindowInsetsListener((view, insets) -> {
            int left;
            int right;
            int top;
            int bottom;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                android.graphics.Insets status = insets.getInsets(WindowInsets.Type.statusBars());
                android.graphics.Insets navigation =
                        insets.getInsets(WindowInsets.Type.navigationBars());
                left = navigation.left;
                right = navigation.right;
                top = status.top;
                bottom = navigation.bottom;
            } else {
                left = insets.getSystemWindowInsetLeft();
                right = insets.getSystemWindowInsetRight();
                top = insets.getSystemWindowInsetTop();
                bottom = insets.getSystemWindowInsetBottom();
            }
            applyContentInsets(view, left, right, top, bottom);
            return insets;
        });
        applyContentInsets(contentView, 0, 0, 0, 0);
        contentView.requestApplyInsets();
    }

    public void onResume(@Nullable FrameLayout contentRoot,
                         @Nullable View contentView) {
        applySystemBarMode();
        applyWindowColors(contentRoot, contentView);
        if (contentView != null) contentView.requestApplyInsets();
    }

    public void onConfigurationChanged(@Nullable FrameLayout contentRoot,
                                       @Nullable View contentView) {
        onResume(contentRoot, contentView);
    }

    public void onWindowFocusChanged(boolean hasFocus,
                                     @Nullable View contentView,
                                     @Nullable DisclaimerView disclaimerView) {
        if (!hasFocus) return;
        applySystemBarMode();
        if (contentView != null) contentView.requestApplyInsets();
        if (disclaimerView != null) disclaimerView.requestApplyInsets();
    }

    public boolean isNightMode() {
        return (activity.getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    private void showVehicleSystemBars(Window window, View decorView) {
        WindowInsetsController controller = window.getInsetsController();
        if (controller == null) {
            decorView.post(() -> {
                WindowInsetsController posted = window.getInsetsController();
                if (posted != null) applyVehicleSystemBars(posted);
            });
            return;
        }
        applyVehicleSystemBars(controller);
    }

    private void applyVehicleSystemBars(WindowInsetsController controller) {
        controller.show(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
        controller.setSystemBarsBehavior(
                WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        controller.setSystemBarsAppearance(
                isNightMode() ? 0 : WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS,
                WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS);
    }

    private void applyContentInsets(View view, int reportedLeft, int reportedRight,
                                    int reportedTop, int reportedBottom) {
        int fallbackTop = resolveStatusBarHeight(reportedTop);
        VehicleWindowInsetsPolicy.Result result = VehicleWindowInsetsPolicy.resolve(
                reportedLeft, reportedTop, reportedRight, reportedBottom,
                leftFallbackPx,
                fallbackTop,
                activity.getResources().getDimensionPixelSize(
                        R.dimen.super_lingfans_oem_bottom_inset_fallback));
        FrameLayout.LayoutParams params = (FrameLayout.LayoutParams) view.getLayoutParams();
        if (params.leftMargin != result.left || params.rightMargin != result.right
                || params.topMargin != result.top || params.bottomMargin != result.bottom) {
            params.setMargins(result.left, result.top, result.right, result.bottom);
            view.setLayoutParams(params);
            Log.i(TAG, "页面避让系统栏 left=" + result.left + " top=" + result.top
                    + " right=" + result.right + " bottom=" + result.bottom);
        }
    }

    private int resolveLeftFallbackPx() {
        int dp = DisplayInsetStore.resolveLeftInsetDp(activity);
        return Math.round(dp * activity.getResources().getDisplayMetrics().density);
    }

    private int resolveStatusBarHeight(int reportedTop) {
        if (reportedTop > 0) return reportedTop;
        int resourceId = activity.getResources()
                .getIdentifier("status_bar_height", "dimen", "android");
        return resourceId > 0
                ? activity.getResources().getDimensionPixelSize(resourceId) : 0;
    }
}

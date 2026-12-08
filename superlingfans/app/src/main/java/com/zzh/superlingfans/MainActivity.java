package com.zzh.superlingfans;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.widget.FrameLayout;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.disclaimer.DisclaimerUiController;
import com.zzh.superlingfans.runtime.SuperLingFansRuntime;
import com.zzh.superlingfans.ui.NativeUiHostController;
import com.zzh.superlingfans.ui.VehicleWindowController;

/** 独立超级菱粉入口：只装配控制器并分发生命周期与返回键。 */
public final class MainActivity extends Activity {
    private static final String TAG = "SLF_NATIVE_UI";
    private static final int NOTIFICATION_PERMISSION_REQUEST_CODE = 2404;
    private static final String PERMISSION_PROMPT_PREFS = "superlingfans_permission_prompt";
    private static final String KEY_NOTIFICATION_PROMPTED = "notification_prompted";

    private VehicleWindowController windowController;
    private DisclaimerUiController disclaimerController;
    private NativeUiHostController uiHostController;
    private SuperLingFansRuntime runtime;

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        windowController = new VehicleWindowController(this);
        windowController.initialize();
        disclaimerController = new DisclaimerUiController(this);
        if (disclaimerController.showInitialGateIfNeeded()) return;
        initializeNativeUi();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        Log.i(TAG, "后台实例复用，跳过重新初始化");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (disclaimerController != null && disclaimerController.isShowing()) {
            disclaimerController.onResume();
            return;
        }
        if (windowController != null) {
            windowController.onResume(contentRoot(), contentView());
        }
        if (uiHostController != null) uiHostController.onResume();
    }

    @Override
    protected void onPause() {
        if (uiHostController != null) uiHostController.onPause();
        if (disclaimerController != null) disclaimerController.onPause();
        super.onPause();
    }

    @Override
    public void onConfigurationChanged(@NonNull Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        if (windowController != null) {
            windowController.onConfigurationChanged(contentRoot(), contentView());
        }
        if (disclaimerController != null) disclaimerController.onConfigurationChanged();
        if (uiHostController != null) uiHostController.onConfigurationChanged();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (windowController != null) {
            windowController.onWindowFocusChanged(hasFocus, contentView(),
                    disclaimerController == null ? null : disclaimerController.view());
        }
        if (disclaimerController != null) {
            disclaimerController.onWindowFocusChanged(hasFocus);
        }
    }

    @Override
    public void onBackPressed() {
        if (disclaimerController != null && disclaimerController.blocksBack()) return;
        if (uiHostController != null && uiHostController.handleBack()) return;
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (disclaimerController != null) disclaimerController.destroy();
        if (uiHostController != null) uiHostController.destroy();
        super.onDestroy();
    }

    private void initializeNativeUi() {
        runtime = SuperLingFansRuntime.getInstance(getApplicationContext());
        requestNotificationPermissionIfNeeded();
        uiHostController = new NativeUiHostController(
                this, runtime, windowController, this::showDisclaimerForReview);
        uiHostController.initialize();
    }

    private void showDisclaimerForReview() {
        if (disclaimerController == null) return;
        disclaimerController.showForReview(() -> {
            FrameLayout root = contentRoot();
            if (root != null && !isFinishing() && !isDestroyed()) setContentView(root);
        });
    }

    private void requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU
                || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                == PackageManager.PERMISSION_GRANTED) return;
        if (getSharedPreferences(PERMISSION_PROMPT_PREFS, MODE_PRIVATE)
                .getBoolean(KEY_NOTIFICATION_PROMPTED, false)) return;
        getSharedPreferences(PERMISSION_PROMPT_PREFS, MODE_PRIVATE)
                .edit().putBoolean(KEY_NOTIFICATION_PROMPTED, true).apply();
        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},
                NOTIFICATION_PERMISSION_REQUEST_CODE);
    }

    @Nullable
    private FrameLayout contentRoot() {
        return uiHostController == null ? null : uiHostController.contentRoot();
    }

    @Nullable
    private android.view.View contentView() {
        return uiHostController == null ? null : uiHostController.contentView();
    }
}

package com.zzh.superlingfans.ui;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import android.provider.Settings;

import androidx.annotation.NonNull;

/** 左侧避让偏好：默认按车型自动给值，用户可手动覆盖并立即生效。 */
public final class DisplayInsetStore {
    private static final String PREFS = "superlingfans_display_insets";
    private static final String KEY_LEFT_OVERRIDE_DP = "left_inset_override_dp";
    /** 原车车型代码，与车机车型判定同源（Android 9 才用于细分车型）。 */
    private static final String CAR_MODEL_SETTING = "tice_car_model";

    /** 跟随车型自动判定。 */
    public static final int AUTO = -1;
    public static final int MAX_DP = 200;

    private DisplayInsetStore() {}

    /** 实际生效的左侧避让宽度（dp）。 */
    public static int resolveLeftInsetDp(@NonNull Context context) {
        int override = overrideLeftInsetDp(context);
        if (override >= 0) return override;
        return VehicleWindowInsetsPolicy.autoLeftInsetDp(
                Build.VERSION.SDK_INT, readCarModel(context));
    }

    /** 用户手动值；{@link #AUTO} 表示跟随车型。 */
    public static int overrideLeftInsetDp(@NonNull Context context) {
        return prefs(context).getInt(KEY_LEFT_OVERRIDE_DP, AUTO);
    }

    public static void setLeftInsetDp(@NonNull Context context, int dp) {
        int value = dp < 0 ? AUTO : Math.min(dp, MAX_DP);
        prefs(context).edit().putInt(KEY_LEFT_OVERRIDE_DP, value).apply();
    }

    @NonNull
    private static SharedPreferences prefs(@NonNull Context context) {
        return context.getApplicationContext()
                .getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** 车机不暴露该设置或读取受限时按未知车型处理，退回不避让。 */
    static String readCarModel(@NonNull Context context) {
        try {
            return Settings.Global.getString(
                    context.getApplicationContext().getContentResolver(), CAR_MODEL_SETTING);
        } catch (RuntimeException ignored) {
            return null;
        }
    }
}

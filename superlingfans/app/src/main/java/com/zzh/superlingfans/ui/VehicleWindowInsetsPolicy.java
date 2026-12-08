package com.zzh.superlingfans.ui;

import androidx.annotation.Nullable;

/** Pure inset fallback policy for 1080P/720P vehicle window layouts. */
public final class VehicleWindowInsetsPolicy {
    /** 原车左侧栏只在 Android 9 星光系列（F510C）实测存在，避让宽度取该机实测值。 */
    static final int LEFT_GUARD_F510C_DP = 90;
    static final int ANDROID_9_SDK = 28;

    public static final class Result {
        public final int left;
        public final int top;
        public final int right;
        public final int bottom;

        Result(int left, int top, int right, int bottom) {
            this.left = left;
            this.top = top;
            this.right = right;
            this.bottom = bottom;
        }
    }

    private VehicleWindowInsetsPolicy() {}

    /**
     * 系统回传了真实占位就用真实值，只在缺失时使用兜底。
     * 旧实现对所有方向取 {@code Math.max} 兜底，会让窄系统栏被抬到兜底值，
     * 也会让没有系统栏的方向永远留白。
     */
    public static Result resolve(int reportedLeft, int reportedTop,
                                 int reportedRight, int reportedBottom,
                                 int fallbackLeft, int fallbackTop,
                                 int fallbackBottom) {
        return new Result(
                reportedLeft > 0 ? reportedLeft : Math.max(fallbackLeft, 0),
                reportedTop > 0 ? reportedTop : Math.max(fallbackTop, 0),
                Math.max(reportedRight, 0),
                reportedBottom > 0 ? reportedBottom : Math.max(fallbackBottom, 0));
    }

    /**
     * 原车左侧栏的自动避让宽度：Android 13 一律华勤车机（无原车左栏），
     * Android 9 只有车型代码 F510C 的星光系列带左侧栏。
     */
    public static int autoLeftInsetDp(int sdkInt, @Nullable String ticeCarModel) {
        if (sdkInt != ANDROID_9_SDK) return 0;
        if (ticeCarModel == null) return 0;
        return "F510C".equalsIgnoreCase(ticeCarModel.trim()) ? LEFT_GUARD_F510C_DP : 0;
    }
}

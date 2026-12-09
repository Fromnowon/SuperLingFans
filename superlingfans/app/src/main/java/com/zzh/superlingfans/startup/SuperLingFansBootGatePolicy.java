package com.zzh.superlingfans.startup;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 车机重启后 5 秒防软砖倒计时门禁纯策略。 */
public final class SuperLingFansBootGatePolicy {
    public static final long COUNTDOWN_DURATION_MILLIS = 5_000L;
    public static final long COUNTDOWN_TICK_INTERVAL_MILLIS = 100L;
    public static final long BOOT_UI_READY_POLL_INTERVAL_MILLIS = 500L;
    public static final long BOOT_UI_READY_MAX_WAIT_MILLIS = 30_000L;

    public enum Decision {
        /** 本次开机首次自动加载：先弹出 5 秒倒计时浮窗，等待自然结束再初始化。 */
        SHOW_COUNTDOWN,
        /** 已通过本次开机倒计时或用户主动触发：立即进入正常加载。 */
        PROCEED_IMMEDIATELY,
        /** 本次开机已被用户强制关闭：拒绝加载并退出守护，阻止保活链拉起。 */
        ABORTED_FOR_THIS_BOOT
    }

    private SuperLingFansBootGatePolicy() {
    }

    /** 手动打开管理页、变更功能、命令行恢复或覆盖更新属于用户主动意图，直接放行并解除本次开机中止。 */
    public static boolean isManualOverrideReason(@Nullable String reason) {
        if (reason == null || reason.isEmpty()) {
            return false;
        }
        return SuperLingFansGuardianService.REASON_ACTIVITY_OPEN.equals(reason)
                || SuperLingFansGuardianService.REASON_FEATURE_CHANGE.equals(reason)
                || SuperLingFansGuardianService.REASON_HOOK_TEST_GATE_RESUMED.equals(reason)
                || SuperLingFansStartupPolicy.ACTION_MY_PACKAGE_REPLACED.equals(reason);
    }

    @NonNull
    public static Decision resolve(@Nullable String reason,
                                   @NonNull String currentBootToken,
                                   @Nullable String handledBootToken,
                                   @Nullable String abortedBootToken) {
        if (isManualOverrideReason(reason)) {
            return Decision.PROCEED_IMMEDIATELY;
        }
        if (matchesToken(currentBootToken, abortedBootToken)) {
            return Decision.ABORTED_FOR_THIS_BOOT;
        }
        if (matchesToken(currentBootToken, handledBootToken)) {
            return Decision.PROCEED_IMMEDIATELY;
        }
        return Decision.SHOW_COUNTDOWN;
    }

    public static boolean isAbortedForBoot(@NonNull String currentBootToken,
                                           @Nullable String abortedBootToken) {
        return matchesToken(currentBootToken, abortedBootToken);
    }

    /** 将剩余毫秒映射为界面展示秒数（5..1，结束时为 0）。 */
    public static int remainingSeconds(long remainingMillis) {
        if (remainingMillis <= 0L) {
            return 0;
        }
        return (int) Math.min(5L, (remainingMillis + 999L) / 1_000L);
    }

    /** Direct Boot 或 Pre-Boot 广播阶段系统画面尚未进入桌面，不应提前消耗 5 秒倒计时。 */
    public static boolean isEarlyPreBootReason(@Nullable String reason) {
        return SuperLingFansStartupPolicy.ACTION_LOCKED_BOOT_COMPLETED.equals(reason)
                || SuperLingFansStartupPolicy.ACTION_PREBOOT_IPO.equals(reason)
                || SuperLingFansGuardianService.REASON_DIRECT_BOOT.equals(reason);
    }

    /**
     * 判断系统是否已结束开机动画并进入可交互阶段，只有此时才开始展示 5 秒倒计时浮窗。
     *
     * <p>防止车机在 {@code LOCKED_BOOT_COMPLETED} 阶段就提前跑完 5 秒倒计时，导致用户看到桌面时错过打断机会。</p>
     */
    public static boolean isReadyToShowBootCountdown(@Nullable String reason,
                                                     @Nullable String sysBootCompleted,
                                                     @Nullable String bootAnimExit) {
        String boot = sysBootCompleted == null ? "" : sysBootCompleted.trim();
        String animExit = bootAnimExit == null ? "" : bootAnimExit.trim();
        if ("1".equals(boot)) {
            return !"0".equals(animExit);
        }
        if (!boot.isEmpty()) {
            return false;
        }
        return !isEarlyPreBootReason(reason);
    }

    private static boolean matchesToken(@NonNull String currentBootToken,
                                        @Nullable String storedToken) {
        return !currentBootToken.isEmpty()
                && storedToken != null
                && !storedToken.isEmpty()
                && currentBootToken.equals(storedToken);
    }
}

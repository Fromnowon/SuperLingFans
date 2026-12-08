package com.zzh.superlingfans.startup;

import androidx.annotation.NonNull;

/** 决定启动遮罩何时放行主页面，避免未识别车型时短暂展示空功能目录。 */
public final class StartupInitializationPolicy {
    public enum State {
        LOADING,
        READY,
        FAILED
    }

    public static final class Decision {
        @NonNull public final State state;
        @NonNull public final String message;

        private Decision(@NonNull State state, @NonNull String message) {
            this.state = state;
            this.message = message;
        }
    }

    private StartupInitializationPolicy() { }

    @NonNull
    public static Decision decide(boolean uiReady,
                                  @NonNull String connectionState,
                                  boolean vehicleProfileKnown,
                                  boolean checkFinished,
                                  boolean timedOut,
                                  @NonNull String runtimeMessage) {
        if (uiReady && "connected".equals(connectionState) && vehicleProfileKnown) {
            return new Decision(State.READY, "");
        }
        // 守护检查未结束，或检查已安排自动重试但前台等待阈值尚未到达时，
        // 都只能说明当前仍在准备，不能误报成终态失败。
        if (!checkFinished || !timedOut) {
            return new Decision(State.LOADING, loadingMessage(connectionState, timedOut));
        }
        if (!uiReady) {
            return new Decision(State.FAILED, "管理页面加载未完成，请重新检查");
        }
        if ("connected".equals(connectionState) && !vehicleProfileKnown) {
            return new Decision(State.FAILED,
                    "未能识别当前车型，请确认车机信息后重新检查");
        }
        String detail = runtimeMessage.trim();
        return new Decision(State.FAILED, detail.isEmpty()
                ? "暂时无法完成初始化，请检查车机连接后重试" : detail);
    }

    @NonNull
    private static String loadingMessage(@NonNull String connectionState, boolean timedOut) {
        if (timedOut) {
            return "初始化仍在进行，请稍候";
        }
        return "connected".equals(connectionState)
                ? "正在识别车辆与可用功能" : "正在连接车机并完成初始化";
    }
}

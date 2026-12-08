package com.zzh.superlingfans.injector;

import androidx.annotation.NonNull;

import org.json.JSONObject;

/** 概览页与 Hook 引擎共享的运行组件状态。 */
public final class InjectorSnapshot {
    public enum State {
        WAITING_CONNECTION, CHECKING, NOT_INSTALLED, DOWNLOADING,
        VERIFYING, INSTALLING, READY, UPDATE_AVAILABLE, CORRUPT, FAILED
    }

    public enum Action { NONE, INSTALL, UPDATE, RETRY, REFRESH }

    @NonNull public final State state;
    @NonNull public final String installedVersion;
    @NonNull public final String availableVersion;
    public final int progressPercent;
    @NonNull public final String message;
    @NonNull public final Action action;

    public InjectorSnapshot(@NonNull State state,
                            @NonNull String installedVersion,
                            @NonNull String availableVersion,
                            int progressPercent,
                            @NonNull String message,
                            @NonNull Action action) {
        this.state = state;
        this.installedVersion = installedVersion;
        this.availableVersion = availableVersion;
        this.progressPercent = Math.max(0, Math.min(100, progressPercent));
        this.message = message;
        this.action = action;
    }

    public boolean isExecutableReady() {
        // 只有设备侧注入器与当前要求的 manifest 参数完全一致时才允许注入。
        // UPDATE_AVAILABLE 表示已装版本与要求版本不一致，必须先完成更新，
        // 防止在参数不一致的情况下继续向 system_server 等目标注入。
        return state == State.READY;
    }

    /** 设备侧已存在经过验证的安装（含旧版待更新），可用于更新前的备份与失败回滚。 */
    public boolean hasVerifiedInstallation() {
        return state == State.READY || state == State.UPDATE_AVAILABLE;
    }

    @NonNull
    public JSONObject toJson() {
        try {
            return new JSONObject()
                    .put("componentName", "lingfans-inject")
                    .put("state", state.name())
                    .put("installedVersion", installedVersion)
                    .put("availableVersion", availableVersion)
                    .put("progressPercent", progressPercent)
                    .put("message", message)
                    .put("action", action.name());
        } catch (Exception impossible) {
            return new JSONObject();
        }
    }

    @NonNull
    public static InjectorSnapshot waitingConnection() {
        return new InjectorSnapshot(State.WAITING_CONNECTION, "", "", 0,
                "等待车机连接", Action.REFRESH);
    }
}

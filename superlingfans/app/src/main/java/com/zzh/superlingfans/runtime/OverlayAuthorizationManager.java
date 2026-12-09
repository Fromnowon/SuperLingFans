package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.provider.Settings;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbShellClient;

/** 通过既有本机权限服务确保超级菱粉拥有悬浮窗权限，以保障重启倒计时浮窗可正常展示。 */
public final class OverlayAuthorizationManager {
    interface CommandExecutor {
        @NonNull String execute(@NonNull String command);
    }

    interface AuthorizationChecker {
        boolean isAuthorized();
    }

    public enum State {
        ALREADY_AUTHORIZED,
        GRANTED,
        FAILED
    }

    public static final class Result {
        public final State state;

        private Result(@NonNull State state) {
            this.state = state;
        }

        public boolean isAuthorized() {
            return state != State.FAILED;
        }
    }

    private final String packageName;
    private final CommandExecutor commandExecutor;
    private final AuthorizationChecker authorizationChecker;
    private boolean confirmed;

    public OverlayAuthorizationManager(@NonNull Context context,
                                       @NonNull AdbShellClient adbClient) {
        Context appContext = context.getApplicationContext();
        packageName = appContext.getPackageName();
        commandExecutor = adbClient::execute;
        authorizationChecker = () -> Settings.canDrawOverlays(appContext);
    }

    OverlayAuthorizationManager(@NonNull String packageName,
                                @NonNull CommandExecutor commandExecutor,
                                @NonNull AuthorizationChecker authorizationChecker) {
        this.packageName = packageName;
        this.commandExecutor = commandExecutor;
        this.authorizationChecker = authorizationChecker;
    }

    @NonNull
    public synchronized Result ensureAuthorized() {
        if (confirmed || authorizationChecker.isAuthorized()) {
            confirmed = true;
            return new Result(State.ALREADY_AUTHORIZED);
        }

        commandExecutor.execute("appops set " + packageName + " SYSTEM_ALERT_WINDOW allow");
        confirmed = authorizationChecker.isAuthorized();
        return new Result(confirmed ? State.GRANTED : State.FAILED);
    }

    public synchronized boolean isConfirmed() {
        return confirmed;
    }
}

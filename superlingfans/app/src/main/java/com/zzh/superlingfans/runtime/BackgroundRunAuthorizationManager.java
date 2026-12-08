package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.os.PowerManager;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbShellClient;

/** 通过既有本机权限服务确保超级菱粉不受电池优化限制。 */
public final class BackgroundRunAuthorizationManager {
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

    public BackgroundRunAuthorizationManager(@NonNull Context context,
                                             @NonNull AdbShellClient adbClient) {
        Context appContext = context.getApplicationContext();
        packageName = appContext.getPackageName();
        commandExecutor = adbClient::execute;
        authorizationChecker = () -> {
            PowerManager powerManager = appContext.getSystemService(PowerManager.class);
            return powerManager != null
                    && powerManager.isIgnoringBatteryOptimizations(packageName);
        };
    }

    BackgroundRunAuthorizationManager(@NonNull String packageName,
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

        commandExecutor.execute("dumpsys deviceidle whitelist +" + packageName);
        confirmed = authorizationChecker.isAuthorized();
        return new Result(confirmed ? State.GRANTED : State.FAILED);
    }

    public synchronized boolean isConfirmed() {
        return confirmed;
    }
}

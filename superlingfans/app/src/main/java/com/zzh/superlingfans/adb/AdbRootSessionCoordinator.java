package com.zzh.superlingfans.adb;

import android.os.SystemClock;

import androidx.annotation.NonNull;

/** 确保超级菱粉统一 ADB 会话实际运行在 root shell，而不只验证端口可达。 */
public final class AdbRootSessionCoordinator {
    private static final int RECONNECT_ATTEMPTS = 30;
    private static final long RECONNECT_INTERVAL_MS = 500L;

    private final Client client;
    private final Sleeper sleeper;
    private final Object sessionLock = new Object();

    public AdbRootSessionCoordinator(@NonNull AdbShellClient adbClient) {
        this(new Client() {
            @Override
            public boolean connect() {
                return adbClient.connect();
            }

            @Override
            public boolean isRootShell() {
                return adbClient.isRootShell();
            }

            @Override
            public boolean requestAdbdRoot() {
                return adbClient.requestAdbdRoot();
            }

            @Override
            public void disconnect() {
                adbClient.disconnect();
            }
        }, SystemClock::sleep);
    }

    AdbRootSessionCoordinator(@NonNull Client client, @NonNull Sleeper sleeper) {
        this.client = client;
        this.sleeper = sleeper;
    }

    @NonNull
    public Result ensureRootSession() {
        synchronized (sessionLock) {
            if (!client.connect()) {
                return Result.failure(false, false, "adb_not_connected");
            }
            if (client.isRootShell()) {
                return Result.success(false, false, "existing_root_session");
            }

            boolean requestAccepted = client.requestAdbdRoot();
            if (!requestAccepted) {
                return Result.failure(true, false, "root_request_rejected");
            }
            client.disconnect();
            boolean reconnected = false;
            for (int attempt = 0; attempt < RECONNECT_ATTEMPTS; attempt++) {
                sleeper.sleep(RECONNECT_INTERVAL_MS);
                if (!client.connect()) {
                    continue;
                }
                reconnected = true;
                if (client.isRootShell()) {
                    return Result.success(true, true, "root_requested_and_verified");
                }
            }

            String detail = reconnected
                    ? "reconnected_without_root"
                    : "adbd_restart_timeout";
            return Result.failure(true, reconnected, detail);
        }
    }

    public static final class Result {
        public final boolean rootReady;
        public final boolean rootAttempted;
        public final boolean reconnected;
        @NonNull public final String detail;

        private Result(boolean rootReady,
                       boolean rootAttempted,
                       boolean reconnected,
                       @NonNull String detail) {
            this.rootReady = rootReady;
            this.rootAttempted = rootAttempted;
            this.reconnected = reconnected;
            this.detail = detail;
        }

        @NonNull
        private static Result success(boolean rootAttempted,
                                      boolean reconnected,
                                      @NonNull String detail) {
            return new Result(true, rootAttempted, reconnected, detail);
        }

        @NonNull
        private static Result failure(boolean rootAttempted,
                                      boolean reconnected,
                                      @NonNull String detail) {
            return new Result(false, rootAttempted, reconnected, detail);
        }
    }

    interface Client {
        boolean connect();
        boolean isRootShell();
        boolean requestAdbdRoot();
        void disconnect();
    }

    interface Sleeper {
        void sleep(long durationMs);
    }
}

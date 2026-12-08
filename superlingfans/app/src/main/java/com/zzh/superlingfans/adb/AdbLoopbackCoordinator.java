package com.zzh.superlingfans.adb;

import android.os.SystemClock;

import androidx.annotation.NonNull;

/** 合并本应用并发恢复，并优先等待系统已有恢复动作完成。 */
public final class AdbLoopbackCoordinator {
    private static final Object RECOVERY_LOCK = new Object();
    private static final int PEER_OBSERVATION_ATTEMPTS = 16;
    private static final int POST_ENABLE_ATTEMPTS = 30;
    private static final long POLL_INTERVAL_MS = 500L;

    private final Connector connector;
    private final SocketProbe socketProbe;
    private final Enabler enabler;
    private final Sleeper sleeper;

    public AdbLoopbackCoordinator(@NonNull AdbShellClient adbClient,
                                  @NonNull AdbAvailabilityProbe availabilityProbe) {
        this(adbClient::connect,
                availabilityProbe::isLoopbackSocketReachable,
                new AdbLoopbackEnabler(availabilityProbe)::enableIfUnavailable,
                SystemClock::sleep);
    }

    AdbLoopbackCoordinator(@NonNull Connector connector,
                           @NonNull SocketProbe socketProbe,
                           @NonNull Enabler enabler,
                           @NonNull Sleeper sleeper) {
        this.connector = connector;
        this.socketProbe = socketProbe;
        this.enabler = enabler;
        this.sleeper = sleeper;
    }

    @NonNull
    public Result connectEnsuringLoopback() {
        synchronized (RECOVERY_LOCK) {
            if (connector.connect()) {
                return Result.connected(false, "existing_connection");
            }

            // 不依据属性抢先写配置。桌面与超级菱粉同启时，先等待先到的一方完成恢复。
            for (int attempt = 0; attempt < PEER_OBSERVATION_ATTEMPTS; attempt++) {
                sleeper.sleep(POLL_INTERVAL_MS);
                if (connector.connect()) {
                    return Result.connected(false, "peer_recovered");
                }
            }

            // 监听已就绪时等认证完成，由后续巡检重新连接。
            if (socketProbe.isReachable()) {
                return Result.disconnected(false, true, "socket_ready_auth_failed");
            }

            boolean enableReady = enabler.enable();
            for (int attempt = 0; attempt < POST_ENABLE_ATTEMPTS; attempt++) {
                if (connector.connect()) {
                    return Result.connected(true, enableReady
                            ? "enabled_and_connected" : "connected_after_enable_failure");
                }
                sleeper.sleep(POLL_INTERVAL_MS);
            }
            return Result.disconnected(true, enableReady,
                    socketProbe.isReachable() ? "socket_ready_auth_failed" : "loopback_unavailable");
        }
    }

    public static final class Result {
        public final boolean connected;
        public final boolean enableAttempted;
        public final boolean loopbackReady;
        @NonNull public final String detail;

        private Result(boolean connected,
                       boolean enableAttempted,
                       boolean loopbackReady,
                       @NonNull String detail) {
            this.connected = connected;
            this.enableAttempted = enableAttempted;
            this.loopbackReady = loopbackReady;
            this.detail = detail;
        }

        @NonNull
        private static Result connected(boolean enableAttempted, @NonNull String detail) {
            return new Result(true, enableAttempted, true, detail);
        }

        @NonNull
        private static Result disconnected(boolean enableAttempted,
                                           boolean loopbackReady,
                                           @NonNull String detail) {
            return new Result(false, enableAttempted, loopbackReady, detail);
        }
    }

    interface Connector {
        boolean connect();
    }

    interface SocketProbe {
        boolean isReachable();
    }

    interface Enabler {
        boolean enable();
    }

    interface Sleeper {
        void sleep(long durationMs);
    }
}

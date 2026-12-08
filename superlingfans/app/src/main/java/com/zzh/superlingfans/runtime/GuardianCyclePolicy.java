package com.zzh.superlingfans.runtime;

/** 守护巡检的退避和继续条件，不依赖 Android 运行时，便于覆盖关键时序。 */
public final class GuardianCyclePolicy {
    public static final long HEALTH_CHECK_INTERVAL_MILLIS = 60_000L;
    private static final long[] RETRY_DELAYS_MILLIS = {
            0L, 5_000L, 15_000L, 30_000L, 60_000L
    };

    public enum Action {
        HEALTH_CHECK_ONLY,
        RETRY_CONNECTION,
        COLLECT_HEALTH_SNAPSHOT
    }

    public static final class Decision {
        public final Action action;
        public final long delayMillis;

        private Decision(Action action, long delayMillis) {
            this.action = action;
            this.delayMillis = delayMillis;
        }
    }

    private int consecutiveConnectionFailures;

    public Decision afterCheck(boolean hasEnabledFeatures, boolean connected) {
        if (!hasEnabledFeatures) {
            consecutiveConnectionFailures = 0;
            return new Decision(Action.HEALTH_CHECK_ONLY, HEALTH_CHECK_INTERVAL_MILLIS);
        }
        if (connected) {
            consecutiveConnectionFailures = 0;
            return new Decision(Action.COLLECT_HEALTH_SNAPSHOT,
                    HEALTH_CHECK_INTERVAL_MILLIS);
        }
        consecutiveConnectionFailures++;
        return new Decision(Action.RETRY_CONNECTION,
                delayForAttempt(consecutiveConnectionFailures));
    }

    public int consecutiveConnectionFailures() {
        return consecutiveConnectionFailures;
    }

    public void reset() {
        consecutiveConnectionFailures = 0;
    }

    public static long delayForAttempt(int attemptIndex) {
        int safeIndex = Math.max(0, attemptIndex);
        return RETRY_DELAYS_MILLIS[Math.min(safeIndex, RETRY_DELAYS_MILLIS.length - 1)];
    }
}

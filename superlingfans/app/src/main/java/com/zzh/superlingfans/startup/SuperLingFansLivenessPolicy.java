package com.zzh.superlingfans.startup;

/** 保活心跳与恢复链时序的单一来源，避免各组件使用不一致的超时判断。 */
public final class SuperLingFansLivenessPolicy {
    public static final long HEARTBEAT_INTERVAL_MILLIS = 5_000L;
    public static final long HEARTBEAT_TIMEOUT_MILLIS = 15_000L;
    public static final long RECOVERY_ALARM_DELAY_MILLIS = 20_000L;
    public static final long RECOVERY_JOB_MIN_LATENCY_MILLIS = 15_000L;
    public static final long RECOVERY_JOB_DEADLINE_MILLIS = 30_000L;
    public static final long RECOVERY_WAKE_LOCK_TIMEOUT_MILLIS = 10_000L;

    private SuperLingFansLivenessPolicy() {
    }

    public static boolean isHeartbeatExpired(long nowMillis, long lastHeartbeatMillis) {
        return lastHeartbeatMillis <= 0L
                || nowMillis - lastHeartbeatMillis >= HEARTBEAT_TIMEOUT_MILLIS;
    }

    /** Job 与 Alarm 共用同一恢复门槛，预期关机期间不启动前台服务。 */
    public static boolean shouldAttemptRecovery(boolean expectedShutdown,
                                                long nowMillis,
                                                long lastHeartbeatMillis) {
        return !expectedShutdown && isHeartbeatExpired(nowMillis, lastHeartbeatMillis);
    }

    /** 固定 Job ID 已有待执行任务时不重复提交。 */
    public static boolean shouldSubmitRecoveryJob(boolean hasPendingJob) {
        return !hasPendingJob;
    }
}

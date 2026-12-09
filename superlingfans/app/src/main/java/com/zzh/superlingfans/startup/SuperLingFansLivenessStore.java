package com.zzh.superlingfans.startup;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;

/**
 * 只保存保活所需的非敏感设备保护字段。
 *
 * <p>该类不读取普通用户存储、AndroidKeyStore 或任何插件配置，因此可在 Direct Boot 阶段使用。</p>
 */
public final class SuperLingFansLivenessStore {
    private static final String PREFS = "superlingfans_liveness_device";
    private static final String KEY_STARTUP_GENERATION = "startup_generation";
    private static final String KEY_SERVICE_STARTED_AT = "service_started_at";
    private static final String KEY_LAST_HEARTBEAT = "last_heartbeat";
    private static final String KEY_LAST_RECOVERY_REASON = "last_recovery_reason";
    private static final String KEY_LAST_RECOVERY_SUCCESS = "last_recovery_success";
    private static final String KEY_EXPECTED_SHUTDOWN = "expected_shutdown";
    private static final String KEY_LAST_RECOVERY_FAILURE = "last_recovery_failure";
    private static final String KEY_BOOT_GATE_HANDLED_TOKEN = "boot_gate_handled_token";
    private static final String KEY_BOOT_GATE_ABORTED_TOKEN = "boot_gate_aborted_token";
    private static final int MAX_REASON_LENGTH = 240;

    private final SharedPreferences preferences;
    private final Object lock = new Object();

    public SuperLingFansLivenessStore(@NonNull Context context) {
        Context deviceContext = context.getApplicationContext()
                .createDeviceProtectedStorageContext();
        preferences = deviceContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    @NonNull
    public Snapshot read() {
        synchronized (lock) {
            return readLocked();
        }
    }

    /** 在前台服务已完成创建的最早阶段记录新的服务启动代次。 */
    public long beginServiceStart(@NonNull String reason) {
        synchronized (lock) {
            long generation = preferences.getLong(KEY_STARTUP_GENERATION, 0L) + 1L;
            long now = System.currentTimeMillis();
            preferences.edit()
                    .putLong(KEY_STARTUP_GENERATION, generation)
                    .putLong(KEY_SERVICE_STARTED_AT, now)
                    .putLong(KEY_LAST_HEARTBEAT, now)
                    .putString(KEY_LAST_RECOVERY_REASON, safeReason(reason))
                    .putBoolean(KEY_EXPECTED_SHUTDOWN, false)
                    .commit();
            return generation;
        }
    }

    /** 前台服务已接受本次启动请求，记录为应用存活恢复成功。 */
    public void recordRecoverySuccess(@NonNull String reason) {
        synchronized (lock) {
            long now = System.currentTimeMillis();
            preferences.edit()
                    .putLong(KEY_LAST_HEARTBEAT, now)
                    .putString(KEY_LAST_RECOVERY_REASON, safeReason(reason))
                    .putLong(KEY_LAST_RECOVERY_SUCCESS, now)
                    .putBoolean(KEY_EXPECTED_SHUTDOWN, false)
                    .remove(KEY_LAST_RECOVERY_FAILURE)
                    .commit();
        }
    }

    /** 心跳只更新设备保护字段，不创建运行时或触碰敏感数据。 */
    public void recordHeartbeat() {
        preferences.edit().putLong(KEY_LAST_HEARTBEAT, System.currentTimeMillis()).apply();
    }

    public void recordRecoveryReason(@NonNull String reason) {
        synchronized (lock) {
            preferences.edit().putString(KEY_LAST_RECOVERY_REASON, safeReason(reason)).apply();
        }
    }

    public void recordRecoveryFailure(@NonNull String reason) {
        synchronized (lock) {
            preferences.edit()
                    .putString(KEY_LAST_RECOVERY_FAILURE, safeReason(reason))
                    .apply();
        }
    }

    public void markExpectedShutdown(@NonNull String reason) {
        synchronized (lock) {
            preferences.edit()
                    .putBoolean(KEY_EXPECTED_SHUTDOWN, true)
                    .putString(KEY_LAST_RECOVERY_REASON, safeReason(reason))
                    .apply();
        }
    }

    public void clearExpectedShutdown(@NonNull String reason) {
        synchronized (lock) {
            preferences.edit()
                    .putBoolean(KEY_EXPECTED_SHUTDOWN, false)
                    .putString(KEY_LAST_RECOVERY_REASON, safeReason(reason))
                    .apply();
        }
    }

    public boolean isHeartbeatExpired(long nowMillis) {
        return SuperLingFansLivenessPolicy.isHeartbeatExpired(
                nowMillis, read().lastHeartbeatMillis);
    }

    /** 记录本次开机已放行（倒计时结束或用户手动打开应用），同时解除本次开机中止标记。 */
    public void markBootGateHandled(@NonNull String bootToken) {
        synchronized (lock) {
            preferences.edit()
                    .putString(KEY_BOOT_GATE_HANDLED_TOKEN, safeToken(bootToken))
                    .remove(KEY_BOOT_GATE_ABORTED_TOKEN)
                    .commit();
        }
    }

    /** 记录本次开机已被用户点击“强制关闭”中止加载，仅对当前 bootToken 生效。 */
    public void markBootGateAborted(@NonNull String bootToken) {
        synchronized (lock) {
            preferences.edit()
                    .putString(KEY_BOOT_GATE_ABORTED_TOKEN, safeToken(bootToken))
                    .remove(KEY_BOOT_GATE_HANDLED_TOKEN)
                    .commit();
        }
    }

    public boolean isBootGateAborted(@NonNull String bootToken) {
        return SuperLingFansBootGatePolicy.isAbortedForBoot(
                bootToken, read().bootGateAbortedToken);
    }

    @NonNull
    private Snapshot readLocked() {
        return new Snapshot(
                preferences.getLong(KEY_STARTUP_GENERATION, 0L),
                preferences.getLong(KEY_SERVICE_STARTED_AT, 0L),
                preferences.getLong(KEY_LAST_HEARTBEAT, 0L),
                preferences.getString(KEY_LAST_RECOVERY_REASON, ""),
                preferences.getLong(KEY_LAST_RECOVERY_SUCCESS, 0L),
                preferences.getBoolean(KEY_EXPECTED_SHUTDOWN, false),
                preferences.getString(KEY_LAST_RECOVERY_FAILURE, ""),
                safeToken(preferences.getString(KEY_BOOT_GATE_HANDLED_TOKEN, "")),
                safeToken(preferences.getString(KEY_BOOT_GATE_ABORTED_TOKEN, "")));
    }

    @NonNull
    private static String safeToken(String token) {
        if (token == null) {
            return "";
        }
        String trimmed = token.trim();
        return trimmed.length() <= MAX_REASON_LENGTH
                ? trimmed : trimmed.substring(0, MAX_REASON_LENGTH);
    }

    @NonNull
    private static String safeReason(String reason) {
        if (reason == null) {
            return "未说明";
        }
        String trimmed = reason.trim();
        if (trimmed.isEmpty()) {
            return "未说明";
        }
        return trimmed.length() <= MAX_REASON_LENGTH
                ? trimmed : trimmed.substring(0, MAX_REASON_LENGTH);
    }

    public static final class Snapshot {
        public final long startupGeneration;
        public final long serviceStartedAtMillis;
        public final long lastHeartbeatMillis;
        @NonNull
        public final String lastRecoveryReason;
        public final long lastRecoverySuccessMillis;
        public final boolean expectedShutdown;
        @NonNull
        public final String lastRecoveryFailure;
        @NonNull
        public final String bootGateHandledToken;
        @NonNull
        public final String bootGateAbortedToken;

        private Snapshot(long startupGeneration,
                         long serviceStartedAtMillis,
                         long lastHeartbeatMillis,
                         @NonNull String lastRecoveryReason,
                         long lastRecoverySuccessMillis,
                         boolean expectedShutdown,
                         @NonNull String lastRecoveryFailure,
                         @NonNull String bootGateHandledToken,
                         @NonNull String bootGateAbortedToken) {
            this.startupGeneration = startupGeneration;
            this.serviceStartedAtMillis = serviceStartedAtMillis;
            this.lastHeartbeatMillis = lastHeartbeatMillis;
            this.lastRecoveryReason = lastRecoveryReason;
            this.lastRecoverySuccessMillis = lastRecoverySuccessMillis;
            this.expectedShutdown = expectedShutdown;
            this.lastRecoveryFailure = lastRecoveryFailure;
            this.bootGateHandledToken = bootGateHandledToken;
            this.bootGateAbortedToken = bootGateAbortedToken;
        }
    }
}

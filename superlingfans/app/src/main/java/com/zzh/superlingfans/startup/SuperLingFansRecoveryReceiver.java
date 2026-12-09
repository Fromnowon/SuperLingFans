package com.zzh.superlingfans.startup;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.PowerManager;
import android.util.Log;

import androidx.annotation.NonNull;
import com.zzh.superlingfans.disclaimer.DisclaimerGate;

/** AlarmManager 兜底恢复接收器，使用一次性短 Wake Lock 完成前台服务启动交接。 */
public final class SuperLingFansRecoveryReceiver extends BroadcastReceiver {
    private static final String TAG = "SuperLingFansRecoveryAlarm";

    @Override
    public void onReceive(@NonNull Context context, Intent intent) {
        Context appContext = context.getApplicationContext();
        if (!DisclaimerGate.isAllowed(appContext, "recovery_alarm")) return;
        String reason = intent == null ? "Alarm" : intent.getStringExtra(
                SuperLingFansLivenessScheduler.EXTRA_RECOVERY_REASON);
        if (reason == null || reason.trim().isEmpty()) {
            reason = "Alarm";
        }
        PowerManager.WakeLock wakeLock = acquireWakeLock(appContext);
        try {
            SuperLingFansLivenessStore store = new SuperLingFansLivenessStore(appContext);
            if (store.isBootGateAborted(BootSessionIdentifier.current(appContext))) {
                Log.i(TAG, "本次开机已被用户强制关闭，取消恢复 Alarm");
                SuperLingFansLivenessScheduler.cancelRecoveryChains(appContext);
                return;
            }
            SuperLingFansLivenessStore.Snapshot snapshot = store.read();
            boolean stale = SuperLingFansLivenessPolicy.shouldAttemptRecovery(
                    snapshot.expectedShutdown,
                    System.currentTimeMillis(), snapshot.lastHeartbeatMillis);
            if (stale) {
                store.recordRecoveryReason("Alarm：" + reason);
                if (!SuperLingFansGuardianService.start(appContext,
                        SuperLingFansGuardianService.REASON_ALARM_RECOVERY)) {
                    store.recordRecoveryFailure("Alarm 启动前台守护失败");
                    SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(appContext,
                            "Alarm 启动失败");
                }
            }
            SuperLingFansLivenessScheduler.ensureRecoveryJob(appContext, "Alarm 已检查");
        } catch (RuntimeException error) {
            Log.w(TAG, "执行恢复 Alarm 失败", error);
            new SuperLingFansLivenessStore(appContext).recordRecoveryFailure(
                    "Alarm 异常：" + error.getClass().getSimpleName());
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(appContext, "Alarm 异常");
        } finally {
            releaseWakeLock(wakeLock);
        }
    }

    private static PowerManager.WakeLock acquireWakeLock(@NonNull Context context) {
        PowerManager powerManager = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        if (powerManager == null) {
            return null;
        }
        try {
            PowerManager.WakeLock wakeLock = powerManager.newWakeLock(
                    PowerManager.PARTIAL_WAKE_LOCK, "SuperLingFans:recovery");
            wakeLock.setReferenceCounted(false);
            wakeLock.acquire(SuperLingFansLivenessPolicy.RECOVERY_WAKE_LOCK_TIMEOUT_MILLIS);
            return wakeLock;
        } catch (RuntimeException error) {
            Log.w(TAG, "获取恢复 Wake Lock 失败", error);
            return null;
        }
    }

    private static void releaseWakeLock(PowerManager.WakeLock wakeLock) {
        if (wakeLock != null && wakeLock.isHeld()) {
            wakeLock.release();
        }
    }
}

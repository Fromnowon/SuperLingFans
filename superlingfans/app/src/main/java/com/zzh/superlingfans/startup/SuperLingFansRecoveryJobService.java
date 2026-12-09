package com.zzh.superlingfans.startup;

import android.app.job.JobParameters;
import android.app.job.JobService;
import android.os.PersistableBundle;
import android.util.Log;

import androidx.annotation.NonNull;
import com.zzh.superlingfans.disclaimer.DisclaimerGate;

/** 持久化的一次性恢复 Job；只在存活心跳过期时启动前台守护。 */
public final class SuperLingFansRecoveryJobService extends JobService {
    private static final String TAG = "SuperLingFansRecoveryJob";

    @Override
    public boolean onStartJob(@NonNull JobParameters params) {
        if (!DisclaimerGate.isAllowed(this, "recovery_job")) {
            jobFinished(params, false);
            return false;
        }
        String reason = reasonFrom(params.getExtras());
        SuperLingFansLivenessStore store = new SuperLingFansLivenessStore(this);
        boolean abortedForBoot = store.isBootGateAborted(BootSessionIdentifier.current(this));
        if (abortedForBoot) {
            Log.i(TAG, "本次开机已被用户强制关闭，取消恢复 Job");
            SuperLingFansLivenessScheduler.cancelRecoveryChains(this);
            jobFinished(params, false);
            return false;
        }
        try {
            SuperLingFansLivenessStore.Snapshot snapshot = store.read();
            if (SuperLingFansLivenessPolicy.shouldAttemptRecovery(
                    snapshot.expectedShutdown,
                    System.currentTimeMillis(), snapshot.lastHeartbeatMillis)) {
                store.recordRecoveryReason("Job：" + reason);
                if (!SuperLingFansGuardianService.start(getApplicationContext(),
                        SuperLingFansGuardianService.REASON_JOB_RECOVERY)) {
                    store.recordRecoveryFailure("Job 启动前台守护失败");
                    SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "Job 启动失败");
                }
            }
        } catch (RuntimeException error) {
            Log.w(TAG, "执行恢复 Job 失败", error);
            store.recordRecoveryFailure("Job 异常：" + error.getClass().getSimpleName());
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "Job 异常");
        } finally {
            if (!store.isBootGateAborted(BootSessionIdentifier.current(this))) {
                SuperLingFansLivenessScheduler.rescheduleRecoveryJob(this, "Job 执行完成");
            }
            jobFinished(params, false);
        }
        return false;
    }

    @Override
    public boolean onStopJob(@NonNull JobParameters params) {
        SuperLingFansLivenessStore store = new SuperLingFansLivenessStore(this);
        if (!store.isBootGateAborted(BootSessionIdentifier.current(this))) {
            SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "Job 被系统中止");
        }
        return false;
    }

    @NonNull
    private static String reasonFrom(PersistableBundle extras) {
        if (extras == null) {
            return "未说明";
        }
        String reason = extras.getString(SuperLingFansLivenessScheduler.EXTRA_RECOVERY_REASON);
        return reason == null || reason.trim().isEmpty() ? "未说明" : reason;
    }
}

package com.zzh.superlingfans.startup;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.PersistableBundle;
import android.os.SystemClock;
import android.util.Log;

import androidx.annotation.NonNull;

/** APK 内部的 JobScheduler 主链与 AlarmManager 兜底链。 */
public final class SuperLingFansLivenessScheduler {
    public static final int RECOVERY_JOB_ID = 2402;
    private static final int RECOVERY_ALARM_REQUEST_CODE = 2403;
    static final String EXTRA_RECOVERY_REASON =
            "com.zzh.superlingfans.extra.RECOVERY_REASON";
    private static final String TAG = "SuperLingFansLiveness";

    private SuperLingFansLivenessScheduler() {
    }

    /** 启动、解锁、更新等生命周期广播统一调用，重复请求不会堆积 Job。 */
    public static void registerRecoveryChains(@NonNull Context context,
                                               @NonNull String reason) {
        Context appContext = context.getApplicationContext();
        ensureRecoveryJob(appContext, reason);
        scheduleRecoveryAlarm(appContext, reason);
    }

    /** 用户在开机倒计时阶段选择强制关闭时，取消全部后台恢复链避免再次拉起。 */
    public static void cancelRecoveryChains(@NonNull Context context) {
        Context appContext = context.getApplicationContext();
        JobScheduler jobScheduler = (JobScheduler) appContext.getSystemService(
                Context.JOB_SCHEDULER_SERVICE);
        if (jobScheduler != null) {
            try {
                jobScheduler.cancel(RECOVERY_JOB_ID);
            } catch (RuntimeException error) {
                Log.w(TAG, "取消恢复 Job 失败", error);
            }
        }
        AlarmManager alarmManager = (AlarmManager) appContext.getSystemService(
                Context.ALARM_SERVICE);
        try {
            Intent intent = new Intent(appContext, SuperLingFansRecoveryReceiver.class);
            PendingIntent pendingIntent = PendingIntent.getBroadcast(
                    appContext, RECOVERY_ALARM_REQUEST_CODE, intent,
                    PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
            if (pendingIntent != null) {
                if (alarmManager != null) {
                    alarmManager.cancel(pendingIntent);
                }
                pendingIntent.cancel();
            }
        } catch (RuntimeException error) {
            Log.w(TAG, "取消恢复 Alarm 失败", error);
        }
    }

    /** 服务启动、任务移除和服务销毁时使用的一次性 Alarm。 */
    public static boolean scheduleRecoveryAlarm(@NonNull Context context,
                                                @NonNull String reason) {
        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        PendingIntent pendingIntent = recoveryPendingIntent(context, reason);
        if (alarmManager == null || pendingIntent == null) {
            return false;
        }
        long triggerAt = SystemClock.elapsedRealtime()
                + SuperLingFansLivenessPolicy.RECOVERY_ALARM_DELAY_MILLIS;
        try {
            alarmManager.setAndAllowWhileIdle(
                    AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pendingIntent);
            return true;
        } catch (RuntimeException error) {
            Log.w(TAG, "安排恢复 Alarm 失败", error);
            return false;
        }
    }

    /** 进程启动链调用；已有同 ID Job 时保持原调度，避免重复排队。 */
    public static boolean ensureRecoveryJob(@NonNull Context context,
                                            @NonNull String reason) {
        JobScheduler jobScheduler = (JobScheduler) context.getSystemService(
                Context.JOB_SCHEDULER_SERVICE);
        if (jobScheduler == null) {
            return false;
        }
        try {
            if (!SuperLingFansLivenessPolicy.shouldSubmitRecoveryJob(
                    jobScheduler.getPendingJob(RECOVERY_JOB_ID) != null)) {
                return true;
            }
            return submitRecoveryJob(jobScheduler, context, reason);
        } catch (RuntimeException error) {
            Log.w(TAG, "注册恢复 Job 失败", error);
            return false;
        }
    }

    /** Job 执行完毕后重新安排下一次，保证 Job 链不会在第一次执行后消失。 */
    public static boolean rescheduleRecoveryJob(@NonNull Context context,
                                                @NonNull String reason) {
        JobScheduler jobScheduler = (JobScheduler) context.getSystemService(
                Context.JOB_SCHEDULER_SERVICE);
        if (jobScheduler == null) {
            return false;
        }
        try {
            // 同一 Job ID 的新计划会替换旧计划，避免在 JobService 回调内 cancel 自身引发重入。
            return submitRecoveryJob(jobScheduler, context, reason);
        } catch (RuntimeException error) {
            Log.w(TAG, "重新安排恢复 Job 失败", error);
            return false;
        }
    }

    @NonNull
    private static PendingIntent recoveryPendingIntent(@NonNull Context context,
                                                       @NonNull String reason) {
        Intent intent = new Intent(context, SuperLingFansRecoveryReceiver.class);
        intent.putExtra(EXTRA_RECOVERY_REASON, reason);
        return PendingIntent.getBroadcast(context, RECOVERY_ALARM_REQUEST_CODE, intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static boolean submitRecoveryJob(@NonNull JobScheduler jobScheduler,
                                             @NonNull Context context,
                                             @NonNull String reason) {
        PersistableBundle extras = new PersistableBundle();
        extras.putString(EXTRA_RECOVERY_REASON, reason);
        JobInfo job = new JobInfo.Builder(RECOVERY_JOB_ID,
                new ComponentName(context, SuperLingFansRecoveryJobService.class))
                .setPersisted(true)
                .setMinimumLatency(SuperLingFansLivenessPolicy.RECOVERY_JOB_MIN_LATENCY_MILLIS)
                .setOverrideDeadline(SuperLingFansLivenessPolicy.RECOVERY_JOB_DEADLINE_MILLIS)
                .setExtras(extras)
                .build();
        return jobScheduler.schedule(job) == JobScheduler.RESULT_SUCCESS;
    }
}

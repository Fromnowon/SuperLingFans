package com.zzh.superlingfans.startup;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.graphics.drawable.Icon;
import android.os.IBinder;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.UserManager;
import android.util.Log;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.MainActivity;
import com.zzh.superlingfans.R;
import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;
import com.zzh.superlingfans.runtime.SuperLingFansRuntime;
import com.zzh.superlingfans.disclaimer.DisclaimerGate;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** 独立应用存活前台守护；插件巡检失败不影响守护服务继续运行。 */
public final class SuperLingFansGuardianService extends Service
        implements SuperLingFansRuntime.StateListener, SuperLingFansRuntime.GuardianCycleListener {
    public static final String ACTION_ABORT_BOOT_LOAD =
            "com.zzh.superlingfans.action.ABORT_BOOT_LOAD";
    public static final String EXTRA_REASON = "com.zzh.superlingfans.extra.GUARDIAN_REASON";
    public static final String REASON_PROVIDER_REFRESH = "provider_refresh";
    public static final String REASON_FEATURE_CHANGE = "feature_change";
    public static final String REASON_ACTIVITY_OPEN = "activity_open";
    public static final String REASON_SERVICE_RESTART = "service_restart";
    public static final String REASON_DIRECT_BOOT = "direct_boot";
    public static final String REASON_JOB_RECOVERY = "job_recovery";
    public static final String REASON_ALARM_RECOVERY = "alarm_recovery";
    public static final String REASON_HOOK_TEST_GATE_RESUMED = "hook_test_gate_resumed";
    public static final String REASON_BOOT_COUNTDOWN_COMPLETED = "boot_countdown_completed";

    private static final String TAG = "SuperLingFansGuardian";
    private static final String CHANNEL_ID = "superlingfans_guardian";
    private static final int NOTIFICATION_ID = 2401;
    private static final int ABORT_ACTION_REQUEST_CODE = 2405;

    @Nullable
    private volatile SuperLingFansRuntime runtime;
    @Nullable
    private SuperLingFansLivenessStore livenessStore;
    @Nullable
    private BootCountdownOverlayController bootCountdownController;
    private final Object runtimeLock = new Object();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final ExecutorService runtimeInitializer = Executors.newSingleThreadExecutor(runnable -> {
        Thread thread = new Thread(runnable, "superlingfans-runtime-init");
        thread.setDaemon(true);
        return thread;
    });
    private boolean runtimeAttached;
    private boolean runtimeInitializationScheduled;
    private boolean recoverySignalReceiverRegistered;
    private volatile boolean destroyed;
    private volatile boolean bootCountdownActive;
    private volatile boolean waitingForBootUiReady;
    private volatile boolean suppressedByBootAbort;
    private long bootUiWaitStartedAtMillis;
    @NonNull
    private String pendingBootCountdownToken = "";
    @NonNull
    private String pendingBootCountdownReason = REASON_SERVICE_RESTART;
    @NonNull
    private String pendingRuntimeReason = REASON_SERVICE_RESTART;
    private final Runnable bootUiReadyPollRunnable = new Runnable() {
        @Override
        public void run() {
            if (destroyed || suppressedByBootAbort || !waitingForBootUiReady) {
                return;
            }
            long elapsed = SystemClock.elapsedRealtime() - bootUiWaitStartedAtMillis;
            if (isBootUiReady(pendingBootCountdownReason)
                    || elapsed >= SuperLingFansBootGatePolicy.BOOT_UI_READY_MAX_WAIT_MILLIS) {
                waitingForBootUiReady = false;
                startCountdownOverlayNow(pendingBootCountdownToken, pendingBootCountdownReason);
                return;
            }
            mainHandler.postDelayed(this,
                    SuperLingFansBootGatePolicy.BOOT_UI_READY_POLL_INTERVAL_MILLIS);
        }
    };
    private final Runnable heartbeatRunnable = new Runnable() {
        @Override
        public void run() {
            if (destroyed) {
                return;
            }
            SuperLingFansLivenessStore store = livenessStore;
            if (store != null) {
                store.recordHeartbeat();
            }
            mainHandler.postDelayed(this,
                    SuperLingFansLivenessPolicy.HEARTBEAT_INTERVAL_MILLIS);
        }
    };
    private final BroadcastReceiver recoverySignalReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            if (destroyed || suppressedByBootAbort) {
                return;
            }
            if (bootCountdownActive || waitingForBootUiReady) {
                return;
            }
            String action = intent == null ? "unknown" : intent.getAction();
            String reason = "动态恢复信号：" + (action == null ? "unknown" : action);
            SuperLingFansLivenessStore store = livenessStore;
            if (store != null) {
                if (store.isBootGateAborted(BootSessionIdentifier.current(getApplicationContext()))) {
                    return;
                }
                store.recordRecoveryReason(reason);
            }
            SuperLingFansLivenessScheduler.ensureRecoveryJob(
                    getApplicationContext(), reason);
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(
                    getApplicationContext(), reason);
            if (isUserUnlocked()) {
                scheduleRuntimeInitialization(reason);
            }
        }
    };

    public static boolean start(@NonNull Context context, @NonNull String reason) {
        if (!DisclaimerGate.isAllowed(context, reason)) return false;
        Intent intent = new Intent(context, SuperLingFansGuardianService.class);
        intent.putExtra(EXTRA_REASON, reason);
        try {
            context.startForegroundService(intent);
            return true;
        } catch (Exception error) {
            Log.w(TAG, "启动守护服务失败: " + reason, error);
            SuperLingFansLivenessScheduler.ensureRecoveryJob(context, "前台服务启动失败");
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(context, "前台服务启动失败");
            return false;
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        if (!DisclaimerGate.isAllowed(this, "service_create")) {
            stopSelf();
            return;
        }
        livenessStore = new SuperLingFansLivenessStore(getApplicationContext());
        bootCountdownController = new BootCountdownOverlayController(getApplicationContext());
        livenessStore.beginServiceStart(REASON_SERVICE_RESTART);
        try {
            createNotificationChannel();
            startForeground(NOTIFICATION_ID, buildNotification(
                    getString(R.string.super_lingfans_notification_waiting)));
            registerRecoverySignalReceiver();
            mainHandler.post(heartbeatRunnable);
        } catch (RuntimeException error) {
            livenessStore.recordRecoveryFailure("前台服务初始化异常："
                    + error.getClass().getSimpleName());
            SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "服务初始化异常");
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "服务初始化异常");
            throw error;
        }
    }

    @Override
    public int onStartCommand(@Nullable Intent intent, int flags, int startId) {
        if (!DisclaimerGate.isAllowed(this, "service_start")) {
            stopSelf(startId);
            return START_NOT_STICKY;
        }
        if (intent != null && ACTION_ABORT_BOOT_LOAD.equals(intent.getAction())) {
            abortBootLoadAndStop(startId);
            return START_NOT_STICKY;
        }
        String reason = intent == null ? REASON_SERVICE_RESTART
                : intent.getStringExtra(EXTRA_REASON);
        String safeReason = reason == null ? REASON_SERVICE_RESTART : reason;
        SuperLingFansLivenessStore store = ensureLivenessStore();
        if (!isUserUnlocked()) {
            Log.i(TAG, "用户尚未解锁，跳过本轮后台检查");
            if (!store.isBootGateAborted(BootSessionIdentifier.current(this))) {
                store.recordRecoverySuccess(safeReason);
                store.recordRecoveryReason(safeReason);
                SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "服务收到启动请求");
                SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "服务收到启动请求");
            }
            return START_STICKY;
        }

        String currentBootToken = BootSessionIdentifier.current(this);
        SuperLingFansLivenessStore.Snapshot snapshot = store.read();
        SuperLingFansBootGatePolicy.Decision decision = SuperLingFansBootGatePolicy.resolve(
                safeReason,
                currentBootToken,
                snapshot.bootGateHandledToken,
                snapshot.bootGateAbortedToken);

        if (decision == SuperLingFansBootGatePolicy.Decision.ABORTED_FOR_THIS_BOOT) {
            Log.i(TAG, "本次开机已被用户强制关闭，停止守护服务: " + safeReason);
            suppressedByBootAbort = true;
            bootCountdownActive = false;
            SuperLingFansLivenessScheduler.cancelRecoveryChains(this);
            stopSelf(startId);
            return START_NOT_STICKY;
        }

        suppressedByBootAbort = false;
        store.recordRecoverySuccess(safeReason);
        store.recordRecoveryReason(safeReason);
        SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "服务收到启动请求");
        SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "服务收到启动请求");

        if (decision == SuperLingFansBootGatePolicy.Decision.SHOW_COUNTDOWN) {
            startOrKeepBootCountdown(currentBootToken, safeReason);
            return START_STICKY;
        }

        if (SuperLingFansBootGatePolicy.isManualOverrideReason(safeReason)) {
            store.markBootGateHandled(currentBootToken);
            cancelActiveBootCountdown();
        }
        scheduleRuntimeInitialization(safeReason);
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        destroyed = true;
        bootCountdownActive = false;
        waitingForBootUiReady = false;
        mainHandler.removeCallbacks(bootUiReadyPollRunnable);
        mainHandler.removeCallbacks(heartbeatRunnable);
        unregisterRecoverySignalReceiver();
        if (bootCountdownController != null) {
            bootCountdownController.dismiss();
        }
        SuperLingFansRuntime current;
        synchronized (runtimeLock) {
            current = runtime;
            if (runtimeAttached && current != null) {
                current.removeStateListener(this);
                current.removeGuardianCycleListener(this);
                current.stopGuardianWork();
            }
            runtimeAttached = false;
        }
        if (current != null) {
            current.recordSystemLog(PluginDiagnosticLogStore.Level.NORMAL,
                    "守护", "后台守护已结束");
        }
        runtimeInitializer.shutdownNow();
        SuperLingFansLivenessStore store = livenessStore;
        boolean abortedForBoot = suppressedByBootAbort
                || (store != null && store.isBootGateAborted(BootSessionIdentifier.current(this)));
        if (abortedForBoot) {
            SuperLingFansLivenessScheduler.cancelRecoveryChains(this);
        } else {
            if (store != null) {
                if (!store.read().expectedShutdown) {
                    store.recordRecoveryFailure("前台守护服务被销毁");
                }
            }
            SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "服务销毁");
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "服务销毁");
        }
        stopForeground(true);
        super.onDestroy();
    }

    @Override
    public void onTaskRemoved(@Nullable Intent rootIntent) {
        SuperLingFansLivenessStore store = livenessStore;
        if (suppressedByBootAbort
                || (store != null && store.isBootGateAborted(BootSessionIdentifier.current(this)))) {
            super.onTaskRemoved(rootIntent);
            return;
        }
        if (store != null) {
            store.recordRecoveryReason("最近任务移除");
        }
        SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "最近任务移除");
        SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "最近任务移除");
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onTrimMemory(int level) {
        if (level >= TRIM_MEMORY_BACKGROUND) {
            SuperLingFansLivenessStore store = livenessStore;
            if (suppressedByBootAbort
                    || (store != null && store.isBootGateAborted(BootSessionIdentifier.current(this)))) {
                super.onTrimMemory(level);
                return;
            }
            if (store != null) {
                store.recordRecoveryReason("内存回收提示：" + level);
            }
            SuperLingFansLivenessScheduler.ensureRecoveryJob(this, "内存回收提示");
            SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(this, "内存回收提示");
        }
        super.onTrimMemory(level);
    }

    @Override
    public void onRuntimeStateChanged(@NonNull SuperLingFansRuntime.RuntimeSnapshot snapshot) {
        if (!destroyed) {
            updateNotification(notificationText(snapshot));
        }
    }

    @Override
    public void onGuardianCycleFinished() {
        SuperLingFansLivenessStore store = livenessStore;
        if (store != null) {
            store.recordHeartbeat();
        }
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void scheduleRuntimeInitialization(@NonNull String reason) {
        synchronized (runtimeLock) {
            pendingRuntimeReason = reason;
            if (runtimeInitializationScheduled || destroyed) {
                return;
            }
            runtimeInitializationScheduled = true;
        }
        try {
            runtimeInitializer.execute(() -> {
                boolean retry = false;
                try {
                    if (destroyed || !isUserUnlocked()) {
                        return;
                    }
                    SuperLingFansRuntime current = SuperLingFansRuntime.getInstance(
                            getApplicationContext());
                    String requestedReason;
                    synchronized (runtimeLock) {
                        if (destroyed) {
                            return;
                        }
                        runtime = current;
                        if (!runtimeAttached) {
                            current.addStateListener(this);
                            current.addGuardianCycleListener(this);
                            runtimeAttached = true;
                        }
                        requestedReason = pendingRuntimeReason;
                    }
                    current.recordSystemLog(PluginDiagnosticLogStore.Level.NORMAL, "巡检",
                            "开始后台检查（来源：" + readableReason(requestedReason) + "）");
                    current.requestGuardianCheck(requestedReason);
                } catch (Exception error) {
                    Log.w(TAG, "异步初始化运行时失败", error);
                    SuperLingFansLivenessStore store = livenessStore;
                    if (store != null) {
                        store.recordRecoveryFailure("运行时初始化异常："
                                + error.getClass().getSimpleName());
                    }
                    retry = true;
                } finally {
                    synchronized (runtimeLock) {
                        runtimeInitializationScheduled = false;
                    }
                    if (retry && !destroyed) {
                        mainHandler.postDelayed(() -> {
                            if (!destroyed && isUserUnlocked()) {
                                scheduleRuntimeInitialization(pendingRuntimeReason);
                            }
                        }, 5_000L);
                    }
                }
            });
        } catch (RuntimeException error) {
            synchronized (runtimeLock) {
                runtimeInitializationScheduled = false;
            }
            Log.w(TAG, "提交运行时初始化失败", error);
            SuperLingFansLivenessStore store = livenessStore;
            if (store != null) {
                store.recordRecoveryFailure("无法安排运行时初始化："
                        + error.getClass().getSimpleName());
            }
        }
    }

    private void registerRecoverySignalReceiver() {
        IntentFilter filter = new IntentFilter();
        filter.addAction(Intent.ACTION_SCREEN_ON);
        filter.addAction(Intent.ACTION_USER_PRESENT);
        filter.addAction(Intent.ACTION_POWER_CONNECTED);
        filter.addAction(Intent.ACTION_POWER_DISCONNECTED);
        filter.addAction(PowerManager.ACTION_DEVICE_IDLE_MODE_CHANGED);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                registerReceiver(recoverySignalReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
            } else {
                registerReceiver(recoverySignalReceiver, filter);
            }
            recoverySignalReceiverRegistered = true;
        } catch (RuntimeException error) {
            Log.w(TAG, "注册动态恢复监听失败", error);
            SuperLingFansLivenessStore store = livenessStore;
            if (store != null) {
                store.recordRecoveryFailure("动态恢复监听注册失败："
                        + error.getClass().getSimpleName());
            }
        }
    }

    private void unregisterRecoverySignalReceiver() {
        if (!recoverySignalReceiverRegistered) {
            return;
        }
        try {
            unregisterReceiver(recoverySignalReceiver);
        } catch (RuntimeException error) {
            Log.w(TAG, "注销动态恢复监听失败", error);
        }
        recoverySignalReceiverRegistered = false;
    }

    private boolean isUserUnlocked() {
        UserManager userManager = (UserManager) getSystemService(Context.USER_SERVICE);
        return userManager == null || userManager.isUserUnlocked();
    }

    @NonNull
    private static String readableReason(@NonNull String reason) {
        if (REASON_PROVIDER_REFRESH.equals(reason)) {
            return "状态刷新";
        }
        if (REASON_FEATURE_CHANGE.equals(reason)) {
            return "功能设置变更";
        }
        if (REASON_ACTIVITY_OPEN.equals(reason)) {
            return "打开管理页面";
        }
        if (REASON_SERVICE_RESTART.equals(reason)) {
            return "后台守护恢复";
        }
        if (REASON_DIRECT_BOOT.equals(reason)) {
            return "系统启动（用户尚未解锁）";
        }
        if (REASON_JOB_RECOVERY.equals(reason)) {
            return "Job 恢复";
        }
        if (REASON_ALARM_RECOVERY.equals(reason)) {
            return "Alarm 恢复";
        }
        if (REASON_HOOK_TEST_GATE_RESUMED.equals(reason)) {
            return "命令行恢复自动注入";
        }
        if (REASON_BOOT_COUNTDOWN_COMPLETED.equals(reason)) {
            return "开机倒计时完成";
        }
        if (SuperLingFansStartupPolicy.ACTION_MY_PACKAGE_REPLACED.equals(reason)) {
            return "应用更新完成";
        }
        if (SuperLingFansStartupPolicy.ACTION_USER_UNLOCKED.equals(reason)) {
            return "用户解锁";
        }
        return "系统启动或唤醒";
    }

    private void createNotificationChannel() {
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager == null) {
            return;
        }
        NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                getString(R.string.super_lingfans_notification_channel),
                NotificationManager.IMPORTANCE_LOW);
        channel.setDescription(getString(R.string.super_lingfans_notification_channel_description));
        channel.setShowBadge(false);
        manager.createNotificationChannel(channel);
    }

    @NonNull
    private Notification buildNotification(@NonNull String text) {
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
        PendingIntent contentIntent = PendingIntent.getActivity(this, 0, launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Builder(this, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_super_lingfans_guardian)
                .setContentTitle(getString(R.string.app_name))
                .setContentText(text)
                .setContentIntent(contentIntent)
                .setOngoing(true)
                .setCategory(Notification.CATEGORY_SERVICE)
                .setShowWhen(false)
                .build();
    }

    private void updateNotification(@NonNull String text) {
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager != null) {
            manager.notify(NOTIFICATION_ID, buildNotification(text));
        }
    }

    @NonNull
    private SuperLingFansLivenessStore ensureLivenessStore() {
        SuperLingFansLivenessStore store = livenessStore;
        if (store == null) {
            store = new SuperLingFansLivenessStore(getApplicationContext());
            livenessStore = store;
        }
        return store;
    }

    private void startOrKeepBootCountdown(@NonNull String bootToken, @NonNull String reason) {
        pendingBootCountdownToken = bootToken;
        pendingBootCountdownReason = reason;
        if (bootCountdownActive) {
            return;
        }
        if (!isBootUiReady(reason)) {
            if (!waitingForBootUiReady) {
                waitingForBootUiReady = true;
                bootUiWaitStartedAtMillis = SystemClock.elapsedRealtime();
                Log.i(TAG, "系统仍在开机引导中，暂缓弹出 5 秒倒计时浮窗: bootToken=" + bootToken
                        + ", reason=" + reason);
                mainHandler.removeCallbacks(bootUiReadyPollRunnable);
                mainHandler.postDelayed(bootUiReadyPollRunnable,
                        SuperLingFansBootGatePolicy.BOOT_UI_READY_POLL_INTERVAL_MILLIS);
            }
            return;
        }
        waitingForBootUiReady = false;
        mainHandler.removeCallbacks(bootUiReadyPollRunnable);
        startCountdownOverlayNow(bootToken, reason);
    }

    private void startCountdownOverlayNow(@NonNull String bootToken, @NonNull String reason) {
        if (destroyed || suppressedByBootAbort) {
            return;
        }
        bootCountdownActive = true;
        Log.i(TAG, "车机重启后进入 5 秒防软砖倒计时: bootToken=" + bootToken + ", reason=" + reason);
        BootCountdownOverlayController controller = bootCountdownController;
        if (controller == null) {
            controller = new BootCountdownOverlayController(getApplicationContext());
            bootCountdownController = controller;
        }
        controller.startIfIdle(new BootCountdownOverlayController.Callbacks() {
            @Override
            public void onTick(int remainingSeconds, boolean overlayVisible) {
                if (!destroyed && !suppressedByBootAbort) {
                    updateCountdownNotification(remainingSeconds);
                }
            }

            @Override
            public void onCountdownCompleted() {
                bootCountdownActive = false;
                if (destroyed || suppressedByBootAbort) {
                    return;
                }
                Log.i(TAG, "开机 5 秒倒计时结束，开始正常加载超级菱粉: bootToken=" + bootToken);
                ensureLivenessStore().markBootGateHandled(bootToken);
                updateNotification(getString(R.string.super_lingfans_notification_waiting));
                scheduleRuntimeInitialization(REASON_BOOT_COUNTDOWN_COMPLETED);
            }

            @Override
            public void onForceCloseRequested() {
                abortBootLoadAndStop(null);
            }
        });
    }

    private void cancelActiveBootCountdown() {
        waitingForBootUiReady = false;
        mainHandler.removeCallbacks(bootUiReadyPollRunnable);
        if (!bootCountdownActive && (bootCountdownController == null || !bootCountdownController.isActive())) {
            return;
        }
        bootCountdownActive = false;
        if (bootCountdownController != null) {
            bootCountdownController.dismiss();
        }
        updateNotification(getString(R.string.super_lingfans_notification_waiting));
    }

    private void abortBootLoadAndStop(@Nullable Integer startId) {
        waitingForBootUiReady = false;
        mainHandler.removeCallbacks(bootUiReadyPollRunnable);
        bootCountdownActive = false;
        suppressedByBootAbort = true;
        if (bootCountdownController != null) {
            bootCountdownController.dismiss();
        }
        String bootToken = BootSessionIdentifier.current(this);
        SuperLingFansLivenessStore store = ensureLivenessStore();
        store.markBootGateAborted(bootToken);
        store.recordRecoveryReason("开机倒计时被用户强制关闭");
        SuperLingFansLivenessScheduler.cancelRecoveryChains(this);
        Log.i(TAG, "用户点击强制关闭，中止本次开机加载并退出守护: bootToken=" + bootToken);
        mainHandler.post(() -> {
            try {
                Toast.makeText(getApplicationContext(),
                        R.string.super_lingfans_boot_countdown_aborted_toast,
                        Toast.LENGTH_SHORT).show();
            } catch (RuntimeException ignored) {
            }
        });
        if (startId != null) {
            stopSelf(startId);
        } else {
            stopSelf();
        }
    }

    private void updateCountdownNotification(int remainingSeconds) {
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager == null) {
            return;
        }
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
        PendingIntent contentIntent = PendingIntent.getActivity(this, 0, launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent abortIntent = new Intent(this, SuperLingFansGuardianService.class);
        abortIntent.setAction(ACTION_ABORT_BOOT_LOAD);
        PendingIntent abortPendingIntent = PendingIntent.getService(this, ABORT_ACTION_REQUEST_CODE,
                abortIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Notification.Action abortAction = new Notification.Action.Builder(
                Icon.createWithResource(this, R.drawable.ic_super_lingfans_guardian),
                getString(R.string.super_lingfans_boot_countdown_force_close),
                abortPendingIntent).build();

        Notification notification = new Notification.Builder(this, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_super_lingfans_guardian)
                .setContentTitle(getString(R.string.super_lingfans_boot_countdown_title))
                .setContentText(getString(R.string.super_lingfans_boot_countdown_notification,
                        Math.max(1, remainingSeconds)))
                .setContentIntent(contentIntent)
                .addAction(abortAction)
                .setOngoing(true)
                .setCategory(Notification.CATEGORY_SERVICE)
                .setShowWhen(false)
                .build();
        manager.notify(NOTIFICATION_ID, notification);
    }

    private static boolean isBootUiReady(@NonNull String reason) {
        String sysBootCompleted = readSystemProperty("sys.boot_completed");
        String bootAnimExit = readSystemProperty("service.bootanim.exit");
        return SuperLingFansBootGatePolicy.isReadyToShowBootCountdown(
                reason, sysBootCompleted, bootAnimExit);
    }

    @NonNull
    private static String readSystemProperty(@NonNull String key) {
        try {
            Class<?> systemProperties = Class.forName("android.os.SystemProperties");
            Object value = systemProperties.getMethod("get", String.class, String.class)
                    .invoke(null, key, "");
            return value instanceof String ? (String) value : "";
        } catch (Exception ignored) {
            return "";
        }
    }

    @NonNull
    private String notificationText(@NonNull SuperLingFansRuntime.RuntimeSnapshot snapshot) {
        if (!"connected".equals(snapshot.connectionState)) {
            return getString(R.string.super_lingfans_notification_waiting);
        }
        if (snapshot.recoveringEnabledFeatures) {
            return getString(R.string.super_lingfans_notification_restoring);
        }
        return getString(R.string.super_lingfans_notification_ready);
    }
}

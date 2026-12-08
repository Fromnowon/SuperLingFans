package com.zzh.superlingfans.floating;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.IBinder;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.MainActivity;
import com.zzh.superlingfans.R;

/** 独立承载悬浮应用窗口；进程异常不得影响主守护或系统界面。 */
public final class FloatingActivityViewHostService extends Service {
    public static final String COMPONENT_NAME =
            "com.zzh.superlingfans/.floating.FloatingActivityViewHostService";
    public static final String PROCESS_NAME = "com.zzh.superlingfans:floating";
    private static final String TAG = "FloatingActivityHost";
    private static final String CHANNEL_ID = "superlingfans_floating_apps";
    private static final int NOTIFICATION_ID = 2402;

    public static boolean start(@NonNull Context context, @NonNull String flattenedComponent) {
        try {
            ComponentName component = ComponentName.unflattenFromString(flattenedComponent);
            if (component == null
                    || !context.getPackageName().equals(component.getPackageName())) {
                Log.w(TAG, "悬浮应用宿主组件无效: " + flattenedComponent);
                return false;
            }
            context.startForegroundService(new Intent().setComponent(component));
            return true;
        } catch (RuntimeException error) {
            Log.w(TAG, "启动悬浮应用宿主失败", error);
            return false;
        }
    }

    public static void stop(@NonNull Context context) {
        try {
            context.stopService(new Intent(context, FloatingActivityViewHostService.class));
        } catch (RuntimeException error) {
            Log.w(TAG, "停止悬浮应用宿主失败", error);
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
        startForeground(NOTIFICATION_ID, buildNotification());
    }

    @Override
    public int onStartCommand(@Nullable Intent intent, int flags, int startId) {
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return;
        }
        NotificationManager manager =
                (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (manager == null) {
            return;
        }
        NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID, "悬浮应用", NotificationManager.IMPORTANCE_LOW);
        channel.setDescription("保持悬浮应用窗口正常运行");
        manager.createNotificationChannel(channel);
    }

    @NonNull
    private Notification buildNotification() {
        Intent activityIntent = new Intent(this, MainActivity.class);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, activityIntent, flags);
        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);
        return builder
                .setSmallIcon(R.drawable.ic_super_lingfans_guardian)
                .setContentTitle(getString(R.string.app_name))
                .setContentText("悬浮应用正在运行")
                .setContentIntent(pendingIntent)
                .setOngoing(true)
                .setCategory(Notification.CATEGORY_SERVICE)
                .build();
    }
}

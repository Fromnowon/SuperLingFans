package com.zzh.superlingfans.location;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.location.GnssStatus;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.location.OnNmeaMessageListener;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.os.SystemClock;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;

/**
 * 定位优化：后台双流采集探针（前台服务，type=location）。
 *
 * <p>同时收两路 1 Hz：{@code LocationManager} 的 gps 位置（插件生效时是优化后的）与 NMEA 的 GGA 句
 * （插件不碰 NMEA，因此是原始解）。Android 9由应用采集车辆与IMU，仅向插件提供短时运动证据；
 * Android 13继续读取四轮地速，经原root通道发布静止状态。</p>
 *
 * <p>本类当前是第 3 步的验证探针：只统计与打点，不做片段存储与 UI。</p>
 */
public final class LocationProbeService extends Service implements LocationListener {

    private static final String TAG = "LF_LOC_PROBE";
    public static final String ACTION_START = "com.zzh.superlingfans.location.START";
    public static final String ACTION_STOP = "com.zzh.superlingfans.location.STOP";
    /** 强制结算当前停车片段（调试与"进页面立刻有图"用）。 */
    public static final String ACTION_FINALIZE = "com.zzh.superlingfans.location.FINALIZE";
    private static final String CHANNEL_ID = "location_probe";
    private static final int NOTIFICATION_ID = 0x4C50;
    private static final long WHEEL_INTERVAL_MS = 1000L;
    /** 实时图只看最近 5 分钟。 */
    private static final long LIVE_WINDOW_MS = 300_000L;
    /** 点数上限：点太多反而看不清。 */
    private static final int LIVE_MAX_POINTS = 10;

    private HandlerThread worker;
    private Handler handler;
    private HandlerThread transportWorker;
    private Handler transportHandler;
    private final Object lifecycle = new Object();
    private volatile LocationImuCollector imu;
    private boolean enabledSeen;
    private boolean transportHealthy;
    private volatile boolean stopped;
    private LocationManager locationManager;
    private WheelSpeedReader wheelReader;
    private boolean listening;
    private OnNmeaMessageListener nmeaListener;
    private AdbShellClient adbClient;
    private final LocationStopTracker tracker = new LocationStopTracker();
    /** A9 行驶跳点统计（本机真实数据）。 */
    private final LocationJumpStats jumpStats = new LocationJumpStats();
    private LocationStopStore store;
    private WheelSpeedReader.StillState stillState = WheelSpeedReader.StillState.UNKNOWN;
    /** 这一段停车里离停车点最远的那一个点，撤出窗口也保留。 */
    private double farEast;
    private double farNorth;
    private double farMeters;
    private long farStopStart = -1;

    private int locationFrames;
    private int ggaFrames;
    private int wheelReads;
    private int wheelFailures;
    private String lastStill = "";
    private float lastGnssSpeed = Float.NaN;
    private int satellites;

    @Override
    public void onCreate() {
        super.onCreate();
        worker = new HandlerThread("lf-location-probe");
        worker.start();
        handler = new Handler(worker.getLooper());
        locationManager = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
        if (Build.VERSION.SDK_INT != Build.VERSION_CODES.P) wheelReader = new WheelSpeedReader(this);
        else {
            transportWorker = new HandlerThread("lf-location-transport");
            transportWorker.start();
            transportHandler = new Handler(transportWorker.getLooper());
        }
        store = new LocationStopStore(getFilesDir());
    }

    @Override
    public int onStartCommand(@Nullable Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            stopSelf();
            return START_NOT_STICKY;
        }
        if (intent != null && ACTION_FINALIZE.equals(intent.getAction())) {
            finalizeSegment("manual");
            return START_STICKY;
        }
        startForegroundCompat();
        // 热停属性为 0 说明插件已关闭：等 30 秒让 agent 写回，仍未启用就自己退出，
        // 避免进程重启后无故常驻采集。
        handler.postDelayed(() -> {
            if (!LocationProbeController.readEnabledProperty()) {
                Log.i(TAG, "location_stability_disabled_stop");
                stopSelf();
            }
        }, 30_000L);
        if (locationManager == null) {
            Log.e(TAG, "location_manager_null");
            return START_NOT_STICKY;
        }
        if (!listening) {
            listening = true;
            try {
                locationManager.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 0f, this, worker.getLooper());
            } catch (Throwable error) {
                Log.e(TAG, "request_updates_failed " + error);
            }
            try {
                nmeaListener = new OnNmeaMessageListener() {
                    @Override
                    public void onNmeaMessage(String message, long timestamp) {
                        onNmea(message);
                    }
                };
                locationManager.addNmeaListener(nmeaListener, handler);
            } catch (Throwable error) {
                Log.e(TAG, "add_nmea_failed " + error);
            }
        }
        handler.removeCallbacks(wheelTask);
        handler.post(wheelTask);
        handler.removeCallbacks(statsTask);
        handler.postDelayed(statsTask, 10_000L);
        handler.removeCallbacks(liveTask);
        handler.postDelayed(liveTask, 5_000L);
        Log.i(TAG, "started permission=" + checkSelfPermission(
                android.Manifest.permission.ACCESS_FINE_LOCATION));
        return START_STICKY;
    }

    private void startForegroundCompat() {
        NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (manager != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID, "定位优化采集中", NotificationManager.IMPORTANCE_LOW);
            manager.createNotificationChannel(channel);
        }
        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);
        Notification notification = builder
                .setContentTitle("定位优化")
                .setContentText("正在采集定位对比数据")
                .setSmallIcon(android.R.drawable.ic_menu_mylocation)
                .setOngoing(true)
                .build();
        startForeground(NOTIFICATION_ID, notification);
    }

    private final Runnable wheelTask = new Runnable() {
        @Override
        public void run() {
            if (stopped) return;
            if (transportHandler != null) {
                if (LocationProbeController.readEnabledProperty()) {
                    enabledSeen = true;
                    synchronized (lifecycle) {
                        if (stopped) return;
                        if (imu == null) {
                            imu = new LocationImuCollector(LocationProbeService.this);
                            imu.start();
                            transportHandler.post(transportTask);
                        }
                    }
                    readVehicleSnapshot();
                } else if (enabledSeen) {
                    synchronized (lifecycle) { if (imu != null) imu.close(); }
                    stopSelf();
                    return;
                }
                if (!stopped) handler.postDelayed(this, 200L);
                return;
            }
            if (wheelReader == null) return;
            double[] wheels = wheelReader.readWheels();
            wheelReads++;
            if (wheels == null) {
                wheelFailures++;
            }
            WheelSpeedReader.StillState state = wheelReader.resolveStillState(wheels, lastGnssSpeed);
            stillState = state;
            String value = state == WheelSpeedReader.StillState.STILL ? "1"
                    : state == WheelSpeedReader.StillState.MOVING ? "0" : "";
            if (!value.equals(lastStill)) {
                lastStill = value;
                writeStill(value);
            }
            if (wheelReads <= 3 || wheelReads % 20 == 0) {
                Log.i(TAG, "wheels=" + describe(wheels) + " err=" + wheelReader.lastError() + " still=" + value
                        + " reads=" + wheelReads + " fail=" + wheelFailures);
            }
            if (!stopped) handler.postDelayed(this, WHEEL_INTERVAL_MS);
        }
    };

    private final Runnable transportTask = new Runnable() {
        @Override public void run() {
            if (stopped) return;
            LocationImuCollector owner = imu;
            if (owner != null && owner.active() && LocationProbeController.readEnabledProperty()) {
                if (adbClient == null) adbClient = new AdbShellClient(LocationProbeService.this);
                String apk = getApplicationInfo().sourceDir.replace("'", "'\\''");
                String result = adbClient.executeLocationWindow("CLASSPATH='" + apk
                        + "' app_process /system/bin " + VehicleMotionReader.class.getName()
                        + " '" + owner.socketName + "' '" + owner.token + "'");
                if (stopped || owner != imu) return;
                transportHealthy = result.contains("LF_LOC_VEHICLE=")
                        && !result.contains("LF_LOC_VEHICLE_FAILED=");
                if (!transportHealthy) Log.w(TAG, "motion_transport_failed");
            }
            if (!stopped) transportHandler.postDelayed(this, transportHealthy ? 100L : 1000L);
        }
    };

    /** root通道独立于传感器/定位回调，只有新鲜车速才允许停车标零偏。 */
    private void readVehicleSnapshot() {
        String[] f = LocationProbeController.readProperty(
                "debug.lf.location_stability_vehicle", "").split(",", -1);
        long at = 0;
        double speed = Double.NaN;
        try {
            if (f.length == 3) {
                at = Long.parseLong(f[0]);
                long age = SystemClock.elapsedRealtime() - at;
                if (age >= 0 && age <= 1000) speed = Double.parseDouble(f[1]);
            }
        } catch (NumberFormatException ignored) { }
        LocationImuCollector owner = imu;
        if (owner != null) owner.math.vehicle(at, speed);
    }

    private final Runnable statsTask = new Runnable() {
        @Override
        public void run() {
            LocationStopTracker.Segment now = tracker.current(System.currentTimeMillis());
            Log.i(TAG, "stats loc=" + locationFrames + "/10s gga=" + ggaFrames + "/10s sats=" + satellites
                    + " stop=" + tracker.inStop() + " raw=" + now.raw.size() + " opt=" + now.opt.size());
            locationFrames = 0;
            ggaFrames = 0;
            handler.postDelayed(this, 10_000L);
        }
    };

    /** 每 5 秒把当前这段停车的点写进快照，面板据此持续更新。 */
    private final Runnable liveTask = new Runnable() {
        @Override
        public void run() {
            try {
                writeLiveSnapshot();
            } catch (Throwable error) {
                Log.w(TAG, "live_failed " + error);
            }
            handler.postDelayed(this, 5_000L);
        }
    };

    private void writeLiveSnapshot() {
        long now = System.currentTimeMillis();
        LocationStopTracker.Segment current = tracker.current(now, LIVE_WINDOW_MS);
        if (current.raw.size() < 8) {
            return;
        }
        long stopStart = tracker.inStop() ? tracker.stopStartWallMs() : 0;
        if (stopStart != farStopStart) {
            farStopStart = stopStart;
            farEast = 0;
            farNorth = 0;
            farMeters = 0;
        }
        double lat0 = current.raw.get(0)[0];
        double lon0 = current.raw.get(0)[1];
        java.util.List<double[]> meters = new java.util.ArrayList<>();
        double max = 0;
        int step = Math.max(1, (int) Math.ceil(current.raw.size() / (double) LIVE_MAX_POINTS));
        for (int i = 0; i < current.raw.size(); i += step) {
            double[] p = current.raw.get(i);
            double north = (p[0] - lat0) * LocationStopMetrics.METERS_PER_DEG_LAT;
            double east = (p[1] - lon0) * 111320.0 * Math.cos(Math.toRadians(lat0));
            meters.add(new double[]{east, north});
            double dist = Math.hypot(east, north);
            max = Math.max(max, dist);
            if (dist > farMeters) {
                farMeters = dist;
                farEast = east;
                farNorth = north;
            }
        }
        long elapsed = tracker.inStop() ? now - tracker.stopStartWallMs() : now - current.startWallMs;
        double[] far = farMeters > 0 ? new double[]{farEast, farNorth} : null;
        store.saveLive(meters, Math.max(elapsed, 1000L), Math.max(max, farMeters), now, far, farMeters);
    }

    private void writeStill(String value) {
        if (value.isEmpty()) {
            return;
        }
        final String command = "setprop debug.lf.location_stability_still " + value;
        handler.post(() -> {
            try {
                if (adbClient == null) {
                    adbClient = new AdbShellClient(this);
                }
                adbClient.execute(command);
                Log.i(TAG, "still_written " + value);
            } catch (Throwable error) {
                Log.w(TAG, "still_write_failed " + error);
            }
        });
    }

    private void onNmea(String sentence) {
        if (sentence == null || !sentence.contains("GGA")) {
            return;
        }
        ggaFrames++;
        LocationGga.Fix fix = LocationGga.parse(sentence);
        if (ggaFrames <= 2) {
            Log.i(TAG, "gga_raw " + sentence + " -> " + (fix == null ? "null" : fix.lat + "," + fix.lon));
        }
        if (fix != null) {
            tracker.onRaw(System.currentTimeMillis(), fix.lat, fix.lon);
            satellites = fix.satellites;
        }
    }

    /** 结算当前片段：落盘并打指标日志。 */
    /** 读运行时开关：插件是否已开启（决定页面是否展示纠正后的点）。 */
    private boolean isStabilityEnabled() {
        Process process = null;
        try {
            process = Runtime.getRuntime().exec(
                    new String[]{"getprop", "debug.lf.location_stability_enabled"});
            java.io.BufferedReader reader = new java.io.BufferedReader(
                    new java.io.InputStreamReader(process.getInputStream()));
            String value = reader.readLine();
            reader.close();
            process.waitFor();
            return value != null && "1".equals(value.trim());
        } catch (Throwable ignored) {
            return false;
        } finally {
            if (process != null) process.destroy();
        }
    }

    private void finalizeSegment(String reason) {
        LocationJumpStore.append(this, jumpStats);
        LocationStopTracker.Segment segment = tracker.finish(System.currentTimeMillis());
        if (segment == null) {
            Log.i(TAG, "finalize " + reason + " no_segment");
            return;
        }
        store.append(segment);
        Log.i(TAG, "segment " + reason + " dur=" + segment.durationMs() / 1000 + "s raw=" + segment.raw.size()
                + " opt=" + segment.opt.size()
                + " rawBbox=" + fmt(LocationStopMetrics.bbox(segment.raw))
                + " optBbox=" + fmt(LocationStopMetrics.bbox(segment.opt))
                + " bias=" + fmt(LocationStopMetrics.centerBias(segment.raw, segment.opt))
                + " stored=" + store.load().size());
    }

    private static String fmt(double value) {
        return String.format(java.util.Locale.US, "%.2f", value);
    }

    @Override
    public void onLocationChanged(@NonNull Location location) {
        locationFrames++;
        long wallMs = System.currentTimeMillis();
        if (Build.VERSION.SDK_INT == Build.VERSION_CODES.P) {
            stillState = location.hasSpeed() && Float.isFinite(location.getSpeed())
                    ? (location.getSpeed() < 0.35f ? WheelSpeedReader.StillState.STILL : WheelSpeedReader.StillState.MOVING)
                    : WheelSpeedReader.StillState.UNKNOWN;
        }
        boolean still = stillState == WheelSpeedReader.StillState.STILL;
        if (jumpStats.startWallMs == 0L) {
            jumpStats.reset(wallMs, isStabilityEnabled());
        }
        jumpStats.accept(location);
        tracker.onOpt(wallMs, location.getLatitude(), location.getLongitude(), still);
        if (!still) {
            LocationStopTracker.Segment segment = tracker.onMotion(wallMs);
            if (segment != null) {
                store.append(segment);
                Log.i(TAG, "segment motion dur=" + segment.durationMs() / 1000 + "s raw=" + segment.raw.size()
                        + " opt=" + segment.opt.size()
                        + " rawBbox=" + fmt(LocationStopMetrics.bbox(segment.raw))
                        + " optBbox=" + fmt(LocationStopMetrics.bbox(segment.opt)));
            }
        }
        lastGnssSpeed = location.hasSpeed() ? location.getSpeed() : Float.NaN;
        if (locationFrames <= 3) {
            Log.i(TAG, "loc lat=" + location.getLatitude() + " lon=" + location.getLongitude()
                    + " spd=" + lastGnssSpeed + " hAcc=" + location.getAccuracy());
        }
    }

    @Override
    public void onProviderEnabled(@NonNull String provider) {
    }

    @Override
    public void onProviderDisabled(@NonNull String provider) {
    }

    @Override
    public void onStatusChanged(String provider, int status, Bundle extras) {
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onDestroy() {
        synchronized (lifecycle) {
            stopped = true;
            if (imu != null) imu.close();
        }
        if (transportHandler != null) transportHandler.removeCallbacksAndMessages(null);
        if (transportWorker != null) transportWorker.quitSafely();
        if (locationManager != null) {
            try {
                locationManager.removeUpdates(this);
            } catch (Throwable ignored) {
            }
            try {
                if (nmeaListener != null) locationManager.removeNmeaListener(nmeaListener);
            } catch (Throwable ignored) {
            }
        }
        listening = false;
        nmeaListener = null;
        if (handler != null) {
            handler.removeCallbacksAndMessages(null);
        }
        if (worker != null) {
            worker.quitSafely();
        }
        if (handler != null) {
            handler.removeCallbacks(liveTask);
        }
        if (store != null) {
            store.clearLive();
        }
        finalizeSegment("destroy");
        Log.i(TAG, "destroyed");
        super.onDestroy();
    }

    private static String describe(@Nullable double[] wheels) {
        if (wheels == null) {
            return "unavailable";
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < wheels.length; i++) {
            if (i > 0) {
                out.append(',');
            }
            out.append(String.format(java.util.Locale.US, "%.2f", wheels[i]));
        }
        return out.toString();
    }
}

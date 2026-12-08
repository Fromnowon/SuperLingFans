package com.zzh.superlingfans.location;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.LocalServerSocket;
import android.net.LocalSocket;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Process;
import android.os.SystemClock;
import android.util.Log;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** 自有应用内原生监听；采样线程不访问车辆 Binder、文件或 shell。仅用于 A9。 */
final class LocationImuCollector implements AutoCloseable {
    private static final String TAG = "LF_LOC_PROBE";
    final String token = Process.myPid() + "-" + SystemClock.elapsedRealtime();
    final String socketName = "lf-location-imu-" + token;
    final LocationImuMath math = new LocationImuMath();
    private final SensorManager manager;
    private final HandlerThread samples = new HandlerThread("lf-location-imu");
    private final SensorEventListener listener;
    private volatile boolean active;
    private volatile LocalSocket connection;
    private LocalServerSocket server;
    private Thread publisher;
    private String registration = "not_started";

    LocationImuCollector(Context context) {
        manager = (SensorManager) context.getSystemService(Context.SENSOR_SERVICE);
        listener = new SensorEventListener() {
            @Override public void onSensorChanged(SensorEvent event) {
                if (!active || event.values.length < 3) return;
                long received = SystemClock.elapsedRealtimeNanos();
                long wall = System.currentTimeMillis();
                if (event.sensor.getType() == Sensor.TYPE_ACCELEROMETER) {
                    math.accel(event.timestamp, received, wall, event.values[0], event.values[1], event.values[2]);
                } else {
                    math.gyro(event.timestamp, received, wall, event.accuracy,
                            event.values[0], event.values[1], event.values[2]);
                }
            }
            @Override public void onAccuracyChanged(Sensor sensor, int accuracy) { }
        };
    }

    boolean start() {
        if (active) return true;
        try {
            server = new LocalServerSocket(socketName);
            active = true;
            Sensor accel = manager == null ? null : manager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
            Sensor gyro = manager == null ? null : manager.getDefaultSensor(Sensor.TYPE_GYROSCOPE);
            if (gyro == null && manager != null) gyro = manager.getDefaultSensor(Sensor.TYPE_GYROSCOPE_UNCALIBRATED);
            if (accel == null || gyro == null) {
                registration = "sensor_missing";
                math.unavailable(registration);
            } else {
                samples.start();
                Handler handler = new Handler(samples.getLooper());
                if (!manager.registerListener(listener, accel, 20_000, handler)
                        || !manager.registerListener(listener, gyro, 20_000, handler)) {
                    manager.unregisterListener(listener);
                    registration = "sensor_rejected";
                    math.unavailable(registration);
                } else registration = "registered";
            }
            // 即使IMU缺失，socket和车辆读取仍工作；不得让新能力破坏既有车速输入。
            publisher = new Thread(this::publish, "lf-location-imu-stream");
            publisher.start();
            Log.i(TAG, "imu_registered app_pid=" + Process.myPid() + " socket=" + socketName);
            return true;
        } catch (Exception error) {
            registration = error.getClass().getSimpleName();
            close();
            Log.w(TAG, "imu_start_failed " + registration);
            return false;
        }
    }

    boolean active() { return active; }
    String registration() { return registration; }

    /** 只有此应用自己的 root 读取器能连接；代际 token 防止旧进程串流。 */
    private void publish() {
        while (active) {
            LocalSocket socket = null;
            try {
                socket = server.accept();
                connection = socket;
                socket.setSoTimeout(1000);
                if (socket.getPeerCredentials().getUid() != 0) continue;
                BufferedReader input = new BufferedReader(new InputStreamReader(
                        socket.getInputStream(), StandardCharsets.US_ASCII));
                if (!token.equals(readLine(input, 64))) continue;
                OutputStream output = socket.getOutputStream();
                while (active && socket == connection) {
                    LocationImuMath.Snapshot snapshot = math.snapshot(SystemClock.elapsedRealtimeNanos());
                    String body = snapshot.encode(token);
                    if (body.length() > 90) throw new IOException("imu_packet_too_large");
                    String packet = token + "|" + body + "|" + snapshot.info + "\n";
                    output.write(packet.getBytes(StandardCharsets.US_ASCII));
                    output.flush();
                    Thread.sleep(100L);
                }
            } catch (Exception error) {
                // 有界 root 读取窗口结束后会重新连接；不让断开影响采样线程。
                if (active && !(error instanceof IOException)) Log.w(TAG, "imu_stream_failed " + error);
            } finally {
                if (connection == socket) connection = null;
                if (socket != null) try { socket.close(); } catch (IOException ignored) { }
            }
        }
    }

    static String readLine(BufferedReader input, int max) throws IOException {
        StringBuilder line = new StringBuilder();
        int ch;
        while ((ch = input.read()) != -1) {
            if (ch == '\n') return line.toString();
            if (line.length() >= max) throw new IOException("line_too_large");
            line.append((char) ch);
        }
        throw new IOException("stream_closed");
    }

    @Override public void close() {
        active = false;
        // 先使旧回调无效，再注销；不等待或阻塞 system_server。
        if (manager != null) try { manager.unregisterListener(listener); } catch (Exception ignored) { }
        LocalSocket socket = connection;
        if (socket != null) try { socket.close(); } catch (IOException ignored) { }
        if (server != null) try { server.close(); } catch (IOException ignored) { }
        if (publisher != null) publisher.interrupt();
        samples.quitSafely();
    }
}

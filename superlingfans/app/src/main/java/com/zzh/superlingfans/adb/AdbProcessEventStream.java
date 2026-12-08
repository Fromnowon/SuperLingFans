package com.zzh.superlingfans.adb;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.SocketTimeoutException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.concurrent.SynchronousQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import io.github.muntashirakon.adb.AdbStream;

/**
 * 常驻应用进程生命周期事件流。
 *
 * <p>使用独立的专用本机 ADB 连接订阅系统事件日志的 {@code am_proc_start} / {@code am_kill} /
 * {@code am_proc_died}，不与 {@link AdbShellClient} 共享连接，避免异常断开时中断在途注入或命令。
 * 断线后自动重连，并通过回补与带冗余窗口的实时流衔接 + 本地去重消除断线空洞。</p>
 */
public final class AdbProcessEventStream {
    private static final String TAG = "SuperLingFansProcessEvent";
    private static final String LOOPBACK_ADDRESS = "127.0.0.1";
    private static final int PORT = 5557;
    private static final long INITIAL_RECONNECT_DELAY_MS = 1_000L;
    private static final long MAX_RECONNECT_DELAY_MS = 15_000L;
    private static final long STREAM_OPEN_TIMEOUT_MS = 8_000L;
    private static final int MAX_RECENT_KEYS = 8_192;
    private static final int CATCH_UP_FALLBACK_TAIL = 200;
    /**
     * 首次连接用 {@code -T 1} 避免回放大量历史记录；断线重连时先做一次 {@code -d} 回补，
     * 再用 {@code -T 100} 衔接两者间隙并依靠 {@link #remember(Event)} 去重，避免丢事件。
     */
    private static final String LIVE_COMMAND =
            "logcat -b events -v threadtime -T 1";
    private static final String RECONNECT_LIVE_COMMAND =
            "logcat -b events -v threadtime -T 100";
    private static final String CATCH_UP_COMMAND =
            "logcat -b events -d -v threadtime -s am_proc_start am_proc_died am_kill";

    private static final ExecutorService STREAM_OPEN_EXECUTOR = new ThreadPoolExecutor(
            0, 2, 30L, TimeUnit.SECONDS, new SynchronousQueue<>(),
            runnable -> {
                Thread thread = new Thread(runnable, "superlingfans-event-open");
                thread.setDaemon(true);
                return thread;
            });

    private static final Pattern EVENT_LINE = Pattern.compile(
            "^(\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d{3})\\s+\\d+\\s+\\d+\\s+[VDIWEF]\\s+"
                    + "(am_proc_start|am_kill|am_proc_died|am_on_resume_called|wm_on_top_resumed_gained_called)\\s*:\\s*\\[(.*)\\]\\s*$");

    public enum Tag { PROC_START, KILL, PROC_DIED }

    public static final class Event {
        @NonNull public final Tag tag;
        public final int userId;
        public final int pid;
        /** am_proc_start 事件才可能包含 uid；其余事件为 -1。 */
        public final int uid;
        @NonNull public final String processName;
        @NonNull public final String reason;
        @NonNull public final String component;
        @NonNull public final String deviceTimestamp;
        @NonNull public final String raw;

        private Event(@NonNull Tag tag, int userId, int pid, int uid,
                      @NonNull String processName, @NonNull String reason,
                      @NonNull String component, @NonNull String deviceTimestamp,
                      @NonNull String raw) {
            this.tag = tag;
            this.userId = userId;
            this.pid = pid;
            this.uid = uid;
            this.processName = processName;
            this.reason = reason;
            this.component = component;
            this.deviceTimestamp = deviceTimestamp;
            this.raw = raw;
        }

        @NonNull
        String dedupeKey() {
            return tag + "|" + userId + "|" + pid + "|" + processName + "|" + deviceTimestamp;
        }
    }

    public interface Listener {
        void onEvent(@NonNull Event event);

        void onStateChanged(boolean listening, @NonNull String detail);
    }

    private final AdbConnectionManager manager;
    private final Object lock = new Object();
    private final AtomicBoolean running = new AtomicBoolean(false);
    private final ArrayDeque<String> recentKeys = new ArrayDeque<>();
    private final Set<String> recentKeySet = new HashSet<>();
    @Nullable private Thread workerThread;
    @Nullable private AdbStream currentStream;
    private volatile long reconnectDelayMs = INITIAL_RECONNECT_DELAY_MS;
    private volatile String lastSeenDeviceTimestamp = "";
    private volatile String lastSeenDedupeKey = "";
    private boolean connectedOnce;

    public AdbProcessEventStream(@NonNull Context context) {
        manager = AdbConnectionManager.createDedicated(context, "events");
        manager.setTimeout(STREAM_OPEN_TIMEOUT_MS, TimeUnit.MILLISECONDS);
    }

    public void start(@NonNull Listener listener) {
        synchronized (lock) {
            if (running.getAndSet(true)) {
                return;
            }
            Thread thread = new Thread(() -> runLoop(listener),
                    "superlingfans-process-event");
            thread.setDaemon(true);
            workerThread = thread;
            thread.start();
        }
    }

    public void stop() {
        Thread thread;
        synchronized (lock) {
            running.set(false);
            closeCurrentStreamLocked();
            lock.notifyAll();
            thread = workerThread;
            workerThread = null;
        }
        disconnectQuietly();
        if (thread != null && thread != Thread.currentThread()) {
            thread.interrupt();
            try {
                thread.join(2_000L);
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
            }
        }
    }

    public boolean isRunning() {
        return running.get();
    }

    private void runLoop(@NonNull Listener listener) {
        while (running.get()) {
            AdbStream stream = null;
            try {
                if (!manager.isConnected()
                        && !manager.connect(LOOPBACK_ADDRESS, PORT)) {
                    throw new IllegalStateException("无法连接本机 ADB");
                }
                if (!running.get()) {
                    break;
                }
                boolean reconnecting = connectedOnce;
                if (reconnecting) {
                    catchUp(listener);
                }
                if (!running.get()) {
                    break;
                }
                connectedOnce = true;
                String liveCommand = reconnecting ? RECONNECT_LIVE_COMMAND : LIVE_COMMAND;
                stream = openStreamTimed("shell:" + liveCommand);
                synchronized (lock) {
                    if (!running.get()) {
                        closeQuietly(stream);
                        stream = null;
                        break;
                    }
                    currentStream = stream;
                }
                reconnectDelayMs = INITIAL_RECONNECT_DELAY_MS;
                listener.onStateChanged(true, "正在监听应用进程事件");
                Log.i(TAG, "进程事件流已建立: " + liveCommand);
                BufferedReader reader = new BufferedReader(new InputStreamReader(
                        stream.openInputStream(), StandardCharsets.UTF_8));
                String line;
                while (running.get() && (line = reader.readLine()) != null) {
                    Event event = parse(line);
                    if (event != null && remember(event)) {
                        lastSeenDeviceTimestamp = event.deviceTimestamp;
                        lastSeenDedupeKey = event.dedupeKey();
                        try {
                            listener.onEvent(event);
                        } catch (RuntimeException error) {
                            Log.w(TAG, "进程事件回调失败", error);
                        }
                    }
                }
                if (running.get()) {
                    Log.i(TAG, "进程事件流已断开，准备重连");
                    listener.onStateChanged(false, "事件流已断开，准备重连");
                }
            } catch (Exception error) {
                if (!running.get()) {
                    break;
                }
                Log.w(TAG, "进程事件流异常，准备重连: " + safeMessage(error));
                listener.onStateChanged(false, "事件流异常，准备重连");
                disconnectQuietly();
            } finally {
                synchronized (lock) {
                    if (currentStream == stream) {
                        currentStream = null;
                    }
                }
                closeQuietly(stream);
            }
            if (!running.get()) {
                break;
            }
            sleepReconnect();
        }
        disconnectQuietly();
        Log.i(TAG, "进程事件流已停止");
    }

    private void catchUp(@NonNull Listener listener) throws Exception {
        String since = lastSeenDeviceTimestamp;
        String anchorKey = lastSeenDedupeKey;
        if (since.isEmpty() && anchorKey.isEmpty()) {
            return;
        }
        AdbStream stream = openStreamTimed("shell:" + CATCH_UP_COMMAND);
        synchronized (lock) {
            if (!running.get()) {
                closeQuietly(stream);
                return;
            }
            currentStream = stream;
        }
        List<Event> parsedEvents = new ArrayList<>();
        try {
            BufferedReader reader = new BufferedReader(new InputStreamReader(
                    stream.openInputStream(), StandardCharsets.UTF_8));
            String line;
            while (running.get() && (line = reader.readLine()) != null) {
                Event event = parse(line);
                if (event != null) {
                    parsedEvents.add(event);
                }
            }
        } finally {
            synchronized (lock) {
                if (currentStream == stream) {
                    currentStream = null;
                }
            }
            closeQuietly(stream);
        }
        if (!running.get() || parsedEvents.isEmpty()) {
            return;
        }
        int startIndex = resolveCatchUpStartIndex(parsedEvents, anchorKey, since);
        for (int i = startIndex; i < parsedEvents.size() && running.get(); i++) {
            Event event = parsedEvents.get(i);
            if (remember(event)) {
                lastSeenDeviceTimestamp = event.deviceTimestamp;
                lastSeenDedupeKey = event.dedupeKey();
                try {
                    listener.onEvent(event);
                } catch (RuntimeException error) {
                    Log.w(TAG, "进程事件回补回调失败", error);
                }
            }
        }
        Log.i(TAG, "进程事件回补完成 since=" + since + ", total=" + parsedEvents.size()
                + ", startIndex=" + startIndex);
    }

    /**
     * 优先按上一条已见事件的去重键精确定位锚点，避免跨年（12-31 -> 01-01）或
     * 车机 NTP/GNSS 校时回跳导致字典序时间比较失效。若锚点已滚出缓冲则回放尾部兜底。
     */
    static int resolveCatchUpStartIndex(@NonNull List<Event> events,
                                        @NonNull String anchorKey,
                                        @NonNull String sinceTimestamp) {
        if (!anchorKey.isEmpty()) {
            for (int i = events.size() - 1; i >= 0; i--) {
                if (anchorKey.equals(events.get(i).dedupeKey())) {
                    return i + 1;
                }
            }
        }
        if (!sinceTimestamp.isEmpty()) {
            for (int i = events.size() - 1; i >= 0; i--) {
                if (sinceTimestamp.equals(events.get(i).deviceTimestamp)) {
                    return i + 1;
                }
            }
        }
        return Math.max(0, events.size() - CATCH_UP_FALLBACK_TAIL);
    }

    @NonNull
    private AdbStream openStreamTimed(@NonNull String destination) throws Exception {
        Future<AdbStream> pending = STREAM_OPEN_EXECUTOR.submit(() -> manager.openStream(destination));
        try {
            return pending.get(STREAM_OPEN_TIMEOUT_MS, TimeUnit.MILLISECONDS);
        } catch (TimeoutException error) {
            pending.cancel(true);
            disconnectQuietly();
            throw new SocketTimeoutException("ADB 事件流建流超时: " + destination);
        } catch (ExecutionException error) {
            Throwable cause = error.getCause();
            if (cause instanceof Exception) {
                throw (Exception) cause;
            }
            throw new IOException("ADB 事件流建流失败", cause);
        }
    }

    private void disconnectQuietly() {
        try {
            manager.disconnect();
        } catch (Exception ignored) {
            // 专用连接已断开或正在重置。
        }
    }

    private void sleepReconnect() {
        long delay = reconnectDelayMs;
        reconnectDelayMs = Math.min(MAX_RECONNECT_DELAY_MS, reconnectDelayMs * 2L);
        long deadlineNanos = System.nanoTime() + TimeUnit.MILLISECONDS.toNanos(delay);
        while (running.get() && System.nanoTime() < deadlineNanos) {
            try {
                Thread.sleep(100L);
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
                return;
            }
        }
    }

    private void closeCurrentStreamLocked() {
        AdbStream stream = currentStream;
        currentStream = null;
        closeQuietly(stream);
    }

    private static void closeQuietly(@Nullable AdbStream stream) {
        if (stream == null) {
            return;
        }
        try {
            stream.close();
        } catch (Exception ignored) {
            // 流可能已被远端关闭。
        }
    }

    private boolean remember(@NonNull Event event) {
        String key = event.dedupeKey();
        synchronized (lock) {
            if (recentKeySet.contains(key)) {
                return false;
            }
            recentKeys.addLast(key);
            recentKeySet.add(key);
            while (recentKeys.size() > MAX_RECENT_KEYS) {
                String oldest = recentKeys.removeFirst();
                recentKeySet.remove(oldest);
            }
            return true;
        }
    }

    static Event parse(@Nullable String line) {
        if (line == null) {
            return null;
        }
        Matcher matcher = EVENT_LINE.matcher(line.trim());
        if (!matcher.matches()) {
            return null;
        }
        String deviceTimestamp = matcher.group(1);
        String tagText = matcher.group(2);
        String payload = matcher.group(3);
        String[] parts = payload.split(",", -1);
        if ("am_on_resume_called".equals(tagText)
                || "wm_on_top_resumed_gained_called".equals(tagText)) {
            // [userId, component, reason]：将高德等已常驻后台进程切入前台映射为 PROC_START 触发即时按需注入。
            if (parts.length < 2) return null;
            int userId = parseInt(parts[0], -1);
            String component = parts[1].trim();
            int slash = component.indexOf('/');
            String pkg = slash > 0 ? component.substring(0, slash) : component;
            if (userId < 0 || !"com.autonavi.amapauto".equals(pkg)) return null;
            return new Event(Tag.PROC_START, userId, 1, -1, pkg, tagText,
                    component, deviceTimestamp, line.trim());
        }
        if (parts.length < 4) {
            return null;
        }
        Tag tag = "am_proc_start".equals(tagText) ? Tag.PROC_START
                : "am_kill".equals(tagText) ? Tag.KILL : Tag.PROC_DIED;
        int userId = parseInt(parts[0], -1);
        int pid = parseInt(parts[1], -1);
        if (userId < 0 || pid <= 0) {
            return null;
        }
        if (tag == Tag.PROC_START) {
            if (parts.length < 6) {
                return null;
            }
            int uid = parseInt(parts[2], -1);
            String processName = parts[3].trim();
            if (uid < 0 || processName.isEmpty()) {
                return null;
            }
            return new Event(tag, userId, pid, uid, processName, parts[4].trim(),
                    parts[5].trim(), deviceTimestamp, line.trim());
        }
        String processName = parts[2].trim();
        if (processName.isEmpty()) {
            return null;
        }
        String reason = parts.length > 4 ? parts[4].trim() : "";
        return new Event(tag, userId, pid, -1, processName, reason, "",
                deviceTimestamp, line.trim());
    }

    private static int parseInt(@NonNull String value, int fallback) {
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException error) {
            return fallback;
        }
    }

    @NonNull
    private static String safeMessage(@NonNull Exception error) {
        String message = error.getMessage();
        return message == null ? error.getClass().getSimpleName() : message;
    }
}

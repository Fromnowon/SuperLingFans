package com.zzh.superlingfans.adb;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.SocketTimeoutException;
import java.nio.charset.StandardCharsets;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.SynchronousQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;
import java.util.regex.Pattern;

import io.github.muntashirakon.adb.AdbStream;

/** 独立应用使用的短命令 ADB 客户端，命令完成后主动关闭 stream。 */
public final class AdbShellClient {
    private static final String TAG = "SuperLingFansAdb";
    private static final int PORT = 5557;
    private static final String SHELL_END_MARKER = "LF_SUPERLINGFANS_SHELL_END_7F31";
    private static final long COMMAND_TIMEOUT_MS = 8000L;
    private static final long INJECTION_TIMEOUT_MS = 30000L;
    private static final long SYNC_TIMEOUT_MS = 15000L;
    private static final long LARGE_SYNC_TIMEOUT_MS = 180000L;
    private static final long ROOT_SERVICE_TIMEOUT_MS = 5000L;
    private static final int MAX_STREAM_OUTPUT_BYTES = 4 * 1024 * 1024;
    private static final Pattern ROOT_ID_PATTERN = Pattern.compile(
            "(^|\\s)uid=0\\(root\\)(\\s|$)");
    private static final Pattern COMPLETE_INJECTION_EXIT_PATTERN = Pattern.compile(
            "LF_SUPERLINGFANS_EXIT:-?\\d+\\r?\\n");
    private static final ScheduledExecutorService TIMEOUT_EXECUTOR =
            Executors.newSingleThreadScheduledExecutor(runnable -> {
                Thread thread = new Thread(runnable, "superlingfans-adb-timeout");
                thread.setDaemon(true);
                return thread;
            });
    /** ADB 库的 openStream 本身没有超时，使用有界线程池配看门狗兜住，避免半死连接无限堆积线程。 */
    private static final ExecutorService STREAM_OPEN_EXECUTOR = new ThreadPoolExecutor(
            0, 4, 30L, TimeUnit.SECONDS, new SynchronousQueue<>(),
            runnable -> {
                Thread thread = new Thread(runnable, "superlingfans-adb-open");
                thread.setDaemon(true);
                return thread;
            });
    /** Provider 后台刷新与前台操作共用同一 ADB 身份，命令必须串行。 */
    private static final Object COMMAND_LOCK = new Object();
    private static final AtomicLong CONNECTION_GENERATION = new AtomicLong(0L);
    private static volatile long verifiedRootGeneration = -1L;
    private final AdbConnectionManager manager;
    private final Object lock = COMMAND_LOCK;

    public interface PushProgressListener {
        void onProgress(long bytesWritten, long totalBytes);
    }

    public AdbShellClient(@NonNull Context context) {
        manager = AdbConnectionManager.getInstance(context);
        manager.setTimeout(COMMAND_TIMEOUT_MS, TimeUnit.MILLISECONDS);
    }

    public boolean connect() {
        synchronized (lock) {
            try {
                if (manager.isConnected()) {
                    if (heartbeatLocked()) {
                        return true;
                    }
                    // 半死连接心跳失败必须主动断开，避免后续一直复用假死会话。
                    disconnectQuietlyLocked();
                }
                long generation = CONNECTION_GENERATION.incrementAndGet();
                verifiedRootGeneration = -1L;
                if (!manager.connect("127.0.0.1", PORT)) {
                    return false;
                }
                if (heartbeatLocked()) {
                    return true;
                }
                if (CONNECTION_GENERATION.get() == generation) {
                    disconnectQuietlyLocked();
                }
                return false;
            } catch (Exception error) {
                Log.w(TAG, "连接本机 ADB 失败", error);
                disconnectQuietlyLocked();
                return false;
            }
        }
    }

    public boolean isConnected() {
        synchronized (lock) {
            return manager.isConnected();
        }
    }

    public boolean isRootVerifiedForCurrentConnection() {
        synchronized (lock) {
            long generation = CONNECTION_GENERATION.get();
            return manager.isConnected() && generation > 0L && verifiedRootGeneration == generation;
        }
    }

    public void disconnect() {
        synchronized (lock) {
            disconnectQuietlyLocked();
        }
    }

    private void disconnectQuietlyLocked() {
        CONNECTION_GENERATION.incrementAndGet();
        verifiedRootGeneration = -1L;
        try {
            manager.disconnect();
        } catch (Exception error) {
            Log.w(TAG, "断开本机 ADB 连接失败", error);
        }
    }

    /** 端口和心跳正常不代表具备插件执行所需的 root shell。 */
    public boolean isRootShell() {
        synchronized (lock) {
            try {
                if (!manager.isConnected() && !connect()) {
                    return false;
                }
                long generation = CONNECTION_GENERATION.get();
                String identity = executeLocked("id");
                boolean root = isRootIdentity(identity);
                verifiedRootGeneration = root ? generation : -1L;
                Log.i(TAG, "ADB shell 身份检查: root=" + root + ", identity="
                        + firstLine(identity));
                return root;
            } catch (Exception error) {
                Log.w(TAG, "ADB shell 身份检查失败", error);
                verifiedRootGeneration = -1L;
                return false;
            }
        }
    }

    /**
     * 使用 ADB 协议请求 adbd 切换为 root。请求成功通常会主动断开当前连接，
     * 调用方必须等待重连并再次通过 {@link #isRootShell()} 验证结果。
     */
    public boolean requestAdbdRoot() {
        synchronized (lock) {
            if (!manager.isConnected() && !connect()) {
                return false;
            }
            String response = "";
            try {
                response = readServiceResponseLocked("root:", ROOT_SERVICE_TIMEOUT_MS);
                String normalized = response.toLowerCase(java.util.Locale.ROOT);
                boolean rejected = normalized.contains("cannot run as root")
                        || normalized.contains("permission denied")
                        || normalized.contains("not allowed");
                Log.i(TAG, "ADB root 服务响应: accepted=" + !rejected
                        + (response.isEmpty() ? "" : ", response=" + firstLine(response)));
                return !rejected;
            } catch (Exception error) {
                // 部分 adbd 在发回完整响应前已重启并关闭 stream，最终结果由重连后的 id 决定。
                Log.i(TAG, "ADB root 服务已结束当前连接，等待重连验证: " + safeMessage(error));
                return true;
            } finally {
                disconnectQuietlyLocked();
            }
        }
    }

    @NonNull
    public String execute(@NonNull String command) {
        synchronized (lock) {
            try {
                if (!manager.isConnected() && !connect()) {
                    return "ADB_NOT_CONNECTED";
                }
                return executeLocked(command);
            } catch (Exception error) {
                Log.w(TAG, "ADB 命令失败: " + command, error);
                return "ADB_ERROR: " + safeMessage(error);
            }
        }
    }

    /**
     * 定位采集专用有界窗口：复用同一个已认证ADB连接，但读取独立stream时不占全局命令锁。
     * 连接/stream建立仍串行，普通控制命令的原有串行规则不变；不能让5秒采集阻塞热停/Hook操作。
     * 调用方仅允许一个窗口在途，且仍使用原有8秒客户端及root整组超时回收。
     */
    @NonNull
    public String executeLocationWindow(@NonNull String command) {
        try {
            AdbStream stream;
            synchronized (lock) {
                if (!manager.isConnected() && !connect()) return "ADB_NOT_CONNECTED";
                stream = openStreamTimed("shell:"
                        + frameShellCommand(wrapRootEnvelope(command, COMMAND_TIMEOUT_MS)),
                        COMMAND_TIMEOUT_MS);
            }
            return readCommandStream(stream, COMMAND_TIMEOUT_MS, false);
        } catch (Exception error) {
            Log.w(TAG, "定位读取窗口结束: " + safeMessage(error));
            return "ADB_ERROR: " + safeMessage(error);
        }
    }

    @NonNull
    public String getDeviceSnapshot() {
        String display = firstLine(execute("getprop ro.build.display.id"));
        String model = firstLine(execute("getprop ro.product.model"));
        String product = firstLine(execute("getprop ro.product.name"));
        String sdk = firstLine(execute("getprop ro.build.version.sdk"));
        return "{\"connected\":" + isConnected()
                + ",\"display\":\"" + json(display)
                + "\",\"model\":\"" + json(model)
                + "\",\"product\":\"" + json(product)
                + "\",\"sdk\":\"" + json(sdk) + "\"}";
    }

    /** 通过 ADB sync 推送应用私有目录中的已验证文件。 */
    public void pushFile(@NonNull File localFile, @NonNull String remotePath) throws Exception {
        synchronized (lock) {
            if (!localFile.isFile()) throw new IllegalArgumentException("本地功能文件不存在");
            if (!manager.isConnected() && !connect()) {
                throw new IllegalStateException("ADB_NOT_CONNECTED");
            }
            try (InputStream input = new FileInputStream(localFile)) {
                pushStreamLocked(input, remotePath);
            }
        }
    }

    /** 大型运行组件使用的流式 ADB sync 推送，避免把整个文件读入内存。 */
    public void pushLargeFile(@NonNull File localFile,
                              @NonNull String remotePath,
                              @NonNull PushProgressListener listener) throws Exception {
        synchronized (lock) {
            if (!localFile.isFile()) throw new IllegalArgumentException("本地运行组件不存在");
            if (!manager.isConnected() && !connect()) {
                throw new IllegalStateException("ADB_NOT_CONNECTED");
            }
            try (InputStream input = new FileInputStream(localFile)) {
                pushStreamLocked(input, remotePath, LARGE_SYNC_TIMEOUT_MS,
                        localFile.length(), listener);
            }
        }
    }

    /** 通过 ADB sync 写入少量运行时配置，不经过主应用或任何提权链路。 */
    public void pushUtf8Text(@NonNull String content, @NonNull String remotePath) throws Exception {
        synchronized (lock) {
            if (!manager.isConnected() && !connect()) {
                throw new IllegalStateException("ADB_NOT_CONNECTED");
            }
            try (InputStream input = new ByteArrayInputStream(
                    content.getBytes(StandardCharsets.UTF_8))) {
                pushStreamLocked(input, remotePath);
            }
        }
    }

    /** 通过 ADB sync 推送仅存在于内存中的已验证数据。 */
    public void pushBytes(@NonNull byte[] content, @NonNull String remotePath) throws Exception {
        synchronized (lock) {
            if (!manager.isConnected() && !connect()) {
                throw new IllegalStateException("ADB_NOT_CONNECTED");
            }
            try (InputStream input = new ByteArrayInputStream(content)) {
                pushStreamLocked(input, remotePath);
            }
        }
    }

    private boolean heartbeatLocked() {
        try {
            String response = executeLocked("echo LF_SUPERLINGFANS_HEARTBEAT");
            return response.contains("LF_SUPERLINGFANS_HEARTBEAT");
        } catch (Exception error) {
            Log.w(TAG, "ADB 心跳失败", error);
            return false;
        }
    }

    @NonNull
    private String readServiceResponseLocked(@NonNull String destination,
                                             long timeoutMs) throws Exception {
        AdbStream stream = openStreamTimed(destination, timeoutMs);
        AtomicBoolean timedOut = new AtomicBoolean(false);
        ScheduledFuture<?> timeout = TIMEOUT_EXECUTOR.schedule(() -> {
            timedOut.set(true);
            try {
                stream.close();
            } catch (Exception ignored) {
                // The service may already have restarted adbd and closed the stream.
            }
        }, timeoutMs, TimeUnit.MILLISECONDS);
        try {
            InputStream input = stream.openInputStream();
            try {
                byte[] buffer = new byte[1024];
                StringBuilder output = new StringBuilder();
                while (true) {
                    int read;
                    try {
                        read = input.read(buffer);
                    } catch (IOException error) {
                        if (timedOut.get()) throw commandTimeout(timeoutMs);
                        if (isRemoteShellClosed(error)) break;
                        throw error;
                    }
                    if (read <= 0) break;
                    output.append(new String(buffer, 0, read, StandardCharsets.UTF_8));
                    // ADB root 服务只返回一个短响应包；部分厂商 adbd 不主动发送 stream EOF。
                    // 最终权限仍由重连后的 id 校验，因此收到首包即可结束当前请求。
                    if (output.length() > 0) break;
                }
                return output.toString().trim();
            } finally {
                input.close();
            }
        } finally {
            timeout.cancel(false);
            stream.close();
        }
    }

    @NonNull
    private String executeLocked(@NonNull String command) throws Exception {
        boolean waitForInjectionExit = command.contains("LF_SUPERLINGFANS_EXIT:");
        long timeoutMs = waitForInjectionExit ? INJECTION_TIMEOUT_MS : COMMAND_TIMEOUT_MS;
        AdbStream stream = openStreamTimed("shell:"
                + frameShellCommand(wrapRootEnvelope(command, timeoutMs)), timeoutMs);
        return readCommandStream(stream, timeoutMs, waitForInjectionExit);
    }

    @NonNull
    private String readCommandStream(AdbStream stream, long timeoutMs, boolean waitForInjectionExit) throws Exception {
        AtomicBoolean timedOut = new AtomicBoolean(false);
        ScheduledFuture<?> timeout = TIMEOUT_EXECUTOR.schedule(() -> {
            timedOut.set(true);
            try {
                stream.close();
            } catch (Exception error) {
                Log.w(TAG, "关闭超时 ADB shell 失败", error);
            }
        }, timeoutMs, TimeUnit.MILLISECONDS);
        try {
            InputStream input = stream.openInputStream();
            try {
                byte[] buffer = new byte[4096];
                ByteArrayOutputStream rawBytes = new ByteArrayOutputStream();
                while (true) {
                    int read;
                    try {
                        read = input.read(buffer);
                    } catch (IOException error) {
                        if (timedOut.get()) {
                            disconnectAfterSyncTimeout();
                            throw commandTimeout(timeoutMs);
                        }
                        if (isRemoteShellClosed(error)) {
                            break;
                        }
                        throw error;
                    }
                    if (read <= 0) {
                        if (timedOut.get()) {
                            disconnectAfterSyncTimeout();
                            throw commandTimeout(timeoutMs);
                        }
                        break;
                    }
                    int allowed = Math.min(read, MAX_STREAM_OUTPUT_BYTES - rawBytes.size());
                    if (allowed > 0) {
                        rawBytes.write(buffer, 0, allowed);
                    }
                    String snapshot = rawBytes.toString(StandardCharsets.UTF_8.name());
                    if (waitForInjectionExit && hasCompleteInjectionExit(snapshot)) {
                        break;
                    }
                    if (snapshot.contains(SHELL_END_MARKER)) {
                        break;
                    }
                    if (rawBytes.size() >= MAX_STREAM_OUTPUT_BYTES) {
                        Log.w(TAG, "ADB shell 输出达到上限，提前截断: " + MAX_STREAM_OUTPUT_BYTES);
                        break;
                    }
                }
                return stripShellEndMarker(rawBytes.toString(StandardCharsets.UTF_8.name()));
            } finally {
                input.close();
            }
        } finally {
            timeout.cancel(false);
            stream.close();
        }
    }

    static boolean hasCompleteInjectionExit(@NonNull String output) {
        return COMPLETE_INJECTION_EXIT_PATTERN.matcher(output).find();
    }

    @NonNull
    /**
     * 沿用 RootShellEnvelope 约定（标记 LF_ROOT_V1）：命令自成会话 + 自超时整组自杀，
     * 命令卡死或客户端掉线都不会在设备上留下常驻 root 进程；标记也便于跨工程统一回收。
     * 看门狗子 shell 捕获 TERM 主动杀死其 sleep 子进程，杜绝每次命令残留孤儿 sleep。
     */
    static String wrapRootEnvelope(@NonNull String command, long timeoutMs) {
        String marker = "LF_ROOT_V1=" + java.util.UUID.randomUUID().toString().replace("-", "");
        long seconds = Math.max(5L, (Math.max(timeoutMs, 0L) + 4000L) / 1000L);
        String inner = marker + "; lf_v1_sid=$$; "
                + "( sleep " + seconds + " & lf_v1_sp=$!; "
                + "trap 'kill -9 $lf_v1_sp 2>/dev/null; exit 0' TERM; "
                + "wait $lf_v1_sp; kill -9 -$lf_v1_sid 2>/dev/null ) </dev/null >/dev/null 2>&1 & lf_v1_td=$!; "
                + "sh -c " + quoteRootShellArg(command) + " </dev/null; lf_v1_rc=$?; "
                + "kill -TERM $lf_v1_td 2>/dev/null; exit $lf_v1_rc";
        // 必须前台运行：mksh 会把后台作业的 stdin 换成 /dev/null。
        return "/system/bin/setsid sh -c " + quoteRootShellArg(inner);
    }

    private static String quoteRootShellArg(String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }

    static String frameShellCommand(@NonNull String command) {
        return command + "\nprintf '\\n" + SHELL_END_MARKER + "\\n'\n";
    }

    @NonNull
    static String stripShellEndMarker(@NonNull String output) {
        int markerIndex = output.indexOf(SHELL_END_MARKER);
        String commandOutput = markerIndex >= 0 ? output.substring(0, markerIndex) : output;
        return commandOutput.trim();
    }

    @NonNull
    private static SocketTimeoutException commandTimeout(long timeoutMs) {
        return new SocketTimeoutException("ADB shell timed out after " + timeoutMs + " ms");
    }

    static boolean isRemoteShellClosed(@NonNull IOException error) {
        return "Stream closed.".equals(error.getMessage())
                || "Stream closed".equals(error.getMessage());
    }

    static boolean isRootIdentity(@NonNull String identity) {
        return ROOT_ID_PATTERN.matcher(identity.trim()).find();
    }

    private void pushStreamLocked(@NonNull InputStream input,
                                  @NonNull String remotePath) throws Exception {
        pushStreamLocked(input, remotePath, SYNC_TIMEOUT_MS, -1L, null);
    }

    private void pushStreamLocked(@NonNull InputStream input,
                                  @NonNull String remotePath,
                                  long timeoutMs,
                                  long totalBytes,
                                  PushProgressListener listener) throws Exception {
        AtomicBoolean timedOut = new AtomicBoolean(false);
        AdbStream stream = openStreamTimed("sync:", timeoutMs);
        ScheduledFuture<?> timeout = TIMEOUT_EXECUTOR.schedule(() -> {
            timedOut.set(true);
            try {
                stream.close();
            } catch (Exception error) {
                Log.w(TAG, "关闭超时 ADB sync 失败", error);
            }
        }, timeoutMs, TimeUnit.MILLISECONDS);
        try (AdbStream ignored = stream;
             OutputStream output = stream.openOutputStream();
             InputStream response = stream.openInputStream()) {
            byte[] path = (remotePath + ",33206").getBytes(StandardCharsets.UTF_8);
            writeSyncHeader(output, "SEND", path.length);
            output.write(path);
            byte[] buffer = new byte[16 * 1024];
            long written = 0L;
            int length;
            while ((length = input.read(buffer)) > 0) {
                writeSyncHeader(output, "DATA", length);
                output.write(buffer, 0, length);
                written += length;
                if (listener != null) listener.onProgress(written, totalBytes);
            }
            writeSyncHeader(output, "DONE", (int) (System.currentTimeMillis() / 1000L));
            output.flush();
            readSyncStatus(response);
        } catch (Exception error) {
            if (!timedOut.get()) {
                throw error;
            }
            disconnectAfterSyncTimeout();
            throw commandTimeout(timeoutMs);
        } finally {
            timeout.cancel(false);
        }
    }

    /**
     * 带超时的 stream 建立。ADB 库在连接半死时会让 openStream 永久 wait（无超时），
     * 调用线程因此同时持有命令锁与引擎操作锁，会把整个运行时 worker 焊死；
     * 这里用看门狗限定建流时长，超时后主动断开连接以释放底层等待。
     */
    @NonNull
    private AdbStream openStreamTimed(@NonNull String destination, long timeoutMs) throws Exception {
        Future<AdbStream> pending = STREAM_OPEN_EXECUTOR.submit(() -> manager.openStream(destination));
        try {
            return pending.get(timeoutMs, TimeUnit.MILLISECONDS);
        } catch (TimeoutException error) {
            pending.cancel(true);
            Log.w(TAG, "ADB stream 建立超时: " + destination);
            disconnectAfterSyncTimeout();
            throw commandTimeout(timeoutMs);
        } catch (ExecutionException error) {
            Throwable cause = error.getCause();
            if (cause instanceof Exception) throw (Exception) cause;
            throw new IOException("ADB stream 建立失败", cause);
        }
    }

    private void disconnectAfterSyncTimeout() {
        CONNECTION_GENERATION.incrementAndGet();
        verifiedRootGeneration = -1L;
        try {
            manager.disconnect();
        } catch (Exception error) {
            Log.w(TAG, "重置超时 ADB 会话失败", error);
        }
    }

    private static void writeSyncHeader(@NonNull OutputStream output,
                                        @NonNull String id,
                                        int argument) throws Exception {
        ByteBuffer header = ByteBuffer.allocate(8).order(ByteOrder.LITTLE_ENDIAN);
        header.put(id.getBytes(StandardCharsets.US_ASCII));
        header.putInt(argument);
        output.write(header.array());
    }

    static void readSyncStatus(@NonNull InputStream input) throws Exception {
        byte[] id = new byte[4];
        readFully(input, id);
        String status = new String(id, StandardCharsets.US_ASCII);
        if ("OKAY".equals(status)) {
            return;
        }
        if (!"FAIL".equals(status)) {
            throw new IllegalStateException("ADB sync 返回未知状态: " + status);
        }
        int length = readIntLe(input);
        if (length < 0 || length > 64 * 1024) {
            throw new IllegalStateException("ADB sync 错误响应长度无效");
        }
        byte[] message = new byte[length];
        readFully(input, message);
        throw new IllegalStateException("ADB sync 推送失败: " + status + " "
                + new String(message, StandardCharsets.UTF_8));
    }

    private static int readIntLe(@NonNull InputStream input) throws Exception {
        byte[] bytes = new byte[4];
        readFully(input, bytes);
        return ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN).getInt();
    }

    private static void readFully(@NonNull InputStream input, @NonNull byte[] buffer) throws Exception {
        int offset = 0;
        while (offset < buffer.length) {
            int read = input.read(buffer, offset, buffer.length - offset);
            if (read <= 0) {
                throw new IllegalStateException("ADB sync 响应提前结束");
            }
            offset += read;
        }
    }

    @NonNull
    private static String firstLine(@NonNull String value) {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                new java.io.ByteArrayInputStream(value.getBytes(StandardCharsets.UTF_8)),
                StandardCharsets.UTF_8))) {
            String line = reader.readLine();
            return line == null ? "" : line.trim();
        } catch (Exception ignored) {
            return "";
        }
    }

    @NonNull
    private static String safeMessage(@NonNull Exception error) {
        String message = error.getMessage();
        return message == null ? error.getClass().getSimpleName() : message;
    }

    @NonNull
    private static String json(@NonNull String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}

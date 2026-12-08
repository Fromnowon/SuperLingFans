package com.zzh.superlingfans.runtime;

import android.os.Build;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.BuildConfig;
import com.zzh.superlingfans.adb.AdbShellClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * 把一次诊断日志导出需要的全部现场证据打成一个 JSON 包。
 *
 * <p>分七层，按问题类型倒推：元信息、身份与车型、功能状态、诊断时间线、
 * 车机 logcat、内核崩溃留存、注入器现场。任何一层失败都只记进 collection，
 * 不中断其余层——用户往往只有一次反馈机会，缺一层也比拿不到包强。</p>
 *
 * <p>体积：原始目标 4MB 以内，各层按 maxChars 独立裁剪并打 truncated 标记。</p>
 */
public final class DiagnosticBundleCollector {
    public static final String SYMPTOM_KEYS = "keys";
    public static final String SYMPTOM_NO_EFFECT = "no_effect";
    public static final String SYMPTOM_REBOOT = "reboot";
    public static final String SYMPTOM_LAG = "lag";
    public static final String SYMPTOM_OTHER = "other";

    private static final int MAX_TAG_LOGCAT_CHARS = 120_000;
    private static final int MAX_CRASH_LOGCAT_CHARS = 160_000;
    private static final int MAX_SYSTEM_LOGCAT_CHARS = 200_000;
    private static final int MAX_EVENTS_LOGCAT_CHARS = 60_000;
    private static final int MAX_DMESG_CHARS = 80_000;
    private static final int MAX_RAMOOPS_CHARS = 24_000;
    private static final int MAX_PMSG_CHARS = 8_000;
    private static final int MAX_PROP_CHARS = 12_000;
    private static final int MAX_TMP_LISTING_CHARS = 24_000;
    private static final int MAX_DAEMON_LOG_CHARS = 24_000;
    private static final int MAX_PROCESS_CHARS = 40_000;
    private static final int MAX_SYSTEM_LOGCAT_LINES = 3_000;

    /** 采集所需的外部数据；由运行时提供，避免采集器反向依赖上层实现。 */
    public interface Sources {
        @NonNull String stateJson();

        @NonNull String featureCatalogJson();

        @NonNull String diagnosticsJson();

        @NonNull Set<String> diagnosticTags();

        /** 当前车型标签，如 F510S / F510C / HUAQIN。 */
        @NonNull String vehicleProfileLabel();

        /** 当前目录变体标识，如 f510s / huaqin。 */
        @NonNull String variantId();
    }

    public static final class Result {
        @NonNull public final String json;
        @NonNull public final String exportId;
        public final long byteSize;
        public final int failedSections;
        @NonNull public final List<String> failedSectionNames;

        Result(@NonNull String json, @NonNull String exportId, long byteSize, int failedSections,
               @NonNull List<String> failedSectionNames) {
            this.json = json;
            this.exportId = exportId;
            this.byteSize = byteSize;
            this.failedSections = failedSections;
            this.failedSectionNames = failedSectionNames;
        }
    }

    @Nullable private final AdbShellClient adbClient;

    public DiagnosticBundleCollector(@Nullable AdbShellClient adbClient) {
        this.adbClient = adbClient;
    }

    @NonNull
    public Result collect(@NonNull Sources sources, @NonNull String symptom,
                          @NonNull String note) {
        JSONObject root = new JSONObject();
        JSONObject collection = new JSONObject();
        JSONArray features = new JSONArray();
        JSONObject timeline = new JSONObject();
        JSONObject logcat = new JSONObject();
        JSONObject kernel = new JSONObject();
        JSONObject remote = new JSONObject();

        String exportId = buildExportId();
        String createdAt = isoNow();
        String bootId = "";

        put(root, "schema", 1);
        put(root, "exportId", exportId);
        put(root, "createdAt", createdAt);
        put(root, "symptom", symptom);
        put(root, "note", note);

        // L3 诊断时间线：先取，它的 bootId 要进 meta。
        JSONObject timelineObject = parseObject(sources.diagnosticsJson());
        if (timelineObject == null) {
            markFailed(collection, "timeline", "诊断时间线不可读");
        } else {
            bootId = timelineObject.optString("bootId", "");
            put(timeline, "truncated", timelineObject.optBoolean("truncated"));
            put(timeline, "bootStartedAt", timelineObject.optLong("bootStartedAt"));
            put(timeline, "vehicleConnected", timelineObject.optBoolean("vehicleConnected"));
            JSONArray entries = timelineObject.optJSONArray("entries");
            put(timeline, "entries", entries == null ? new JSONArray() : entries);
            markOk(collection, "timeline", timelineObject.optJSONArray("entries") == null
                    ? 0 : timelineObject.optJSONArray("entries").length());
        }

        // L1 运行状态与身份。
        JSONObject state = parseObject(sources.stateJson());
        if (state == null) {
            markFailed(collection, "state", "运行状态不可读");
            put(root, "state", sources.stateJson());
        } else {
            put(root, "state", state);
            markOk(collection, "state", 0);
        }

        // L2 功能目录。
        JSONArray catalog = parseArray(sources.featureCatalogJson());
        if (catalog == null) {
            markFailed(collection, "features", "功能目录不可读");
        } else {
            features = catalog;
            markOk(collection, "features", catalog.length());
        }

        // L0 元信息。
        JSONObject meta = new JSONObject();
        put(meta, "appVersion", BuildConfig.VERSION_NAME);
        put(meta, "versionCode", BuildConfig.VERSION_CODE);
        put(meta, "buildType", buildType());
        put(meta, "distribution", "OPEN_SOURCE");
        put(meta, "bootId", bootId);
        put(meta, "capturedAt", createdAt);
        put(meta, "androidRelease", Build.VERSION.RELEASE);
        put(meta, "sdk", Build.VERSION.SDK_INT);
        put(meta, "model", Build.MODEL);
        put(meta, "brand", Build.BRAND);
        if (state != null) {
            JSONObject device = state.optJSONObject("device");
            if (device != null) {
                put(meta, "systemVersion", device.optString("display", ""));
                put(meta, "productName", device.optString("product", ""));
            }
            put(meta, "manualVehicleModel", state.optString("manualVehicleModel", ""));
        }
        put(meta, "profile", sources.vehicleProfileLabel());
        put(meta, "variantId", sources.variantId());
        put(root, "meta", meta);

        // L4-L6 车机侧证据。ADB 不通时一次性跳过，避免每项各等一次连接超时。
        boolean adbReady = probeAdb(collection);
        if (adbReady) {
            collectLogcat(sources, logcat, collection);
            collectKernel(kernel, collection);
            collectRemote(remote, collection);
        } else {
            for (String name : Arrays.asList("logcat", "kernel", "remote")) {
                markFailed(collection, name, "ADB_NOT_CONNECTED");
            }
        }

        put(root, "features", features);
        put(root, "timeline", timeline);
        put(root, "logcat", logcat);
        put(root, "kernel", kernel);
        put(root, "remote", remote);

        int failed = 0;
        List<String> failedNames = new ArrayList<>();
        java.util.Iterator<String> keys = collection.keys();
        while (keys.hasNext()) {
            String key = keys.next();
            JSONObject item = collection.optJSONObject(key);
            if (item != null && !item.optBoolean("ok", true)) {
                failed++;
                failedNames.add(key);
            }
        }
        java.util.Collections.sort(failedNames);
        put(collection, "adbReady", adbReady);
        put(collection, "failedCount", failed);
        put(collection, "failedNames", new JSONArray(failedNames));
        put(root, "collection", collection);

        String json = root.toString();
        return new Result(json, exportId,
                json.getBytes(java.nio.charset.StandardCharsets.UTF_8).length,
                failed, failedNames);
    }

    private boolean probeAdb(@NonNull JSONObject collection) {
        if (adbClient == null) {
            markFailed(collection, "adb", "ADB_NOT_AVAILABLE");
            return false;
        }
        long startedAt = android.os.SystemClock.elapsedRealtime();
        try {
            boolean ready = adbClient.isConnected() || adbClient.connect();
            mark(collection, "adb", ready, ready ? null : "ADB_NOT_CONNECTED", startedAt, 0);
            return ready;
        } catch (Exception error) {
            mark(collection, "adb", false, safeMessage(error), startedAt, 0);
            return false;
        }
    }

    /** 每个 shell 命令独立计时与容错；单条失败不影响其它条。 */
    private void collectLogcat(@NonNull Sources sources, @NonNull JSONObject logcat,
                               @NonNull JSONObject collection) {
        runShell(collection, "logcatCrash",
                "logcat -d -b crash -v threadtime -t 2000",
                MAX_CRASH_LOGCAT_CHARS, value -> put(logcat, "crash", value));

        // 系统日志按关键 tag 过滤，全量会把 4MB 缓冲区塞满且噪音极大。
        String system = buildSystemLogcatCommand();
        runShell(collection, "logcatSystem", system, MAX_SYSTEM_LOGCAT_CHARS,
                value -> put(logcat, "system", value));

        Set<String> tags = sources.diagnosticTags();
        if (tags.isEmpty()) {
            markSkipped(collection, "logcatTags", "当前车型未声明插件日志 tag");
        } else {
            String command = buildTagLogcatCommand(tags);
            runShell(collection, "logcatTags", command, MAX_TAG_LOGCAT_CHARS,
                    value -> put(logcat, "tags", value));
        }

        runShell(collection, "logcatEvents",
                "logcat -d -b events -t 1000 -v epoch | grep -E 'am_crash|am_anr|am_proc_died|am_kill|boot_progress'",
                MAX_EVENTS_LOGCAT_CHARS, value -> put(logcat, "events", value));
    }

    private void collectKernel(@NonNull JSONObject kernel, @NonNull JSONObject collection) {
        runShell(collection, "dmesg", "dmesg | tail -800", MAX_DMESG_CHARS,
                value -> put(kernel, "dmesg", value));
        runShell(collection, "consoleRamoops",
                "cat /sys/fs/pstore/console-ramoops 2>/dev/null | tail -200",
                MAX_RAMOOPS_CHARS, value -> put(kernel, "consoleRamoops", value));
        runShell(collection, "pmsgRamoops",
                "cat /sys/fs/pstore/pmsg-ramoops-0 2>/dev/null | tail -100",
                MAX_PMSG_CHARS, value -> put(kernel, "pmsgRamoops", value));
    }

    private void collectRemote(@NonNull JSONObject remote, @NonNull JSONObject collection) {
        runShell(collection, "props",
                "getprop | grep -E 'debug\\.lf|persist\\.vendor\\.sgmw|ro\\.build\\.display|ro\\.build\\.version|ro\\.product|ro\\.software'",
                MAX_PROP_CHARS, value -> put(remote, "props", value));
        runShell(collection, "tmpListing",
                "ls -l /data/local/tmp | head -200",
                MAX_TMP_LISTING_CHARS, value -> put(remote, "tmpListing", value));
        runShell(collection, "injectorRelease",
                "cat /data/local/tmp/lingfans-inject.release.json 2>/dev/null",
                MAX_PROP_CHARS, value -> put(remote, "injectorRelease", value));
        runShell(collection, "daemonLog",
                "tail -200 /data/local/tmp/lf_super_hook_root_daemon.log 2>/dev/null",
                MAX_DAEMON_LOG_CHARS, value -> put(remote, "daemonLog", value));
        runShell(collection, "rulesDirectory",
                "ls -l /data/local/tmp/js 2>/dev/null",
                MAX_TMP_LISTING_CHARS, value -> put(remote, "rulesDirectory", value));
        runShell(collection, "processes", "ps -A", MAX_PROCESS_CHARS,
                value -> put(remote, "processes", value));
    }

    private interface Sink {
        void accept(@NonNull String value);
    }

    private void runShell(@NonNull JSONObject collection, @NonNull String name,
                          @NonNull String command, int maxChars, @NonNull Sink sink) {
        long startedAt = android.os.SystemClock.elapsedRealtime();
        try {
            String output = adbClient == null ? "ADB_NOT_AVAILABLE" : adbClient.execute(command);
            if (isFailure(output)) {
                mark(collection, name, false, output.isEmpty() ? "EMPTY_OUTPUT" : output,
                        startedAt, 0);
                return;
            }
            String limited = limit(output, maxChars);
            sink.accept(limited);
            mark(collection, name, true, null, startedAt, limited.length());
        } catch (Exception error) {
            mark(collection, name, false, safeMessage(error), startedAt, 0);
        }
    }

    @NonNull
    static String buildSystemLogcatCommand() {
        // 只保留与 Hook、窗口、输入、崩溃强相关的 tag；全量抓会把缓冲区噪音全带进来。
        return "logcat -d -b main,system -t " + MAX_SYSTEM_LOGCAT_LINES + " -v epoch"
                + " -s AndroidRuntime:E ActivityManager:I WindowManager:I InputDispatcher:I"
                + " InputReader:I Watchdog:W DEBUG:I Frida:V frida:V"
                + " SuperLingFansAdb:I LF_ROOT_V1:V '*:S'";
    }

    @NonNull
    static String buildTagLogcatCommand(@NonNull Set<String> tags) {
        StringBuilder command = new StringBuilder("logcat -d -t 800 -v epoch");
        for (String tag : tags) {
            String safe = tag.trim();
            if (safe.isEmpty() || !safe.matches("[A-Za-z0-9_.\\-]{1,48}")) continue;
            command.append(" -s ").append(safe).append(":V");
        }
        return command.append(" '*:S'").toString();
    }

    static boolean isFailure(@Nullable String value) {
        return value == null || value.isEmpty()
                || value.startsWith("ADB_NOT_CONNECTED")
                || value.startsWith("ADB_NOT_AVAILABLE")
                || value.startsWith("ADB_ERROR:");
    }

    /** 按字符截断并显式标注，避免把「被裁剪」误读成「本来就没有」。 */
    @NonNull
    static String limit(@NonNull String value, int maxChars) {
        if (value.length() <= maxChars) return value;
        return value.substring(value.length() - maxChars)
                + "\n[已截断，仅保留末尾 " + maxChars + " 字符]";
    }

    @NonNull
    private static String buildExportId() {
        String stamp = new SimpleDateFormat("yyyyMMdd-HHmmss", Locale.CHINA).format(new Date());
        String tail = Long.toHexString(System.nanoTime() & 0xFFFFFFL);
        while (tail.length() < 6) tail = "0" + tail;
        return stamp + "-" + tail;
    }

    @NonNull
    private static String isoNow() {
        return new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ssXXX", Locale.CHINA).format(new Date());
    }

    @NonNull
    private static String buildType() {
        return BuildConfig.DEBUG ? "debug" : "release";
    }

    @Nullable
    private static JSONObject parseObject(@NonNull String value) {
        try {
            return value.trim().startsWith("{") ? new JSONObject(value) : null;
        } catch (Exception error) {
            return null;
        }
    }

    @Nullable
    private static JSONArray parseArray(@NonNull String value) {
        try {
            return value.trim().startsWith("[") ? new JSONArray(value) : null;
        } catch (Exception error) {
            return null;
        }
    }

    private static void markOk(@NonNull JSONObject collection, @NonNull String name, int size) {
        mark(collection, name, true, null, 0L, size);
    }

    private static void markFailed(@NonNull JSONObject collection, @NonNull String name,
                                   @NonNull String error) {
        mark(collection, name, false, error, 0L, 0);
    }

    private static void markSkipped(@NonNull JSONObject collection, @NonNull String name,
                                    @NonNull String reason) {
        JSONObject item = new JSONObject();
        put(item, "ok", true);
        put(item, "skipped", true);
        put(item, "reason", reason);
        put(collection, name, item);
    }

    private static void mark(@NonNull JSONObject collection, @NonNull String name, boolean ok,
                             @Nullable String error, long startedAt, int size) {
        JSONObject item = new JSONObject();
        put(item, "ok", ok);
        if (error != null && !error.isEmpty()) put(item, "error", limit(error, 400));
        if (startedAt > 0) {
            put(item, "elapsedMs",
                    Math.max(0L, android.os.SystemClock.elapsedRealtime() - startedAt));
        }
        if (size > 0) put(item, "chars", size);
        put(collection, name, item);
    }

    @NonNull
    private static String safeMessage(@NonNull Exception error) {
        String message = error.getMessage();
        return message == null || message.isEmpty() ? error.getClass().getSimpleName() : message;
    }

    private static void put(@NonNull JSONObject target, @NonNull String key,
                            @Nullable Object value) {
        try {
            target.put(key, value == null ? JSONObject.NULL : value);
        } catch (Exception ignored) {
            // put 只可能因非法键抛错，键全部由本类常量提供。
        }
    }

    @NonNull
    public static Set<String> normalizeTags(@Nullable Set<String> tags) {
        Set<String> result = new LinkedHashSet<>();
        if (tags == null) return result;
        for (String tag : tags) {
            if (tag == null) continue;
            String safe = tag.trim();
            if (safe.isEmpty() || !safe.matches("[A-Za-z0-9_.\\-]{1,48}")) continue;
            result.add(safe);
        }
        return result;
    }
}

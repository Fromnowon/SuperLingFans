package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.HashSet;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Pattern;

/** 当前车机启动周期内所有插件共享的持久化诊断时间线。 */
public final class PluginDiagnosticLogStore {
    public static final int MAX_ENTRIES = 5_000;
    public static final long MAX_BYTES = 5L * 1024L * 1024L;
    static final long MERGE_WINDOW_MS = 60_000L;
    private static final int MAGIC = 0x4c465044;
    private static final int VERSION = 2;
    private static final int MAX_SUMMARY_CHARS = 600;
    private static final int MAX_DETAIL_BYTES = 2 * 1024;
    private static final long FLUSH_DELAY_MS = 350L;
    private static final Pattern KEY_VALUE_SECRET = Pattern.compile(
            "(?i)\\b(password|passwd|pwd|psk|token|api[-_ ]?key|secret|ssid|bssid|mac|"
                    + "ip(?:address)?|gateway)\\b\\s*[:=]\\s*([^\\s,;}]+|\\\"[^\\\"]*\\\")");
    private static final Pattern IPV4 = Pattern.compile(
            "(?<![0-9])(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![0-9])");
    private static final Pattern MAC = Pattern.compile(
            "(?i)(?<![0-9a-f])(?:[0-9a-f]{2}:){5}[0-9a-f]{2}(?![0-9a-f])");
    private static final Pattern LEGACY_SUPER_PLUGIN_NAME = Pattern.compile(
            "(?i)lingfans-inject");
    private static final Pattern INTERNAL_SUPER_PLUGIN_READY = Pattern.compile(
            "(?i)injectorReady");
    private static final Pattern INTERNAL_INJECT_TERM = Pattern.compile(
            "(?i)\\binject(?:or)?\\b");
    private static final Pattern SUPER_PLUGIN_NAME_SPACING = Pattern.compile(
            "lingfans 超级插件\\s+(?=[\\u3400-\\u9fff])");

    interface Clock { long currentTimeMillis(); }

    public enum Level {
        NORMAL("normal"), ATTENTION("attention"), ERROR("error");
        @NonNull final String jsonValue;
        Level(@NonNull String jsonValue) { this.jsonValue = jsonValue; }
    }

    public static final class Entry {
        public final long eventId;
        public final long timestampMillis;
        public long lastTimestampMillis;
        @NonNull public final String featureId;
        @NonNull public final String featureName;
        @NonNull public final String stage;
        @NonNull public final Level level;
        @NonNull public final String summary;
        @NonNull public final String detail;
        public final int retryAttempt;
        public int repeatCount;
        @NonNull final String sourceKey;

        Entry(long eventId, long timestampMillis, long lastTimestampMillis,
              @NonNull String featureId, @NonNull String featureName,
              @NonNull String stage, @NonNull Level level, @NonNull String summary,
              @NonNull String detail, int retryAttempt, int repeatCount) {
            this(eventId, timestampMillis, lastTimestampMillis, featureId, featureName, stage,
                    level, summary, detail, retryAttempt, repeatCount, "");
        }

        Entry(long eventId, long timestampMillis, long lastTimestampMillis,
              @NonNull String featureId, @NonNull String featureName,
              @NonNull String stage, @NonNull Level level, @NonNull String summary,
              @NonNull String detail, int retryAttempt, int repeatCount,
              @NonNull String sourceKey) {
            this.eventId = eventId;
            this.timestampMillis = timestampMillis;
            this.lastTimestampMillis = lastTimestampMillis;
            this.featureId = featureId;
            this.featureName = featureName;
            this.stage = stage;
            this.level = level;
            this.summary = summary;
            this.detail = detail;
            this.retryAttempt = retryAttempt;
            this.repeatCount = repeatCount;
            this.sourceKey = sourceKey;
        }
    }

    private final Object lock = new Object();
    private final File file;
    private final int maxEntries;
    private final long maxBytes;
    private final Clock clock;
    private final ArrayDeque<Entry> entries = new ArrayDeque<>();
    private final Set<String> sourceKeys = new HashSet<>();
    private final ScheduledExecutorService writer = Executors.newSingleThreadScheduledExecutor(r -> {
        Thread thread = new Thread(r, "plugin-diagnostic-writer");
        thread.setDaemon(true);
        return thread;
    });
    @Nullable private ScheduledFuture<?> pendingFlush;
    @NonNull private String bootId = "";
    private long bootStartedAt;
    private long nextEventId = 1L;
    private boolean truncated;

    public PluginDiagnosticLogStore(@NonNull File directory) {
        this(new File(directory, "plugin-diagnostics.bin"), MAX_ENTRIES, MAX_BYTES,
                System::currentTimeMillis);
    }

    PluginDiagnosticLogStore(@NonNull File file, int maxEntries, long maxBytes,
                             @NonNull Clock clock) {
        this.file = file;
        this.maxEntries = maxEntries;
        this.maxBytes = maxBytes;
        this.clock = clock;
        load();
    }

    public void ensureBoot(@NonNull String currentBootId) {
        ensureBoot(currentBootId, clock.currentTimeMillis());
    }

    public void ensureBoot(@NonNull String currentBootId, long startedAtMillis) {
        synchronized (lock) {
            String safeBootId = cleanText(currentBootId, "unknown", 160);
            if (safeBootId.equals(bootId)) return;
            bootId = safeBootId;
            bootStartedAt = Math.max(0L, startedAtMillis);
            nextEventId = 1L;
            entries.clear();
            sourceKeys.clear();
            truncated = false;
            persistLocked();
        }
    }

    public void recordSystem(@NonNull Level level, @NonNull String stage,
                             @NonNull String summary) {
        record("", "系统", stage, level, summary, "", 0);
    }

    public void record(@NonNull String featureId, @NonNull String featureName,
                       @NonNull String stage, @NonNull Level level,
                       @NonNull String summary, @Nullable String detail, int retryAttempt) {
        synchronized (lock) {
            long now = clock.currentTimeMillis();
            String safeFeatureId = cleanText(featureId, "", 160);
            String safeFeatureName = cleanText(featureName, "插件", 160);
            String safeStage = cleanText(stage, "运行", 120);
            String safeSummary = redact(cleanText(summary, "状态已更新", MAX_SUMMARY_CHARS));
            String safeDetail = limitUtf8(redact(normalizeDetail(detail)), MAX_DETAIL_BYTES);
            Entry mergeTarget = findMergeTarget(safeFeatureId, safeStage, level,
                    safeSummary, safeDetail, now);
            if (mergeTarget != null) {
                mergeTarget.repeatCount++;
                mergeTarget.lastTimestampMillis = now;
            } else {
                entries.addLast(new Entry(nextEventId++, now, now, safeFeatureId,
                        safeFeatureName, safeStage, level, safeSummary, safeDetail,
                        Math.max(0, retryAttempt), 1));
            }
            trimLocked();
            if (level == Level.ERROR) persistLocked();
            else scheduleFlushLocked();
        }
    }

    public void recordExternal(long timestampMillis, @NonNull String featureId,
                               @NonNull String featureName, @NonNull String stage,
                               @NonNull Level level, @NonNull String summary,
                               @Nullable String detail, @NonNull String sourceKey) {
        synchronized (lock) {
            String safeSourceKey = cleanText(sourceKey, "", 800);
            if (!safeSourceKey.isEmpty() && sourceKeys.contains(safeSourceKey)) return;
            String safeDetail = limitUtf8(redact(normalizeDetail(detail)), MAX_DETAIL_BYTES);
            Entry entry = new Entry(nextEventId++, timestampMillis, timestampMillis,
                    cleanText(featureId, "", 160), cleanText(featureName, "插件", 160),
                    cleanText(stage, "运行", 120), level,
                    redact(cleanText(summary, "状态已更新", MAX_SUMMARY_CHARS)),
                    safeDetail, 0, 1, safeSourceKey);
            entries.addLast(entry);
            if (!safeSourceKey.isEmpty()) sourceKeys.add(safeSourceKey);
            trimLocked();
            if (level == Level.ERROR) persistLocked();
            else scheduleFlushLocked();
        }
    }

    public void clearCurrentBoot() {
        synchronized (lock) {
            entries.clear();
            sourceKeys.clear();
            truncated = false;
            nextEventId = 1L;
            persistLocked();
        }
    }

    public void flushNow() {
        synchronized (lock) { persistLocked(); }
    }

    @NonNull
    public String toJson(@Nullable String featureFilter, @Nullable String levelFilter,
                         boolean vehicleConnected) {
        synchronized (lock) {
            String wantedFeature = featureFilter == null ? "" : featureFilter.trim();
            String wantedLevel = levelFilter == null ? "" : levelFilter.trim();
            Map<String, String> plugins = new LinkedHashMap<>();
            for (Entry entry : entries) {
                if (!entry.featureId.isEmpty()) plugins.put(entry.featureId, entry.featureName);
            }
            StringBuilder json = new StringBuilder("{\"bootId\":");
            appendJson(json, bootId);
            json.append(",\"bootStartedAt\":").append(bootStartedAt)
                    .append(",\"vehicleConnected\":").append(vehicleConnected)
                    .append(",\"truncated\":").append(truncated)
                    .append(",\"plugins\":[");
            int pluginIndex = 0;
            for (Map.Entry<String, String> plugin : plugins.entrySet()) {
                if (pluginIndex++ > 0) json.append(',');
                json.append("{\"id\":"); appendJson(json, plugin.getKey());
                json.append(",\"name\":"); appendJson(json, plugin.getValue());
                json.append('}');
            }
            json.append("],\"entries\":[");
            List<Entry> current = new ArrayList<>(entries);
            int eventIndex = 0;
            for (int index = current.size() - 1; index >= 0; index--) {
                Entry entry = current.get(index);
                if (!wantedFeature.isEmpty() && !wantedFeature.equals(entry.featureId)) continue;
                if (!wantedLevel.isEmpty() && !wantedLevel.equals(entry.level.jsonValue)) continue;
                if (eventIndex++ > 0) json.append(',');
                appendEntryJson(json, entry);
            }
            return json.append("]}").toString();
        }
    }

    @NonNull List<Entry> snapshot() {
        synchronized (lock) { return new ArrayList<>(entries); }
    }

    @Nullable
    private Entry findMergeTarget(@NonNull String featureId, @NonNull String stage,
                                  @NonNull Level level, @NonNull String summary,
                                  @NonNull String detail, long now) {
        java.util.Iterator<Entry> iterator = entries.descendingIterator();
        while (iterator.hasNext()) {
            Entry entry = iterator.next();
            if (now - entry.lastTimestampMillis > MERGE_WINDOW_MS) return null;
            if (entry.featureId.equals(featureId) && entry.stage.equals(stage)
                    && entry.level == level && entry.summary.equals(summary)
                    && entry.detail.equals(detail)) return entry;
        }
        return null;
    }

    private void trimLocked() {
        while (entries.size() > maxEntries || estimatedBytesLocked() > maxBytes) {
            Entry removed = entries.removeFirst();
            if (!removed.sourceKey.isEmpty()) sourceKeys.remove(removed.sourceKey);
            truncated = true;
        }
    }

    private long estimatedBytesLocked() {
        long bytes = 64L + utf8Length(bootId);
        for (Entry entry : entries) {
            bytes += 72L + utf8Length(entry.featureId) + utf8Length(entry.featureName)
                    + utf8Length(entry.stage) + utf8Length(entry.summary) + utf8Length(entry.detail);
            bytes += utf8Length(entry.sourceKey);
        }
        return bytes;
    }

    private void scheduleFlushLocked() {
        if (pendingFlush != null && !pendingFlush.isDone()) return;
        pendingFlush = writer.schedule(this::flushNow, FLUSH_DELAY_MS, TimeUnit.MILLISECONDS);
    }

    private void load() {
        synchronized (lock) {
            if (!file.isFile()) return;
            try (DataInputStream input = new DataInputStream(new BufferedInputStream(
                    new FileInputStream(file)))) {
                if (input.readInt() != MAGIC || input.readInt() != VERSION) return;
                bootId = input.readUTF();
                bootStartedAt = input.readLong();
                nextEventId = input.readLong();
                truncated = input.readBoolean();
                int count = input.readInt();
                if (count < 0 || count > maxEntries) throw new IllegalStateException("invalid count");
                for (int index = 0; index < count; index++) {
                    Entry entry = new Entry(input.readLong(), input.readLong(), input.readLong(),
                            input.readUTF(), input.readUTF(), input.readUTF(),
                            Level.valueOf(input.readUTF()), input.readUTF(), input.readUTF(),
                            input.readInt(), input.readInt(), input.readUTF());
                    entries.addLast(entry);
                    if (!entry.sourceKey.isEmpty()) sourceKeys.add(entry.sourceKey);
                }
            } catch (EOFException ignored) {
                resetCorruptLocked();
            } catch (Exception ignored) {
                resetCorruptLocked();
            }
        }
    }

    private void resetCorruptLocked() {
        entries.clear(); sourceKeys.clear(); bootId = ""; bootStartedAt = 0L;
        nextEventId = 1L; truncated = false;
    }

    private void persistLocked() {
        if (pendingFlush != null) pendingFlush.cancel(false);
        pendingFlush = null;
        File parent = file.getParentFile();
        if (parent != null && !parent.isDirectory() && !parent.mkdirs()) return;
        File temporary = new File(file.getPath() + ".new");
        try (DataOutputStream output = new DataOutputStream(new BufferedOutputStream(
                new FileOutputStream(temporary)))) {
            output.writeInt(MAGIC); output.writeInt(VERSION); output.writeUTF(bootId);
            output.writeLong(bootStartedAt); output.writeLong(nextEventId);
            output.writeBoolean(truncated); output.writeInt(entries.size());
            for (Entry entry : entries) {
                output.writeLong(entry.eventId); output.writeLong(entry.timestampMillis);
                output.writeLong(entry.lastTimestampMillis); output.writeUTF(entry.featureId);
                output.writeUTF(entry.featureName); output.writeUTF(entry.stage);
                output.writeUTF(entry.level.name()); output.writeUTF(entry.summary);
                output.writeUTF(entry.detail); output.writeInt(entry.retryAttempt);
                output.writeInt(entry.repeatCount); output.writeUTF(entry.sourceKey);
            }
        } catch (Exception ignored) { return; }
        File backup = new File(file.getPath() + ".old");
        if (backup.exists() && !backup.delete()) return;
        if (file.exists() && !file.renameTo(backup)) return;
        if (!temporary.renameTo(file) && backup.isFile()) backup.renameTo(file);
        if (file.isFile() && backup.isFile()) backup.delete();
    }

    private static void appendEntryJson(@NonNull StringBuilder json, @NonNull Entry entry) {
        json.append("{\"eventId\":").append(entry.eventId)
                .append(",\"timestampMillis\":").append(entry.timestampMillis)
                .append(",\"lastTimestampMillis\":").append(entry.lastTimestampMillis)
                .append(",\"time\":"); appendJson(json, formatTime(entry.timestampMillis));
        json.append(",\"lastTime\":"); appendJson(json, formatTime(entry.lastTimestampMillis));
        json.append(",\"featureId\":"); appendJson(json, entry.featureId);
        json.append(",\"featureName\":"); appendJson(json, userFacingText(entry.featureName));
        json.append(",\"stage\":"); appendJson(json, userFacingText(entry.stage));
        json.append(",\"level\":"); appendJson(json, entry.level.jsonValue);
        json.append(",\"summary\":"); appendJson(json, userFacingText(entry.summary));
        json.append(",\"detail\":"); appendJson(json, userFacingText(entry.detail));
        json.append(",\"retryAttempt\":").append(entry.retryAttempt)
                .append(",\"repeatCount\":").append(entry.repeatCount).append('}');
    }

    @NonNull public static String redact(@Nullable String value) {
        String safe = value == null ? "" : value;
        safe = KEY_VALUE_SECRET.matcher(safe).replaceAll("$1=[已隐藏]");
        safe = MAC.matcher(safe).replaceAll("[已隐藏]");
        return IPV4.matcher(safe).replaceAll("[已隐藏]");
    }

    @NonNull private static String userFacingText(@NonNull String value) {
        String safe = LEGACY_SUPER_PLUGIN_NAME.matcher(value)
                .replaceAll("lingfans 超级插件");
        safe = INTERNAL_SUPER_PLUGIN_READY.matcher(safe)
                .replaceAll("lingfans 超级插件可用");
        safe = INTERNAL_INJECT_TERM.matcher(safe).replaceAll("lingfans 超级插件");
        return SUPER_PLUGIN_NAME_SPACING.matcher(safe).replaceAll("lingfans 超级插件");
    }

    @NonNull private static String normalizeDetail(@Nullable String value) {
        if (value == null) return "";
        return value.replace('\u0000', ' ').replace("\r\n", "\n").replace('\r', '\n').trim();
    }

    @NonNull private static String cleanText(@Nullable String value, @NonNull String fallback,
                                             int maxChars) {
        String text = value == null ? "" : value.replace('\u0000', ' ').trim();
        if (text.isEmpty()) text = fallback;
        return text.length() <= maxChars ? text : text.substring(0, maxChars);
    }

    @NonNull private static String limitUtf8(@NonNull String value, int maxBytes) {
        if (utf8Length(value) <= maxBytes) return value;
        int end = value.length();
        while (end > 0 && utf8Length(value.substring(0, end)) > maxBytes) end--;
        return value.substring(0, end);
    }

    private static int utf8Length(@NonNull String value) {
        return value.getBytes(StandardCharsets.UTF_8).length;
    }

    @NonNull private static String formatTime(long value) {
        return new SimpleDateFormat("HH:mm:ss", Locale.CHINA).format(new Date(value));
    }

    private static void appendJson(@NonNull StringBuilder out, @NonNull String value) {
        out.append('\"');
        for (int index = 0; index < value.length(); index++) {
            char character = value.charAt(index);
            if (character == '\"' || character == '\\') out.append('\\').append(character);
            else if (character == '\n') out.append("\\n");
            else if (character == '\r') out.append("\\r");
            else if (character == '\t') out.append("\\t");
            else if (character < 0x20) out.append(' ');
            else out.append(character);
        }
        out.append('\"');
    }
}

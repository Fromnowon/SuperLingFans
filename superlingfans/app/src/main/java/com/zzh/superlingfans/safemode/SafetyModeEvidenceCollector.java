package com.zzh.superlingfans.safemode;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * 只读收集系统崩溃证据；任何命令失败、超时或格式异常都返回空结果，绝不猜测。
 */
public final class SafetyModeEvidenceCollector implements SafetyModeEvidenceSource {
    public interface Shell {
        @NonNull
        String execute(@NonNull String command);
    }

    private static final int MAX_DROPBOX_FILES = 10;
    private static final int MAX_TOMBSTONE_FILES = 5;
    private static final int MAX_EVIDENCE_BYTES = 64 * 1024;
    private static final String[] DROPBOX_TAGS = {
            "system_server_crash", "system_server_watchdog", "system_app_crash",
            "crash", "system_server_native_crash"
    };
    private static final Pattern DROPBOX_FILE = Pattern.compile(
            "^(" + String.join("|", DROPBOX_TAGS) + ")@(\\d+)\\.txt(?:\\.gz)?$");
    private static final Pattern PROCESS_LINE = Pattern.compile(
            "^(?:Process|Package|Cmdline|Cmd line|CMD line)\\s*:\\s*([^\\s(]+)");

    private final Shell shell;

    public SafetyModeEvidenceCollector(@NonNull Shell shell) {
        this.shell = shell;
    }

    @NonNull
    @Override
    public String currentBootReason() {
        try {
            String value = shell.execute("getprop ro.boot.bootreason").trim();
            return value.startsWith("ADB_") ? "" : value;
        } catch (Exception ignored) {
            return "";
        }
    }

    @NonNull
    @Override
    public List<SafetyModePolicy.Evidence> previousBootEvidence(long fromMillis,
                                                                long toMillis) {
        List<SafetyModePolicy.Evidence> result = new ArrayList<>();
        if (toMillis <= fromMillis) return result;
        result.addAll(readDropboxEntries(fromMillis, toMillis));
        result.addAll(readTombstoneEntries(fromMillis, toMillis));
        return result;
    }

    @NonNull
    @Override
    public List<SafetyModePolicy.Evidence> currentCrashBufferEvidence() {
        String output;
        try {
            output = shell.execute("logcat -d -b crash -v threadtime -t 300");
        } catch (Exception ignored) {
            return Collections.emptyList();
        }
        return splitCrashSections(output);
    }

    @NonNull
    private List<SafetyModePolicy.Evidence> readDropboxEntries(long fromMillis,
                                                               long toMillis) {
        List<SafetyModePolicy.Evidence> result = new ArrayList<>();
        String listing;
        try {
            listing = shell.execute("ls -1 /data/system/dropbox 2>/dev/null");
        } catch (Exception ignored) {
            return result;
        }
        int accepted = 0;
        for (String name : listing.split("\\r?\\n")) {
            Matcher matcher = DROPBOX_FILE.matcher(name.trim());
            if (!matcher.matches()) continue;
            long timeMillis;
            try {
                timeMillis = Long.parseLong(matcher.group(2));
            } catch (NumberFormatException ignored) {
                continue;
            }
            if (timeMillis < fromMillis || timeMillis > toMillis) continue;
            if (accepted >= MAX_DROPBOX_FILES) break;
            accepted++;
            String text = readRemoteText("/data/system/dropbox/" + name.trim());
            if (!text.trim().isEmpty()) {
                result.add(new SafetyModePolicy.Evidence(
                        "DROPBOX", extractProcess(text), text, timeMillis));
            }
        }
        return result;
    }

    @NonNull
    private List<SafetyModePolicy.Evidence> readTombstoneEntries(long fromMillis,
                                                                 long toMillis) {
        List<SafetyModePolicy.Evidence> result = new ArrayList<>();
        String listing;
        try {
            listing = shell.execute(
                    "ls -1t /data/tombstones 2>/dev/null | head -n " + MAX_TOMBSTONE_FILES);
        } catch (Exception ignored) {
            return result;
        }
        for (String name : listing.split("\\r?\\n")) {
            String trimmed = name.trim();
            if (trimmed.isEmpty()) continue;
            long timeMillis = remoteFileTimeMillis(trimmed);
            if (timeMillis > 0L && (timeMillis < fromMillis || timeMillis > toMillis)) {
                continue;
            }
            String text = readRemoteText("/data/tombstones/" + trimmed);
            if (!text.trim().isEmpty()) {
                result.add(new SafetyModePolicy.Evidence(
                        "TOMBSTONE", extractProcess(text), text, timeMillis));
            }
        }
        return result;
    }

    @NonNull
    private String readRemoteText(@NonNull String path) {
        try {
            String output = shell.execute("cat " + path
                    + " 2>/dev/null | head -c " + MAX_EVIDENCE_BYTES);
            if (output.startsWith("ADB_") && output.length() < 80) return "";
            return output;
        } catch (Exception ignored) {
            return "";
        }
    }

    private long remoteFileTimeMillis(@NonNull String name) {
        try {
            String output = shell.execute("stat -c %Y /data/tombstones/"
                    + name + " 2>/dev/null").trim();
            if (output.isEmpty() || output.startsWith("ADB_")) return 0L;
            return Long.parseLong(output) * 1000L;
        } catch (Exception ignored) {
            return 0L;
        }
    }

    @NonNull
    static List<SafetyModePolicy.Evidence> splitCrashSections(@Nullable String raw) {
        List<SafetyModePolicy.Evidence> result = new ArrayList<>();
        if (raw == null || raw.trim().isEmpty()) return result;
        String normalized = raw.replace("\r\n", "\n").replace("\r", "\n");
        String[] sections = normalized.split("(?m)(?=FATAL EXCEPTION|\\*\\*\\* \\*\\*\\*)");
        for (String section : sections) {
            String trimmed = section.trim();
            if (trimmed.isEmpty()) continue;
            String process = extractProcess(trimmed);
            if (process.isEmpty()) continue;
            result.add(new SafetyModePolicy.Evidence(
                    "CRASH_BUFFER", process, trimmed, 0L));
        }
        return result;
    }

    @NonNull
    static String extractProcess(@Nullable String text) {
        if (text == null || text.trim().isEmpty()) return "";
        for (String line : text.split("\\r?\\n")) {
            String trimmed = line.trim();
            Matcher matcher = PROCESS_LINE.matcher(trimmed);
            if (matcher.find()) {
                String process = normalizeProcess(matcher.group(1));
                if (!process.isEmpty()) return process;
            }
        }
        String lower = text.toLowerCase(Locale.ROOT);
        if (lower.contains("system_server")) return SafetyModePolicy.SYSTEM_SERVER;
        if (lower.contains("com.android.systemui")) return SafetyModePolicy.SYSTEM_UI;
        return "";
    }

    @NonNull
    private static String normalizeProcess(@Nullable String raw) {
        if (raw == null) return "";
        String value = raw.trim();
        int pidIndex = value.indexOf(" (pid ");
        if (pidIndex > 0) value = value.substring(0, pidIndex).trim();
        int bracketIndex = value.indexOf('[');
        if (bracketIndex > 0) value = value.substring(0, bracketIndex).trim();
        return value;
    }
}

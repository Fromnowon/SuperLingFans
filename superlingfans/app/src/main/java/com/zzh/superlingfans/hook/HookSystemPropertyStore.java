package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;

import java.util.LinkedHashMap;
import java.util.Map;

/** Reads and writes the system properties used by Hook runtime contracts. */
final class HookSystemPropertyStore {
    interface CommandRunner {
        @NonNull String execute(@NonNull String command);
    }

    private static final String SETPROP_MARKER = "LF_SUPERLINGFANS_PROP:";
    private static final String SETPROP_BATCH_OK = "LF_SUPERLINGFANS_PROP_BATCH_OK";
    private static final String SETPROP_BATCH_END = "LF_SUPERLINGFANS_PROP_BATCH_END";

    private final CommandRunner commandRunner;

    HookSystemPropertyStore(@NonNull AdbShellClient adbClient) {
        this(adbClient::execute);
    }

    HookSystemPropertyStore(@NonNull CommandRunner commandRunner) {
        this.commandRunner = commandRunner;
    }

    boolean write(@Nullable String property, @Nullable String value) {
        if (property == null || value == null) return false;
        String output = commandRunner.execute("setprop " + shellArg(property) + " "
                + shellArg(value) + "; echo " + SETPROP_MARKER + "$(getprop "
                + shellArg(property) + ")");
        if (output.startsWith("ADB_")) return false;
        return containsExactLine(output, SETPROP_MARKER + value);
    }

    boolean writeAll(@NonNull Map<String, String> values) {
        if (values.isEmpty()) return true;
        if (values.size() == 1) {
            Map.Entry<String, String> entry = values.entrySet().iterator().next();
            if (entry.getKey() == null || entry.getKey().isEmpty()
                    || entry.getValue() == null) return false;
            return write(entry.getKey(), entry.getValue());
        }
        StringBuilder command = new StringBuilder();
        for (Map.Entry<String, String> entry : values.entrySet()) {
            if (entry.getKey() == null || entry.getKey().isEmpty()
                    || entry.getValue() == null) return false;
            if (command.length() > 0) command.append(" && ");
            command.append("setprop ").append(shellArg(entry.getKey())).append(' ')
                    .append(shellArg(entry.getValue()));
        }
        command.append(" && printf '").append(SETPROP_BATCH_OK)
                .append("\\n'; getprop | grep -F");
        for (String property : values.keySet()) {
            command.append(" -e ").append(shellArg("[" + property + "]:"));
        }
        command.append("; printf '").append(SETPROP_BATCH_END).append("\\n'");
        String output = commandRunner.execute(command.toString());
        if (output.startsWith("ADB_") || !containsExactLine(output, SETPROP_BATCH_OK)
                || !containsExactLine(output, SETPROP_BATCH_END)) {
            return false;
        }
        Map<String, String> actual = parsePropertySnapshot(output, values);
        if (actual == null) return false;
        for (Map.Entry<String, String> entry : values.entrySet()) {
            if (!entry.getValue().equals(actual.get(entry.getKey()))) return false;
        }
        return true;
    }

    @Nullable
    static Map<String, String> parsePropertySnapshot(
            @Nullable String output,
            @NonNull Map<String, String> expected) {
        if (output == null || output.startsWith("ADB_")) return null;
        String[] lines = output.replace("\r", "").split("\n", -1);
        int beginIndex = -1;
        int endIndex = -1;
        for (int index = 0; index < lines.length; index++) {
            if (SETPROP_BATCH_OK.equals(lines[index])) {
                if (beginIndex >= 0) return null;
                beginIndex = index;
            }
            if (SETPROP_BATCH_END.equals(lines[index])) {
                if (endIndex >= 0) return null;
                endIndex = index;
            }
        }
        if (beginIndex < 0 || endIndex <= beginIndex) return null;
        Map<String, String> actual = new LinkedHashMap<>();
        for (int index = beginIndex + 1; index < endIndex; index++) {
            String line = lines[index];
            if (line.isEmpty()) continue;
            int separator = line.indexOf("]: [");
            if (!line.startsWith("[") || separator < 2 || !line.endsWith("]")) return null;
            String property = line.substring(1, separator);
            if (!expected.containsKey(property)) {
                continue;
            }
            if (actual.put(property,
                    line.substring(separator + 4, line.length() - 1)) != null) {
                return null;
            }
        }
        // 对于期望清空为 "" 的属性，若从未写入过或清空后 getprop 不输出该键，视作空串。
        for (Map.Entry<String, String> entry : expected.entrySet()) {
            if (!actual.containsKey(entry.getKey())) {
                if (entry.getValue().isEmpty()) {
                    actual.put(entry.getKey(), "");
                } else {
                    return null;
                }
            }
        }
        return actual.size() == expected.size() ? actual : null;
    }

    @NonNull
    String read(@Nullable String property) {
        if (property == null || property.isEmpty()) return "";
        String value = commandRunner.execute("getprop " + shellArg(property));
        if (value.startsWith("ADB_")) return "";
        return firstLine(value);
    }

    @NonNull
    static String firstLine(@Nullable String output) {
        if (output == null) return "";
        int newline = output.indexOf('\n');
        return (newline >= 0 ? output.substring(0, newline) : output).trim();
    }

    @NonNull
    static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }

    private static boolean containsExactLine(@NonNull String output,
                                             @NonNull String expected) {
        for (String line : output.replace("\r", "").split("\n")) {
            if (expected.equals(line)) return true;
        }
        return false;
    }
}

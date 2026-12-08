package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;

/** 严格解析批量快照；任何截断、重复或缺字段都拒绝整份结果。 */
public final class HookHealthSnapshotParser {
    public static final class Result {
        public final boolean valid;
        @NonNull public final String error;
        @NonNull public final Map<String, String> values;

        private Result(boolean valid, @NonNull String error,
                       @NonNull Map<String, String> values) {
            this.valid = valid;
            this.error = error;
            this.values = Collections.unmodifiableMap(values);
        }
    }

    @NonNull
    public Result parse(@NonNull String output,
                        @NonNull HookHealthSnapshotCollector.Request request) {
        String normalized = output.replace("\r", "");
        String[] lines = normalized.split("\n", -1);
        if (lines.length < 3 || !HookHealthSnapshotCollector.BEGIN.equals(lines[0])) {
            return invalid("缺少快照起始标记");
        }
        int endIndex = -1;
        boolean inProperties = false;
        boolean propertiesComplete = false;
        Map<String, String> values = new LinkedHashMap<>();
        for (int index = 1; index < lines.length; index++) {
            String line = lines[index];
            if (HookHealthSnapshotCollector.PROPERTIES_BEGIN.equals(line)) {
                if (inProperties || propertiesComplete) {
                    return invalid("存在重复属性区段");
                }
                inProperties = true;
                continue;
            }
            if (HookHealthSnapshotCollector.PROPERTIES_END.equals(line)) {
                if (!inProperties) return invalid("属性区段结束标记异常");
                inProperties = false;
                propertiesComplete = true;
                continue;
            }
            if (HookHealthSnapshotCollector.END.equals(line)) {
                if (inProperties || !propertiesComplete) {
                    return invalid("属性区段不完整");
                }
                endIndex = index;
                break;
            }
            if (inProperties && line.startsWith("[")
                    && line.contains("]: [") && line.endsWith("]")) {
                int nameEnd = line.indexOf("]: [");
                String property = line.substring(1, nameEnd);
                java.util.List<String> mappedKeys = request.propertyKeys.get(property);
                if (mappedKeys == null) continue;
                String value = line.substring(nameEnd + 4, line.length() - 1);
                for (String mappedKey : mappedKeys) {
                    if (values.put(mappedKey, value) != null) {
                        return invalid("存在重复属性字段: " + property);
                    }
                }
                continue;
            }
            if (inProperties) continue;
            int separator = line.indexOf('=');
            if (separator <= 0) {
                String detail = line.length() > 120 ? line.substring(0, 120) : line;
                return invalid("存在非法字段: line=" + index + ", value=" + detail);
            }
            String key = line.substring(0, separator);
            if (!request.requiredKeys.contains(key)) return invalid("存在未知字段: " + key);
            if (values.put(key, line.substring(separator + 1)) != null) {
                return invalid("存在重复字段: " + key);
            }
        }
        if (endIndex < 0) return invalid("缺少快照结束标记");
        for (int index = endIndex + 1; index < lines.length; index++) {
            if (!lines[index].isEmpty()) return invalid("结束标记后存在多余内容");
        }
        for (java.util.List<String> mappedKeys : request.propertyKeys.values()) {
            for (String mappedKey : mappedKeys) {
                if (!values.containsKey(mappedKey)) values.put(mappedKey, "");
            }
        }
        if (!values.keySet().equals(request.requiredKeys)) {
            LinkedHashSet<String> missing = new LinkedHashSet<>(request.requiredKeys);
            missing.removeAll(values.keySet());
            LinkedHashSet<String> unexpected = new LinkedHashSet<>(values.keySet());
            unexpected.removeAll(request.requiredKeys);
            return invalid("快照字段不完整: missing=" + missing
                    + "; unexpected=" + unexpected);
        }
        return new Result(true, "", values);
    }

    private static Result invalid(String error) {
        return new Result(false, error, new LinkedHashMap<>());
    }
}

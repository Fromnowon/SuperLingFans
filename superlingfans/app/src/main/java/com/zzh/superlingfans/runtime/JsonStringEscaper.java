package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

/** 将字符串内容转义为可安全嵌入 JSON 双引号中的文本。 */
final class JsonStringEscaper {
    private static final char[] HEX = "0123456789abcdef".toCharArray();

    private JsonStringEscaper() {
    }

    @NonNull
    static String escape(@NonNull String value) {
        StringBuilder escaped = new StringBuilder(value.length());
        for (int index = 0; index < value.length(); index++) {
            char character = value.charAt(index);
            switch (character) {
                case '"': escaped.append("\\\""); break;
                case '\\': escaped.append("\\\\"); break;
                case '\b': escaped.append("\\b"); break;
                case '\f': escaped.append("\\f"); break;
                case '\n': escaped.append("\\n"); break;
                case '\r': escaped.append("\\r"); break;
                case '\t': escaped.append("\\t"); break;
                default:
                    if (character <= 0x1f) {
                        escaped.append("\\u00")
                                .append(HEX[(character >>> 4) & 0x0f])
                                .append(HEX[character & 0x0f]);
                    } else {
                        escaped.append(character);
                    }
            }
        }
        return escaped.toString();
    }
}

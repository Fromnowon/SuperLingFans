package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONObject;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

/** 行车记录仪 U 盘空间分配比例唯一规范化模型；三项百分比整数且之和恒为 100。 */
public final class DvrUsbQuotaConfig {
    public static final int DEFAULT_NORMAL = 88;
    public static final int DEFAULT_EMERGENT = 10;
    public static final int DEFAULT_ALBUM = 2;

    public static final int MIN_NORMAL = 30;
    public static final int MAX_NORMAL = 97;
    public static final int MIN_EMERGENT = 2;
    public static final int MAX_EMERGENT = 50;
    public static final int MIN_ALBUM = 1;
    public static final int MAX_ALBUM = 20;

    public static final DvrUsbQuotaConfig DEFAULT =
            new DvrUsbQuotaConfig(DEFAULT_NORMAL, DEFAULT_EMERGENT, DEFAULT_ALBUM);

    private final int normal;
    private final int emergent;
    private final int album;

    private DvrUsbQuotaConfig(int normal, int emergent, int album) {
        this.normal = normal;
        this.emergent = emergent;
        this.album = album;
    }

    public int normal() { return normal; }
    public int emergent() { return emergent; }
    public int album() { return album; }

    /** 严格校验，返回中文错误说明；合法时返回 null（供 UI 与解析共用同一套规则）。 */
    @Nullable
    public static String validateMessage(int normal, int emergent, int album) {
        if (normal + emergent + album != 100) {
            return String.format(Locale.ROOT,
                    "三项比例之和必须为 100%%（当前 %d%%）", normal + emergent + album);
        }
        if (normal < MIN_NORMAL || normal > MAX_NORMAL) {
            return String.format(Locale.ROOT, "普通视频比例需在 %d%%~%d%% 之间",
                    MIN_NORMAL, MAX_NORMAL);
        }
        if (emergent < MIN_EMERGENT || emergent > MAX_EMERGENT) {
            return String.format(Locale.ROOT, "紧急视频比例需在 %d%%~%d%% 之间",
                    MIN_EMERGENT, MAX_EMERGENT);
        }
        if (album < MIN_ALBUM || album > MAX_ALBUM) {
            return String.format(Locale.ROOT, "相册比例需在 %d%%~%d%% 之间", MIN_ALBUM, MAX_ALBUM);
        }
        return null;
    }

    @NonNull
    public static DvrUsbQuotaConfig of(int normal, int emergent, int album) {
        String error = validateMessage(normal, emergent, album);
        if (error != null) throw new IllegalArgumentException(error);
        return new DvrUsbQuotaConfig(normal, emergent, album);
    }

    @NonNull
    public static DvrUsbQuotaConfig parse(@NonNull String raw) {
        String text = raw.trim();
        if (text.isEmpty() || "off".equals(text)) {
            throw new IllegalArgumentException("off");
        }
        try {
            JSONObject object = new JSONObject(text);
            Set<String> fields = new HashSet<>();
            java.util.Iterator<String> keys = object.keys();
            while (keys.hasNext()) fields.add(keys.next());
            Set<String> expected = new HashSet<>(Arrays.asList("normal", "emergent", "album"));
            if (!fields.equals(expected)) throw new IllegalArgumentException("字段必须仅为 normal/emergent/album");
            int normal = readInt(object, "normal");
            int emergent = readInt(object, "emergent");
            int album = readInt(object, "album");
            return of(normal, emergent, album);
        } catch (IllegalArgumentException error) {
            throw error;
        } catch (Exception error) {
            throw new IllegalArgumentException("配置格式无效", error);
        }
    }

    private static int readInt(@NonNull JSONObject object, @NonNull String key) throws Exception {
        Object value = object.get(key);
        if (!(value instanceof Number)) throw new IllegalArgumentException(key + " 必须为整数");
        double d = ((Number) value).doubleValue();
        int i = ((Number) value).intValue();
        if (d != i) throw new IllegalArgumentException(key + " 必须为整数");
        return i;
    }

    @Nullable
    public static DvrUsbQuotaConfig tryParse(@Nullable String raw) {
        if (raw == null) return null;
        try {
            return parse(raw);
        } catch (IllegalArgumentException ignored) {
            return null;
        }
    }

    @NonNull
    public String toJson() {
        return "{\"normal\":" + normal + ",\"emergent\":" + emergent
                + ",\"album\":" + album + "}";
    }

    @NonNull
    public String hash() {
        return HookPlanExecutor.configHash(toJson());
    }

    @NonNull
    public String summary() {
        return String.format(Locale.ROOT, "普通 %d%% · 紧急 %d%% · 相册 %d%%", normal, emergent, album);
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) return true;
        if (!(other instanceof DvrUsbQuotaConfig)) return false;
        DvrUsbQuotaConfig that = (DvrUsbQuotaConfig) other;
        return normal == that.normal && emergent == that.emergent && album == that.album;
    }

    @Override
    public int hashCode() {
        return (normal * 31 + emergent) * 31 + album;
    }
}

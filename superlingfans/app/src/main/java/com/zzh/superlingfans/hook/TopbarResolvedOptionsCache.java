package com.zzh.superlingfans.hook;

import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** 按整机启动周期持久化顶栏实际发现项目。 */
final class TopbarResolvedOptionsCache {
    private static final String PREFIX = "topbar_resolved_options_";
    private static final String SCHEMA = "3";
    private static final String SCHEMA_KEY = PREFIX + "schema";
    private static final String BOOT_ID_KEY = PREFIX + "boot_id";
    private static final String MODEL_KEY = PREFIX + "model";
    private static final String SDK_KEY = PREFIX + "sdk";
    private static final String PROFILE_KEY = PREFIX + "profile";
    private static final String SCRIPT_ID_KEY = PREFIX + "script_id";
    private static final String RUNTIME_VERSION_KEY = PREFIX + "runtime_version";
    private static final String TOKENS_KEY = PREFIX + "tokens";
    private static final String[] KEYS = {
            SCHEMA_KEY, BOOT_ID_KEY, MODEL_KEY, SDK_KEY, PROFILE_KEY,
            SCRIPT_ID_KEY, RUNTIME_VERSION_KEY, TOKENS_KEY
    };

    interface Storage {
        @NonNull String read(@NonNull String key);
        boolean write(@NonNull Map<String, String> values);
        void clear(@NonNull String[] keys);
    }

    static final class Identity {
        @NonNull final String bootId;
        @NonNull final String model;
        final int sdkInt;
        @NonNull final String profile;
        @NonNull final String scriptId;
        @NonNull final String runtimeVersion;

        Identity(@NonNull String bootId, @NonNull String model, int sdkInt,
                 @NonNull String profile, @NonNull String scriptId,
                 @NonNull String runtimeVersion) {
            this.bootId = bootId;
            this.model = model;
            this.sdkInt = sdkInt;
            this.profile = profile;
            this.scriptId = scriptId;
            this.runtimeVersion = runtimeVersion;
        }

        boolean isValid() {
            return HookBootCyclePolicy.isValidBootId(bootId)
                    && !model.isEmpty() && sdkInt > 0 && !profile.isEmpty()
                    && !scriptId.isEmpty() && !runtimeVersion.isEmpty();
        }

        boolean matches(@NonNull Identity other) {
            return bootId.equalsIgnoreCase(other.bootId)
                    && model.equals(other.model) && sdkInt == other.sdkInt
                    && profile.equals(other.profile)
                    && scriptId.equals(other.scriptId)
                    && runtimeVersion.equals(other.runtimeVersion);
        }
    }

    private static final class Record {
        @NonNull final Identity identity;
        @NonNull final String tokens;

        Record(@NonNull Identity identity, @NonNull String tokens) {
            this.identity = identity;
            this.tokens = tokens;
        }
    }

    private final Storage storage;
    @Nullable private Record memoryRecord;

    TopbarResolvedOptionsCache(@NonNull SharedPreferences preferences) {
        this(new SharedPreferencesStorage(preferences));
    }

    TopbarResolvedOptionsCache(@NonNull Storage storage) {
        this.storage = storage;
    }

    @Nullable
    synchronized List<HookCatalog.Option> restore(
            @NonNull Identity expected, @NonNull List<HookCatalog.Option> declared) {
        if (!expected.isValid()) return null;
        Record record = memoryRecord;
        if (record == null) record = readRecord();
        if (record == null || !record.identity.matches(expected)) return null;
        List<HookCatalog.Option> resolved = resolveTokens(record.tokens, declared);
        if (resolved == null) return null;
        memoryRecord = record;
        return resolved;
    }

    synchronized boolean save(@NonNull Identity identity,
                              @NonNull List<HookCatalog.Option> resolved,
                              @NonNull List<HookCatalog.Option> declared) {
        if (!identity.isValid()) return false;
        String tokens = joinOptionValues(resolved);
        if (resolveTokens(tokens, declared) == null) return false;
        Record record = new Record(identity, tokens);
        memoryRecord = record;
        Map<String, String> values = new LinkedHashMap<>();
        values.put(SCHEMA_KEY, SCHEMA);
        values.put(BOOT_ID_KEY, identity.bootId);
        values.put(MODEL_KEY, identity.model);
        values.put(SDK_KEY, Integer.toString(identity.sdkInt));
        values.put(PROFILE_KEY, identity.profile);
        values.put(SCRIPT_ID_KEY, identity.scriptId);
        values.put(RUNTIME_VERSION_KEY, identity.runtimeVersion);
        values.put(TOKENS_KEY, tokens);
        return storage.write(values);
    }

    synchronized void clear() {
        memoryRecord = null;
        storage.clear(KEYS);
    }

    @Nullable
    private Record readRecord() {
        if (!SCHEMA.equals(storage.read(SCHEMA_KEY))) return null;
        int sdkInt;
        try {
            sdkInt = Integer.parseInt(storage.read(SDK_KEY));
        } catch (NumberFormatException ignored) {
            return null;
        }
        Identity identity = new Identity(storage.read(BOOT_ID_KEY), storage.read(MODEL_KEY),
                sdkInt, storage.read(PROFILE_KEY), storage.read(SCRIPT_ID_KEY),
                storage.read(RUNTIME_VERSION_KEY));
        if (!identity.isValid()) return null;
        return new Record(identity, storage.read(TOKENS_KEY));
    }

    @Nullable
    private static List<HookCatalog.Option> resolveTokens(
            @NonNull String rawTokens, @NonNull List<HookCatalog.Option> declared) {
        Map<String, HookCatalog.Option> declaredByValue = new LinkedHashMap<>();
        for (HookCatalog.Option option : declared) {
            if (option.value.isEmpty() || declaredByValue.put(option.value, option) != null) {
                return null;
            }
        }
        LinkedHashSet<String> selected = new LinkedHashSet<>();
        for (String token : rawTokens.split(",", -1)) {
            if (token.isEmpty() || !declaredByValue.containsKey(token) || !selected.add(token)) {
                return null;
            }
        }
        ArrayList<HookCatalog.Option> resolved = new ArrayList<>();
        for (HookCatalog.Option option : declared) {
            if (selected.contains(option.value)) resolved.add(option);
        }
        return Collections.unmodifiableList(resolved);
    }

    @NonNull
    private static String joinOptionValues(@NonNull List<HookCatalog.Option> options) {
        StringBuilder result = new StringBuilder();
        for (HookCatalog.Option option : options) {
            if (result.length() > 0) result.append(',');
            result.append(option.value);
        }
        return result.toString();
    }

    private static final class SharedPreferencesStorage implements Storage {
        private final SharedPreferences preferences;

        SharedPreferencesStorage(@NonNull SharedPreferences preferences) {
            this.preferences = preferences;
        }

        @NonNull @Override public String read(@NonNull String key) {
            try {
                return preferences.getString(key, "");
            } catch (ClassCastException ignored) {
                return "";
            }
        }

        @Override public boolean write(@NonNull Map<String, String> values) {
            SharedPreferences.Editor editor = preferences.edit();
            for (Map.Entry<String, String> entry : values.entrySet()) {
                editor.putString(entry.getKey(), entry.getValue());
            }
            return editor.commit();
        }

        @Override public void clear(@NonNull String[] keys) {
            SharedPreferences.Editor editor = preferences.edit();
            for (String key : keys) editor.remove(key);
            editor.apply();
        }
    }
}

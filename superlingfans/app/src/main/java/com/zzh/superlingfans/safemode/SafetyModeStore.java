package com.zzh.superlingfans.safemode;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * 安全模式与跨 boot 崩溃台账的设备保护存储。
 *
 * <p>使用设备保护存储并关键写入 commit()，确保系统崩溃后记录仍然可读。</p>
 */
public final class SafetyModeStore implements SafetyModePersistence {
    private static final String PREFS = "superlingfans_safety_mode";
    private static final String KEY_ACTIVE = "active";
    private static final String KEY_ENTERED_AT_MILLIS = "entered_at_millis";
    private static final String KEY_CONSECUTIVE_COUNT = "consecutive_crash_count";
    private static final String KEY_LAST_REASON = "last_reason";
    private static final String KEY_CLEANUP_COMPLETED = "cleanup_completed";
    private static final String KEY_RESTORE_SNAPSHOT = "restore_snapshot";
    private static final String KEY_PENDING_EXPECTED_SHUTDOWN = "pending_expected_shutdown";
    private static final String KEY_CURRENT_LEDGER = "current_ledger";
    private static final String KEY_PREVIOUS_LEDGER = "previous_ledger";

    private final SharedPreferences preferences;
    private final Object lock = new Object();

    public SafetyModeStore(@NonNull Context context) {
        preferences = context.getApplicationContext()
                .createDeviceProtectedStorageContext()
                .getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    public boolean isActive() {
        synchronized (lock) {
            return preferences.getBoolean(KEY_ACTIVE, false);
        }
    }

    public long enteredAtMillis() {
        synchronized (lock) {
            return preferences.getLong(KEY_ENTERED_AT_MILLIS, 0L);
        }
    }

    public int consecutiveCrashCount() {
        synchronized (lock) {
            return preferences.getInt(KEY_CONSECUTIVE_COUNT, 0);
        }
    }

    public void setConsecutiveCrashCount(int count) {
        synchronized (lock) {
            preferences.edit().putInt(KEY_CONSECUTIVE_COUNT, Math.max(0, count)).commit();
        }
    }

    @NonNull
    public String lastReason() {
        synchronized (lock) {
            return preferences.getString(KEY_LAST_REASON, "");
        }
    }

    public boolean cleanupCompleted() {
        synchronized (lock) {
            return preferences.getBoolean(KEY_CLEANUP_COMPLETED, false);
        }
    }

    public void setCleanupCompleted(boolean completed) {
        synchronized (lock) {
            preferences.edit().putBoolean(KEY_CLEANUP_COMPLETED, completed).commit();
        }
    }

    @Nullable
    public String restoreSnapshotJson() {
        synchronized (lock) {
            return preferences.getString(KEY_RESTORE_SNAPSHOT, null);
        }
    }

    public int restoreSnapshotCount() {
        synchronized (lock) {
            return SafetyModePolicy.snapshotCount(
                    preferences.getString(KEY_RESTORE_SNAPSHOT, null));
        }
    }

    /** 进入安全模式：保留崩溃计数与恢复快照，后续解除时统一清零。 */
    public void enter(@NonNull String restoreSnapshotJson, @NonNull String reason) {
        synchronized (lock) {
            preferences.edit()
                    .putBoolean(KEY_ACTIVE, true)
                    .putLong(KEY_ENTERED_AT_MILLIS, System.currentTimeMillis())
                    .putString(KEY_RESTORE_SNAPSHOT, restoreSnapshotJson)
                    .putString(KEY_LAST_REASON, safeReason(reason))
                    .putBoolean(KEY_CLEANUP_COMPLETED, false)
                    .commit();
        }
    }

    /** 用户解除安全模式：关闭门禁、清空快照、崩溃计数清零。 */
    public void release() {
        synchronized (lock) {
            preferences.edit()
                    .putBoolean(KEY_ACTIVE, false)
                    .putInt(KEY_CONSECUTIVE_COUNT, 0)
                    .putBoolean(KEY_CLEANUP_COMPLETED, false)
                    .remove(KEY_ENTERED_AT_MILLIS)
                    .remove(KEY_RESTORE_SNAPSHOT)
                    .remove(KEY_LAST_REASON)
                    .commit();
        }
    }

    /** 关机广播写入待消费标记；下一 boot 建立台账时并入该 boot 的 expectedShutdown。 */
    public void markExpectedShutdown() {
        synchronized (lock) {
            preferences.edit().putBoolean(KEY_PENDING_EXPECTED_SHUTDOWN, true).commit();
            Ledger current = readLedger(KEY_CURRENT_LEDGER);
            if (current != null && !current.expectedShutdown) {
                current.expectedShutdown = true;
                writeLedger(KEY_CURRENT_LEDGER, current);
            }
        }
    }

    public boolean consumePendingExpectedShutdown() {
        synchronized (lock) {
            boolean pending = preferences.getBoolean(KEY_PENDING_EXPECTED_SHUTDOWN, false);
            if (pending) {
                preferences.edit().putBoolean(KEY_PENDING_EXPECTED_SHUTDOWN, false).commit();
            }
            return pending;
        }
    }

    @Nullable
    public Ledger currentLedger() {
        synchronized (lock) {
            return readLedger(KEY_CURRENT_LEDGER);
        }
    }

    @Nullable
    public Ledger findLedger(@NonNull String bootId) {
        synchronized (lock) {
            Ledger current = readLedger(KEY_CURRENT_LEDGER);
            if (current != null && bootId.equalsIgnoreCase(current.bootId)) return current;
            Ledger previous = readLedger(KEY_PREVIOUS_LEDGER);
            if (previous != null && bootId.equalsIgnoreCase(previous.bootId)) return previous;
            return null;
        }
    }

    public void beginBoot(@NonNull String bootId, long startedAtMillis,
                          boolean pluginsActive, boolean expectedShutdown) {
        synchronized (lock) {
            Ledger current = readLedger(KEY_CURRENT_LEDGER);
            if (current != null && bootId.equalsIgnoreCase(current.bootId)) {
                if (pluginsActive) {
                    current.pluginsActive = true;
                    writeLedger(KEY_CURRENT_LEDGER, current);
                }
                return;
            }
            if (current != null) {
                writeLedger(KEY_PREVIOUS_LEDGER, current);
            }
            Ledger next = new Ledger(bootId, startedAtMillis, expectedShutdown, pluginsActive);
            writeLedger(KEY_CURRENT_LEDGER, next);
        }
    }

    public void recordInjection(@NonNull String bootId, @NonNull String featureId,
                                @NonNull String planId, @NonNull String process,
                                int pid, long wallTimeMillis) {
        synchronized (lock) {
            Ledger current = readLedger(KEY_CURRENT_LEDGER);
            if (current == null || !bootId.equalsIgnoreCase(current.bootId)) return;
            current.injectionEvents.add(new InjectionEvent(
                    featureId, planId, process, pid, wallTimeMillis));
            current.pluginsActive = true;
            writeLedger(KEY_CURRENT_LEDGER, current);
        }
    }

    public boolean hasIncidentKey(@NonNull String bootId, @NonNull String key) {
        synchronized (lock) {
            Ledger current = readLedger(KEY_CURRENT_LEDGER);
            return current != null && bootId.equalsIgnoreCase(current.bootId)
                    && current.incidentKeys.contains(key);
        }
    }

    public void recordIncidentKey(@NonNull String bootId, @NonNull String key) {
        synchronized (lock) {
            Ledger current = readLedger(KEY_CURRENT_LEDGER);
            if (current == null || !bootId.equalsIgnoreCase(current.bootId)) return;
            if (current.incidentKeys.add(key)) {
                writeLedger(KEY_CURRENT_LEDGER, current);
            }
        }
    }

    private void writeLedger(@NonNull String key, @NonNull Ledger ledger) {
        preferences.edit().putString(key, ledger.toJson().toString()).commit();
    }

    @Nullable
    private Ledger readLedger(@NonNull String key) {
        String raw = preferences.getString(key, null);
        if (raw == null || raw.trim().isEmpty()) return null;
        try {
            return Ledger.parse(new JSONObject(raw));
        } catch (Exception ignored) {
            return null;
        }
    }

    @NonNull
    private static String safeReason(@Nullable String reason) {
        if (reason == null) return "未说明";
        String trimmed = reason.trim();
        if (trimmed.isEmpty()) return "未说明";
        return trimmed.length() <= 120 ? trimmed : trimmed.substring(0, 120);
    }

    /** 单个启动周期的只读台账投影。 */
    public static final class Ledger {
        @NonNull public final String bootId;
        public final long startedAtMillis;
        public boolean expectedShutdown;
        public boolean pluginsActive;
        @NonNull public final List<InjectionEvent> injectionEvents = new ArrayList<>();
        @NonNull public final List<String> incidentKeys = new ArrayList<>();

        public Ledger(@NonNull String bootId, long startedAtMillis,
                      boolean expectedShutdown, boolean pluginsActive) {
            this.bootId = bootId;
            this.startedAtMillis = startedAtMillis;
            this.expectedShutdown = expectedShutdown;
            this.pluginsActive = pluginsActive;
        }

        @NonNull
        public List<String> injectionProcesses() {
            List<String> result = new ArrayList<>();
            for (InjectionEvent event : injectionEvents) {
                if (!result.contains(event.process)) result.add(event.process);
            }
            return Collections.unmodifiableList(result);
        }

        @NonNull
        private JSONObject toJson() {
            JSONObject root = new JSONObject();
            try {
                root.put("bootId", bootId);
                root.put("startedAtMillis", startedAtMillis);
                root.put("expectedShutdown", expectedShutdown);
                root.put("pluginsActive", pluginsActive);
                JSONArray events = new JSONArray();
                for (InjectionEvent event : injectionEvents) {
                    events.put(event.toJson());
                }
                root.put("injectionEvents", events);
                JSONArray keys = new JSONArray();
                for (String key : incidentKeys) keys.put(key);
                root.put("incidentKeys", keys);
            } catch (Exception ignored) {
                // 序列化失败返回空对象，读取方按无台账处理。
            }
            return root;
        }

        @NonNull
        private static Ledger parse(@NonNull JSONObject root) {
            String bootId = root.optString("bootId", "");
            Ledger ledger = new Ledger(bootId, root.optLong("startedAtMillis", 0L),
                    root.optBoolean("expectedShutdown", false),
                    root.optBoolean("pluginsActive", false));
            JSONArray events = root.optJSONArray("injectionEvents");
            if (events != null) {
                for (int index = 0; index < events.length(); index++) {
                    JSONObject event = events.optJSONObject(index);
                    if (event == null) continue;
                    String featureId = event.optString("featureId", "");
                    String planId = event.optString("planId", "");
                    String process = event.optString("process", "");
                    if (featureId.isEmpty() || planId.isEmpty() || process.isEmpty()) continue;
                    ledger.injectionEvents.add(new InjectionEvent(featureId, planId, process,
                            event.optInt("pid", 0), event.optLong("wallMillis", 0L)));
                }
            }
            JSONArray keys = root.optJSONArray("incidentKeys");
            if (keys != null) {
                for (int index = 0; index < keys.length(); index++) {
                    String key = keys.optString(index, "");
                    if (!key.isEmpty()) ledger.incidentKeys.add(key);
                }
            }
            return ledger;
        }
    }

    /** 单次注入事件：featureId + planId + 目标进程 + PID + 墙钟时间。 */
    public static final class InjectionEvent {
        @NonNull public final String featureId;
        @NonNull public final String planId;
        @NonNull public final String process;
        public final int pid;
        public final long wallTimeMillis;

        public InjectionEvent(@NonNull String featureId, @NonNull String planId,
                              @NonNull String process, int pid, long wallTimeMillis) {
            this.featureId = featureId;
            this.planId = planId;
            this.process = process;
            this.pid = pid;
            this.wallTimeMillis = wallTimeMillis;
        }

        @NonNull
        private JSONObject toJson() {
            JSONObject root = new JSONObject();
            try {
                root.put("featureId", featureId);
                root.put("planId", planId);
                root.put("process", process);
                root.put("pid", pid);
                root.put("wallMillis", wallTimeMillis);
            } catch (Exception ignored) {
                // 字段均为基础类型，正常不会失败。
            }
            return root;
        }
    }
}

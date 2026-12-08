package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/** 可跨超级菱粉进程持久化的 Linux 进程实例身份。 */
final class HookProcessIdentity {
    @NonNull final String bootId;
    final int pid;
    final long startClockTicks;

    HookProcessIdentity(@NonNull String bootId, int pid, long startClockTicks) {
        this.bootId = bootId;
        this.pid = pid;
        this.startClockTicks = startClockTicks;
    }

    @Nullable
    static HookProcessIdentity fromProcStat(@NonNull String bootId, int expectedPid,
                                            @NonNull String stat) {
        int close = stat.lastIndexOf(')');
        int firstSpace = stat.indexOf(' ');
        if (close < 0 || close + 2 >= stat.length() || firstSpace <= 0 || firstSpace > close) {
            return null;
        }
        String pidText = stat.substring(0, firstSpace).trim();
        if (!pidText.matches("[0-9]+")) return null;
        try {
            if (Integer.parseInt(pidText) != expectedPid) return null;
            String[] fieldsAfterComm = stat.substring(close + 2).trim().split("\\s+");
            // /proc/<pid>/stat 第 22 字段；数组从第 3 字段 state 开始。
            if (fieldsAfterComm.length <= 19) return null;
            long startClockTicks = Long.parseLong(fieldsAfterComm[19]);
            return startClockTicks > 0
                    ? new HookProcessIdentity(bootId, expectedPid, startClockTicks) : null;
        } catch (NumberFormatException error) {
            return null;
        }
    }

    static boolean sameSet(@NonNull List<HookProcessIdentity> first,
                           @NonNull List<HookProcessIdentity> second) {
        if (first.size() != second.size()) return false;
        boolean[] matched = new boolean[second.size()];
        for (HookProcessIdentity expected : first) {
            boolean found = false;
            for (int index = 0; index < second.size(); index++) {
                if (!matched[index] && expected.sameInstance(second.get(index))) {
                    matched[index] = true;
                    found = true;
                    break;
                }
            }
            if (!found) return false;
        }
        return true;
    }

    boolean sameInstance(@NonNull HookProcessIdentity other) {
        return pid == other.pid && startClockTicks == other.startClockTicks
                && bootId.equals(other.bootId);
    }

    @NonNull
    static String toJson(@NonNull List<HookProcessIdentity> identities) throws JSONException {
        List<HookProcessIdentity> sorted = new ArrayList<>(identities);
        Collections.sort(sorted, Comparator.comparingInt(identity -> identity.pid));
        JSONObject root = new JSONObject();
        root.put("schemaVersion", 1);
        JSONArray entries = new JSONArray();
        for (HookProcessIdentity identity : sorted) {
            JSONObject entry = new JSONObject();
            entry.put("bootId", identity.bootId);
            entry.put("pid", identity.pid);
            entry.put("startClockTicks", identity.startClockTicks);
            entries.put(entry);
        }
        root.put("processes", entries);
        return root.toString();
    }

    @Nullable
    static List<HookProcessIdentity> fromJson(@Nullable String raw) {
        if (raw == null || raw.trim().isEmpty()) return null;
        try {
            JSONObject root = new JSONObject(raw);
            if (root.optInt("schemaVersion", -1) != 1) return null;
            JSONArray entries = root.getJSONArray("processes");
            if (entries.length() == 0) return null;
            List<HookProcessIdentity> identities = new ArrayList<>();
            for (int index = 0; index < entries.length(); index++) {
                JSONObject entry = entries.getJSONObject(index);
                String bootId = entry.getString("bootId").trim();
                int pid = entry.getInt("pid");
                long startClockTicks = entry.getLong("startClockTicks");
                if (bootId.isEmpty() || pid <= 0 || startClockTicks <= 0) return null;
                for (HookProcessIdentity existing : identities) {
                    if (existing.pid == pid) return null;
                }
                identities.add(new HookProcessIdentity(bootId, pid, startClockTicks));
            }
            return identities;
        } catch (JSONException error) {
            return null;
        }
    }
}

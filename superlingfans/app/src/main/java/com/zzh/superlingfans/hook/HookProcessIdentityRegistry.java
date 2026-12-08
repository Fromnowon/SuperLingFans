package com.zzh.superlingfans.hook;

import android.content.SharedPreferences;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONException;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** 读取并同步持久化 Hook 实际附加的进程实例集合。 */
final class HookProcessIdentityRegistry {
    private static final String TAG = "SuperLingFansIdentity";
    static final String IDENTITY_BEGIN = "LF_HOOK_IDENTITY_V1_BEGIN";
    static final String IDENTITY_END = "LF_HOOK_IDENTITY_V1_END";

    static final class ReadResult {
        final boolean success;
        @NonNull final List<HookProcessIdentity> identities;

        private ReadResult(boolean success, @NonNull List<HookProcessIdentity> identities) {
            this.success = success;
            this.identities = identities;
        }

        @NonNull static ReadResult failure() {
            return new ReadResult(false, Collections.emptyList());
        }
    }

    private final HookRuntimeTransport transport;
    private final SharedPreferences preferences;

    HookProcessIdentityRegistry(@NonNull HookRuntimeTransport transport,
                                @NonNull SharedPreferences preferences) {
        this.transport = transport;
        this.preferences = preferences;
    }

    @NonNull
    ReadResult read(@NonNull List<Integer> pids) {
        Set<Integer> uniquePids = new LinkedHashSet<>();
        for (Integer pid : pids) {
            if (pid == null || pid <= 0 || !uniquePids.add(pid)) return ReadResult.failure();
        }
        StringBuilder command = new StringBuilder("printf '")
                .append(IDENTITY_BEGIN)
                .append("\\n'; printf 'BOOT='; cat /proc/sys/kernel/random/boot_id 2>/dev/null; ")
                .append("printf '\\n'");
        for (Integer pid : pids) {
            command.append("; printf 'P").append(pid).append("='; cat /proc/")
                    .append(pid).append("/stat 2>/dev/null; printf '\\n'");
        }
        command.append("; printf '").append(IDENTITY_END).append("\\n'");
        ReadResult result = parseSnapshot(transport.shell(command.toString()), pids);
        if (!result.success) {
            Log.w(TAG, "process identity batch read failed: pids=" + pids);
        }
        return result;
    }

    @NonNull
    static ReadResult parseSnapshot(@Nullable String output, @NonNull List<Integer> pids) {
        if (output == null || output.startsWith("ADB_")
                || output.indexOf(IDENTITY_BEGIN) < 0
                || output.indexOf(IDENTITY_BEGIN) != output.lastIndexOf(IDENTITY_BEGIN)
                || output.indexOf(IDENTITY_END) < 0
                || output.indexOf(IDENTITY_END) != output.lastIndexOf(IDENTITY_END)) {
            return ReadResult.failure();
        }
        LinkedHashSet<Integer> expectedPids = new LinkedHashSet<>();
        for (Integer pid : pids) {
            if (pid == null || pid <= 0 || !expectedPids.add(pid)) return ReadResult.failure();
        }
        String[] lines = output.replace("\r", "").split("\n", -1);
        int beginIndex = -1;
        int endIndex = -1;
        for (int index = 0; index < lines.length; index++) {
            if (IDENTITY_BEGIN.equals(lines[index])) beginIndex = index;
            if (IDENTITY_END.equals(lines[index])) endIndex = index;
        }
        if (beginIndex < 0 || endIndex <= beginIndex) return ReadResult.failure();
        for (int index = 0; index < beginIndex; index++) {
            if (!lines[index].trim().isEmpty()) return ReadResult.failure();
        }
        for (int index = endIndex + 1; index < lines.length; index++) {
            if (!lines[index].trim().isEmpty()) return ReadResult.failure();
        }

        String bootId = null;
        Map<Integer, String> stats = new LinkedHashMap<>();
        for (int index = beginIndex + 1; index < endIndex; index++) {
            String line = lines[index];
            if (line.isEmpty()) continue;
            if (line.startsWith("BOOT=")) {
                if (bootId != null) return ReadResult.failure();
                bootId = line.substring("BOOT=".length()).trim();
                continue;
            }
            int separator = line.indexOf('=');
            if (!line.startsWith("P") || separator < 2) return ReadResult.failure();
            int pid;
            try {
                pid = Integer.parseInt(line.substring(1, separator));
            } catch (NumberFormatException error) {
                return ReadResult.failure();
            }
            if (!expectedPids.contains(pid)
                    || stats.put(pid, line.substring(separator + 1)) != null) {
                return ReadResult.failure();
            }
        }
        if (bootId == null || !bootId.matches("[0-9a-fA-F-]{8,}")
                || stats.size() != expectedPids.size()) {
            return ReadResult.failure();
        }
        List<HookProcessIdentity> identities = new ArrayList<>();
        for (Integer pid : pids) {
            HookProcessIdentity identity = HookProcessIdentity.fromProcStat(
                    bootId, pid, stats.get(pid));
            if (identity == null) return ReadResult.failure();
            identities.add(identity);
        }
        return new ReadResult(true, identities);
    }

    @Nullable
    List<HookProcessIdentity> load(@NonNull String featureId,
                                   @NonNull HookCatalog.HookPlan plan) {
        String key = identityKey(featureId, plan);
        return preferences.contains(key)
                ? HookProcessIdentity.fromJson(preferences.getString(key, null)) : null;
    }

    boolean hasStoredValue(@NonNull String featureId, @NonNull HookCatalog.HookPlan plan) {
        return preferences.contains(identityKey(featureId, plan));
    }

    boolean save(@NonNull String featureId, @NonNull HookCatalog.HookPlan plan,
                 @NonNull List<HookProcessIdentity> identities) {
        try {
            return preferences.edit()
                    .putString(identityKey(featureId, plan), HookProcessIdentity.toJson(identities))
                    .remove(authorizationKey(featureId, plan))
                    .remove(inFlightKey(featureId, plan))
                    .remove(inFlightIdentitiesKey(featureId, plan))
                    .commit();
        } catch (JSONException error) {
            return false;
        }
    }

    boolean beginInjection(@NonNull String featureId, @NonNull HookCatalog.HookPlan plan) {
        return beginInjection(featureId, plan, null);
    }

    boolean beginInjection(@NonNull String featureId,
                           @NonNull HookCatalog.HookPlan plan,
                           @Nullable List<HookProcessIdentity> targetIdentities) {
        SharedPreferences.Editor editor = preferences.edit()
                .putBoolean(inFlightKey(featureId, plan), true);
        if (targetIdentities != null && !targetIdentities.isEmpty()) {
            try {
                editor.putString(inFlightIdentitiesKey(featureId, plan),
                        HookProcessIdentity.toJson(targetIdentities));
            } catch (JSONException ignored) {
                editor.remove(inFlightIdentitiesKey(featureId, plan));
            }
        } else {
            editor.remove(inFlightIdentitiesKey(featureId, plan));
        }
        return editor.commit();
    }

    boolean cancelInjection(@NonNull String featureId, @NonNull HookCatalog.HookPlan plan) {
        return preferences.edit()
                .remove(inFlightKey(featureId, plan))
                .remove(inFlightIdentitiesKey(featureId, plan))
                .commit();
    }

    boolean isInjectionUnverified(@NonNull String featureId,
                                  @NonNull HookCatalog.HookPlan plan) {
        return preferences.getBoolean(inFlightKey(featureId, plan), false);
    }

    boolean reconcileInterruptedInjection(@NonNull String featureId,
                                          @NonNull HookCatalog.HookPlan plan,
                                          boolean remoteProtocolComplete,
                                          @NonNull List<HookProcessIdentity> current) {
        if (!isInjectionUnverified(featureId, plan)) return true;
        if (remoteProtocolComplete) {
            return save(featureId, plan, current);
        }
        // 中断半残注入且目标进程仍为同一活实例时，严禁盲清 inFlightKey，防止后续二次叠加注入引发崩溃；
        // 仅当目标进程已重启/更换实例（或未记录过在途身份）时才清除未确认标记。
        List<HookProcessIdentity> inFlightTargets = HookProcessIdentity.fromJson(
                preferences.getString(inFlightIdentitiesKey(featureId, plan), null));
        if (inFlightTargets != null && hasAnyInstanceOverlap(inFlightTargets, current)) {
            return true;
        }
        return preferences.edit()
                .remove(inFlightKey(featureId, plan))
                .remove(inFlightIdentitiesKey(featureId, plan))
                .commit();
    }

    private static boolean hasAnyInstanceOverlap(@NonNull List<HookProcessIdentity> first,
                                                 @NonNull List<HookProcessIdentity> second) {
        for (HookProcessIdentity left : first) {
            for (HookProcessIdentity right : second) {
                if (left.sameInstance(right)) return true;
            }
        }
        return false;
    }

    boolean authorizeNextInstance(@NonNull String featureId,
                                  @NonNull HookCatalog.Variant variant) {
        SharedPreferences.Editor editor = preferences.edit();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            editor.putBoolean(authorizationKey(featureId, plan), true);
        }
        return editor.commit();
    }

    boolean isNextInstanceAuthorized(@NonNull String featureId,
                                     @NonNull HookCatalog.HookPlan plan) {
        return preferences.getBoolean(authorizationKey(featureId, plan), false);
    }

    void clear(@NonNull String featureId, @NonNull HookCatalog.Variant variant) {
        SharedPreferences.Editor editor = preferences.edit();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            editor.remove(identityKey(featureId, plan));
            editor.remove(authorizationKey(featureId, plan));
            editor.remove(inFlightKey(featureId, plan));
            editor.remove(inFlightIdentitiesKey(featureId, plan));
        }
        editor.commit();
    }

    @NonNull
    private static String identityKey(@NonNull String featureId,
                                      @NonNull HookCatalog.HookPlan plan) {
        return "process_identities_" + featureId + "_" + plan.planId;
    }

    @NonNull
    private static String authorizationKey(@NonNull String featureId,
                                           @NonNull HookCatalog.HookPlan plan) {
        return "authorize_next_instance_" + featureId + "_" + plan.planId;
    }

    @NonNull
    private static String inFlightKey(@NonNull String featureId,
                                      @NonNull HookCatalog.HookPlan plan) {
        return "injection_in_flight_" + featureId + "_" + plan.planId;
    }

    @NonNull
    private static String inFlightIdentitiesKey(@NonNull String featureId,
                                                @NonNull HookCatalog.HookPlan plan) {
        return "injection_in_flight_identities_" + featureId + "_" + plan.planId;
    }
}

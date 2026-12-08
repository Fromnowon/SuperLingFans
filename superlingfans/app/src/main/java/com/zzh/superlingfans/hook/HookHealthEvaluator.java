package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

/** 纯函数健康判定；不完整证据只能得到 UNKNOWN，不能触发注入。 */
public final class HookHealthEvaluator {
    public enum State { HEALTHY, WAITING_TARGET, ABNORMAL, UNKNOWN }

    public static final class Evaluation {
        @NonNull public final Map<String, State> states;
        @NonNull public final Set<String> abnormalFeatureIds;
        @NonNull public final Set<String> waitingFeatureIds;
        @NonNull public final Map<String, Set<String>> abnormalPlanIds;
        @NonNull public final Map<String, Set<String>> waitingPlanIds;

        private Evaluation(Map<String, State> states, Set<String> abnormal, Set<String> waiting,
                           Map<String, Set<String>> abnormalPlanIds,
                           Map<String, Set<String>> waitingPlanIds) {
            this.states = Collections.unmodifiableMap(states);
            this.abnormalFeatureIds = Collections.unmodifiableSet(abnormal);
            this.waitingFeatureIds = Collections.unmodifiableSet(waiting);
            this.abnormalPlanIds = immutablePlanMap(abnormalPlanIds);
            this.waitingPlanIds = immutablePlanMap(waitingPlanIds);
        }
    }

    @NonNull
    public Evaluation evaluate(@NonNull HookHealthSnapshotCollector.Request request,
                               @NonNull HookHealthSnapshotParser.Result snapshot) {
        LinkedHashMap<String, State> states = new LinkedHashMap<>();
        LinkedHashMap<String, Set<String>> abnormalPlans = new LinkedHashMap<>();
        LinkedHashMap<String, Set<String>> waitingPlans = new LinkedHashMap<>();
        for (HookHealthSnapshotCollector.PlanSpec spec : request.plans) {
            State planState = evaluatePlan(request, spec, snapshot);
            states.put(spec.featureId, merge(states.get(spec.featureId), planState));
            if (planState == State.ABNORMAL) {
                abnormalPlans.computeIfAbsent(spec.featureId,
                        ignored -> new LinkedHashSet<>()).add(spec.plan.planId);
            } else if (planState == State.WAITING_TARGET) {
                waitingPlans.computeIfAbsent(spec.featureId,
                        ignored -> new LinkedHashSet<>()).add(spec.plan.planId);
            }
        }
        LinkedHashSet<String> abnormal = new LinkedHashSet<>();
        LinkedHashSet<String> waiting = new LinkedHashSet<>();
        for (Map.Entry<String, State> entry : states.entrySet()) {
            if (entry.getValue() == State.ABNORMAL) abnormal.add(entry.getKey());
            if (entry.getValue() == State.WAITING_TARGET) waiting.add(entry.getKey());
        }
        return new Evaluation(states, abnormal, waiting, abnormalPlans, waitingPlans);
    }

    private static Map<String, Set<String>> immutablePlanMap(
            Map<String, Set<String>> source) {
        LinkedHashMap<String, Set<String>> result = new LinkedHashMap<>();
        for (Map.Entry<String, Set<String>> entry : source.entrySet()) {
            result.put(entry.getKey(), Collections.unmodifiableSet(
                    new LinkedHashSet<>(entry.getValue())));
        }
        return Collections.unmodifiableMap(result);
    }

    private State evaluatePlan(HookHealthSnapshotCollector.Request request,
                               HookHealthSnapshotCollector.PlanSpec spec,
                               HookHealthSnapshotParser.Result snapshot) {
        if (!snapshot.valid) return State.UNKNOWN;
        if (!"1".equals(snapshot.values.get("injector.ready"))) return State.ABNORMAL;
        LinkedHashSet<Integer> livePids = new LinkedHashSet<>();
        for (String process : spec.plan.targetProcesses) {
            int processIndex = request.processes.indexOf(process);
            if (processIndex < 0) return State.UNKNOWN;
            String raw = snapshot.values.get("process." + processIndex + ".pids");
            if (raw == null) return State.UNKNOWN;
            for (String token : raw.trim().split("\\s+")) {
                if (token.isEmpty()) continue;
                try { livePids.add(Integer.parseInt(token)); }
                catch (NumberFormatException error) { return State.UNKNOWN; }
            }
        }
        if (livePids.isEmpty()) return spec.plan.optional ? State.HEALTHY : State.WAITING_TARGET;
        if ("home_button_hook".equals(spec.featureId)) {
            String primaryState = snapshot.values.get(spec.key + ".state");
            String primaryVersion = snapshot.values.get(spec.key + ".version");
            String desktopVersion = snapshot.values.get(spec.key + ".desktop_version");
            if ((primaryState == null || primaryState.isEmpty())
                    && (primaryVersion == null || primaryVersion.isEmpty())
                    && desktopVersion != null && !desktopVersion.isEmpty()) {
                return State.HEALTHY;
            }
        }
        String pidValue = snapshot.values.get(spec.key + ".pid");
        int markerPid;
        try { markerPid = Integer.parseInt(pidValue == null ? "" : pidValue.trim()); }
        catch (NumberFormatException error) { return State.ABNORMAL; }
        if (!livePids.contains(markerPid)) return State.ABNORMAL;
        if (!hasValidLiveIdentity(request, spec, snapshot, markerPid)) return State.UNKNOWN;
        String actualState = snapshot.values.get(spec.key + ".state");
        if (spec.plan.healthyStates != null) {
            if (!spec.plan.healthyStates.contains(actualState)) {
                return State.ABNORMAL;
            }
        } else {
            String expectedState = spec.plan.hasRuntimeTransition()
                    ? "ready" : spec.plan.verifiedStateValue;
            if (!expectedState.equals(actualState)) {
                return State.ABNORMAL;
            }
        }
        String actualVersion = snapshot.values.get(spec.key + ".version");
        if (!sameScriptFamily(spec.expectedProtocolVersion, actualVersion)) {
            return State.ABNORMAL;
        }
        boolean desktopSharedRuntime = !actualVersion.startsWith("opensource-");
        if (!desktopSharedRuntime
                && !spec.expectedProtocolVersion.equals(actualVersion)) {
            return State.ABNORMAL;
        }
        // 桌面 lite 提供的同脚本运行时不由独立版持有进程身份和配置哈希，避免巡检反复误判 ABNORMAL。
        if (!desktopSharedRuntime && spec.expectedIdentityTokens != null) {
            Set<String> currentIdentities = currentIdentityTokens(request, spec, snapshot,
                    snapshot.values.get("boot"), livePids);
            if (!spec.expectedIdentityTokens.equals(currentIdentities)) return State.ABNORMAL;
        }
        if (spec.plan.expectedMode != null
                && !spec.plan.expectedMode.equals(snapshot.values.get(spec.key + ".mode"))) return State.ABNORMAL;
        if (spec.plan.expectedProfile != null
                && !spec.plan.expectedProfile.equals(snapshot.values.get(spec.key + ".profile"))) return State.ABNORMAL;
        if (spec.expectEnabledValue && spec.plan.enabledProp != null
                && spec.plan.enabledValue != null
                && !spec.plan.enabledValue.equals(snapshot.values.get(spec.key + ".enabled"))) return State.ABNORMAL;
        if (!desktopSharedRuntime && spec.expectedConfigHash != null
                && !spec.expectedConfigHash.equals(snapshot.values.get(spec.key + ".hash"))) return State.ABNORMAL;
        return State.HEALTHY;
    }

    /** 忽略 opensource- 前缀与摘要，判断远端运行时是否属于同一脚本族（允许复用桌面 lite 同脚本运行时）。 */
    static boolean sameScriptFamily(@NonNull String expected, @NonNull String actual) {
        if (expected.isEmpty() || actual.isEmpty()) return false;
        if (expected.startsWith("opensource-")) {
            expected = expected.substring("opensource-".length());
        }
        if (actual.startsWith("opensource-")) {
            actual = actual.substring("opensource-".length());
        }
        int expectedAt = expected.indexOf('@');
        int actualAt = actual.indexOf('@');
        String expectedScript = expectedAt < 0 ? expected : expected.substring(0, expectedAt);
        String actualScript = actualAt < 0 ? actual : actual.substring(0, actualAt);
        return expectedScript.equals(actualScript);
    }

    private static boolean hasValidLiveIdentity(HookHealthSnapshotCollector.Request request,
                                                HookHealthSnapshotCollector.PlanSpec spec,
                                                HookHealthSnapshotParser.Result snapshot,
                                                int markerPid) {
        return currentIdentityToken(request, spec, snapshot,
                snapshot.values.get("boot"), markerPid) != null;
    }

    private static String currentIdentityToken(HookHealthSnapshotCollector.Request request,
                                               HookHealthSnapshotCollector.PlanSpec spec,
                                               HookHealthSnapshotParser.Result snapshot,
                                               String bootId, int markerPid) {
        if (bootId == null || bootId.trim().isEmpty()) return null;
        for (String process : spec.plan.targetProcesses) {
            int processIndex = request.processes.indexOf(process);
            String raw = snapshot.values.get("process." + processIndex + ".identities");
            if (raw == null) continue;
            for (String entry : raw.split(",")) {
                String[] parts = entry.split(":", -1);
                if (parts.length != 2) continue;
                try {
                    int pid = Integer.parseInt(parts[0]);
                    long ticks = Long.parseLong(parts[1]);
                    if (pid == markerPid && ticks > 0) return bootId + "|" + pid + "|" + ticks;
                } catch (NumberFormatException ignored) { }
            }
        }
        return null;
    }

    private static Set<String> currentIdentityTokens(
            HookHealthSnapshotCollector.Request request,
            HookHealthSnapshotCollector.PlanSpec spec,
            HookHealthSnapshotParser.Result snapshot, String bootId, Set<Integer> livePids) {
        LinkedHashSet<String> tokens = new LinkedHashSet<>();
        if (bootId == null || bootId.trim().isEmpty()) return tokens;
        for (Integer pid : livePids) {
            String token = currentIdentityToken(request, spec, snapshot, bootId, pid);
            if (token == null) return Collections.emptySet();
            tokens.add(token);
        }
        return tokens;
    }

    private static State merge(State current, State next) {
        if (current == null) return next;
        if (current == State.UNKNOWN || next == State.UNKNOWN) return State.UNKNOWN;
        if (current == State.ABNORMAL || next == State.ABNORMAL) return State.ABNORMAL;
        if (current == State.WAITING_TARGET || next == State.WAITING_TARGET) return State.WAITING_TARGET;
        return State.HEALTHY;
    }
}

package com.zzh.superlingfans.hook;

import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** Reads live Hook markers and resolves process identity reuse decisions. */
final class HookPlanInspector {
    interface CommandRunner {
        @NonNull String execute(@NonNull String command);
    }

    interface ProtocolVersionProvider {
        @NonNull String expectedVersion(@NonNull HookCatalog.Feature feature,
                                        @NonNull HookCatalog.HookPlan plan);
    }

    private static final String TAG = "SuperLingFansHook";
    static final String PROPERTY_BEGIN = "LF_HOOK_PROPERTIES_V1_BEGIN";
    static final String PROPERTY_END = "LF_HOOK_PROPERTIES_V1_END";
    static final String PID_BEGIN = "LF_HOOK_PIDS_V1_BEGIN";
    static final String PID_END = "LF_HOOK_PIDS_V1_END";
    static final String COVERAGE_BEGIN = "LF_HOOK_COVERAGE_V1_BEGIN";
    static final String COVERAGE_END = "LF_HOOK_COVERAGE_V1_END";
    static final String INJECTION_BEGIN = "LF_HOOK_INJECTION_V1_BEGIN";
    static final String INJECTION_END = "LF_HOOK_INJECTION_V1_END";
    static final String MULTI_INJECTION_BEGIN = "LF_HOOK_MULTI_INJECTION_V1_BEGIN";
    static final String MULTI_INJECTION_END = "LF_HOOK_MULTI_INJECTION_V1_END";
    static final String MULTI_INJECTION_ITEM_BEGIN = "LF_HOOK_MULTI_INJECTION_ITEM_BEGIN:";
    static final String MULTI_INJECTION_ITEM_END = "LF_HOOK_MULTI_INJECTION_ITEM_END:";

    static final class InjectionTargetSnapshot {
        final boolean success;
        @NonNull final List<Integer> targetPids;
        @NonNull final List<HookProcessIdentity> identities;
        @NonNull final Set<Integer> agentCoveredTargets;

        private InjectionTargetSnapshot(boolean success,
                                        @NonNull List<Integer> targetPids,
                                        @NonNull List<HookProcessIdentity> identities,
                                        @NonNull Set<Integer> agentCoveredTargets) {
            this.success = success;
            this.targetPids = Collections.unmodifiableList(new ArrayList<>(targetPids));
            this.identities = Collections.unmodifiableList(new ArrayList<>(identities));
            this.agentCoveredTargets = Collections.unmodifiableSet(
                    new LinkedHashSet<>(agentCoveredTargets));
        }

        @NonNull
        static InjectionTargetSnapshot failure() {
            return new InjectionTargetSnapshot(false, Collections.emptyList(),
                    Collections.emptyList(), Collections.emptySet());
        }
    }

    static final class TargetPidSnapshot {
        final boolean success;
        @NonNull final List<Integer> targetPids;

        private TargetPidSnapshot(boolean success, @NonNull List<Integer> targetPids) {
            this.success = success;
            this.targetPids = Collections.unmodifiableList(new ArrayList<>(targetPids));
        }

        @NonNull
        static TargetPidSnapshot failure() {
            return new TargetPidSnapshot(false, Collections.emptyList());
        }

        @NonNull
        static TargetPidSnapshot success(@NonNull List<Integer> targetPids) {
            return new TargetPidSnapshot(true, targetPids);
        }
    }

    private final CommandRunner commandRunner;
    private final HookProcessIdentityRegistry identityRegistry;
    private final ProtocolVersionProvider protocolVersionProvider;

    HookPlanInspector(@NonNull AdbShellClient adbClient,
                      @NonNull HookProcessIdentityRegistry identityRegistry,
                      @NonNull ProtocolVersionProvider protocolVersionProvider) {
        this(adbClient::execute, identityRegistry, protocolVersionProvider);
    }

    HookPlanInspector(@NonNull CommandRunner commandRunner,
                      @NonNull HookProcessIdentityRegistry identityRegistry,
                      @NonNull ProtocolVersionProvider protocolVersionProvider) {
        this.commandRunner = commandRunner;
        this.identityRegistry = identityRegistry;
        this.protocolVersionProvider = protocolVersionProvider;
    }

    @NonNull
    HookPlanInspection inspect(@NonNull HookCatalog.Feature feature,
                               @NonNull HookCatalog.HookPlan plan) {
        Map<String, String> properties = readPlanProperties(plan);
        if (properties == null) return failedInspection();
        TargetPidSnapshot pidSnapshot = readTargetPids(
                plan, properties.get(plan.dynamicTargetProperty));
        if (!pidSnapshot.success) return failedInspection();
        List<Integer> targetPids = pidSnapshot.targetPids;
        String remoteState = propertyValue(properties, plan.stateProp);
        int remotePid = parsePid(propertyValue(properties, plan.pidProp));
        String remoteVersion = propertyValue(properties, plan.versionProp);
        String expectedProtocolVersion = protocolVersionProvider.expectedVersion(feature, plan);
        boolean switchEnabled = !plan.hasHotDisable()
                || plan.enabledValue.equals(propertyValue(properties, plan.enabledProp));
        if (targetPids.isEmpty()) {
            return new HookPlanInspection(targetPids, remotePid, remoteState, remoteVersion,
                    switchEnabled, true, false, false, false, false, false,
                    HookProcessIdentityPolicy.Action.REUSE, plan.waitingMessage);
        }

        String remoteProfile = propertyValue(properties, plan.profileProp);
        String remoteMethods = propertyValue(properties, plan.methodsProp);
        boolean configurationMatches = matchesExpected(
                properties, plan.modeProp, plan.expectedMode)
                && matchesExpected(properties, plan.profileProp, plan.expectedProfile)
                && matchesRequiredMethods(plan, remoteMethods);
        Set<Integer> agentCoveredTargets = null;
        boolean targetCoverageConfirmed = true;
        if (plan.verifyTargetCoverage && !targetPids.isEmpty()) {
            agentCoveredTargets = findAgentCoveredTargets(targetPids);
            targetCoverageConfirmed = agentCoveredTargets != null
                    && agentCoveredTargets.size() == targetPids.size();
        }
        boolean liveRuntimePresent = remotePid > 0
                && targetPids.contains(remotePid)
                && (isPlanActiveRemoteState(plan, remoteState)
                || !remoteVersion.isEmpty()
                || !remoteProfile.isEmpty()
                || !remoteMethods.isEmpty());
        boolean runtimeContractMatches = liveRuntimePresent
                && isPlanActiveRemoteState(plan, remoteState)
                && !expectedProtocolVersion.isEmpty()
                && expectedProtocolVersion.equals(remoteVersion)
                && configurationMatches
                && targetCoverageConfirmed;
        // 仅复用仍存活于当前目标进程的外部（非独立版）同脚本运行时；目标重启后的残留标记必须重新注入。
        boolean runtimeCompatible = liveRuntimePresent
                && isCompatibleSharedRuntime(plan, switchEnabled,
                isPlanActiveRemoteState(plan, remoteState), configurationMatches,
                targetCoverageConfirmed, remoteVersion);
        boolean remoteProtocolComplete = switchEnabled
                && (runtimeContractMatches || runtimeCompatible);
        List<Integer> identityPids = plan.injectAllRunningTargets
                ? targetPids
                : Collections.singletonList(remotePid > 0 && targetPids.contains(remotePid)
                ? remotePid : targetPids.get(0));
        HookProcessIdentityRegistry.ReadResult current = identityRegistry.read(identityPids);
        if (current.success && identityRegistry.isInjectionUnverified(feature.id, plan)) {
            boolean reconciled = identityRegistry.reconcileInterruptedInjection(
                    feature.id, plan, remoteProtocolComplete, current.identities);
            Log.i(TAG, "中断注入恢复: feature=" + feature.id + ", script=" + plan.scriptId
                    + ", remoteComplete=" + remoteProtocolComplete + ", success=" + reconciled);
        }
        boolean storedValuePresent = identityRegistry.hasStoredValue(feature.id, plan);
        List<HookProcessIdentity> stored = identityRegistry.load(feature.id, plan);
        HookProcessIdentityPolicy.Action identityAction = HookProcessIdentityPolicy.resolve(
                current.success, storedValuePresent, stored, current.identities,
                remoteProtocolComplete,
                identityRegistry.isNextInstanceAuthorized(feature.id, plan)
                        || shouldAuthorizeInitialDynamicTarget(plan.dynamicTargetProperty != null,
                        !targetPids.isEmpty(), storedValuePresent),
                identityRegistry.isInjectionUnverified(feature.id, plan), runtimeCompatible);

        String reason;
        if (!switchEnabled) reason = "当前设置尚未开启";
        else if (!isPlanActiveRemoteState(plan, remoteState)) reason = "尚未确认连接成功";
        else if (expectedProtocolVersion.isEmpty()) reason = "插件文件尚未准备完成";
        else if (runtimeCompatible && !expectedProtocolVersion.equals(remoteVersion)) {
            reason = "已由现有同插件运行时提供";
        } else if (!expectedProtocolVersion.equals(remoteVersion)) {
            reason = "当前版本未确认，需要重新应用";
        } else if (remotePid <= 0 || !targetPids.contains(remotePid)) {
            reason = "目标服务已重启，需要重新连接";
        } else if (!configurationMatches) {
            reason = "当前车机配置未确认，需要重新应用";
        } else if (plan.verifyTargetCoverage && agentCoveredTargets != null
                && agentCoveredTargets.size() < targetPids.size()) {
            reason = "存在未注入的目标进程，需要补投";
        } else reason = "已启用";
        return new HookPlanInspection(targetPids, remotePid, remoteState, remoteVersion,
                switchEnabled, configurationMatches, liveRuntimePresent,
                runtimeContractMatches, runtimeCompatible, remoteProtocolComplete,
                remoteProtocolComplete && identityAction == HookProcessIdentityPolicy.Action.REUSE,
                identityAction, reason);
    }

    @NonNull
    List<Integer> findTargetPids(@NonNull HookCatalog.HookPlan plan) {
        TargetPidSnapshot snapshot = readTargetPids(plan);
        return snapshot.success ? snapshot.targetPids : Collections.emptyList();
    }

    @NonNull
    TargetPidSnapshot readTargetPids(@NonNull HookCatalog.HookPlan plan) {
        String dynamicMappings = "";
        if (plan.dynamicTargetProperty != null) {
            String output = commandRunner.execute(
                    "getprop " + shellArg(plan.dynamicTargetProperty));
            if (output == null || output.startsWith("ADB_")) {
                return TargetPidSnapshot.failure();
            }
            dynamicMappings = firstLine(output);
        }
        return readTargetPids(plan, dynamicMappings);
    }

    @NonNull
    private TargetPidSnapshot readTargetPids(@NonNull HookCatalog.HookPlan plan,
                                              @Nullable String dynamicMappings) {
        Set<String> processes = new LinkedHashSet<>(Arrays.asList(plan.targetProcesses));
        if (plan.dynamicTargetProperty != null) {
            processes.addAll(parseDynamicTargetProcesses(dynamicMappings));
        }
        if (processes.isEmpty()) {
            return TargetPidSnapshot.success(Collections.emptyList());
        }
        StringBuilder command = new StringBuilder("printf '")
                .append(PID_BEGIN).append("\\n'");
        int processIndex = 0;
        for (String process : processes) {
            command.append("; printf 'P").append(processIndex++).append("='; pidof ")
                    .append(shellArg(process)).append(" 2>/dev/null; printf '\\n'");
        }
        command.append("; printf '").append(PID_END).append("\\n'");
        List<Integer> parsed = parsePidSnapshot(
                commandRunner.execute(command.toString()), processes.size());
        return parsed == null
                ? TargetPidSnapshot.failure() : TargetPidSnapshot.success(parsed);
    }

    /**
     * 读取每个目标进程的 frida agent 映射，返回确认已附着 agent 的 PID 集合。
     * 任一进程无法完成只读检查时返回 null，调用方必须回退到身份增量判定，
     * 禁止基于“检查失败”对已注入进程重复注入（会造成 SIGSEGV）。
     */
    @Nullable
    Set<Integer> findAgentCoveredTargets(@NonNull List<Integer> targetPids) {
        if (targetPids.isEmpty()) return Collections.emptySet();
        LinkedHashSet<Integer> uniquePids = new LinkedHashSet<>();
        for (Integer pid : targetPids) {
            if (pid == null || pid <= 0) return null;
            if (!uniquePids.add(pid)) return null;
        }
        StringBuilder command = new StringBuilder("printf '")
                .append(COVERAGE_BEGIN).append("\\n'");
        for (Integer pid : targetPids) {
            command.append("; grep -q 'frida-agent' /proc/").append(pid)
                    .append("/maps 2>/dev/null; c=$?; printf 'P")
                    .append(pid).append("=%s\\n' \"$c\"");
        }
        command.append("; printf '").append(COVERAGE_END).append("\\n'");
        return parseCoverageSnapshot(commandRunner.execute(command.toString()), targetPids);
    }

    @NonNull
    InjectionTargetSnapshot readInjectionTargetSnapshot(
            @NonNull HookCatalog.HookPlan plan) {
        String command = injectionTargetSnapshotCommand(plan);
        if (command == null) {
            return InjectionTargetSnapshot.failure();
        }
        return parseInjectionTargetSnapshot(commandRunner.execute(command),
                plan.targetProcesses.length);
    }

    @NonNull
    List<InjectionTargetSnapshot> readInjectionTargetSnapshots(
            @NonNull List<HookCatalog.HookPlan> plans) {
        if (plans.isEmpty()) return Collections.emptyList();
        String command = injectionTargetSnapshotsCommand(plans);
        if (command == null) return failedInjectionSnapshots(plans.size());
        List<Integer> processCounts = new ArrayList<>();
        for (HookCatalog.HookPlan plan : plans) {
            processCounts.add(plan.targetProcesses.length);
        }
        return parseInjectionTargetSnapshots(commandRunner.execute(command), processCounts);
    }

    @Nullable
    static String injectionTargetSnapshotsCommand(
            @NonNull List<HookCatalog.HookPlan> plans) {
        if (plans.isEmpty()) return null;
        StringBuilder command = new StringBuilder("printf '")
                .append(MULTI_INJECTION_BEGIN).append("\\n'");
        for (int index = 0; index < plans.size(); index++) {
            HookCatalog.HookPlan plan = plans.get(index);
            String snapshotCommand = injectionTargetSnapshotCommand(plan);
            if (snapshotCommand == null) return null;
            command.append("; printf '").append(MULTI_INJECTION_ITEM_BEGIN)
                    .append(index).append("\\n'; ").append(snapshotCommand)
                    .append("; printf '").append(MULTI_INJECTION_ITEM_END)
                    .append(index).append("\\n'");
        }
        command.append("; printf '").append(MULTI_INJECTION_END).append("\\n'");
        return command.toString();
    }

    @NonNull
    static List<InjectionTargetSnapshot> parseInjectionTargetSnapshots(
            @Nullable String output,
            @NonNull List<Integer> processCounts) {
        if (processCounts.isEmpty()) return Collections.emptyList();
        List<String> lines = snapshotLines(
                output, MULTI_INJECTION_BEGIN, MULTI_INJECTION_END);
        if (lines == null) return failedInjectionSnapshots(processCounts.size());
        List<InjectionTargetSnapshot> snapshots = new ArrayList<>();
        int cursor = 0;
        for (int index = 0; index < processCounts.size(); index++) {
            String begin = MULTI_INJECTION_ITEM_BEGIN + index;
            String end = MULTI_INJECTION_ITEM_END + index;
            if (cursor >= lines.size() || !begin.equals(lines.get(cursor++))) {
                return failedInjectionSnapshots(processCounts.size());
            }
            StringBuilder item = new StringBuilder();
            while (cursor < lines.size() && !end.equals(lines.get(cursor))) {
                if (item.length() > 0) item.append('\n');
                item.append(lines.get(cursor++));
            }
            if (cursor >= lines.size() || !end.equals(lines.get(cursor++))) {
                return failedInjectionSnapshots(processCounts.size());
            }
            snapshots.add(parseInjectionTargetSnapshot(
                    item.toString(), processCounts.get(index)));
        }
        return cursor == lines.size()
                ? snapshots : failedInjectionSnapshots(processCounts.size());
    }

    @NonNull
    static List<InjectionTargetSnapshot> parseInjectionTargetSnapshotsFromCombinedOutput(
            @Nullable String output,
            @NonNull List<Integer> processCounts) {
        if (output == null || output.startsWith("ADB_")) {
            return failedInjectionSnapshots(processCounts.size());
        }
        String normalized = output.replace("\r", "");
        String beginLine = MULTI_INJECTION_BEGIN + "\n";
        String endLine = "\n" + MULTI_INJECTION_END;
        int beginIndex = normalized.indexOf(beginLine);
        int endIndex = normalized.indexOf(endLine,
                beginIndex < 0 ? 0 : beginIndex + beginLine.length());
        if (beginIndex < 0 || endIndex < 0
                || normalized.indexOf(beginLine, beginIndex + beginLine.length()) >= 0
                || normalized.indexOf(endLine, endIndex + endLine.length()) >= 0) {
            return failedInjectionSnapshots(processCounts.size());
        }
        String envelope = normalized.substring(beginIndex,
                endIndex + endLine.length());
        return parseInjectionTargetSnapshots(envelope, processCounts);
    }

    @NonNull
    private static List<InjectionTargetSnapshot> failedInjectionSnapshots(int count) {
        List<InjectionTargetSnapshot> failures = new ArrayList<>();
        for (int index = 0; index < count; index++) {
            failures.add(InjectionTargetSnapshot.failure());
        }
        return failures;
    }

    @Nullable
    static String injectionTargetSnapshotCommand(@NonNull HookCatalog.HookPlan plan) {
        if (plan.dynamicTargetProperty != null || plan.targetProcesses.length == 0) return null;
        StringBuilder command = new StringBuilder("printf '")
                .append(INJECTION_BEGIN)
                .append("\\n'; printf 'BOOT='; cat /proc/sys/kernel/random/boot_id 2>/dev/null; ")
                .append("printf '\\n'; i=0; all=''; for n in");
        for (String process : plan.targetProcesses) {
            command.append(' ').append(shellArg(process));
        }
        command.append("; do ps=$(pidof \"$n\" 2>/dev/null); ")
                .append("printf 'T%s=%s\\n' \"$i\" \"$ps\"; ")
                .append("for p in $ps; do case \" $all \" in *\" $p \"*) ;; ")
                .append("*) all=\"$all $p\" ;; esac; done; i=$((i+1)); done; ")
                .append("for p in $all; do printf 'S%s=' \"$p\"; ")
                .append("cat /proc/$p/stat 2>/dev/null; printf '\\n'; ")
                .append("grep -q 'frida-agent' /proc/$p/maps 2>/dev/null; c=$?; ")
                .append("printf 'C%s=%s\\n' \"$p\" \"$c\"; done; printf '")
                .append(INJECTION_END).append("\\n'");
        return command.toString();
    }

    private boolean matchesExpected(@NonNull Map<String, String> properties,
                                    @Nullable String property,
                                    @Nullable String expected) {
        return property == null || expected == null
                || expected.equals(propertyValue(properties, property));
    }

    @Nullable
    private Map<String, String> readPlanProperties(@NonNull HookCatalog.HookPlan plan) {
        LinkedHashSet<String> propertySet = new LinkedHashSet<>();
        addProperty(propertySet, plan.stateProp);
        addProperty(propertySet, plan.pidProp);
        addProperty(propertySet, plan.versionProp);
        addProperty(propertySet, plan.enabledProp);
        addProperty(propertySet, plan.modeProp);
        addProperty(propertySet, plan.profileProp);
        addProperty(propertySet, plan.methodsProp);
        addProperty(propertySet, plan.dynamicTargetProperty);
        List<String> properties = new ArrayList<>(propertySet);
        StringBuilder command = new StringBuilder("printf '")
                .append(PROPERTY_BEGIN).append("\\n'");
        for (int index = 0; index < properties.size(); index++) {
            command.append("; printf 'P").append(index).append("='; getprop ")
                    .append(shellArg(properties.get(index))).append("; printf '\\n'");
        }
        command.append("; printf '").append(PROPERTY_END).append("\\n'");
        return parsePropertySnapshot(commandRunner.execute(command.toString()), properties);
    }

    @NonNull
    private static HookPlanInspection failedInspection() {
        return new HookPlanInspection(Collections.emptyList(), -1, "", "",
                false, false, false, false, false, false, false,
                HookProcessIdentityPolicy.Action.VERIFICATION_FAILED,
                "无法确认运行状态，请刷新后重试");
    }

    static boolean matchesRequiredMethods(@NonNull HookCatalog.HookPlan plan,
                                          @Nullable String rawMarker) {
        if (plan.methodsProp == null || plan.requiredMethodGroups.length == 0) {
            return true;
        }
        if (rawMarker == null || rawMarker.trim().isEmpty()) return false;
        String normalized = rawMarker.trim();
        int prefixSeparator = normalized.indexOf(':');
        if (prefixSeparator >= 0) {
            normalized = normalized.substring(prefixSeparator + 1);
        }
        Set<String> methods = new LinkedHashSet<>();
        for (String token : normalized.split(",")) {
            String method = token.trim();
            if (!method.isEmpty()) methods.add(method);
        }
        for (String group : plan.requiredMethodGroups) {
            boolean matched = false;
            for (String alternative : group.split("\\|")) {
                if (methods.contains(alternative)) {
                    matched = true;
                    break;
                }
            }
            if (!matched) return false;
        }
        return true;
    }

    private static void addProperty(@NonNull Set<String> properties,
                                    @Nullable String property) {
        if (property != null && !property.isEmpty()) properties.add(property);
    }

    @NonNull
    private static String propertyValue(@NonNull Map<String, String> properties,
                                        @Nullable String property) {
        if (property == null) return "";
        String value = properties.get(property);
        return value == null ? "" : value;
    }

    @Nullable
    static Map<String, String> parsePropertySnapshot(
            @Nullable String output, @NonNull List<String> properties) {
        List<String> lines = snapshotLines(output, PROPERTY_BEGIN, PROPERTY_END);
        if (lines == null) return null;
        LinkedHashMap<Integer, String> indexedValues = new LinkedHashMap<>();
        for (String line : lines) {
            if (line.isEmpty()) continue;
            int separator = line.indexOf('=');
            if (!line.startsWith("P") || separator < 2) return null;
            int index = parseNonNegativeInt(line.substring(1, separator));
            if (index < 0 || index >= properties.size()
                    || indexedValues.put(index, line.substring(separator + 1)) != null) {
                return null;
            }
        }
        if (indexedValues.size() != properties.size()) return null;
        LinkedHashMap<String, String> result = new LinkedHashMap<>();
        for (int index = 0; index < properties.size(); index++) {
            String value = indexedValues.get(index);
            if (value == null) return null;
            result.put(properties.get(index), value.trim());
        }
        return result;
    }

    @Nullable
    static List<Integer> parsePidSnapshot(@Nullable String output, int processCount) {
        if (processCount <= 0) return null;
        List<String> lines = snapshotLines(output, PID_BEGIN, PID_END);
        if (lines == null) return null;
        LinkedHashMap<Integer, String> indexedValues = new LinkedHashMap<>();
        for (String line : lines) {
            if (line.isEmpty()) continue;
            int separator = line.indexOf('=');
            if (!line.startsWith("P") || separator < 2) return null;
            int index = parseNonNegativeInt(line.substring(1, separator));
            if (index < 0 || index >= processCount
                    || indexedValues.put(index, line.substring(separator + 1).trim()) != null) {
                return null;
            }
        }
        if (indexedValues.size() != processCount) return null;
        LinkedHashSet<Integer> pids = new LinkedHashSet<>();
        for (int index = 0; index < processCount; index++) {
            String raw = indexedValues.get(index);
            if (raw == null) return null;
            if (raw.isEmpty()) continue;
            for (String token : raw.split("\\s+")) {
                if (!token.matches("[1-9][0-9]*")) return null;
                int pid = parsePid(token);
                if (pid <= 0 || !pids.add(pid)) return null;
            }
        }
        return new ArrayList<>(pids);
    }

    @Nullable
    static Set<Integer> parseCoverageSnapshot(
            @Nullable String output, @NonNull List<Integer> expectedPids) {
        if (expectedPids.isEmpty()) return Collections.emptySet();
        LinkedHashSet<Integer> uniquePids = new LinkedHashSet<>(expectedPids);
        if (uniquePids.size() != expectedPids.size()
                || uniquePids.contains(null)) return null;
        List<String> lines = snapshotLines(output, COVERAGE_BEGIN, COVERAGE_END);
        if (lines == null) return null;
        LinkedHashMap<Integer, Integer> results = new LinkedHashMap<>();
        for (String line : lines) {
            if (line.isEmpty()) continue;
            int separator = line.indexOf('=');
            if (!line.startsWith("P") || separator < 2) return null;
            int pid = parsePid(line.substring(1, separator));
            int exitCode = parseNonNegativeInt(line.substring(separator + 1).trim());
            if (!uniquePids.contains(pid) || exitCode < 0 || exitCode > 1
                    || results.put(pid, exitCode) != null) {
                return null;
            }
        }
        if (results.size() != uniquePids.size()) return null;
        LinkedHashSet<Integer> covered = new LinkedHashSet<>();
        for (Integer pid : expectedPids) {
            Integer exitCode = results.get(pid);
            if (exitCode == null) return null;
            if (exitCode == 0) covered.add(pid);
        }
        return covered;
    }

    @NonNull
    static InjectionTargetSnapshot parseInjectionTargetSnapshot(
            @Nullable String output, int processCount) {
        if (processCount <= 0) return InjectionTargetSnapshot.failure();
        List<String> lines = snapshotLines(output, INJECTION_BEGIN, INJECTION_END);
        if (lines == null) return InjectionTargetSnapshot.failure();

        String bootId = null;
        LinkedHashMap<Integer, String> indexedTargets = new LinkedHashMap<>();
        LinkedHashMap<Integer, String> stats = new LinkedHashMap<>();
        LinkedHashMap<Integer, Integer> coverage = new LinkedHashMap<>();
        for (String line : lines) {
            if (line.isEmpty()) continue;
            if (line.startsWith("BOOT=")) {
                if (bootId != null) return InjectionTargetSnapshot.failure();
                bootId = line.substring("BOOT=".length()).trim();
                continue;
            }
            int separator = line.indexOf('=');
            if (separator < 2) return InjectionTargetSnapshot.failure();
            if (line.startsWith("T")) {
                int index = parseNonNegativeInt(line.substring(1, separator));
                if (index < 0 || index >= processCount
                        || indexedTargets.put(
                        index, line.substring(separator + 1).trim()) != null) {
                    return InjectionTargetSnapshot.failure();
                }
                continue;
            }
            if (line.startsWith("S")) {
                int pid = parseStrictPid(line.substring(1, separator));
                if (pid <= 0 || stats.put(pid, line.substring(separator + 1)) != null) {
                    return InjectionTargetSnapshot.failure();
                }
                continue;
            }
            if (line.startsWith("C")) {
                int pid = parseStrictPid(line.substring(1, separator));
                int exitCode = parseNonNegativeInt(
                        line.substring(separator + 1).trim());
                if (pid <= 0 || exitCode < 0 || exitCode > 1
                        || coverage.put(pid, exitCode) != null) {
                    return InjectionTargetSnapshot.failure();
                }
                continue;
            }
            return InjectionTargetSnapshot.failure();
        }
        if (bootId == null || !bootId.matches("[0-9a-fA-F-]{8,}")
                || indexedTargets.size() != processCount) {
            return InjectionTargetSnapshot.failure();
        }

        LinkedHashSet<Integer> targetPids = new LinkedHashSet<>();
        for (int index = 0; index < processCount; index++) {
            String rawPids = indexedTargets.get(index);
            if (rawPids == null) return InjectionTargetSnapshot.failure();
            if (rawPids.isEmpty()) continue;
            for (String token : rawPids.split("\\s+")) {
                int pid = parseStrictPid(token);
                if (pid <= 0 || !targetPids.add(pid)) {
                    return InjectionTargetSnapshot.failure();
                }
            }
        }
        if (stats.size() != targetPids.size() || coverage.size() != targetPids.size()) {
            return InjectionTargetSnapshot.failure();
        }

        List<HookProcessIdentity> identities = new ArrayList<>();
        LinkedHashSet<Integer> covered = new LinkedHashSet<>();
        for (Integer pid : targetPids) {
            String stat = stats.get(pid);
            Integer exitCode = coverage.get(pid);
            if (stat == null || exitCode == null) return InjectionTargetSnapshot.failure();
            HookProcessIdentity identity = HookProcessIdentity.fromProcStat(bootId, pid, stat);
            if (identity == null) return InjectionTargetSnapshot.failure();
            identities.add(identity);
            if (exitCode == 0) covered.add(pid);
        }
        return new InjectionTargetSnapshot(true, new ArrayList<>(targetPids),
                identities, covered);
    }

    @Nullable
    private static List<String> snapshotLines(@Nullable String output,
                                              @NonNull String begin,
                                              @NonNull String end) {
        if (output == null || output.startsWith("ADB_")
                || output.indexOf(begin) < 0 || output.indexOf(begin) != output.lastIndexOf(begin)
                || output.indexOf(end) < 0 || output.indexOf(end) != output.lastIndexOf(end)) {
            return null;
        }
        String normalized = output.replace("\r", "");
        String[] allLines = normalized.split("\n", -1);
        int beginIndex = -1;
        int endIndex = -1;
        for (int index = 0; index < allLines.length; index++) {
            if (begin.equals(allLines[index])) beginIndex = index;
            if (end.equals(allLines[index])) endIndex = index;
        }
        if (beginIndex < 0 || endIndex <= beginIndex) return null;
        for (int index = 0; index < beginIndex; index++) {
            if (!allLines[index].trim().isEmpty()) return null;
        }
        for (int index = endIndex + 1; index < allLines.length; index++) {
            if (!allLines[index].trim().isEmpty()) return null;
        }
        return new ArrayList<>(Arrays.asList(allLines).subList(beginIndex + 1, endIndex));
    }

    private static int parseNonNegativeInt(@Nullable String raw) {
        if (raw == null || !raw.matches("[0-9]+")) return -1;
        try {
            return Integer.parseInt(raw);
        } catch (NumberFormatException ignored) {
            return -1;
        }
    }

    private static int parseStrictPid(@Nullable String raw) {
        if (raw == null || !raw.matches("[1-9][0-9]*")) return -1;
        return parsePid(raw);
    }

    @NonNull
    static Set<String> parseDynamicTargetProcesses(@Nullable String mappings) {
        Set<String> processes = new LinkedHashSet<>();
        if (mappings == null || mappings.trim().isEmpty()) return processes;
        for (String entry : mappings.split(",")) {
            int separator = entry.lastIndexOf('=');
            if (separator <= 0 || separator >= entry.length() - 1) continue;
            String process = entry.substring(0, separator).trim();
            String displayId = entry.substring(separator + 1).trim();
            if (process.matches("[A-Za-z0-9_]+(?:\\.[A-Za-z0-9_]+)+(?:\\:[A-Za-z0-9_.]+)?")
                    && displayId.matches("[1-9][0-9]*")) {
                processes.add(process);
            }
        }
        return processes;
    }

    static boolean shouldAuthorizeInitialDynamicTarget(boolean dynamicPlan, boolean hasTarget,
                                                       boolean storedValuePresent) {
        return dynamicPlan && hasTarget && !storedValuePresent;
    }

    static boolean isCompatibleSharedRuntime(@NonNull HookCatalog.HookPlan plan,
                                              boolean switchEnabled,
                                              boolean activeRemoteState,
                                              boolean configurationMatches,
                                              boolean targetCoverageConfirmed,
                                              @Nullable String remoteVersion) {
        if (!switchEnabled || !activeRemoteState || !configurationMatches
                || !targetCoverageConfirmed || remoteVersion == null) {
            return false;
        }
        String normalized = remoteVersion.trim();
        // 独立版自身运行时只走当前协议契约，旧 hash 不得以“共享”名义复用。
        if (normalized.startsWith("opensource-")) return false;
        int separator = normalized.lastIndexOf('@');
        if (separator <= 0 || separator >= normalized.length() - 1) return false;
        String scriptId = normalized.substring(0, separator);
        String hash = normalized.substring(separator + 1);
        return plan.scriptId.equals(scriptId) && hash.matches("[0-9a-fA-F]{16,64}");
    }

    private static boolean isPlanActiveRemoteState(@NonNull HookCatalog.HookPlan plan,
                                                   @Nullable String raw) {
        return plan.hasRuntimeTransition() ? "ready".equals(raw) : isActiveRemoteState(raw);
    }

    private static boolean isActiveRemoteState(@Nullable String raw) {
        if (raw == null) return false;
        String value = raw.trim().toLowerCase(java.util.Locale.ROOT);
        return !value.isEmpty()
                && !"0".equals(value)
                && !"disabled".equals(value)
                && !value.contains("failed")
                && !value.contains("error");
    }

    private static int parsePid(@Nullable String raw) {
        if (raw == null) return -1;
        try {
            int pid = Integer.parseInt(raw.trim());
            return pid > 0 ? pid : -1;
        } catch (Exception ignored) {
            return -1;
        }
    }

    @NonNull
    private static String firstLine(@Nullable String output) {
        if (output == null) return "";
        int newline = output.indexOf('\n');
        return (newline >= 0 ? output.substring(0, newline) : output).trim();
    }

    @NonNull
    private static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }
}

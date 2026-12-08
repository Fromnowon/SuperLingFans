package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** 只按目录登记目标执行 Hook 清理所需的进程生命周期操作。 */
public final class HookLifecycleExecutor {
    private static final String PID_END = "LF_SUPERLINGFANS_PID_END";
    static final String PID_SNAPSHOT_BEGIN = "LF_HOOK_LIFECYCLE_PIDS_V1_BEGIN";
    static final String PID_SNAPSHOT_END = "LF_HOOK_LIFECYCLE_PIDS_V1_END";
    private static final String TERM_OK = "LF_SUPERLINGFANS_TERM_OK";
    private static final int POLL_ATTEMPTS = 12;
    private static final long POLL_DELAY_MS = 250L;
    private static final long REPLACEMENT_EVENT_WAIT_MS = 3_000L;

    interface CommandRunner {
        @NonNull String shell(@NonNull String command);
    }

    interface PollWaiter {
        void waitForNextPoll(long millis) throws InterruptedException;
    }

    public static final class Result {
        public final boolean success;
        public final boolean waitingForTarget;
        @NonNull public final String message;
        @NonNull final List<HookPlanInspector.InjectionTargetSnapshot>
                confirmedInjectionSnapshots;

        private Result(boolean success, boolean waitingForTarget,
                       @NonNull String message,
                       @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                               confirmedInjectionSnapshots) {
            this.success = success;
            this.waitingForTarget = waitingForTarget;
            this.message = message;
            this.confirmedInjectionSnapshots = Collections.unmodifiableList(
                    new ArrayList<>(confirmedInjectionSnapshots));
        }

        @NonNull static Result success(boolean waitingForTarget, @NonNull String message) {
            return new Result(true, waitingForTarget, message, Collections.emptyList());
        }

        @NonNull static Result success(
                @NonNull String message,
                @NonNull List<HookPlanInspector.InjectionTargetSnapshot> snapshots) {
            return new Result(true, false, message, snapshots);
        }

        @NonNull static Result failure(@NonNull String message) {
            return new Result(false, false, message, Collections.emptyList());
        }
    }

    private final CommandRunner commandRunner;
    private final PollWaiter pollWaiter;
    private final BluetoothBleStackTransitionCoordinator bluetoothCoordinator;
    private volatile ProcessRestartObserver processRestartObserver;

    private static final class ReplacementEvidence {
        @NonNull final Map<String, Set<Integer>> pids;
        @NonNull final List<HookPlanInspector.InjectionTargetSnapshot> snapshots;

        ReplacementEvidence(@NonNull Map<String, Set<Integer>> pids,
                            @NonNull List<HookPlanInspector.InjectionTargetSnapshot> snapshots) {
            this.pids = pids;
            this.snapshots = snapshots;
        }
    }

    public HookLifecycleExecutor(@NonNull HookRuntimeTransport transport) {
        this(transport::shell, Thread::sleep,
                new BluetoothBleStackTransitionCoordinator(transport));
    }

    HookLifecycleExecutor(@NonNull CommandRunner commandRunner,
                          @NonNull PollWaiter pollWaiter) {
        this(commandRunner, pollWaiter,
                new BluetoothBleStackTransitionCoordinator(
                        commandRunner::shell, pollWaiter::waitForNextPoll));
    }

    HookLifecycleExecutor(@NonNull CommandRunner commandRunner,
                          @NonNull PollWaiter pollWaiter,
                          @NonNull BluetoothBleStackTransitionCoordinator bluetoothCoordinator) {
        this.commandRunner = commandRunner;
        this.pollWaiter = pollWaiter;
        this.bluetoothCoordinator = bluetoothCoordinator;
    }

    void setProcessRestartObserver(@NonNull ProcessRestartObserver observer) {
        processRestartObserver = observer;
    }

    @NonNull
    public Result execute(@NonNull HookCatalog.Variant variant) {
        if (variant.lifecycleScope() == HookCatalog.LifecycleScope.BLUETOOTH_STACK_RESTART) {
            return fromBluetooth(bluetoothCoordinator.restore(variant.primaryPlan));
        }
        if (variant.lifecycleScope() == HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART) {
            return restartSystemServer();
        }
        return restartProcesses(variant);
    }

    @NonNull
    Result executeForReapply(@NonNull HookCatalog.Variant variant) {
        if (variant.lifecycleScope() == HookCatalog.LifecycleScope.BLUETOOTH_STACK_RESTART) {
            return fromBluetooth(bluetoothCoordinator.restartForReapply(
                    variant.primaryPlan, true));
        }
        return execute(variant);
    }

    @NonNull
    Result prepareForApply(@NonNull HookCatalog.HookPlan plan,
                           @NonNull String runtimeVersion) {
        return fromBluetooth(bluetoothCoordinator.prepareForApply(plan, runtimeVersion));
    }

    @NonNull
    Result activateRuntimeTransition(@NonNull HookCatalog.HookPlan plan,
                                     @NonNull String runtimeVersion,
                                     int expectedPid) {
        return fromBluetooth(bluetoothCoordinator.activate(plan, runtimeVersion, expectedPid));
    }

    @NonNull
    private static Result fromBluetooth(
            @NonNull BluetoothBleStackTransitionCoordinator.Result result) {
        return result.success
                ? Result.success(result.waitingForTarget, result.message)
                : Result.failure(result.message);
    }

    @NonNull
    private Result restartSystemServer() {
        int pid;
        try {
            pid = queryUniquePid("system_server");
        } catch (IllegalStateException error) {
            return Result.failure("系统服务状态异常，未执行重启");
        }
        String output = commandRunner.shell("kill -KILL " + pid + "; echo " + TERM_OK);
        if (output.contains(TERM_OK) || isExpectedDisconnect(output)) {
            return Result.success(true, "系统服务正在重启");
        }
        return Result.failure("未能重启系统服务");
    }

    @NonNull
    private Result restartProcesses(@NonNull HookCatalog.Variant variant) {
        List<String> targets;
        Map<String, Set<Integer>> oldPids;
        try {
            targets = collectTargets(variant);
            oldPids = snapshotPids(targets);
        } catch (IllegalArgumentException error) {
            return Result.failure("功能目录中的重启目标无效");
        } catch (IllegalStateException error) {
            return Result.failure("无法读取对应原车功能状态");
        }
        List<Integer> runningPids = flatten(oldPids);
        if (runningPids.isEmpty()) {
            return Result.success(true, "等待原车功能启动");
        }
        ProcessRestartObserver observer = processRestartObserver;
        ProcessRestartObserver.Watch watch = observer == null ? null : observer.begin(oldPids);
        StringBuilder command = new StringBuilder("kill -TERM");
        for (Integer pid : runningPids) {
            command.append(' ').append(pid);
        }
        command.append("; echo ").append(TERM_OK);
        try {
            if (!commandRunner.shell(command.toString()).contains(TERM_OK)) {
                return Result.failure("未能重启对应原车功能");
            }

            Map<String, Set<Integer>> current = Collections.emptyMap();
            boolean snapshotFailedOnce = false;
            if (watch != null && observer.awaitReplacement(watch, REPLACEMENT_EVENT_WAIT_MS)) {
                try {
                    ReplacementEvidence evidence = replacementEvidence(variant, targets);
                    current = evidence.pids;
                    if (allOldPidsExited(oldPids, current)
                            && requiredPlansHaveTargets(variant, current)
                            && previouslyRunningTargetsHaveReplacements(oldPids, current)
                            && requiredSnapshotsHaveTargets(
                            variant, evidence.snapshots)) {
                        return evidence.snapshots.isEmpty()
                                ? Result.success(false, "原车功能已重启")
                                : Result.success("原车功能已重启", evidence.snapshots);
                    }
                } catch (IllegalStateException ignored) {
                    // 进程切换瞬间 /proc/<pid>/stat 可能瞬态消失，回退后续轮询复核。
                    snapshotFailedOnce = true;
                }
            }
            boolean immediateReplacementPollUsed = false;
            boolean everReadSnapshot = !current.isEmpty();
            for (int attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
                try {
                    current = snapshotPids(targets);
                    everReadSnapshot = true;
                    snapshotFailedOnce = false;
                } catch (IllegalStateException error) {
                    snapshotFailedOnce = true;
                    if (attempt + 1 >= POLL_ATTEMPTS) {
                        return Result.failure("无法确认对应原车功能已重启");
                    }
                    try {
                        pollWaiter.waitForNextPoll(POLL_DELAY_MS);
                    } catch (InterruptedException interrupted) {
                        Thread.currentThread().interrupt();
                        return Result.failure("重启对应原车功能时被中断");
                    }
                    continue;
                }
                if (allOldPidsExited(oldPids, current)) {
                    if (requiredPlansHaveTargets(variant, current)
                            && previouslyRunningTargetsHaveReplacements(oldPids, current)) {
                        try {
                            List<HookPlanInspector.InjectionTargetSnapshot> snapshots =
                                    confirmedInjectionSnapshots(variant);
                            if (requiredSnapshotsHaveTargets(variant, snapshots)) {
                                return snapshots.isEmpty()
                                        ? Result.success(false, "原车功能已重启")
                                        : Result.success("原车功能已重启", snapshots);
                            }
                        } catch (IllegalStateException error) {
                            snapshotFailedOnce = true;
                            if (attempt + 1 >= POLL_ATTEMPTS) {
                                return Result.failure("无法确认对应原车功能已重启");
                            }
                        }
                    }
                    if (!immediateReplacementPollUsed) {
                        immediateReplacementPollUsed = true;
                        continue;
                    }
                }
                try {
                    pollWaiter.waitForNextPoll(POLL_DELAY_MS);
                } catch (InterruptedException error) {
                    Thread.currentThread().interrupt();
                    return Result.failure("重启对应原车功能时被中断");
                }
            }
            if (!everReadSnapshot && snapshotFailedOnce) {
                return Result.failure("无法确认对应原车功能已重启");
            }
            if (!allOldPidsExited(oldPids, current)) {
                return Result.failure("对应原车功能未能完成重启");
            }
            if (!requiredPlansHaveTargets(variant, current)) {
                return Result.success(true, "等待原车功能启动");
            }
            try {
                List<HookPlanInspector.InjectionTargetSnapshot> snapshots =
                        confirmedInjectionSnapshots(variant);
                if (requiredSnapshotsHaveTargets(variant, snapshots)) {
                    return snapshots.isEmpty()
                            ? Result.success(false, "原车功能已重启")
                            : Result.success("原车功能已重启", snapshots);
                }
                return Result.success(true, "等待原车功能启动");
            } catch (IllegalStateException error) {
                return Result.failure("无法确认对应原车功能已重启");
            }
        } finally {
            if (watch != null) observer.close(watch);
        }
    }

    @NonNull
    static List<String> collectTargets(@NonNull HookCatalog.Variant variant) {
        Set<String> targets = new LinkedHashSet<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            for (String process : plan.targetProcesses) {
                if (!process.matches("[A-Za-z0-9_.:]+") || "system_server".equals(process)) {
                    throw new IllegalArgumentException("invalid lifecycle target");
                }
                targets.add(process);
            }
        }
        return new ArrayList<>(targets);
    }

    @NonNull
    private ReplacementEvidence replacementEvidence(
            @NonNull HookCatalog.Variant variant,
            @NonNull List<String> targets) {
        List<HookPlanInspector.InjectionTargetSnapshot> snapshots =
                confirmedInjectionSnapshots(variant);
        if (snapshots.isEmpty()) {
            return new ReplacementEvidence(snapshotPids(targets), snapshots);
        }
        Map<String, Set<Integer>> pids = new LinkedHashMap<>();
        Set<Integer> uniquePids = new LinkedHashSet<>();
        List<HookCatalog.HookPlan> plans = variant.allPlans();
        for (int index = 0; index < plans.size(); index++) {
            HookCatalog.HookPlan plan = plans.get(index);
            HookPlanInspector.InjectionTargetSnapshot snapshot = snapshots.get(index);
            LinkedHashSet<Integer> planPids = new LinkedHashSet<>(snapshot.targetPids);
            for (Integer pid : planPids) {
                if (!uniquePids.add(pid)) {
                    throw new IllegalStateException("concurrent target pid overlaps");
                }
            }
            pids.put(plan.targetProcesses[0], planPids);
        }
        if (!pids.keySet().equals(new LinkedHashSet<>(targets))) {
            throw new IllegalStateException("concurrent target mapping incomplete");
        }
        return new ReplacementEvidence(pids, snapshots);
    }

    @NonNull
    private List<HookPlanInspector.InjectionTargetSnapshot> confirmedInjectionSnapshots(
            @NonNull HookCatalog.Variant variant) {
        if (!HookInjectionCoordinator.supportsConcurrentFixedPlans(variant)) {
            return Collections.emptyList();
        }
        List<HookCatalog.HookPlan> plans = variant.allPlans();
        String command = HookPlanInspector.injectionTargetSnapshotsCommand(plans);
        if (command == null) throw new IllegalStateException("snapshot command unavailable");
        List<Integer> processCounts = new ArrayList<>();
        for (HookCatalog.HookPlan plan : plans) {
            processCounts.add(plan.targetProcesses.length);
        }
        List<HookPlanInspector.InjectionTargetSnapshot> snapshots =
                HookPlanInspector.parseInjectionTargetSnapshots(
                        commandRunner.shell(command), processCounts);
        for (HookPlanInspector.InjectionTargetSnapshot snapshot : snapshots) {
            if (!snapshot.success) throw new IllegalStateException("snapshot incomplete");
        }
        return snapshots;
    }

    @NonNull
    private Map<String, Set<Integer>> snapshotPids(@NonNull List<String> targets) {
        if (targets.size() <= 1) {
            Map<String, Set<Integer>> snapshot = new LinkedHashMap<>();
            for (String target : targets) snapshot.put(target, queryPids(target));
            return snapshot;
        }
        StringBuilder command = new StringBuilder("printf '")
                .append(PID_SNAPSHOT_BEGIN).append("\\n'");
        for (int index = 0; index < targets.size(); index++) {
            command.append("; printf 'P").append(index).append("='; pidof '")
                    .append(targets.get(index)).append("' 2>/dev/null; printf '\\n'");
        }
        command.append("; printf '").append(PID_SNAPSHOT_END).append("\\n'");
        Map<String, Set<Integer>> snapshot = parsePidSnapshot(
                commandRunner.shell(command.toString()), targets);
        if (snapshot == null) {
            throw new IllegalStateException("pid query incomplete");
        }
        return snapshot;
    }

    @Nullable
    static Map<String, Set<Integer>> parsePidSnapshot(
            @Nullable String output,
            @NonNull List<String> targets) {
        if (output == null || targets.isEmpty()) return null;
        String normalized = output.replace("\r", "");
        String begin = PID_SNAPSHOT_BEGIN + "\n";
        String end = "\n" + PID_SNAPSHOT_END;
        int beginIndex = normalized.indexOf(begin);
        int endIndex = normalized.indexOf(end);
        if (beginIndex != 0 || endIndex < begin.length()
                || endIndex != normalized.lastIndexOf(end)
                || normalized.indexOf(begin, begin.length()) >= 0
                || !normalized.substring(endIndex + end.length()).trim().isEmpty()) {
            return null;
        }
        String[] lines = normalized.substring(begin.length(), endIndex).split("\n", -1);
        Map<Integer, String> indexed = new LinkedHashMap<>();
        for (String line : lines) {
            if (line.isEmpty()) continue;
            int separator = line.indexOf('=');
            if (!line.startsWith("P") || separator < 2) return null;
            int index;
            try {
                index = Integer.parseInt(line.substring(1, separator));
            } catch (NumberFormatException error) {
                return null;
            }
            if (index < 0 || index >= targets.size()
                    || indexed.put(index, line.substring(separator + 1)) != null) {
                return null;
            }
        }
        if (indexed.size() != targets.size()) return null;
        Map<String, Set<Integer>> snapshot = new LinkedHashMap<>();
        for (int index = 0; index < targets.size(); index++) {
            String raw = indexed.get(index);
            if (raw == null) return null;
            snapshot.put(targets.get(index), parsePids(raw + " " + PID_END));
        }
        return snapshot;
    }

    @NonNull
    private Set<Integer> queryPids(@NonNull String target) {
        String output = commandRunner.shell(
                "pidof '" + target + "' 2>/dev/null; echo " + PID_END);
        if (!output.contains(PID_END)) {
            throw new IllegalStateException("pid query incomplete");
        }
        return parsePids(output);
    }

    private int queryUniquePid(@NonNull String target) {
        String output = commandRunner.shell(
                "pidof '" + target + "' 2>/dev/null; echo " + PID_END);
        int marker = output.indexOf(PID_END);
        if (marker < 0) throw new IllegalStateException("pid query incomplete");
        String pidText = output.substring(0, marker).trim();
        if (!pidText.matches("[0-9]+")) {
            throw new IllegalStateException("pid query is not unique");
        }
        try {
            int pid = Integer.parseInt(pidText);
            if (pid <= 0) throw new IllegalStateException("pid is not positive");
            return pid;
        } catch (NumberFormatException error) {
            throw new IllegalStateException("pid is out of range", error);
        }
    }

    @NonNull
    static Set<Integer> parsePids(@NonNull String output) {
        Set<Integer> pids = new LinkedHashSet<>();
        String pidText = output;
        int marker = pidText.indexOf(PID_END);
        if (marker >= 0) {
            pidText = pidText.substring(0, marker);
        }
        for (String token : pidText.trim().split("\\s+")) {
            if (!token.matches("[0-9]+")) continue;
            try {
                int pid = Integer.parseInt(token);
                if (pid > 0) pids.add(pid);
            } catch (NumberFormatException ignored) {
                // 超出整数范围的内容不是可操作 PID。
            }
        }
        return pids;
    }

    private static boolean allOldPidsExited(@NonNull Map<String, Set<Integer>> oldPids,
                                             @NonNull Map<String, Set<Integer>> currentPids) {
        for (Map.Entry<String, Set<Integer>> entry : oldPids.entrySet()) {
            Set<Integer> current = currentPids.get(entry.getKey());
            if (current == null) current = Collections.emptySet();
            for (Integer oldPid : entry.getValue()) {
                if (current.contains(oldPid)) return false;
            }
        }
        return true;
    }

    private static boolean requiredPlansHaveTargets(
            @NonNull HookCatalog.Variant variant,
            @NonNull Map<String, Set<Integer>> currentPids) {
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.optional) continue;
            boolean found = false;
            for (String target : plan.targetProcesses) {
                Set<Integer> pids = currentPids.get(target);
                if (pids != null && !pids.isEmpty()) {
                    found = true;
                    break;
                }
            }
            if (!found) return false;
        }
        return true;
    }

    private static boolean previouslyRunningTargetsHaveReplacements(
            @NonNull Map<String, Set<Integer>> oldPids,
            @NonNull Map<String, Set<Integer>> currentPids) {
        for (Map.Entry<String, Set<Integer>> entry : oldPids.entrySet()) {
            if (entry.getValue().isEmpty()) continue;
            Set<Integer> current = currentPids.get(entry.getKey());
            if (current == null || current.isEmpty()) return false;
        }
        return true;
    }

    private static boolean requiredSnapshotsHaveTargets(
            @NonNull HookCatalog.Variant variant,
            @NonNull List<HookPlanInspector.InjectionTargetSnapshot> snapshots) {
        if (snapshots.isEmpty()) return true;
        List<HookCatalog.HookPlan> plans = variant.allPlans();
        if (snapshots.size() != plans.size()) return false;
        for (int index = 0; index < plans.size(); index++) {
            if (!plans.get(index).optional
                    && snapshots.get(index).targetPids.isEmpty()) return false;
        }
        return true;
    }

    @NonNull
    private static List<Integer> flatten(@NonNull Map<String, Set<Integer>> snapshot) {
        Set<Integer> result = new LinkedHashSet<>();
        for (Set<Integer> pids : snapshot.values()) result.addAll(pids);
        return new ArrayList<>(result);
    }

    private static boolean isExpectedDisconnect(@NonNull String output) {
        String normalized = output.trim();
        return normalized.isEmpty() || normalized.startsWith("ADB_ERROR")
                || normalized.startsWith("ADB_NOT_CONNECTED");
    }
}

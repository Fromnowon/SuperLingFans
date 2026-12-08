package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class HookLifecycleExecutorTest {
    @Test
    public void disableClearsRuntimeMarkersBeforeLifecycleButReapplyDoesNot() {
        assertTrue(HookLifecycleActionCoordinator.clearRuntimeMarkersBeforeLifecycle(false));
        assertFalse(HookLifecycleActionCoordinator.clearRuntimeMarkersBeforeLifecycle(true));
    }

    @Test
    public void reapplyLeavesStaleRuntimeMarkersForStrictNewPidVerification() {
        HookCatalog.Variant variant = variant("steering_key_hook", huaqinProfile());

        assertFalse(HookLifecycleActionCoordinator.clearRuntimeMarkersBeforeLifecycle(true));
        assertEquals("debug.lf.steering_hook_enabled",
                variant.primaryPlan.enabledProp);
        assertEquals("1", variant.primaryPlan.enabledValue);
        assertFalse(variant.auxiliaryPlans.get(0).hasHotDisable());
    }

    @Test
    public void usbGrantUsesHotDisableWithoutRestartingSystemServer() {
        HookCatalog.Variant variant = variant("usb_grant_hook", f510sProfile());

        assertEquals(HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART,
                variant.lifecycleScope());
        assertTrue(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant));
    }

    @Test
    public void systemServerPluginWithoutCompleteHotDisableStillUsesLifecycle() {
        HookCatalog.Variant variant = variant("wifi_auto_recovery_hook", huaqinProfile());

        assertEquals(HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART, variant.lifecycleScope());
        assertFalse(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant));
    }

    @Test
    public void bluetoothRuntimeTransitionNeverUsesHotDisable() {
        HookCatalog.Variant variant = variant("bluetooth_ble_repair_hook", huaqinProfile());

        assertEquals(HookCatalog.LifecycleScope.BLUETOOTH_STACK_RESTART,
                variant.lifecycleScope());
        assertFalse(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant));
        assertFalse(HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(variant, true));
    }

    @Test
    public void classifiesSystemServerAcrossAllPlansAsSystemServerRestart() {
        HookCatalog.Variant variant = variant("wifi_auto_recovery_hook", huaqinProfile());

        assertEquals(HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART, variant.lifecycleScope());
    }

    @Test
    public void systemServerRestartKillsOnlyResolvedPid() {
        HookCatalog.Variant variant = variant("home_button_hook", huaqinProfile());
        List<String> commands = new ArrayList<>();
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            commands.add(command);
            if (command.startsWith("pidof 'system_server'")) {
                return "1482 LF_SUPERLINGFANS_PID_END";
            }
            if ("kill -KILL 1482; echo LF_SUPERLINGFANS_TERM_OK".equals(command)) {
                return "LF_SUPERLINGFANS_TERM_OK";
            }
            return "unexpected command: " + command;
        }, millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertTrue(result.waitingForTarget);
        assertEquals("系统服务正在重启", result.message);
        assertEquals(Arrays.asList(
                "pidof 'system_server' 2>/dev/null; echo LF_SUPERLINGFANS_PID_END",
                "kill -KILL 1482; echo LF_SUPERLINGFANS_TERM_OK"), commands);
        assertNoRebootCommand(commands);
    }

    @Test
    public void systemServerRestartRejectsZeroMultipleAndInvalidPidOutput() {
        assertSystemServerPidRejected("LF_SUPERLINGFANS_PID_END");
        assertSystemServerPidRejected("0 LF_SUPERLINGFANS_PID_END");
        assertSystemServerPidRejected("1482 1483 LF_SUPERLINGFANS_PID_END");
        assertSystemServerPidRejected("1482 invalid LF_SUPERLINGFANS_PID_END");
        assertSystemServerPidRejected("999999999999 LF_SUPERLINGFANS_PID_END");
        assertSystemServerPidRejected("ADB_NOT_CONNECTED");
    }

    @Test
    public void systemServerKillFailureIsReportedAndNeverReboots() {
        HookCatalog.Variant variant = variant("home_button_hook", huaqinProfile());
        List<String> commands = new ArrayList<>();
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            commands.add(command);
            return command.startsWith("pidof 'system_server'")
                    ? "1482 LF_SUPERLINGFANS_PID_END" : "kill: Permission denied";
        }, millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertFalse(result.success);
        assertEquals("未能重启系统服务", result.message);
        assertNoRebootCommand(commands);
    }

    @Test
    public void classifiesSystemUiAndNormalProcessesAsProcessRestart() {
        HookCatalog.Variant systemUi = variant("systemui_idle_load_opt_hook", f510sProfile());
        HookCatalog.Variant normal = variant("original_launcher_hook", f510sProfile());

        assertEquals(HookCatalog.LifecycleScope.PROCESS_RESTART, systemUi.lifecycleScope());
        assertEquals(HookCatalog.LifecycleScope.PROCESS_RESTART, normal.lifecycleScope());
    }

    @Test
    public void processRestartWaitsUntilOldPidDisappears() {
        HookCatalog.Variant variant = variant("original_launcher_hook", f510sProfile());
        int[] pidReads = {0};
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            if (command.startsWith("pidof ")) {
                pidReads[0]++;
                return pidReads[0] == 1
                        ? "123 LF_SUPERLINGFANS_PID_END"
                        : "456 LF_SUPERLINGFANS_PID_END";
            }
            if (command.startsWith("kill -TERM 123")) return "LF_SUPERLINGFANS_TERM_OK";
            return "";
        }, millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertEquals(2, pidReads[0]);
    }

    @Test
    public void processRestartUsesEventReplacementBeforeReturningWaitingTarget() {
        HookCatalog.Variant variant = variant("original_launcher_hook", f510sProfile());
        int[] pidReads = {0};
        boolean[] awaited = {false};
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            if (command.startsWith("pidof ")) {
                pidReads[0]++;
                if (pidReads[0] == 1) return "123 LF_SUPERLINGFANS_PID_END";
                return "456 LF_SUPERLINGFANS_PID_END";
            }
            if (command.startsWith("kill -TERM 123")) return "LF_SUPERLINGFANS_TERM_OK";
            return "";
        }, millis -> { });
        executor.setProcessRestartObserver(new ProcessRestartObserver() {
            private final Watch watch = new Watch() { };

            @Override public Watch begin(Map<String, Set<Integer>> oldPids) { return watch; }
            @Override public boolean awaitReplacement(Watch ignored, long timeoutMillis) {
                awaited[0] = true;
                return true;
            }
            @Override public void close(Watch ignored) { }
        });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertTrue(awaited[0]);
        assertEquals(2, pidReads[0]);
    }

    @Test
    public void processRestartUsesBoundedPidFallbackWhenEventStreamIsUnavailable() {
        HookCatalog.Variant variant = variant("original_launcher_hook", f510sProfile());
        int[] pidReads = {0};
        int[] waits = {0};
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            if (command.startsWith("pidof ")) {
                pidReads[0]++;
                if (pidReads[0] == 1) return "123 LF_SUPERLINGFANS_PID_END";
                if (pidReads[0] < 4) return "LF_SUPERLINGFANS_PID_END";
                return "456 LF_SUPERLINGFANS_PID_END";
            }
            if (command.startsWith("kill -TERM 123")) return "LF_SUPERLINGFANS_TERM_OK";
            return "";
        }, millis -> waits[0]++);

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertEquals(4, pidReads[0]);
        assertEquals(1, waits[0]);
    }

    @Test
    public void multiPlanProcessRestartReadsAllTargetsInOneBatchPerSnapshot() {
        HookCatalog.Variant variant = variant("steering_key_hook", huaqinProfile());
        int[] snapshotReads = {0};
        int[] evidenceReads = {0};
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            if (command.contains(HookLifecycleExecutor.PID_SNAPSHOT_BEGIN)) {
                snapshotReads[0]++;
                String first = snapshotReads[0] == 1 ? "101" : "201";
                String second = snapshotReads[0] == 1 ? "102" : "202";
                return HookLifecycleExecutor.PID_SNAPSHOT_BEGIN + "\n"
                        + "P0=" + first + "\nP1=" + second + "\n"
                        + HookLifecycleExecutor.PID_SNAPSHOT_END + "\n";
            }
            if (command.startsWith("kill -TERM 101 102")) {
                return "LF_SUPERLINGFANS_TERM_OK";
            }
            if (command.contains(HookPlanInspector.MULTI_INJECTION_BEGIN)) {
                evidenceReads[0]++;
                return steeringEvidenceSnapshot(201, 202);
            }
            return "";
        }, millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertEquals(2, snapshotReads[0]);
        assertEquals(1, evidenceReads[0]);
        assertEquals(2, result.confirmedInjectionSnapshots.size());
        assertEquals(Arrays.asList(201),
                result.confirmedInjectionSnapshots.get(0).targetPids);
        assertEquals(Arrays.asList(202),
                result.confirmedInjectionSnapshots.get(1).targetPids);
    }

    @Test
    public void processStartEventDoesNotReleaseLifecycleBeforeRequiredPidIsVisible() {
        HookCatalog.Variant variant = variant("steering_key_hook", huaqinProfile());
        int[] snapshotReads = {0};
        int[] evidenceReads = {0};
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            if (command.contains(HookLifecycleExecutor.PID_SNAPSHOT_BEGIN)) {
                snapshotReads[0]++;
                String first = snapshotReads[0] == 1 ? "101" : "201";
                String second = snapshotReads[0] == 1 ? "102" : "202";
                return HookLifecycleExecutor.PID_SNAPSHOT_BEGIN + "\n"
                        + "P0=" + first + "\nP1=" + second + "\n"
                        + HookLifecycleExecutor.PID_SNAPSHOT_END + "\n";
            }
            if (command.startsWith("kill -TERM 101 102")) {
                return "LF_SUPERLINGFANS_TERM_OK";
            }
            if (command.contains(HookPlanInspector.MULTI_INJECTION_BEGIN)) {
                evidenceReads[0]++;
                return evidenceReads[0] == 1
                        ? steeringEvidenceSnapshot(0, 202)
                        : steeringEvidenceSnapshot(201, 202);
            }
            return "";
        }, millis -> { });
        executor.setProcessRestartObserver(new ProcessRestartObserver() {
            private final Watch watch = new Watch() { };

            @Override public Watch begin(Map<String, Set<Integer>> oldPids) { return watch; }
            @Override public boolean awaitReplacement(Watch ignored, long timeoutMillis) {
                return true;
            }
            @Override public void close(Watch ignored) { }
        });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertEquals(2, snapshotReads[0]);
        assertEquals(2, evidenceReads[0]);
        assertEquals(Arrays.asList(201),
                result.confirmedInjectionSnapshots.get(0).targetPids);
    }

    @Test
    public void processStartEventWaitsForPreviouslyRunningOptionalPidToBecomeVisible() {
        HookCatalog.Variant variant = variant("steering_key_hook", huaqinProfile());
        int[] snapshotReads = {0};
        int[] evidenceReads = {0};
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            if (command.contains(HookLifecycleExecutor.PID_SNAPSHOT_BEGIN)) {
                snapshotReads[0]++;
                String first = snapshotReads[0] == 1 ? "101" : "201";
                String second = snapshotReads[0] == 1 ? "102" : "202";
                return HookLifecycleExecutor.PID_SNAPSHOT_BEGIN + "\n"
                        + "P0=" + first + "\nP1=" + second + "\n"
                        + HookLifecycleExecutor.PID_SNAPSHOT_END + "\n";
            }
            if (command.startsWith("kill -TERM 101 102")) {
                return "LF_SUPERLINGFANS_TERM_OK";
            }
            if (command.contains(HookPlanInspector.MULTI_INJECTION_BEGIN)) {
                evidenceReads[0]++;
                return evidenceReads[0] == 1
                        ? steeringEvidenceSnapshot(201, 0)
                        : steeringEvidenceSnapshot(201, 202);
            }
            return "";
        }, millis -> { });
        executor.setProcessRestartObserver(new ProcessRestartObserver() {
            private final Watch watch = new Watch() { };

            @Override public Watch begin(Map<String, Set<Integer>> oldPids) { return watch; }
            @Override public boolean awaitReplacement(Watch ignored, long timeoutMillis) {
                return true;
            }
            @Override public void close(Watch ignored) { }
        });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertEquals(2, snapshotReads[0]);
        assertEquals(2, evidenceReads[0]);
        assertEquals(Arrays.asList(202),
                result.confirmedInjectionSnapshots.get(1).targetPids);
    }

    @Test
    public void lifecyclePidBatchParserRejectsMissingAndDuplicateRows() {
        List<String> targets = Arrays.asList("first", "second");
        Map<String, Set<Integer>> parsed = HookLifecycleExecutor.parsePidSnapshot(
                HookLifecycleExecutor.PID_SNAPSHOT_BEGIN + "\n"
                        + "P0=101 102\nP1=201\n"
                        + HookLifecycleExecutor.PID_SNAPSHOT_END + "\n", targets);

        assertNotNull(parsed);
        assertEquals(new java.util.LinkedHashSet<>(Arrays.asList(101, 102)),
                parsed.get("first"));
        assertEquals(new java.util.LinkedHashSet<>(Arrays.asList(201)),
                parsed.get("second"));
        assertEquals(null, HookLifecycleExecutor.parsePidSnapshot(
                HookLifecycleExecutor.PID_SNAPSHOT_BEGIN + "\nP0=101\n"
                        + HookLifecycleExecutor.PID_SNAPSHOT_END + "\n", targets));
        assertEquals(null, HookLifecycleExecutor.parsePidSnapshot(
                HookLifecycleExecutor.PID_SNAPSHOT_BEGIN + "\n"
                        + "P0=101\nP0=101\nP1=201\n"
                        + HookLifecycleExecutor.PID_SNAPSHOT_END + "\n", targets));
    }

    @Test
    public void failedTermIsNotReportedAsCleared() {
        HookCatalog.Variant variant = variant("original_launcher_hook", f510sProfile());
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command ->
                command.startsWith("pidof ") ? "123 LF_SUPERLINGFANS_PID_END" : "permission denied",
                millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertFalse(result.success);
        assertEquals("未能重启对应原车功能", result.message);
    }

    @Test
    public void missingPidQueryMarkerIsNotTreatedAsStoppedTarget() {
        HookCatalog.Variant variant = variant("original_launcher_hook", f510sProfile());
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> "ADB_NOT_CONNECTED",
                millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertFalse(result.success);
        assertEquals("无法读取对应原车功能状态", result.message);
    }

    @Test
    public void pidParserAcceptsOnlyPositiveDecimalTokensBeforeMarker() {
        Set<Integer> pids = HookLifecycleExecutor.parsePids(
                "12 bad -3 0 45 LF_SUPERLINGFANS_PID_END 999");

        assertEquals(2, pids.size());
        assertTrue(pids.containsAll(Arrays.asList(12, 45)));
    }

    private static void assertSystemServerPidRejected(String pidOutput) {
        HookCatalog.Variant variant = variant("home_button_hook", huaqinProfile());
        List<String> commands = new ArrayList<>();
        HookLifecycleExecutor executor = new HookLifecycleExecutor(command -> {
            commands.add(command);
            return pidOutput;
        }, millis -> { });

        HookLifecycleExecutor.Result result = executor.execute(variant);

        assertFalse(result.success);
        assertEquals("系统服务状态异常，未执行重启", result.message);
        assertEquals(1, commands.size());
        assertFalse(commands.get(0).startsWith("kill "));
        assertNoRebootCommand(commands);
    }

    private static void assertNoRebootCommand(List<String> commands) {
        for (String command : commands) {
            assertFalse(command.matches("(^|.*[ ;])reboot([ ;].*|$)"));
        }
    }

    private static String steeringEvidenceSnapshot(int primaryPid, int auxiliaryPid) {
        String bootId = "12345678-abcd-4321-abcd-1234567890ab";
        return HookPlanInspector.MULTI_INJECTION_BEGIN + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_BEGIN + "0\n"
                + HookPlanInspector.INJECTION_BEGIN + "\nBOOT=" + bootId + "\n"
                + "T0=" + (primaryPid > 0 ? primaryPid : "") + "\n"
                + (primaryPid > 0 ? "S" + primaryPid + "="
                + procStat(primaryPid, 9001) + "\nC" + primaryPid + "=1\n" : "")
                + HookPlanInspector.INJECTION_END + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_END + "0\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_BEGIN + "1\n"
                + HookPlanInspector.INJECTION_BEGIN + "\nBOOT=" + bootId + "\n"
                + "T0=" + (auxiliaryPid > 0 ? auxiliaryPid : "") + "\n"
                + (auxiliaryPid > 0 ? "S" + auxiliaryPid + "="
                + procStat(auxiliaryPid, 9002) + "\nC" + auxiliaryPid + "=1\n" : "")
                + HookPlanInspector.INJECTION_END + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_END + "1\n"
                + HookPlanInspector.MULTI_INJECTION_END + "\n";
    }

    private static String procStat(int pid, long startTicks) {
        return pid + " (process " + pid + ") S 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 "
                + startTicks;
    }

    private static HookCatalog.Variant variant(String featureId,
                                               VehicleProfileResolver.Profile profile) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        assertNotNull(feature);
        HookCatalog.Variant variant = feature.resolve(profile);
        assertNotNull(variant);
        return variant;
    }

    private static VehicleProfileResolver.Profile f510sProfile() {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F510S";
            return "";
        }).resolve();
    }

    private static VehicleProfileResolver.Profile f510cProfile() {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F510C";
            return "";
        }).resolve();
    }

    private static VehicleProfileResolver.Profile huaqinProfile() {
        return new VehicleProfileResolver(command ->
                "getprop ro.build.version.sdk".equals(command) ? "33" : "").resolve();
    }
}

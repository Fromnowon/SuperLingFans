package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;

public final class HookPlanInspectorBatchTest {
    @Test
    public void fixedTargetPlanUsesOnePidBatchCommand() {
        HookCatalog.HookPlan plan = huaqinGocsdkPlan();
        int[] calls = {0};
        HookPlanInspector inspector = new HookPlanInspector(command -> {
            calls[0]++;
            assertTrue(command.contains("pidof 'gocsdk'"));
            return HookPlanInspector.PID_BEGIN + "\nP0=101 202\n"
                    + HookPlanInspector.PID_END + "\n";
        }, null, (feature, ignoredPlan) -> "version");

        List<Integer> pids = inspector.findTargetPids(plan);

        assertEquals(Arrays.asList(101, 202), pids);
        assertEquals(1, calls[0]);
    }

    @Test
    public void propertySnapshotRequiresEveryFieldExactlyOnce() {
        List<String> properties = Arrays.asList("state", "pid", "version");
        Map<String, String> parsed = HookPlanInspector.parsePropertySnapshot(
                HookPlanInspector.PROPERTY_BEGIN + "\n"
                        + "P0=ready\nP1=123\nP2=version-1\n"
                        + HookPlanInspector.PROPERTY_END + "\n",
                properties);

        assertNotNull(parsed);
        assertEquals("ready", parsed.get("state"));
        assertEquals("123", parsed.get("pid"));
        assertNull(HookPlanInspector.parsePropertySnapshot(
                HookPlanInspector.PROPERTY_BEGIN + "\nP0=ready\nP1=123\n"
                        + HookPlanInspector.PROPERTY_END + "\n", properties));
        assertNull(HookPlanInspector.parsePropertySnapshot(
                HookPlanInspector.PROPERTY_BEGIN + "\nP0=ready\nP0=ready\n"
                        + "P1=123\nP2=version-1\n"
                        + HookPlanInspector.PROPERTY_END + "\n", properties));
    }

    @Test
    public void pidSnapshotRejectsInvalidAndDuplicatePids() {
        assertNull(HookPlanInspector.parsePidSnapshot(
                HookPlanInspector.PID_BEGIN + "\nP0=101 bad\n"
                        + HookPlanInspector.PID_END + "\n", 1));
        assertNull(HookPlanInspector.parsePidSnapshot(
                HookPlanInspector.PID_BEGIN + "\nP0=101\nP1=101\n"
                        + HookPlanInspector.PID_END + "\n", 2));
        assertNull(HookPlanInspector.parsePidSnapshot(
                HookPlanInspector.PID_BEGIN + "\nP0=101\n", 1));
    }

    @Test
    public void coverageSnapshotRejectsReadErrorsAndMissingTargets() {
        List<Integer> pids = Arrays.asList(101, 202);
        Set<Integer> covered = HookPlanInspector.parseCoverageSnapshot(
                HookPlanInspector.COVERAGE_BEGIN + "\nP101=0\nP202=1\n"
                        + HookPlanInspector.COVERAGE_END + "\n", pids);

        assertNotNull(covered);
        assertEquals(1, covered.size());
        assertTrue(covered.contains(101));
        assertNull(HookPlanInspector.parseCoverageSnapshot(
                HookPlanInspector.COVERAGE_BEGIN + "\nP101=0\nP202=2\n"
                        + HookPlanInspector.COVERAGE_END + "\n", pids));
        assertNull(HookPlanInspector.parseCoverageSnapshot(
                HookPlanInspector.COVERAGE_BEGIN + "\nP101=0\n"
                        + HookPlanInspector.COVERAGE_END + "\n", pids));
    }

    @Test
    public void injectionSnapshotParsesTargetsIdentitiesAndCoverageTogether() {
        HookPlanInspector.InjectionTargetSnapshot snapshot =
                HookPlanInspector.parseInjectionTargetSnapshot(
                        HookPlanInspector.INJECTION_BEGIN + "\n"
                                + "BOOT=12345678-abcd-4321-abcd-1234567890ab\n"
                                + "T0=101 202\n"
                                + "S101=" + procStat(101, 9001) + "\n"
                                + "C101=0\n"
                                + "S202=" + procStat(202, 9002) + "\n"
                                + "C202=1\n"
                                + HookPlanInspector.INJECTION_END + "\n", 1);

        assertTrue(snapshot.success);
        assertEquals(Arrays.asList(101, 202), snapshot.targetPids);
        assertEquals(2, snapshot.identities.size());
        assertEquals(9002, snapshot.identities.get(1).startClockTicks);
        assertEquals(1, snapshot.agentCoveredTargets.size());
        assertTrue(snapshot.agentCoveredTargets.contains(101));
    }

    @Test
    public void injectionSnapshotRejectsIncompleteOrAmbiguousData() {
        String validPrefix = HookPlanInspector.INJECTION_BEGIN + "\n"
                + "BOOT=12345678-abcd-4321-abcd-1234567890ab\n";
        String validSuffix = HookPlanInspector.INJECTION_END + "\n";

        assertFalse(HookPlanInspector.parseInjectionTargetSnapshot(
                validPrefix + "T0=101\nS101=" + procStat(101, 9001) + "\n"
                        + validSuffix, 1).success);
        assertFalse(HookPlanInspector.parseInjectionTargetSnapshot(
                validPrefix + "T0=101\nT1=101\nS101=" + procStat(101, 9001)
                        + "\nC101=0\n" + validSuffix, 2).success);
        assertFalse(HookPlanInspector.parseInjectionTargetSnapshot(
                validPrefix + "T0=101\nS101=" + procStat(101, 9001)
                        + "\nC101=2\n" + validSuffix, 1).success);
        assertFalse(HookPlanInspector.parseInjectionTargetSnapshot(
                "ADB_SHELL_FAILED", 1).success);
    }

    @Test
    public void fixedTargetPlanUsesOneCombinedInjectionSnapshotCommand() {
        HookCatalog.HookPlan plan = huaqinGocsdkPlan();
        int[] calls = {0};
        HookPlanInspector inspector = new HookPlanInspector(command -> {
            calls[0]++;
            assertTrue(command.contains("'gocsdk'"));
            return HookPlanInspector.INJECTION_BEGIN + "\n"
                    + "BOOT=12345678-abcd-4321-abcd-1234567890ab\n"
                    + "T0=101 202\n"
                    + "S101=" + procStat(101, 9001) + "\nC101=0\n"
                    + "S202=" + procStat(202, 9002) + "\nC202=1\n"
                    + HookPlanInspector.INJECTION_END + "\n";
        }, null, (feature, ignoredPlan) -> "version");

        HookPlanInspector.InjectionTargetSnapshot snapshot =
                inspector.readInjectionTargetSnapshot(plan);

        assertTrue(snapshot.success);
        assertEquals(Arrays.asList(101, 202), snapshot.targetPids);
        assertEquals(1, calls[0]);
    }

    @Test
    public void independentPlansUseOneStrictlyDelimitedInjectionSnapshotCommand() {
        HookCatalog.Variant variant = HookCatalog.find("steering_key_hook")
                .resolve(profile("HUAQIN", 33));
        List<HookCatalog.HookPlan> plans = variant.allPlans();
        int[] calls = {0};
        HookPlanInspector inspector = new HookPlanInspector(command -> {
            calls[0]++;
            assertTrue(command.contains("'com.sgmw.daemon'"));
            assertTrue(command.contains("'com.android.car'"));
            return multiSnapshotOutput();
        }, null, (feature, ignoredPlan) -> "version");

        List<HookPlanInspector.InjectionTargetSnapshot> snapshots =
                inspector.readInjectionTargetSnapshots(plans);

        assertEquals(1, calls[0]);
        assertEquals(2, snapshots.size());
        assertTrue(snapshots.get(0).success);
        assertEquals(Arrays.asList(101), snapshots.get(0).targetPids);
        assertTrue(snapshots.get(1).success);
        assertEquals(Arrays.asList(202), snapshots.get(1).targetPids);
    }

    @Test
    public void multiPlanSnapshotRejectsMissingItemBoundaryForWholeTransaction() {
        List<HookPlanInspector.InjectionTargetSnapshot> snapshots =
                HookPlanInspector.parseInjectionTargetSnapshots(
                        multiSnapshotOutput().replace(
                                HookPlanInspector.MULTI_INJECTION_ITEM_END + "1\n", ""),
                        Arrays.asList(1, 1));

        assertEquals(2, snapshots.size());
        assertFalse(snapshots.get(0).success);
        assertFalse(snapshots.get(1).success);
    }

    @Test
    public void inspectionTreatsBatchReadFailureAsVerificationFailure() {
        HookCatalog.Feature feature = HookCatalog.find("bluetooth_ble_repair_hook");
        assertNotNull(feature);
        HookCatalog.HookPlan plan = huaqinGocsdkPlan();
        int[] calls = {0};
        HookPlanInspector inspector = new HookPlanInspector(command -> {
            calls[0]++;
            if (command.contains(HookPlanInspector.PROPERTY_BEGIN)) {
                return HookPlanInspector.PROPERTY_BEGIN + "\n"
                        + "P0=ready\nP1=101\nP2=version\nP3=1\nP4=HUAQIN\n"
                        + HookPlanInspector.PROPERTY_END + "\n";
            }
            return "ADB_SHELL_FAILED";
        }, null, (ignoredFeature, ignoredPlan) -> "version");

        HookPlanInspection inspection = inspector.inspect(feature, plan);

        assertFalse(inspection.hasTarget());
        assertEquals(HookProcessIdentityPolicy.Action.VERIFICATION_FAILED,
                inspection.identityAction);
        assertEquals(2, calls[0]);
    }

    @Test
    public void targetPidSnapshotPreservesReadFailure() {
        HookPlanInspector inspector = new HookPlanInspector(
                command -> "ADB_NOT_CONNECTED", null,
                (feature, ignoredPlan) -> "version");

        HookPlanInspector.TargetPidSnapshot snapshot =
                inspector.readTargetPids(huaqinGocsdkPlan());

        assertFalse(snapshot.success);
        assertTrue(snapshot.targetPids.isEmpty());
    }

    @Test
    public void sharedRuntimeWithoutOpenSourcePrefixIsCompatible() {
        HookCatalog.HookPlan plan = usbGrantF510cPlan();
        assertTrue(HookPlanInspector.isCompatibleSharedRuntime(plan, true, true, true, true,
                "usb_grant_f510c_hook@81ee685839ad7606"));
        // 独立版自身运行时不走共享复用，旧 hash 必须按当前契约重新判定。
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, true, true, true, true,
                "opensource-usb_grant_f510c_hook@81ee685839ad7606"));
    }

    @Test
    public void sharedRuntimeMustMatchScriptAndAllRuntimeGuards() {
        HookCatalog.HookPlan plan = usbGrantF510cPlan();
        String version = "usb_grant_f510c_hook@81ee685839ad7606";
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, false, true, true, true,
                version));
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, true, false, true, true,
                version));
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, true, true, false, true,
                version));
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, true, true, true, false,
                version));
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, true, true, true, true,
                "activityview_permission_a9_f510c_hook@4102ac77a3b1ee52"));
        assertFalse(HookPlanInspector.isCompatibleSharedRuntime(plan, true, true, true, true,
                "usb_grant_f510c_hook@not-a-hash"));
    }

    private static HookCatalog.HookPlan usbGrantF510cPlan() {
        HookCatalog.Feature feature = HookCatalog.find("usb_grant_hook");
        assertNotNull(feature);
        HookCatalog.Variant variant = feature.resolve(profile("F510C", 28));
        assertNotNull(variant);
        return variant.primaryPlan;
    }

    private static String procStat(int pid, long startTicks) {
        return pid + " (process " + pid + ") S 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 "
                + startTicks;
    }

    private static HookCatalog.HookPlan huaqinGocsdkPlan() {
        HookCatalog.Feature feature = HookCatalog.find("bluetooth_ble_repair_hook");
        assertNotNull(feature);
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command ->
                "getprop ro.build.version.sdk".equals(command) ? "33" : "").resolve();
        HookCatalog.Variant variant = feature.resolve(profile);
        assertNotNull(variant);
        return variant.auxiliaryPlans.get(0);
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }

    private static String multiSnapshotOutput() {
        String bootId = "12345678-abcd-4321-abcd-1234567890ab";
        return HookPlanInspector.MULTI_INJECTION_BEGIN + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_BEGIN + "0\n"
                + HookPlanInspector.INJECTION_BEGIN + "\nBOOT=" + bootId + "\n"
                + "T0=101\nS101=" + procStat(101, 9001) + "\nC101=0\n"
                + HookPlanInspector.INJECTION_END + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_END + "0\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_BEGIN + "1\n"
                + HookPlanInspector.INJECTION_BEGIN + "\nBOOT=" + bootId + "\n"
                + "T0=202\nS202=" + procStat(202, 9002) + "\nC202=1\n"
                + HookPlanInspector.INJECTION_END + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_END + "1\n"
                + HookPlanInspector.MULTI_INJECTION_END + "\n";
    }
}

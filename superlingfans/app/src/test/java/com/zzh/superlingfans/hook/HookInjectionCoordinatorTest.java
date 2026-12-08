package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;

public final class HookInjectionCoordinatorTest {
    private static HookProcessIdentity identity(int pid, long ticks) {
        return new HookProcessIdentity("boot-1", pid, ticks);
    }

    @Test
    public void coverageSelectionOnlyInjectsMissingAgentTargets() {
        List<Integer> targets = Arrays.asList(1001, 1002);
        List<HookProcessIdentity> current = Arrays.asList(
                identity(1001, 10), identity(1002, 20));

        List<Integer> missing = HookInjectionCoordinator.selectMissingTargets(
                true, new LinkedHashSet<>(Collections.singletonList(1001)),
                targets, current, null);

        assertEquals(Collections.singletonList(1002), missing);
    }

    @Test
    public void coverageSelectionKeepsAllCoveredTargetsConverged() {
        List<Integer> targets = Arrays.asList(1001, 1002);
        List<HookProcessIdentity> current = Arrays.asList(
                identity(1001, 10), identity(1002, 20));
        LinkedHashSet<Integer> covered = new LinkedHashSet<>(targets);

        List<Integer> missing = HookInjectionCoordinator.selectMissingTargets(
                true, covered, targets, current, null);

        assertEquals(Collections.emptyList(), missing);
    }

    @Test
    public void unknownCoverageFallsBackToIdentityIncrementalSelection() {
        List<Integer> targets = Arrays.asList(1001, 1002);
        List<HookProcessIdentity> current = Arrays.asList(
                identity(1001, 10), identity(1002, 20));
        List<HookProcessIdentity> stored = Collections.singletonList(identity(1001, 10));

        List<Integer> missing = HookInjectionCoordinator.selectMissingTargets(
                true, null, targets, current, stored);

        assertEquals(Collections.singletonList(1002), missing);
    }

    @Test
    public void disabledCoverageKeepsLegacyIncrementalBehavior() {
        List<Integer> targets = Arrays.asList(1001, 1002);
        List<HookProcessIdentity> current = Arrays.asList(
                identity(1001, 10), identity(1002, 20));
        List<HookProcessIdentity> stored = Collections.singletonList(identity(1001, 10));

        List<Integer> missing = HookInjectionCoordinator.selectMissingTargets(
                false, Collections.emptySet(), targets, current, stored);

        assertEquals(Collections.singletonList(1002), missing);
    }

    @Test
    public void onlyIndependentHuaqinSteeringPlansMeetConcurrentContract() {
        VehicleProfileResolver.Profile huaqin = profile("HUAQIN", 33);
        VehicleProfileResolver.Profile f510s = profile("F510S", 28);

        assertTrue(HookInjectionCoordinator.supportsConcurrentFixedPlans(
                HookCatalog.find("steering_key_hook").resolve(huaqin)));
        assertFalse(HookInjectionCoordinator.supportsConcurrentFixedPlans(
                HookCatalog.find("steering_key_hook").resolve(f510s)));
        assertFalse(HookInjectionCoordinator.supportsConcurrentFixedPlans(
                HookCatalog.find("bluetooth_ble_repair_hook").resolve(huaqin)));
    }

    @Test
    public void f510cSharedPrimaryBlocksEverySecondInjectionAttempt() {
        HookCatalog.HookPlan plan = HookCatalog.find("floating_activityview_hook")
                .resolve(profile("F510C", 28)).primaryPlan;
        HookPlanInspection matching = inspection(true, true);
        HookPlanInspection mismatch = inspection(true, false);

        assertTrue(plan.adoptableRuntime);
        assertEquals("RUNTIME_PRESENT",
                HookInjectionCoordinator.liveRuntimeBlockState(plan, matching));
        assertEquals("RUNTIME_MISMATCH",
                HookInjectionCoordinator.liveRuntimeBlockState(plan, mismatch));
        assertEquals(null, HookInjectionCoordinator.liveRuntimeBlockState(
                plan, inspection(false, false)));
    }

    @Test
    public void f510cSharedPrimaryRequiresCompleteMethodMarker() {
        HookCatalog.HookPlan plan = HookCatalog.find("floating_activityview_hook")
                .resolve(profile("F510C", 28)).primaryPlan;

        assertTrue(HookPlanInspector.matchesRequiredMethods(
                plan, "a9:d,bd,vbd,w,i,ip"));
        assertTrue(HookPlanInspector.matchesRequiredMethods(
                plan, "a9:d,bd,vbd,a,i,ip"));
        assertFalse(HookPlanInspector.matchesRequiredMethods(
                plan, "a9:d,bd,w,i,ip"));
    }

    private static HookPlanInspection inspection(boolean liveRuntimePresent,
                                                  boolean runtimeContractMatches) {
        return new HookPlanInspection(Collections.singletonList(1001), 1001,
                "installed", "activityview_permission_a9_f510c_hook@0123456789abcdef",
                true, runtimeContractMatches, liveRuntimePresent,
                runtimeContractMatches, false, runtimeContractMatches, false,
                HookProcessIdentityPolicy.Action.REUSE, "test");
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }

}

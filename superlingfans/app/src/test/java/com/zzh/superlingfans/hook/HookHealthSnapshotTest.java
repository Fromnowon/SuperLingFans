package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class HookHealthSnapshotTest {
    @Test
    public void rejectsTruncatedAndDuplicateSnapshotsWithoutRecoveryEvidence() {
        HookHealthSnapshotCollector.Request request = request();
        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();

        HookHealthSnapshotParser.Result truncated = parser.parse(
                HookHealthSnapshotCollector.BEGIN + "\nboot=test\n", request);
        HookHealthSnapshotParser.Result duplicate = parser.parse(validOutput(request)
                .replace("boot=test\n", "boot=test\nboot=test\n"), request);

        assertFalse(truncated.valid);
        assertFalse(duplicate.valid);
        assertTrue(new HookHealthEvaluator().evaluate(request, truncated)
                .abnormalFeatureIds.isEmpty());
    }

    @Test
    public void healthySnapshotDoesNotReconcileAndVersionMismatchOnlyMarksOwner() {
        HookHealthSnapshotCollector.Request request = request();
        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();
        String healthyOutput = validOutput(request);
        HookHealthEvaluator evaluator = new HookHealthEvaluator();

        HookHealthEvaluator.Evaluation healthy = evaluator.evaluate(request,
                parser.parse(healthyOutput, request));
        assertTrue(healthy.abnormalFeatureIds.isEmpty());

        HookHealthSnapshotCollector.PlanSpec changed = request.plans.get(0);
        String badOutput = healthyOutput.replace(changed.key + ".version="
                + changed.expectedProtocolVersion,
                changed.key + ".version=wrong-version");
        HookHealthEvaluator.Evaluation abnormal = evaluator.evaluate(request,
                parser.parse(badOutput, request));
        assertEquals(Collections.singleton(changed.featureId), abnormal.abnormalFeatureIds);
        assertTrue(HookReconciliationPolicy.shouldReconcileWholeFeature(changed.plan.planId,
                abnormal.abnormalPlanIds.get(changed.featureId)));
    }

    @Test
    public void neutralSharedRuntimeVersionFromDesktopIsHealthy() {
        HookHealthSnapshotCollector.Request request = request();
        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();
        HookHealthSnapshotCollector.PlanSpec primary = request.plans.get(0);
        String neutralVersion = primary.expectedProtocolVersion.substring("opensource-".length());
        String output = validOutput(request).replace(
                primary.key + ".version=" + primary.expectedProtocolVersion,
                primary.key + ".version=" + neutralVersion);

        HookHealthEvaluator.Evaluation evaluation = new HookHealthEvaluator().evaluate(
                request, parser.parse(output, request));
        assertTrue(evaluation.abnormalFeatureIds.isEmpty());
    }

    @Test
    public void desktopSharedRuntimeWithStaleStoredIdentityRemainsHealthy() {
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "").resolve();
        Set<String> ids = Collections.singleton("poweroff_block_hook");
        Map<String, Set<String>> staleIdentities = new LinkedHashMap<>();
        staleIdentities.put("poweroff_block_hook:0", Collections.singleton("old-boot|999|1"));
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids),
                staleIdentities);
        HookHealthSnapshotCollector.PlanSpec primary = request.plans.get(0);
        String desktopVersion = primary.expectedProtocolVersion.substring("opensource-".length());
        String output = validOutput(request).replace(
                primary.key + ".version=" + primary.expectedProtocolVersion,
                primary.key + ".version=" + desktopVersion);

        HookHealthEvaluator.Evaluation evaluation = new HookHealthEvaluator().evaluate(
                request, new HookHealthSnapshotParser().parse(output, request));
        assertTrue(evaluation.abnormalFeatureIds.isEmpty());
    }

    @Test
    public void f510cDesktopHomeButtonRuntimeWithoutStandaloneMarkersIsHealthy() {
        Map<String, String> responses = new LinkedHashMap<>();
        responses.put("getprop ro.build.version.sdk", "28");
        responses.put("settings get global tice_car_model", "F510C");
        responses.put("getprop ro.build.display.id", "V4.1.39");
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(
                command -> responses.getOrDefault(command, "")).resolve();
        Set<String> ids = Collections.singleton("home_button_hook");
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids), null);
        HookHealthSnapshotCollector.PlanSpec primary = request.plans.get(0);
        String output = validOutput(request)
                .replace(primary.key + ".state=installed", primary.key + ".state=")
                .replace(primary.key + ".pid=100", primary.key + ".pid=")
                .replace(primary.key + ".version=" + primary.expectedProtocolVersion,
                        primary.key + ".version=")
                .replace(primary.key + ".mode=f510c", primary.key + ".mode=")
                .replace(primary.key + ".enabled=1", primary.key + ".enabled=")
                .replace(primary.key + ".desktop_version=",
                        primary.key + ".desktop_version=systemui_home_button_xg510c_hook@desktop");

        HookHealthEvaluator.Evaluation evaluation = new HookHealthEvaluator().evaluate(
                request, new HookHealthSnapshotParser().parse(output, request));
        assertTrue(evaluation.abnormalFeatureIds.isEmpty());
        assertEquals(HookHealthEvaluator.State.HEALTHY,
                evaluation.states.get("home_button_hook"));
    }

    @Test
    public void runtimeTransitionRequiresReadyInsteadOfInstalled() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        VehicleProfileResolver.Profile profile = resolver.resolve();
        Set<String> ids = Collections.singleton("bluetooth_ble_repair_hook");
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids), null);
        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();
        HookHealthEvaluator evaluator = new HookHealthEvaluator();

        String readyOutput = validOutput(request);
        assertTrue(evaluator.evaluate(request, parser.parse(readyOutput, request))
                .abnormalFeatureIds.isEmpty());

        String installedOutput = readyOutput.replaceFirst("(?m)^(plan\\.0\\.state)=ready$",
                "$1=installed");
        assertEquals(ids, evaluator.evaluate(request, parser.parse(installedOutput, request))
                .abnormalFeatureIds);
    }

    @Test
    public void auxiliaryMismatchKeepsPlanScopedRecoveryEvidence() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        VehicleProfileResolver.Profile profile = resolver.resolve();
        Set<String> ids = Collections.singleton("bluetooth_ble_repair_hook");
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids), null);
        HookHealthSnapshotCollector.PlanSpec auxiliary = request.plans.get(1);
        String output = validOutput(request).replace(
                auxiliary.key + ".version=" + auxiliary.expectedProtocolVersion,
                auxiliary.key + ".version=stale");

        HookHealthEvaluator.Evaluation evaluation = new HookHealthEvaluator().evaluate(
                request, new HookHealthSnapshotParser().parse(output, request));

        assertEquals(ids, evaluation.abnormalFeatureIds);
        assertEquals(Collections.singleton(auxiliary.plan.planId),
                evaluation.abnormalPlanIds.get(auxiliary.featureId));
        assertFalse(HookReconciliationPolicy.shouldReconcileWholeFeature(
                request.plans.get(0).plan.planId,
                evaluation.abnormalPlanIds.get(auxiliary.featureId)));
    }

    @Test
    public void missingFloatingHostKeepsWaitingPlanEvidence() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        VehicleProfileResolver.Profile profile = resolver.resolve();
        Set<String> ids = Collections.singleton("floating_activityview_hook");
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids), null);
        HookHealthSnapshotCollector.PlanSpec host = request.plans.get(1);
        int processIndex = request.processes.indexOf("com.zzh.superlingfans:floating");
        String output = validOutput(request)
                .replace("process." + processIndex + ".pids=100",
                        "process." + processIndex + ".pids=")
                .replace("process." + processIndex + ".identities=100:123,",
                        "process." + processIndex + ".identities=");

        HookHealthEvaluator.Evaluation evaluation = new HookHealthEvaluator().evaluate(
                request, new HookHealthSnapshotParser().parse(output, request));

        assertEquals(ids, evaluation.waitingFeatureIds);
        assertEquals(Collections.singleton(host.plan.planId),
                evaluation.waitingPlanIds.get(host.featureId));
        HookCatalog.Variant variant = HookCatalog.find("floating_activityview_hook")
                .resolve(profile);
        assertTrue(variant.hasApplicationHostPlan(
                evaluation.waitingPlanIds.get(host.featureId)));
        assertFalse(variant.hasApplicationHostPlan(
                Collections.singleton(request.plans.get(0).plan.planId)));
    }

    @Test
    public void floatingPrimaryChecksItsOwnEnableProperty() {
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "").resolve();
        Set<String> ids = Collections.singleton("floating_activityview_hook");
        HookCatalog.Variant variant = HookCatalog.find("floating_activityview_hook")
                .resolve(profile);
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids),
                null);
        HookHealthSnapshotCollector.PlanSpec primary = request.plans.get(0);

        assertTrue(primary.expectEnabledValue);
        assertTrue(request.requiredKeys.contains(primary.key + ".enabled"));
        HookHealthEvaluator.Evaluation healthy = new HookHealthEvaluator().evaluate(
                request, new HookHealthSnapshotParser().parse(validOutput(request), request));
        assertTrue(healthy.abnormalFeatureIds.isEmpty());

        String wrongProfile = validOutput(request).replace(
                primary.key + ".profile=HUAQIN", primary.key + ".profile=F510S");
        HookHealthEvaluator.Evaluation abnormal = new HookHealthEvaluator().evaluate(
                request, new HookHealthSnapshotParser().parse(wrongProfile, request));
        assertEquals(ids, abnormal.abnormalFeatureIds);
    }

    @Test
    public void declaredHealthyStatesAcceptBusinessRuntimeStates() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        VehicleProfileResolver.Profile profile = resolver.resolve();
        Set<String> ids = Collections.singleton("lyra_suppress_hook");
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids), null);
        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();
        HookHealthEvaluator evaluator = new HookHealthEvaluator();

        for (String healthyState : request.plans.get(0).plan.healthyStates) {
            String output = validOutput(request).replaceFirst("(?m)^(plan\\.0\\.state)=.*$",
                    "$1=" + healthyState);
            assertTrue("state=" + healthyState,
                    evaluator.evaluate(request, parser.parse(output, request))
                            .abnormalFeatureIds.isEmpty());
        }

        String failedOutput = validOutput(request).replaceFirst("(?m)^(plan\\.0\\.state)=.*$",
                "$1=failed");
        assertEquals(ids, evaluator.evaluate(request, parser.parse(failedOutput, request))
                .abnormalFeatureIds);
    }

    @Test
    public void ignoresMalformedUnrelatedSystemPropertyInsideDelimitedSection() {
        HookHealthSnapshotCollector.Request request = request();
        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();
        String output = validOutput(request).replace(
                HookHealthSnapshotCollector.PROPERTIES_BEGIN + "\n",
                HookHealthSnapshotCollector.PROPERTIES_BEGIN + "\n"
                        + "[unrelated.multiline]: [first\nsecond]\n");

        assertTrue(parser.parse(output, request).valid);
    }

    @Test
    public void acceptsDelimitedEmptyPropertySectionWithoutEnabledFeatures() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                resolver.resolve(), Collections.emptySet(), Collections.emptyMap(),
                Collections.emptyMap(), null);

        assertTrue(new HookHealthSnapshotParser().parse(validOutput(request), request).valid);
    }

    @Test
    public void treatsAbsentRegisteredSystemPropertiesAsEmptyValues() {
        HookHealthSnapshotCollector.Request request = request();
        String output = validOutput(request);
        for (java.util.List<String> mappedKeys : request.propertyKeys.values()) {
            for (String mappedKey : mappedKeys) {
                output = output.replaceAll("(?m)^" + Pattern.quote(mappedKey) + "=.*\\n", "");
            }
        }

        HookHealthSnapshotParser.Result result =
                new HookHealthSnapshotParser().parse(output, request);

        assertTrue(result.error, result.valid);
        for (java.util.List<String> mappedKeys : request.propertyKeys.values()) {
            for (String mappedKey : mappedKeys) {
                assertEquals("", result.values.get(mappedKey));
            }
        }
    }

    @Test
    public void missingStoredIdentityWithCompleteRemoteMarkersIsHealthy() {
        // 悬浮画中画等共享 runtime 插件可能从未注入过（身份记录缺失），但远端 marker
        // 已由共享注入写完整。此时不得把“身份缺失”判为异常，否则巡检会无限触发恢复。
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        VehicleProfileResolver.Profile profile = resolver.resolve();
        Set<String> ids = new LinkedHashSet<>();
        ids.add("floating_activityview_hook");
        ids.add("systemui_topbar_config_hook");
        Map<String, Set<String>> identities = new LinkedHashMap<>();
        identities.put("systemui_topbar_config_hook:0",
                Collections.singleton("test|100|123"));
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids),
                identities);

        HookHealthSnapshotParser parser = new HookHealthSnapshotParser();
        HookHealthEvaluator.Evaluation evaluation = new HookHealthEvaluator().evaluate(
                request, parser.parse(validOutput(request), request));

        assertTrue(evaluation.abnormalFeatureIds.isEmpty());
    }

    @Test
    public void huaqinAllSupportedFeaturesStayBelowAdbServiceNameLimit() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command ->
                command.contains("ro.build.version.sdk") ? "33" : "");
        Set<String> ids = new LinkedHashSet<>();
        for (HookCatalog.Feature feature : HookCatalog.all()) ids.add(feature.id);

        VehicleProfileResolver.Profile profile = resolver.resolve();
        HookHealthSnapshotCollector.Request request = new HookHealthSnapshotCollector().create(
                profile, ids, Collections.emptyMap(), protocolVersions(profile, ids), null);

        assertTrue("commandLength=" + request.command.length(), request.command.length() < 1024);
        assertTrue(request.command.contains("\\nboot='; cat /proc/sys/kernel/random/boot_id"));
        assertFalse(request.command.contains("cat /proc/sys/kernel/random/boot_id 2>/dev/null; printf '\\n'"));
    }

    private static HookHealthSnapshotCollector.Request request() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command -> {
            if (command.contains("ro.build.version.sdk")) return "33";
            return "";
        });
        VehicleProfileResolver.Profile profile = resolver.resolve();
        Set<String> ids = new LinkedHashSet<>();
        ids.add("floating_activityview_hook");
        ids.add("systemui_topbar_config_hook");
        return new HookHealthSnapshotCollector().create(profile, ids, Collections.emptyMap(),
                protocolVersions(profile, ids), null);
    }

    private static Map<String, String> protocolVersions(
            VehicleProfileResolver.Profile profile, Set<String> ids) {
        Map<String, String> versions = new LinkedHashMap<>();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!ids.contains(feature.id)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            int planIndex = 0;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                versions.put(feature.id + ":" + planIndex,
                        "opensource-" + plan.scriptId + "@0123456789abcdef");
                planIndex++;
            }
        }
        return versions;
    }

    private static String validOutput(HookHealthSnapshotCollector.Request request) {
        StringBuilder output = new StringBuilder(HookHealthSnapshotCollector.BEGIN).append('\n');
        for (String key : request.requiredKeys) {
            String value = "";
            if ("boot".equals(key)) value = "test";
            else if ("injector.ready".equals(key)) value = "1";
            else if (key.endsWith(".name")) value = "process";
            else if (key.endsWith(".pids")) value = "100";
            else if (key.endsWith(".identities")) value = "100:123,";
            else if (key.endsWith(".state")) value = expectedState(request, key);
            else if (key.endsWith(".pid")) value = "100";
            for (HookHealthSnapshotCollector.PlanSpec plan : request.plans) {
                if (key.equals(plan.key + ".version")) {
                    value = plan.expectedProtocolVersion;
                }
                if (key.equals(plan.key + ".mode") && plan.plan.expectedMode != null) {
                    value = plan.plan.expectedMode;
                }
                if (key.equals(plan.key + ".profile") && plan.plan.expectedProfile != null) {
                    value = plan.plan.expectedProfile;
                }
                if (key.equals(plan.key + ".enabled") && plan.plan.enabledValue != null) {
                    value = plan.plan.enabledValue;
                }
            }
            output.append(key).append('=').append(value).append('\n');
        }
        output.append(HookHealthSnapshotCollector.PROPERTIES_BEGIN).append('\n')
                .append(HookHealthSnapshotCollector.PROPERTIES_END).append('\n');
        return output.append(HookHealthSnapshotCollector.END).append('\n').toString();
    }

    private static String expectedState(HookHealthSnapshotCollector.Request request,
                                        String key) {
        for (HookHealthSnapshotCollector.PlanSpec plan : request.plans) {
            if (key.equals(plan.key + ".state")) {
                if (plan.plan.healthyStates != null) {
                    return plan.plan.healthyStates.iterator().next();
                }
                return plan.plan.hasRuntimeTransition()
                        ? "ready" : plan.plan.verifiedStateValue;
            }
        }
        return "";
    }
}

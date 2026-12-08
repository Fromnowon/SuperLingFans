package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertSame;

import org.junit.Test;

import java.io.File;
import java.util.LinkedHashMap;
import java.util.Map;

public final class HookScriptAccessTest {
    @Test
    public void oneOperationVerifiesVariantOnceAndClearsImmediatelyAfterward() {
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command ->
                "getprop ro.build.version.sdk".equals(command) ? "33" : "").resolve();
        HookCatalog.Feature feature = HookCatalog.find("steering_key_hook");
        HookCatalog.Variant variant = feature.resolve(profile);
        Map<String, HookScriptRef> refs = new LinkedHashMap<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            refs.put(plan.planId, new HookScriptRef(new File("unused"), 1, "build",
                    plan.planId, plan.runtimeContractId,
                    plan.scriptId + "@0123456789abcdef", "sha", 1));
        }
        int[] resolutions = {0};
        HookScriptAccess access = new HookScriptAccess(
                (ignoredFeature, ignoredVariant, ignoredProfile) -> {
                    resolutions[0]++;
                    return HookScriptRepository.Result.success(refs, "build");
                }, () -> profile,
                (ignoredFeature, success, state, message, desiredEnabled) -> success
                        ? HookEngine.OperationResult.ok(state, message)
                        : HookEngine.OperationResult.fail(state, message));

        assertNull(access.blockingResult(feature, variant));
        assertSame(refs.get(variant.primaryPlan.planId),
                access.resolve(feature, variant.primaryPlan));
        assertSame(refs.get(variant.auxiliaryPlans.get(0).planId),
                access.resolve(feature, variant.auxiliaryPlans.get(0)));
        assertNull(access.blockingResult(feature, variant));
        assertEquals(1, resolutions[0]);

        access.clearPreparedVariant();
        assertSame(refs.get(variant.primaryPlan.planId),
                access.resolve(feature, variant.primaryPlan));
        assertEquals(2, resolutions[0]);
    }
}

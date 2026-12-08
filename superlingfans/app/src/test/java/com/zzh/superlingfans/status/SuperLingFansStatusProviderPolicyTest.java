package com.zzh.superlingfans.status;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class SuperLingFansStatusProviderPolicyTest {
    @Test
    public void locationStopRequiresIntentStateAndRuntimeSwitch() throws Exception {
        org.json.JSONObject feature = new org.json.JSONObject()
                .put("state", "DISABLED").put("desiredEnabled", false).put("applying", false);
        assertTrue(SuperLingFansStatusProvider.isLocationOptimizationStopped(feature, "0"));
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(feature, "1"));
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(feature, ""));
        feature.put("desiredEnabled", true);
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(feature, "0"));
        feature.put("desiredEnabled", false).put("applying", true);
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(feature, "0"));
        feature.put("applying", false).put("state", "CLEARING");
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(feature, "0"));
    }

    @Test
    public void absentLocationStateNeverClaimsStopped() {
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(null, "0"));
        assertFalse(SuperLingFansStatusProvider.isLocationOptimizationStopped(new org.json.JSONObject(), "0"));
    }

    @Test
    public void safetyStateOnlyAllowsShellOrRoot() {
        assertTrue(SuperLingFansStatusProvider.isAllowedSafetyModeGetCaller(null, 2000));
        assertTrue(SuperLingFansStatusProvider.isAllowedSafetyModeGetCaller(null, 0));
        assertFalse(SuperLingFansStatusProvider.isAllowedSafetyModeGetCaller(
                "com.zzh.launcher50s.alpha", 10000));
        assertFalse(SuperLingFansStatusProvider.isAllowedSafetyModeGetCaller(null, 10000));
    }
}

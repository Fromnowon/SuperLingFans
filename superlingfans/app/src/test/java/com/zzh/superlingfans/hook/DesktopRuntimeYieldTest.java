package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class DesktopRuntimeYieldTest {
    @Test
    public void completeDesktopRuntimeYieldsWithoutApplyingStandaloneConfiguration() {
        assertTrue(HookConfiguredFeatureCoordinator.shouldYieldToDesktopRuntime(true, true));
    }

    @Test
    public void incompleteDesktopRuntimeDoesNotYield() {
        assertFalse(HookConfiguredFeatureCoordinator.shouldYieldToDesktopRuntime(true, false));
    }

    @Test
    public void standaloneRuntimeDoesNotUseDesktopYieldPath() {
        assertFalse(HookConfiguredFeatureCoordinator.shouldYieldToDesktopRuntime(false, true));
    }

    @Test
    public void desktopHomeTargetIsRecognizedForPackageOrComponent() {
        assertTrue(StarKeyAppFeatureBehavior.isDesktopTarget("com.zzh.launcher50s.alpha"));
        assertTrue(StarKeyAppFeatureBehavior.isDesktopTarget(
                "com.zzh.launcher50s.alpha/com.zzh.launcher50s.SplashActivity"));
    }

    @Test
    public void standaloneOrEmptyHomeTargetDoesNotUseDesktopYieldPath() {
        assertFalse(StarKeyAppFeatureBehavior.isDesktopTarget("com.zzh.superlingfans"));
        assertFalse(StarKeyAppFeatureBehavior.isDesktopTarget(""));
        assertFalse(StarKeyAppFeatureBehavior.isDesktopTarget(null));
    }
}

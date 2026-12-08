package com.zzh.superlingfans.ui;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public final class VehicleWindowInsetsPolicyTest {
    @Test
    public void oemFallbacksApplyWhenImmersiveInsetsAreMissing() {
        VehicleWindowInsetsPolicy.Result result = VehicleWindowInsetsPolicy.resolve(
                0, 0, 0, 0, 120, 48, 90);
        assertEquals(120, result.left);
        assertEquals(48, result.top);
        assertEquals(0, result.right);
        assertEquals(90, result.bottom);
    }

    @Test
    public void reportedInsetsWinInsteadOfBeingRaisedToFallback() {
        VehicleWindowInsetsPolicy.Result result = VehicleWindowInsetsPolicy.resolve(
                40, 55, -4, 100, 120, 48, 90);
        assertEquals(40, result.left);
        assertEquals(55, result.top);
        assertEquals(0, result.right);
        assertEquals(100, result.bottom);
    }

    /** 8008 形态：系统有顶栏和底栏、没有左侧栏，左侧留 0。 */
    @Test
    public void machineWithoutLeftBarKeepsZeroLeftInset() {
        VehicleWindowInsetsPolicy.Result result = VehicleWindowInsetsPolicy.resolve(
                0, 80, 0, 88, 0, 80, 88);
        assertEquals(0, result.left);
        assertEquals(80, result.top);
        assertEquals(88, result.bottom);
    }

    @Test
    public void autoLeftInsetOnlyGuardsF510COnAndroid9() {
        assertEquals(90, VehicleWindowInsetsPolicy.autoLeftInsetDp(28, "F510C"));
        assertEquals(90, VehicleWindowInsetsPolicy.autoLeftInsetDp(28, " f510c "));
        assertEquals(0, VehicleWindowInsetsPolicy.autoLeftInsetDp(28, "F520M0"));
        assertEquals(0, VehicleWindowInsetsPolicy.autoLeftInsetDp(28, null));
        assertEquals(0, VehicleWindowInsetsPolicy.autoLeftInsetDp(33, "F510C"));
    }
}

package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class HookBootCyclePolicyTest {
    private static final String BOOT_A = "a3c4f3c5-b87a-4958-aa45-1a6245c83f5e";
    private static final String BOOT_B = "b4d5a4d6-c98b-5069-bb56-2b7356d94a6f";

    @Test
    public void confirmsOnlyARealBootIdChange() {
        assertTrue(HookBootCyclePolicy.isConfirmedTransition(BOOT_A, BOOT_B));
        assertFalse(HookBootCyclePolicy.isConfirmedTransition(BOOT_A, BOOT_A));
    }

    @Test
    public void rejectsMissingOrMalformedBootIds() {
        assertTrue(HookBootCyclePolicy.isValidBootId(BOOT_A));
        assertFalse(HookBootCyclePolicy.isValidBootId(""));
        assertFalse(HookBootCyclePolicy.isValidBootId("not-a-boot-id"));
        assertFalse(HookBootCyclePolicy.isConfirmedTransition("", BOOT_B));
        assertFalse(HookBootCyclePolicy.isConfirmedTransition("ADB_ERROR", BOOT_B));
        assertFalse(HookBootCyclePolicy.isConfirmedTransition(BOOT_A, "not-a-boot-id"));
    }
}

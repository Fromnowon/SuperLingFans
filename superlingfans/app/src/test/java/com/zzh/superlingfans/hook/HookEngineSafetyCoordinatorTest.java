package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class HookEngineSafetyCoordinatorTest {
    @Test
    public void onlyLocalSafetyStatesRequireRecovery() {
        assertTrue(HookEngineSafetyCoordinator.isSafetyTransitionState("CHECKING"));
        assertTrue(HookEngineSafetyCoordinator.isSafetyTransitionState(
                "BLOCKED_PENDING_USER_ACTION"));
        assertFalse(HookEngineSafetyCoordinator.isSafetyTransitionState("RUNNING"));
        assertFalse(HookEngineSafetyCoordinator.isSafetyTransitionState("WAITING_TARGET"));
        assertFalse(HookEngineSafetyCoordinator.isSafetyTransitionState("PENDING"));
        assertFalse(HookEngineSafetyCoordinator.isSafetyTransitionState(null));
    }
}

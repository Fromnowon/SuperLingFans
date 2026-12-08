package com.zzh.superlingfans.runtime;

import org.junit.Test;

import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

public final class ProcessEventReconciliationBufferTest {
    private static Set<String> ids(String... values) {
        return new LinkedHashSet<>(Arrays.asList(values));
    }

    @Test
    public void idleTargetStartSubmitsImmediately() {
        ProcessEventReconciliationBuffer buffer = new ProcessEventReconciliationBuffer();

        assertEquals(ProcessEventReconciliationBuffer.Action.SUBMIT_NOW,
                buffer.onTargetProcessStarted(ids("install_confirm_assist_hook"),
                        false, false, false));
        assertTrue(buffer.snapshot().isEmpty());
    }

    @Test
    public void nonTargetProcessDoesNotSubmitAnything() {
        ProcessEventReconciliationBuffer buffer = new ProcessEventReconciliationBuffer();

        assertEquals(ProcessEventReconciliationBuffer.Action.IGNORE,
                buffer.onTargetProcessStarted(new LinkedHashSet<>(), false, false, false));
        assertTrue(buffer.snapshot().isEmpty());
    }

    @Test
    public void userOperationDefersAndDeduplicatesTargetStarts() {
        ProcessEventReconciliationBuffer buffer = new ProcessEventReconciliationBuffer();

        assertEquals(ProcessEventReconciliationBuffer.Action.DEFERRED,
                buffer.onTargetProcessStarted(ids("install_confirm_assist_hook", "map"),
                        true, false, false));
        assertEquals(ProcessEventReconciliationBuffer.Action.DEFERRED,
                buffer.onTargetProcessStarted(ids("map", "install_confirm_assist_hook"),
                        true, false, false));
        assertEquals(ids("install_confirm_assist_hook", "map"), buffer.snapshot());
        assertEquals(ids("install_confirm_assist_hook", "map"),
                buffer.drainAfterUserOperation(false, false, false));
        assertTrue(buffer.snapshot().isEmpty());
    }

    @Test
    public void pausedOrSafetyModeDropsEventsAndClearsPreviouslyDeferred() {
        ProcessEventReconciliationBuffer buffer = new ProcessEventReconciliationBuffer();
        buffer.onTargetProcessStarted(ids("feature"), true, false, false);

        assertEquals(ProcessEventReconciliationBuffer.Action.IGNORE,
                buffer.onTargetProcessStarted(ids("new"), false, true, false));
        assertTrue(buffer.snapshot().isEmpty());

        buffer.onTargetProcessStarted(ids("feature"), true, false, false);
        assertTrue(buffer.drainAfterUserOperation(false, false, true).isEmpty());
        assertTrue(buffer.snapshot().isEmpty());
    }

    @Test
    public void busyFinishDoesNotDrainUntilUserWorkEnds() {
        ProcessEventReconciliationBuffer buffer = new ProcessEventReconciliationBuffer();
        buffer.onTargetProcessStarted(ids("feature"), true, false, false);

        assertTrue(buffer.drainAfterUserOperation(true, false, false).isEmpty());
        assertEquals(ids("feature"), buffer.drainAfterUserOperation(false, false, false));
    }
}

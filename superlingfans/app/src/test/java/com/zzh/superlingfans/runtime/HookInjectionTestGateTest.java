package com.zzh.superlingfans.runtime;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class HookInjectionTestGateTest {
    @Test
    public void defaultsToRunningAndKeepsProcessIdentityAcrossTransitions() {
        HookInjectionTestGate gate = new HookInjectionTestGate("process-a", 100L);

        HookInjectionTestGate.Snapshot initial = gate.snapshot();
        HookInjectionTestGate.Snapshot paused = gate.setPaused(true, 200L);
        HookInjectionTestGate.Snapshot quiescent = gate.markAutomaticWorkQuiescent(250L);
        HookInjectionTestGate.Snapshot resumed = gate.setPaused(false, 300L);

        assertFalse(initial.paused);
        assertTrue(initial.automaticWorkQuiescent);
        assertTrue(paused.paused);
        assertFalse(paused.automaticWorkQuiescent);
        assertTrue(quiescent.automaticWorkQuiescent);
        assertEquals(250L, quiescent.changedAtMillis);
        assertFalse(resumed.paused);
        assertTrue(resumed.automaticWorkQuiescent);
        assertEquals("process-a", paused.processStartId);
        assertEquals(100L, resumed.processStartedAtMillis);
        assertEquals(300L, resumed.changedAtMillis);
    }

    @Test
    public void newProcessGateDoesNotRestorePreviousPause() {
        HookInjectionTestGate oldProcess = new HookInjectionTestGate("process-a", 100L);
        oldProcess.setPaused(true, 200L);

        HookInjectionTestGate newProcess = new HookInjectionTestGate("process-b", 400L);

        assertTrue(oldProcess.isPaused());
        assertFalse(oldProcess.snapshot().automaticWorkQuiescent);
        assertFalse(newProcess.isPaused());
        assertTrue(newProcess.snapshot().automaticWorkQuiescent);
        assertEquals("process-b", newProcess.snapshot().processStartId);
    }
}

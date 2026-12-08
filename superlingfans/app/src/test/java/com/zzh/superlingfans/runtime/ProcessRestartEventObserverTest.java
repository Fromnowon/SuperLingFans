package com.zzh.superlingfans.runtime;

import com.zzh.superlingfans.hook.ProcessRestartObserver;

import org.junit.Test;

import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class ProcessRestartEventObserverTest {
    @Test
    public void replacementEventWakesRegisteredRestart() throws Exception {
        ProcessRestartEventObserver observer = new ProcessRestartEventObserver();
        observer.onListeningChanged(true);
        ProcessRestartObserver.Watch watch = observer.begin(oldPids("com.android.systemui", 12));
        assertNotNull(watch);

        Thread signal = new Thread(() -> observer.onProcessStarted("com.android.systemui", 34));
        signal.start();

        assertTrue(observer.awaitReplacement(watch, 1_000L));
        observer.close(watch);
        signal.join(1_000L);
    }

    @Test
    public void oldPidAndUnrelatedProcessDoNotCompleteRestart() {
        ProcessRestartEventObserver observer = new ProcessRestartEventObserver();
        observer.onListeningChanged(true);
        ProcessRestartObserver.Watch watch = observer.begin(oldPids("com.android.systemui", 12));
        assertNotNull(watch);

        observer.onProcessStarted("com.android.systemui", 12);
        observer.onProcessStarted("other", 34);

        assertFalse(observer.awaitReplacement(watch, 10L));
        observer.close(watch);
    }

    @Test
    public void disconnectedObserverDoesNotCreateRestartWatch() {
        ProcessRestartEventObserver observer = new ProcessRestartEventObserver();

        assertNull(observer.begin(oldPids("com.android.systemui", 12)));
    }

    @Test
    public void runtimeAppliedRequiresVerifiedTerminalState() {
        assertTrue(RuntimeReconciliationPolicy.isRuntimeApplied("RUNNING"));
        assertTrue(RuntimeReconciliationPolicy.isRuntimeApplied("READY"));
        assertFalse(RuntimeReconciliationPolicy.isRuntimeApplied("WAITING_TARGET"));
        assertFalse(RuntimeReconciliationPolicy.isRuntimeApplied("PENDING"));
    }

    private static Map<String, Set<Integer>> oldPids(String process, Integer... pids) {
        Map<String, Set<Integer>> values = new LinkedHashMap<>();
        values.put(process, new LinkedHashSet<>(Arrays.asList(pids)));
        return values;
    }
}

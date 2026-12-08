package com.zzh.superlingfans.safemode;

import org.json.JSONObject;
import org.junit.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class SafetyModeCoordinatorTest {
    private static final String SYSTEM_UI = SafetyModePolicy.SYSTEM_UI;
    private static final String SNAPSHOT =
            "{\"home_button_hook\":{\"enabled\":true,\"value\":\"true\"},"
                    + "\"systemui_topbar_config_hook\":{\"value\":\"metric_power\"}}";

    private static final class FakeEvidenceSource implements SafetyModeEvidenceSource {
        String bootReason = "";
        List<SafetyModePolicy.Evidence> previous = new ArrayList<>();
        List<List<SafetyModePolicy.Evidence>> crashBufferQueue = new ArrayList<>();

        @Override
        public String currentBootReason() {
            return bootReason;
        }

        @Override
        public List<SafetyModePolicy.Evidence> previousBootEvidence(long fromMillis,
                                                                    long toMillis) {
            return previous;
        }

        @Override
        public List<SafetyModePolicy.Evidence> currentCrashBufferEvidence() {
            if (crashBufferQueue.isEmpty()) return Collections.emptyList();
            return crashBufferQueue.remove(0);
        }
    }

    private static final class InMemoryPersistence implements SafetyModePersistence {
        boolean active;
        long enteredAtMillis;
        int count;
        String lastReason = "";
        boolean cleanupCompleted;
        String snapshot;
        boolean pendingExpectedShutdown;
        SafetyModeStore.Ledger current;
        SafetyModeStore.Ledger previous;

        @Override
        public boolean isActive() {
            return active;
        }

        @Override
        public long enteredAtMillis() {
            return enteredAtMillis;
        }

        @Override
        public int consecutiveCrashCount() {
            return count;
        }

        @Override
        public void setConsecutiveCrashCount(int count) {
            this.count = Math.max(0, count);
        }

        @Override
        public String lastReason() {
            return lastReason;
        }

        @Override
        public boolean cleanupCompleted() {
            return cleanupCompleted;
        }

        @Override
        public void setCleanupCompleted(boolean completed) {
            cleanupCompleted = completed;
        }

        @Override
        public String restoreSnapshotJson() {
            return snapshot;
        }

        @Override
        public int restoreSnapshotCount() {
            return SafetyModePolicy.snapshotCount(snapshot);
        }

        @Override
        public void enter(String restoreSnapshotJson, String reason) {
            active = true;
            enteredAtMillis = 1_000L;
            snapshot = restoreSnapshotJson;
            lastReason = reason;
            cleanupCompleted = false;
        }

        @Override
        public void release() {
            active = false;
            enteredAtMillis = 0L;
            snapshot = null;
            lastReason = "";
            count = 0;
            cleanupCompleted = false;
        }

        @Override
        public void markExpectedShutdown() {
            pendingExpectedShutdown = true;
            if (current != null) current.expectedShutdown = true;
        }

        @Override
        public boolean consumePendingExpectedShutdown() {
            boolean pending = pendingExpectedShutdown;
            pendingExpectedShutdown = false;
            return pending;
        }

        @Override
        public SafetyModeStore.Ledger currentLedger() {
            return current;
        }

        @Override
        public SafetyModeStore.Ledger findLedger(String bootId) {
            if (current != null && bootId.equalsIgnoreCase(current.bootId)) return current;
            if (previous != null && bootId.equalsIgnoreCase(previous.bootId)) return previous;
            return null;
        }

        @Override
        public void beginBoot(String bootId, long startedAtMillis,
                              boolean pluginsActive, boolean expectedShutdown) {
            if (current != null && bootId.equalsIgnoreCase(current.bootId)) {
                if (pluginsActive) current.pluginsActive = true;
                return;
            }
            if (current != null) previous = current;
            current = new SafetyModeStore.Ledger(
                    bootId, startedAtMillis, expectedShutdown, pluginsActive);
        }

        @Override
        public void recordInjection(String bootId, String featureId, String planId,
                                    String process, int pid, long wallTimeMillis) {
            if (current == null || !bootId.equalsIgnoreCase(current.bootId)) return;
            current.injectionEvents.add(new SafetyModeStore.InjectionEvent(
                    featureId, planId, process, pid, wallTimeMillis));
            current.pluginsActive = true;
        }

        @Override
        public boolean hasIncidentKey(String bootId, String key) {
            return current != null && bootId.equalsIgnoreCase(current.bootId)
                    && current.incidentKeys.contains(key);
        }

        @Override
        public void recordIncidentKey(String bootId, String key) {
            if (current == null || !bootId.equalsIgnoreCase(current.bootId)) return;
            if (!current.incidentKeys.contains(key)) current.incidentKeys.add(key);
        }
    }

    private static SafetyModePolicy.Evidence evidence(String process, String text) {
        return new SafetyModePolicy.Evidence("CRASH_BUFFER", process, text, 0L);
    }

    private static SafetyModeCoordinator coordinator(InMemoryPersistence store,
                                                     FakeEvidenceSource source) {
        SafetyModeCoordinator coordinator = new SafetyModeCoordinator(store, source);
        coordinator.setSnapshotProvider(() -> SNAPSHOT);
        return coordinator;
    }

    @Test
    public void cleanBootResetsCountWithoutEntering() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.beginBoot("boot0", 1_000L, true, false);
        store.recordInjection("boot0", "home_button_hook", "plan", SYSTEM_UI, 12, 2_000L);
        FakeEvidenceSource source = new FakeEvidenceSource();
        source.bootReason = "cold";
        SafetyModeCoordinator coordinator = coordinator(store, source);

        SafetyModeCoordinator.BootTransitionResult result =
                coordinator.onBootTransition("boot0", "boot1", 3_000L,
                        Collections.emptyList(), Collections.emptyList());

        assertFalse(result.safetyEntered);
        assertFalse(coordinator.isActive());
        assertEquals(0, store.count);
        assertNotNull(store.current);
        assertEquals("boot1", store.current.bootId);
    }

    @Test
    public void consecutiveAttributedRebootsEnterAtThree() throws Exception {
        InMemoryPersistence store = new InMemoryPersistence();
        store.beginBoot("boot0", 1_000L, true, false);
        store.recordInjection("boot0", "home_button_hook", "plan", SYSTEM_UI, 12, 2_000L);
        FakeEvidenceSource source = new FakeEvidenceSource();
        source.bootReason = "reboot,watchdog";
        source.previous = Collections.singletonList(
                new SafetyModePolicy.Evidence("DROPBOX", SYSTEM_UI,
                        "Process: com.android.systemui\nfrida-agent native crash", 2_500L));
        SafetyModeCoordinator coordinator = coordinator(store, source);

        coordinator.onBootTransition("boot0", "boot1", 3_000L,
                Collections.singletonList("home_button_hook"), Collections.emptyList());
        assertEquals(1, store.count);
        assertFalse(coordinator.isActive());

        store.recordInjection("boot1", "home_button_hook", "plan", SYSTEM_UI, 13, 4_000L);
        coordinator.onBootTransition("boot1", "boot2", 5_000L,
                Collections.singletonList("home_button_hook"), Collections.emptyList());
        assertEquals(2, store.count);
        assertFalse(coordinator.isActive());

        store.recordInjection("boot2", "home_button_hook", "plan", SYSTEM_UI, 14, 6_000L);
        SafetyModeCoordinator.BootTransitionResult result =
                coordinator.onBootTransition("boot2", "boot3", 7_000L,
                        Collections.singletonList("home_button_hook"), Collections.emptyList());

        assertTrue(result.safetyEntered);
        assertTrue(coordinator.isActive());
        assertEquals(3, store.count);
        assertEquals("reboot_crash_attribution", store.lastReason);
        assertEquals(2, store.restoreSnapshotCount());
        JSONObject json = new JSONObject(coordinator.snapshotJson());
        assertEquals(true, json.optBoolean("active"));
        assertEquals(3, json.optInt("threshold"));
    }

    @Test
    public void expectedShutdownSuppressesAttribution() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.beginBoot("boot0", 1_000L, true, false);
        store.recordInjection("boot0", "home_button_hook", "plan", SYSTEM_UI, 12, 2_000L);
        store.markExpectedShutdown();
        FakeEvidenceSource source = new FakeEvidenceSource();
        source.bootReason = "reboot,watchdog";
        source.previous = Collections.singletonList(
                new SafetyModePolicy.Evidence("DROPBOX", SYSTEM_UI,
                        "Process: com.android.systemui\nfrida-agent crash", 2_500L));
        SafetyModeCoordinator coordinator = coordinator(store, source);

        coordinator.onBootTransition("boot0", "boot1", 3_000L,
                Collections.emptyList(), Collections.emptyList());

        assertFalse(coordinator.isActive());
        assertEquals(0, store.count);
    }

    @Test
    public void inactivePreviousBootAndMissingLedgerResetCount() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.setConsecutiveCrashCount(2);
        store.beginBoot("boot0", 1_000L, false, false);
        FakeEvidenceSource source = new FakeEvidenceSource();
        source.bootReason = "reboot,watchdog";
        source.previous = Collections.singletonList(
                new SafetyModePolicy.Evidence("DROPBOX", SYSTEM_UI,
                        "Process: com.android.systemui\nfrida-agent crash", 2_500L));
        SafetyModeCoordinator coordinator = coordinator(store, source);

        coordinator.onBootTransition("boot0", "boot1", 3_000L,
                Collections.emptyList(), Collections.emptyList());
        assertEquals(0, store.count);

        store.setConsecutiveCrashCount(2);
        coordinator.onBootTransition("unknown-boot", "boot2", 4_000L,
                Collections.emptyList(), Collections.emptyList());
        assertEquals(0, store.count);
        assertFalse(coordinator.isActive());
    }

    @Test
    public void sameBootProcessCrashLoopEntersAtThreeAndDeduplicates() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.beginBoot("bootA", 1_000L, true, false);
        FakeEvidenceSource source = new FakeEvidenceSource();
        SafetyModeCoordinator coordinator = coordinator(store, source);
        coordinator.recordInjection("home_button_hook", "plan",
                Collections.singletonList(SYSTEM_UI), Collections.singletonList(12));

        source.crashBufferQueue = new ArrayList<>(Arrays.asList(
                Collections.singletonList(evidence(SYSTEM_UI, "frida-agent first crash")),
                Collections.singletonList(evidence(SYSTEM_UI, "frida-agent first crash")),
                Collections.singletonList(evidence(SYSTEM_UI, "frida-agent second crash")),
                Collections.singletonList(evidence(SYSTEM_UI, "frida-agent third crash"))));

        coordinator.scanAndRecordCurrentBootIncidents(Collections.emptyList());
        assertEquals(1, store.count);
        assertFalse(coordinator.isActive());
        coordinator.scanAndRecordCurrentBootIncidents(Collections.emptyList());
        assertEquals(1, store.count);
        assertFalse(coordinator.isActive());
        coordinator.scanAndRecordCurrentBootIncidents(Collections.emptyList());
        assertEquals(2, store.count);
        assertFalse(coordinator.isActive());
        coordinator.scanAndRecordCurrentBootIncidents(Collections.emptyList());

        assertTrue(coordinator.isActive());
        assertEquals(3, store.count);
        assertEquals("process_crash_loop", store.lastReason);
    }

    @Test
    public void releaseClearsStateAndCount() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.setConsecutiveCrashCount(3);
        store.enter(SNAPSHOT, "reboot_crash_attribution");
        SafetyModeCoordinator coordinator = coordinator(store, new FakeEvidenceSource());
        assertTrue(coordinator.isActive());

        assertTrue(coordinator.release());
        assertFalse(coordinator.isActive());
        assertEquals(0, store.count);
        assertEquals(0, store.restoreSnapshotCount());
        assertFalse(coordinator.release());
    }

    @Test
    public void sameBootEvidenceWithoutAgentMarkerNeverCounts() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.beginBoot("bootA", 1_000L, true, false);
        FakeEvidenceSource source = new FakeEvidenceSource();
        SafetyModeCoordinator coordinator = coordinator(store, source);
        coordinator.recordInjection("home_button_hook", "plan",
                Collections.singletonList(SYSTEM_UI), Collections.singletonList(12));
        source.crashBufferQueue = new ArrayList<>(Collections.singletonList(
                Collections.singletonList(evidence(SYSTEM_UI, "FATAL EXCEPTION"))));

        coordinator.scanAndRecordCurrentBootIncidents(Collections.emptyList());

        assertFalse(coordinator.isActive());
        assertEquals(0, store.count);
    }

    @Test
    public void sameBootEvidenceMatchesPluginDiagnosticTag() {
        InMemoryPersistence store = new InMemoryPersistence();
        store.beginBoot("bootA", 1_000L, true, false);
        FakeEvidenceSource source = new FakeEvidenceSource();
        SafetyModeCoordinator coordinator = coordinator(store, source);
        coordinator.recordInjection("home_button_hook", "plan",
                Collections.singletonList(SYSTEM_UI), Collections.singletonList(12));
        source.crashBufferQueue = new ArrayList<>(Collections.singletonList(
                Collections.singletonList(evidence(SYSTEM_UI, "LF_SYS_TOP crash"))));

        coordinator.scanAndRecordCurrentBootIncidents(
                Collections.singletonList("LF_SYS_TOP"));

        assertEquals(1, store.count);
        assertFalse(coordinator.isActive());
    }
}

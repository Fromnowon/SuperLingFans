package com.zzh.superlingfans.safemode;

import org.junit.Test;

import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotEquals;
import static org.junit.Assert.assertTrue;

public final class SafetyModePolicyTest {
    private static final Set<String> INJECTED = new LinkedHashSet<>(
            Arrays.asList(SafetyModePolicy.SYSTEM_UI, "com.android.bluetooth"));

    private static SafetyModePolicy.Evidence evidence(String process, String text) {
        return new SafetyModePolicy.Evidence("DROPBOX", process, text, 1_000L);
    }

    @Test
    public void abnormalBootReasonWhitelistIsStrict() {
        assertTrue(SafetyModePolicy.isAbnormalBootReason("reboot,watchdog"));
        assertTrue(SafetyModePolicy.isAbnormalBootReason("kernel_panic"));
        assertTrue(SafetyModePolicy.isAbnormalBootReason("KPANIC"));
        assertTrue(SafetyModePolicy.isAbnormalBootReason("wdt"));
        assertFalse(SafetyModePolicy.isAbnormalBootReason("reboot,adb"));
        assertFalse(SafetyModePolicy.isAbnormalBootReason("shutdown"));
        assertFalse(SafetyModePolicy.isAbnormalBootReason("cold"));
        assertFalse(SafetyModePolicy.isAbnormalBootReason(""));
        assertFalse(SafetyModePolicy.isAbnormalBootReason(null));
    }

    @Test
    public void agentMarkerIsDetectedCaseInsensitively() {
        assertTrue(SafetyModePolicy.containsAgentMarker(
                "Cmdline: system_server\n/memfd:frida-agent-64.so", null));
        assertTrue(SafetyModePolicy.containsAgentMarker("LF_SUPERLINGFANS marker", null));
        assertTrue(SafetyModePolicy.containsAgentMarker("frida-gum stack overflow", null));
        assertTrue(SafetyModePolicy.containsAgentMarker("lingfans agent", null));
        assertFalse(SafetyModePolicy.containsAgentMarker(
                "java.lang.NullPointerException", null));
        assertFalse(SafetyModePolicy.containsAgentMarker("", null));
        assertTrue(SafetyModePolicy.containsAgentMarker("systemui_topbar_crash",
                Collections.singleton("systemui_topbar")));
    }

    @Test
    public void previousBootIncidentRequiresInjectedProcessAndStrongEvidence() {
        assertTrue(SafetyModePolicy.isStrongPreviousBootIncident(
                evidence(SafetyModePolicy.SYSTEM_UI, "frida-agent native crash"),
                INJECTED, false));
        assertTrue(SafetyModePolicy.isStrongPreviousBootIncident(
                evidence(SafetyModePolicy.SYSTEM_SERVER, "NullPointerException"),
                Collections.singleton(SafetyModePolicy.SYSTEM_SERVER), true));
        assertFalse(SafetyModePolicy.isStrongPreviousBootIncident(
                evidence(SafetyModePolicy.SYSTEM_UI, "NullPointerException"),
                INJECTED, false));
        assertFalse(SafetyModePolicy.isStrongPreviousBootIncident(
                evidence("com.android.bluetooth", "NullPointerException"),
                INJECTED, true));
        assertFalse(SafetyModePolicy.isStrongPreviousBootIncident(
                evidence("com.android.bluetooth", "frida-agent crash"),
                Collections.singleton(SafetyModePolicy.SYSTEM_UI), false));
        assertFalse(SafetyModePolicy.isStrongPreviousBootIncident(
                null, INJECTED, true));
    }

    @Test
    public void sameBootIncidentAlwaysRequiresAgentMarker() {
        assertTrue(SafetyModePolicy.isStrongSameBootIncident(
                evidence(SafetyModePolicy.SYSTEM_UI, "frida-agent tombstone"),
                INJECTED));
        assertTrue(SafetyModePolicy.isStrongSameBootIncident(
                evidence(SafetyModePolicy.SYSTEM_UI, "LF_SYS_TOP crash"),
                INJECTED, Collections.singleton("LF_SYS_TOP")));
        assertFalse(SafetyModePolicy.isStrongSameBootIncident(
                evidence(SafetyModePolicy.SYSTEM_UI, "LF_SYS_TOP crash"),
                INJECTED, Collections.emptyList()));
        assertFalse(SafetyModePolicy.isStrongSameBootIncident(
                evidence(SafetyModePolicy.SYSTEM_UI, "FATAL EXCEPTION"),
                INJECTED));
        assertFalse(SafetyModePolicy.isStrongSameBootIncident(
                evidence("com.android.bluetooth", "frida-agent crash"),
                Collections.singleton(SafetyModePolicy.SYSTEM_UI)));
    }

    @Test
    public void consecutiveCountIncrementsOnlyOnIncidentAndResetsOnCleanCycle() {
        assertEquals(1, SafetyModePolicy.nextConsecutiveCount(0, true));
        assertEquals(2, SafetyModePolicy.nextConsecutiveCount(1, true));
        assertEquals(3, SafetyModePolicy.nextConsecutiveCount(2, true));
        assertEquals(0, SafetyModePolicy.nextConsecutiveCount(3, false));
        assertFalse(SafetyModePolicy.shouldEnterSafetyMode(2));
        assertTrue(SafetyModePolicy.shouldEnterSafetyMode(3));
    }

    @Test
    public void incidentKeyDeduplicatesSameProcessAndSignaturePerBoot() {
        SafetyModePolicy.Evidence first = evidence(
                SafetyModePolicy.SYSTEM_UI, "FATAL EXCEPTION in SystemUI");
        SafetyModePolicy.Evidence second = evidence(
                SafetyModePolicy.SYSTEM_UI, "FATAL EXCEPTION in SystemUI");
        String bootId = "boot-a";
        assertEquals(SafetyModePolicy.incidentKey(bootId, first),
                SafetyModePolicy.incidentKey(bootId, second));
        assertNotEquals(SafetyModePolicy.incidentKey(bootId, first),
                SafetyModePolicy.incidentKey("boot-b", first));
        assertNotEquals(SafetyModePolicy.incidentKey(bootId, first),
                SafetyModePolicy.incidentKey(bootId, evidence(
                        SafetyModePolicy.SYSTEM_UI, "ANR in SystemUI")));
    }

    @Test
    public void snapshotParsingToleratesCorruption() {
        String valid = "{\"home_button_hook\":{\"enabled\":true,\"value\":\"true\"},"
                + "\"systemui_topbar_config_hook\":{\"value\":\"metric_power\"}}";
        assertEquals(2, SafetyModePolicy.snapshotCount(valid));
        assertTrue(SafetyModePolicy.isValidSnapshot(valid));
        assertEquals(0, SafetyModePolicy.snapshotCount(null));
        assertEquals(0, SafetyModePolicy.snapshotCount("not-json"));
        assertEquals(0, SafetyModePolicy.snapshotCount("{}"));
        assertTrue(SafetyModePolicy.isValidSnapshot("{}"));
        assertFalse(SafetyModePolicy.isValidSnapshot("{\"id\":{}}"));
    }
}

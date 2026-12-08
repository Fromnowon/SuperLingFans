package com.zzh.superlingfans.safemode;

import org.junit.Test;

import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

public final class SafetyModeEvidenceCollectorTest {
    private static final String SYSTEM_UI = SafetyModePolicy.SYSTEM_UI;
    private static final String SYSTEM_SERVER = SafetyModePolicy.SYSTEM_SERVER;

    @Test
    public void extractsProcessFromCommonCrashFormats() {
        assertEquals(SYSTEM_UI, SafetyModeEvidenceCollector.extractProcess(
                "Process: com.android.systemui\nFATAL EXCEPTION"));
        assertEquals(SYSTEM_UI, SafetyModeEvidenceCollector.extractProcess(
                "Package: com.android.systemui (pid 123)"));
        assertEquals(SYSTEM_SERVER, SafetyModeEvidenceCollector.extractProcess(
                "Cmdline: system_server"));
        assertEquals("com.android.bluetooth", SafetyModeEvidenceCollector.extractProcess(
                "Cmd line: com.android.bluetooth [456]"));
        assertEquals(SYSTEM_SERVER, SafetyModeEvidenceCollector.extractProcess(
                "FATAL EXCEPTION IN SYSTEM PROCESS: system_server"));
        assertEquals(SYSTEM_UI, SafetyModeEvidenceCollector.extractProcess(
                "no explicit process line\nstack at com.android.systemui.Something"));
        assertEquals("", SafetyModeEvidenceCollector.extractProcess(
                "no process information at all"));
        assertEquals("", SafetyModeEvidenceCollector.extractProcess(null));
    }

    @Test
    public void splitsCrashBufferIntoSeparateSections() {
        String raw = "---------- beginning of crash\n"
                + "FATAL EXCEPTION IN SYSTEM PROCESS: com.android.systemui\n"
                + "java.lang.NullPointerException\n"
                + "FATAL EXCEPTION IN SYSTEM PROCESS: com.android.systemui\n"
                + "java.lang.OutOfMemoryError\n";
        List<SafetyModePolicy.Evidence> sections =
                SafetyModeEvidenceCollector.splitCrashSections(raw);
        assertEquals(2, sections.size());
        for (SafetyModePolicy.Evidence section : sections) {
            assertEquals(SYSTEM_UI, section.process);
            assertTrue(section.text.contains("FATAL EXCEPTION"));
        }
        assertTrue(SafetyModeEvidenceCollector.splitCrashSections("").isEmpty());
        assertTrue(SafetyModeEvidenceCollector.splitCrashSections(null).isEmpty());
    }

    @Test
    public void filtersDropboxEntriesByTagAndTimeWindow() {
        SafetyModeEvidenceCollector collector = new SafetyModeEvidenceCollector(
                command -> {
                    if (command.startsWith("ls -1 /data/system/dropbox")) {
                        return "system_app_crash@100000.txt\n"
                                + "system_server_crash@300000.txt\n"
                                + "bluetooth_entry@500000.txt\n"
                                + "crash@700000.txt.gz\n";
                    }
                    if (command.contains("system_server_crash@300000.txt")) {
                        return "Process: system_server\nAbort message: frida-agent crash\n";
                    }
                    if (command.contains("crash@700000.txt.gz")) {
                        return "Cmdline: com.android.systemui\n";
                    }
                    return "";
                });

        List<SafetyModePolicy.Evidence> evidence =
                collector.previousBootEvidence(200_000L, 800_000L);
        assertEquals(2, evidence.size());
        SafetyModePolicy.Evidence server = evidence.get(0);
        assertEquals("DROPBOX", server.source);
        assertEquals(SafetyModePolicy.SYSTEM_SERVER, server.process);
        assertEquals(300_000L, server.wallTimeMillis);
        SafetyModePolicy.Evidence systemUi = evidence.get(1);
        assertEquals(SafetyModePolicy.SYSTEM_UI, systemUi.process);
        assertEquals(700_000L, systemUi.wallTimeMillis);
    }

    @Test
    public void adbErrorsAreTreatedAsMissingEvidence() {
        SafetyModeEvidenceCollector collector = new SafetyModeEvidenceCollector(
                command -> "ADB_NOT_CONNECTED");
        assertEquals("", collector.currentBootReason());
        assertTrue(collector.previousBootEvidence(0L, 1_000L).isEmpty());
        assertTrue(collector.currentCrashBufferEvidence().isEmpty());
    }
}

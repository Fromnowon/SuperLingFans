package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.Arrays;

public class FeatureDiagnosticLogCollectorTest {
    @Test
    public void boundsLogcatHistoryForGuardianRefresh() {
        String command = FeatureDiagnosticLogCollector.buildLogcatCommand(
                Arrays.asList("LF_WIFI_RECOVERY", "LF_WIFI_VALIDATION"));

        assertTrue(command.startsWith("logcat -d -t 200 -v epoch"));
        assertTrue(command.contains("-s LF_WIFI_RECOVERY:V"));
        assertTrue(command.contains("-s LF_WIFI_VALIDATION:V"));
    }
}

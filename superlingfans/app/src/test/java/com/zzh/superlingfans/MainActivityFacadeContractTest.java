package com.zzh.superlingfans;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public final class MainActivityFacadeContractTest {
    @Test
    public void activityUsesNativeHostWithoutAuthorizationGates() throws Exception {
        String source = source();
        assertTrue(source.split("\\R", -1).length - 1 <= 250);
        assertFalse(source.contains("android.webkit"));
        assertFalse(source.contains("MainEntryGateCoordinator"));
        assertFalse(source.contains("ControlPlaneCoordinator"));
        assertTrue(source.contains("DisclaimerUiController"));
        assertTrue(source.contains("NativeUiHostController"));
        assertTrue(source.contains("VehicleWindowController"));
    }

    @Test
    public void backPriorityStaysDisclaimerThenNativeNavigation() throws Exception {
        String source = source();
        int disclaimer = source.indexOf("disclaimerController.blocksBack()");
        int nativeUi = source.indexOf("uiHostController.handleBack()");
        assertTrue(disclaimer >= 0);
        assertTrue(nativeUi > disclaimer);
        assertFalse(source.contains("gateCoordinator"));
    }

    private static String source() throws Exception {
        Path path = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/java/com/zzh/superlingfans/MainActivity.java");
        return new String(Files.readAllBytes(path), StandardCharsets.UTF_8);
    }
}

package com.zzh.superlingfans.startup;

import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class DisclaimerDirectBootContractTest {
    @Test
    public void lockedBootReturnsBeforeDisclaimerGate() throws Exception {
        String source = readSource(
                "startup", "SuperLingFansBootReceiver.java");
        int waitForUnlock = source.indexOf(
                "dispatch == SuperLingFansStartupPolicy.Dispatch.WAIT_FOR_USER_UNLOCK");
        int disclaimerGate = source.indexOf("DisclaimerGate.isAllowed");
        assertTrue(waitForUnlock >= 0);
        assertTrue(disclaimerGate > waitForUnlock);
    }

    @Test
    public void sharedDisclaimerGateChecksUnlockBeforeOpeningStore() throws Exception {
        String source = readSource("disclaimer", "DisclaimerGate.java");
        int unlockCheck = source.indexOf("userManager.isUserUnlocked()");
        int storeRead = source.indexOf("new DisclaimerStore(context)");
        assertTrue(unlockCheck >= 0);
        assertTrue(storeRead > unlockCheck);
    }

    private static String readSource(String packageDirectory, String fileName) throws Exception {
        Path path = Path.of("src", "main", "java", "com", "zzh", "superlingfans",
                packageDirectory, fileName);
        return Files.readString(path, StandardCharsets.UTF_8);
    }
}

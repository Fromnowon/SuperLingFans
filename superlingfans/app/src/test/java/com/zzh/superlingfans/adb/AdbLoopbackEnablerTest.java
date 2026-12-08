package com.zzh.superlingfans.adb;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.List;

public final class AdbLoopbackEnablerTest {
    @Test
    public void android9UsesInstallerLegacyPreparationAndLoopbackCommands() {
        List<String> commands = AdbLoopbackEnabler.preparationCommandsForSdk(28);

        assertTrue(commands.contains("setprop persist.adb.tcp.port 5557"));
        assertTrue(commands.contains("setprop service.adb.tcp.port 5557"));
        assertTrue(commands.contains("setprop service.adb.root 1"));
        assertTrue(commands.contains("setenforce 0"));
        assertTrue(commands.contains("mount -o remount,rw /system"));
    }

    @Test
    public void android13KeepsLoopbackCommandsWithoutLegacyMountPreparation() {
        List<String> commands = AdbLoopbackEnabler.preparationCommandsForSdk(33);

        assertTrue(commands.contains("setprop persist.adb.tcp.port 5557"));
        assertTrue(commands.contains("setprop service.adb.tcp.port 5557"));
        assertFalse(commands.contains("setprop service.adb.root 1"));
        assertFalse(commands.contains("setenforce 0"));
        assertFalse(commands.contains("mount -o remount,rw /system"));
    }
}

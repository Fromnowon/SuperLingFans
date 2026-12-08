package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.Arrays;

public final class HookProcessIdentityRegistryTest {
    private static final String BOOT_ID = "12345678-abcd-4321-abcd-1234567890ab";

    @Test
    public void batchSnapshotParsesAllRequestedProcessIdentities() {
        String output = HookProcessIdentityRegistry.IDENTITY_BEGIN + "\n"
                + "BOOT=" + BOOT_ID + "\n"
                + "P101=" + procStat(101, 9001) + "\n"
                + "P202=" + procStat(202, 9002) + "\n"
                + HookProcessIdentityRegistry.IDENTITY_END + "\n";

        HookProcessIdentityRegistry.ReadResult result =
                HookProcessIdentityRegistry.parseSnapshot(output, Arrays.asList(101, 202));

        assertTrue(result.success);
        assertEquals(2, result.identities.size());
        assertEquals(101, result.identities.get(0).pid);
        assertEquals(9002, result.identities.get(1).startClockTicks);
    }

    @Test
    public void batchSnapshotRejectsMissingDuplicateAndInvalidProcessEntries() {
        String missing = HookProcessIdentityRegistry.IDENTITY_BEGIN + "\n"
                + "BOOT=" + BOOT_ID + "\n"
                + "P101=" + procStat(101, 9001) + "\n"
                + HookProcessIdentityRegistry.IDENTITY_END + "\n";
        String duplicate = HookProcessIdentityRegistry.IDENTITY_BEGIN + "\n"
                + "BOOT=" + BOOT_ID + "\n"
                + "P101=" + procStat(101, 9001) + "\n"
                + "P101=" + procStat(101, 9001) + "\n"
                + "P202=" + procStat(202, 9002) + "\n"
                + HookProcessIdentityRegistry.IDENTITY_END + "\n";

        assertFalse(HookProcessIdentityRegistry.parseSnapshot(
                missing, Arrays.asList(101, 202)).success);
        assertFalse(HookProcessIdentityRegistry.parseSnapshot(
                duplicate, Arrays.asList(101, 202)).success);
        assertFalse(HookProcessIdentityRegistry.parseSnapshot(
                "ADB_NOT_CONNECTED", Arrays.asList(101, 202)).success);
        assertFalse(HookProcessIdentityRegistry.parseSnapshot(
                missing, Arrays.asList(101, 101)).success);
    }

    private static String procStat(int pid, long startTicks) {
        return pid + " (process " + pid + ") S 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 "
                + startTicks;
    }
}

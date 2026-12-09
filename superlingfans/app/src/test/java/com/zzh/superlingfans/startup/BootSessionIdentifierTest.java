package com.zzh.superlingfans.startup;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public final class BootSessionIdentifierTest {
    @Test
    public void prefersValidProcBootIdAndNormalizesCase() {
        assertEquals("boot_id:12345678-90ab-cdef-1234-567890abcdef",
                BootSessionIdentifier.resolveToken(
                        " 12345678-90AB-CDEF-1234-567890ABCDEF\n", 12, 120_000L));
    }

    @Test
    public void fallsBackToBootCountWhenProcBootIdUnavailableOrInvalid() {
        assertEquals("boot_count:42",
                BootSessionIdentifier.resolveToken(null, 42, 120_000L));
        assertEquals("boot_count:7",
                BootSessionIdentifier.resolveToken("not-a-uuid", 7, 120_000L));
    }

    @Test
    public void fallsBackToMinuteBucketWhenBothBootIdAndBootCountUnavailable() {
        assertEquals("boot_epoch:2",
                BootSessionIdentifier.resolveToken(null, -1, 125_000L));
        assertEquals("boot_epoch:0",
                BootSessionIdentifier.resolveToken("", 0, -100L));
    }
}

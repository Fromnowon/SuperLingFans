package com.zzh.superlingfans.startup;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotEquals;

public final class GuardianRunCoalescerTest {
    @Test
    public void mergesRepeatedBroadcastsIntoOneCompensatingRun() {
        GuardianRunCoalescer coalescer = new GuardianRunCoalescer();

        long first = coalescer.request();
        assertNotEquals(GuardianRunCoalescer.NO_TOKEN, first);
        assertEquals(GuardianRunCoalescer.NO_TOKEN, coalescer.request());
        assertEquals(GuardianRunCoalescer.NO_TOKEN, coalescer.request());

        long compensating = coalescer.finish(first);
        assertNotEquals(GuardianRunCoalescer.NO_TOKEN, compensating);
        assertNotEquals(first, compensating);
        assertEquals(GuardianRunCoalescer.NO_TOKEN, coalescer.finish(compensating));
    }

    @Test
    public void cancelledTokenCannotReviveStoppedGuardian() {
        GuardianRunCoalescer coalescer = new GuardianRunCoalescer();
        long token = coalescer.request();

        coalescer.cancel();

        assertEquals(GuardianRunCoalescer.NO_TOKEN, coalescer.finish(token));
    }

    @Test
    public void passiveRequestDoesNotCreateCompensatingRun() {
        GuardianRunCoalescer coalescer = new GuardianRunCoalescer();
        long token = coalescer.request(GuardianRunCoalescer.RequestKind.PASSIVE);

        assertEquals(GuardianRunCoalescer.NO_TOKEN,
                coalescer.request(GuardianRunCoalescer.RequestKind.PASSIVE));
        assertEquals(GuardianRunCoalescer.NO_TOKEN, coalescer.finish(token));
    }

    @Test
    public void activeRequestsCreateAtMostOneCompensatingRun() {
        GuardianRunCoalescer coalescer = new GuardianRunCoalescer();
        long token = coalescer.request(GuardianRunCoalescer.RequestKind.PASSIVE);
        coalescer.request(GuardianRunCoalescer.RequestKind.ACTIVE);
        coalescer.request(GuardianRunCoalescer.RequestKind.ACTIVE);

        long compensating = coalescer.finish(token);
        assertNotEquals(GuardianRunCoalescer.NO_TOKEN, compensating);
        assertEquals(GuardianRunCoalescer.NO_TOKEN, coalescer.finish(compensating));
    }
}

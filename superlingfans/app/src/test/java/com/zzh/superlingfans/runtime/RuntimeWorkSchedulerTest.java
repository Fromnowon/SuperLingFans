package com.zzh.superlingfans.runtime;

import org.junit.Test;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class RuntimeWorkSchedulerTest {
    @Test
    public void userTaskOvertakesQueuedGuardianTaskAndGuardianStillRuns() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        List<String> order = Collections.synchronizedList(new ArrayList<>());
        CountDownLatch blockerStarted = new CountDownLatch(1);
        CountDownLatch release = new CountDownLatch(1);
        CountDownLatch done = new CountDownLatch(2);
        try {
            scheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
                blockerStarted.countDown();
                try { release.await(2, TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
            });
            assertTrue(blockerStarted.await(1, TimeUnit.SECONDS));
            scheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
                order.add("guardian");
                done.countDown();
            });
            scheduler.execute(RuntimeWorkScheduler.Priority.USER, () -> {
                order.add("user");
                done.countDown();
            });
            release.countDown();
            assertTrue(done.await(2, TimeUnit.SECONDS));
            assertEquals(java.util.Arrays.asList("user", "guardian"), order);
        } finally {
            scheduler.shutdownForTest();
        }
    }

    @Test
    public void guardianTaskWaitsUntilSustainedUserBurstCompletes() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        List<String> order = Collections.synchronizedList(new ArrayList<>());
        CountDownLatch blockerStarted = new CountDownLatch(1);
        CountDownLatch release = new CountDownLatch(1);
        CountDownLatch guardianDone = new CountDownLatch(1);
        try {
            scheduler.execute(RuntimeWorkScheduler.Priority.USER, () -> {
                blockerStarted.countDown();
                try { release.await(2, TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
            });
            assertTrue(blockerStarted.await(1, TimeUnit.SECONDS));
            scheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
                order.add("guardian");
                guardianDone.countDown();
            });
            for (int index = 0; index < 20; index++) {
                final int taskIndex = index;
                scheduler.execute(RuntimeWorkScheduler.Priority.USER,
                        () -> order.add("user-" + taskIndex));
            }
            release.countDown();
            assertTrue(guardianDone.await(2, TimeUnit.SECONDS));
            assertEquals(20, order.indexOf("guardian"));
        } finally {
            scheduler.shutdownForTest();
        }
    }

    @Test
    public void userBarrierWaitsForRunningGuardianWorkAndReportsTimeout() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        CountDownLatch started = new CountDownLatch(1);
        CountDownLatch release = new CountDownLatch(1);
        AtomicBoolean running = new AtomicBoolean();
        try {
            scheduler.execute(RuntimeWorkScheduler.Priority.GUARDIAN, () -> {
                running.set(true);
                started.countDown();
                try { release.await(2, TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
                running.set(false);
            });
            assertTrue(started.await(1, TimeUnit.SECONDS));
            assertFalse(scheduler.awaitUserBarrier(20L));

            Thread releaser = new Thread(release::countDown, "runtime-barrier-test-release");
            releaser.start();
            assertTrue(scheduler.awaitUserBarrier(1_000L));
            releaser.join(1_000L);
            assertFalse(running.get());
        } finally {
            release.countDown();
            scheduler.shutdownForTest();
        }
    }

    @Test
    public void runningUserTaskCountsAsPendingUserWork() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        CountDownLatch started = new CountDownLatch(1);
        CountDownLatch release = new CountDownLatch(1);
        try {
            scheduler.execute(RuntimeWorkScheduler.Priority.USER, () -> {
                started.countDown();
                try { release.await(2, TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
            });
            assertTrue(started.await(1, TimeUnit.SECONDS));
            assertTrue(scheduler.hasPendingUserWork());
            assertTrue(scheduler.hasPendingForegroundWork());
            release.countDown();
            assertTrue(scheduler.awaitUserBarrier(1_000L));
            assertFalse(scheduler.hasPendingUserWork());
        } finally {
            release.countDown();
            scheduler.shutdownForTest();
        }
    }
}

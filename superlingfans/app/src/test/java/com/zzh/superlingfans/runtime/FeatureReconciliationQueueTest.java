package com.zzh.superlingfans.runtime;

import org.junit.Test;

import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class FeatureReconciliationQueueTest {
    @Test
    public void userWorkOvertakesRemainingFeaturesAndDuplicateIdsRunOnce() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        List<String> order = new CopyOnWriteArrayList<>();
        CountDownLatch firstStarted = new CountDownLatch(1);
        CountDownLatch releaseFirst = new CountDownLatch(1);
        CountDownLatch completed = new CountDownLatch(14);
        FeatureReconciliationQueue queue = new FeatureReconciliationQueue(scheduler,
                featureId -> {
                    order.add(featureId);
                    if ("feature-0".equals(featureId)) {
                        firstStarted.countDown();
                        try { releaseFirst.await(2, TimeUnit.SECONDS); }
                        catch (InterruptedException ignored) { }
                    }
                    completed.countDown();
                });
        try {
            LinkedHashSet<String> features = new LinkedHashSet<>();
            for (int index = 0; index < 13; index++) features.add("feature-" + index);
            queue.offerAll(features);
            queue.offerAll(new LinkedHashSet<>(Arrays.asList("feature-1", "feature-2")));
            assertTrue(firstStarted.await(1, TimeUnit.SECONDS));
            scheduler.execute(RuntimeWorkScheduler.Priority.USER, () -> {
                order.add("user");
                completed.countDown();
            });
            releaseFirst.countDown();
            assertTrue(completed.await(3, TimeUnit.SECONDS));
            assertEquals("feature-0", order.get(0));
            assertEquals("user", order.get(1));
            assertEquals(14, order.size());
        } finally {
            scheduler.shutdownForTest();
        }
    }

    @Test
    public void clearDropsQueuedReconciliationAndQueueCanResume() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        List<String> completedIds = new CopyOnWriteArrayList<>();
        CountDownLatch firstStarted = new CountDownLatch(1);
        CountDownLatch releaseFirst = new CountDownLatch(1);
        CountDownLatch resumed = new CountDownLatch(1);
        FeatureReconciliationQueue queue = new FeatureReconciliationQueue(scheduler,
                featureId -> {
                    completedIds.add(featureId);
                    if ("first".equals(featureId)) {
                        firstStarted.countDown();
                        try { releaseFirst.await(2, TimeUnit.SECONDS); }
                        catch (InterruptedException ignored) { }
                    }
                    if ("resumed".equals(featureId)) resumed.countDown();
                });
        try {
            queue.offerAll(new LinkedHashSet<>(Arrays.asList("first", "queued")));
            assertTrue(firstStarted.await(1, TimeUnit.SECONDS));
            queue.clear();
            assertTrue(queue.pendingSnapshot().isEmpty());
            releaseFirst.countDown();
            Thread.sleep(100L);
            assertFalse(completedIds.contains("queued"));

            queue.offerAll(new LinkedHashSet<>(Arrays.asList("resumed")));
            assertTrue(resumed.await(1, TimeUnit.SECONDS));
        } finally {
            scheduler.shutdownForTest();
        }
    }

    @Test
    public void duplicateEventWhileFeatureIsRunningDoesNotScheduleSecondRun() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        CountDownLatch started = new CountDownLatch(1);
        CountDownLatch release = new CountDownLatch(1);
        CountDownLatch completed = new CountDownLatch(1);
        List<String> completedIds = new CopyOnWriteArrayList<>();
        FeatureReconciliationQueue queue = new FeatureReconciliationQueue(scheduler,
                featureId -> {
                    started.countDown();
                    try { release.await(2, TimeUnit.SECONDS); }
                    catch (InterruptedException ignored) { }
                    completedIds.add(featureId);
                    completed.countDown();
                });
        try {
            queue.offerAll(new LinkedHashSet<>(Arrays.asList("feature")));
            assertTrue(started.await(1, TimeUnit.SECONDS));
            queue.offerAll(new LinkedHashSet<>(Arrays.asList("feature")));
            release.countDown();
            assertTrue(completed.await(1, TimeUnit.SECONDS));
            Thread.sleep(100L);
            assertEquals(Arrays.asList("feature"), completedIds);
        } finally {
            scheduler.shutdownForTest();
        }
    }

    @Test
    public void offerFirstMovesForegroundFeatureAheadOfQueuedPeers() throws Exception {
        RuntimeWorkScheduler scheduler = new RuntimeWorkScheduler();
        List<String> order = new CopyOnWriteArrayList<>();
        CountDownLatch blockerStarted = new CountDownLatch(1);
        CountDownLatch releaseBlocker = new CountDownLatch(1);
        CountDownLatch completed = new CountDownLatch(3);
        FeatureReconciliationQueue queue = new FeatureReconciliationQueue(scheduler,
                featureId -> {
                    order.add(featureId);
                    completed.countDown();
                });
        try {
            scheduler.execute(RuntimeWorkScheduler.Priority.USER, () -> {
                blockerStarted.countDown();
                try { releaseBlocker.await(2, TimeUnit.SECONDS); }
                catch (InterruptedException ignored) { }
            });
            assertTrue(blockerStarted.await(1, TimeUnit.SECONDS));
            queue.offerAll(new LinkedHashSet<>(Arrays.asList("peer-a", "peer-b")));
            queue.offerFirst("requested");
            releaseBlocker.countDown();

            assertTrue(completed.await(2, TimeUnit.SECONDS));
            assertEquals(Arrays.asList("requested", "peer-a", "peer-b"), order);
        } finally {
            releaseBlocker.countDown();
            scheduler.shutdownForTest();
        }
    }
}

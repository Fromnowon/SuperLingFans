package com.zzh.superlingfans.artwork;

import org.junit.After;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class MusicArtworkRequestCoordinatorTest {
    @Rule
    public final TemporaryFolder temporaryFolder = new TemporaryFolder();

    private MusicArtworkRequestCoordinator coordinator;

    @After
    public void tearDown() {
        if (coordinator != null) coordinator.close();
    }

    @Test
    public void successfulRequestBecomesReadyAndThenHitsCache() throws Exception {
        AtomicInteger fetchCount = new AtomicInteger();
        coordinator = new MusicArtworkRequestCoordinator(temporaryFolder.newFolder("artwork"),
                (title, artist, token) -> {
                    fetchCount.incrementAndGet();
                    return new byte[]{4, 5, 6};
                });

        coordinator.request(1, "track-a", "song", "artist");
        MusicArtworkRequestCoordinator.Snapshot ready = awaitTerminal(1, "track-a");
        assertEquals(MusicArtworkContract.STATUS_READY, ready.status);
        assertNotNull(ready.file);
        assertArrayEquals(new byte[]{4, 5, 6}, java.nio.file.Files.readAllBytes(ready.file.toPath()));

        MusicArtworkRequestCoordinator.Snapshot cached = coordinator.request(
                2, "track-a", "song", "artist");
        assertEquals(MusicArtworkContract.STATUS_READY, cached.status);
        assertEquals(1, fetchCount.get());
    }

    @Test
    public void networkFailureLeavesCurrentTrackFailed() throws Exception {
        coordinator = new MusicArtworkRequestCoordinator(temporaryFolder.newFolder("artwork"),
                (title, artist, token) -> { throw new java.io.IOException("offline"); });

        coordinator.request(3, "track-offline", "song", "artist");

        assertEquals(MusicArtworkContract.STATUS_FAILED,
                awaitTerminal(3, "track-offline").status);
    }

    @Test
    public void rapidTrackChangeCancelsConnectionAndDiscardsOldResult() throws Exception {
        CountDownLatch firstStarted = new CountDownLatch(1);
        CountDownLatch releaseFirst = new CountDownLatch(1);
        AtomicBoolean disconnected = new AtomicBoolean();
        AtomicBoolean oldTokenCancelled = new AtomicBoolean();
        coordinator = new MusicArtworkRequestCoordinator(temporaryFolder.newFolder("artwork"),
                (title, artist, token) -> {
                    if ("first".equals(title)) {
                        token.attach(() -> disconnected.set(true));
                        firstStarted.countDown();
                        try {
                            releaseFirst.await(2, TimeUnit.SECONDS);
                        } catch (InterruptedException ignored) {
                            // Future.cancel(true) 与连接 disconnect 必须同时生效。
                        }
                        oldTokenCancelled.set(token.isCancelled());
                        return new byte[]{1};
                    }
                    return new byte[]{2};
                });

        coordinator.request(10, "track-first", "first", "artist");
        assertTrue(firstStarted.await(2, TimeUnit.SECONDS));
        coordinator.request(11, "track-second", "second", "artist");
        assertTrue(disconnected.get());
        releaseFirst.countDown();

        MusicArtworkRequestCoordinator.Snapshot current = awaitTerminal(11, "track-second");
        assertEquals(MusicArtworkContract.STATUS_READY, current.status);
        assertTrue(oldTokenCancelled.get());
        assertEquals(MusicArtworkContract.STATUS_STALE,
                coordinator.get(10, "track-first").status);
        assertFalse(new MusicArtworkCache(temporaryFolder.getRoot().toPath()
                .resolve("artwork").toFile()).find("track-first") != null);
    }

    private MusicArtworkRequestCoordinator.Snapshot awaitTerminal(long serial, String trackKey)
            throws InterruptedException {
        long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(3);
        MusicArtworkRequestCoordinator.Snapshot snapshot;
        do {
            snapshot = coordinator.get(serial, trackKey);
            if (!MusicArtworkContract.STATUS_PENDING.equals(snapshot.status)) return snapshot;
            Thread.sleep(10);
        } while (System.nanoTime() < deadline);
        return snapshot;
    }
}

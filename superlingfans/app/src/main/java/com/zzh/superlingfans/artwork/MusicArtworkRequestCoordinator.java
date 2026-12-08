package com.zzh.superlingfans.artwork;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.File;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public final class MusicArtworkRequestCoordinator {
    private static final Logger LOGGER = Logger.getLogger("SLF_MUSIC_ARTWORK");
    public interface ArtworkFetcher {
        @NonNull byte[] fetch(@NonNull String title, @NonNull String artist,
                              @NonNull CancellationToken cancellationToken) throws Exception;
    }

    public interface Disconnectable {
        void disconnect();
    }

    public static final class CancellationToken {
        private boolean cancelled;
        @Nullable private Disconnectable activeConnection;

        public synchronized boolean isCancelled() {
            return cancelled;
        }

        public synchronized void attach(@NonNull Disconnectable connection) {
            if (cancelled) {
                connection.disconnect();
                return;
            }
            activeConnection = connection;
        }

        public synchronized void detach(@NonNull Disconnectable connection) {
            if (activeConnection == connection) {
                activeConnection = null;
            }
        }

        synchronized void cancel() {
            cancelled = true;
            if (activeConnection != null) {
                activeConnection.disconnect();
                activeConnection = null;
            }
        }
    }

    public static final class Snapshot {
        @NonNull public final String status;
        public final long requestSerial;
        @NonNull public final String trackKey;
        @Nullable public final File file;

        Snapshot(@NonNull String status, long requestSerial, @NonNull String trackKey,
                 @Nullable File file) {
            this.status = status;
            this.requestSerial = requestSerial;
            this.trackKey = trackKey;
            this.file = file;
        }
    }

    private final MusicArtworkCache cache;
    private final ArtworkFetcher fetcher;
    private final ExecutorService executor;
    @Nullable private CancellationToken activeToken;
    @Nullable private Future<?> activeFuture;
    @NonNull private Snapshot latest = new Snapshot(
            MusicArtworkContract.STATUS_STALE, -1, "", null);

    public MusicArtworkRequestCoordinator(@NonNull File cacheDirectory,
                                          @NonNull ArtworkFetcher fetcher) {
        this(cacheDirectory, fetcher, Executors.newSingleThreadExecutor(runnable -> {
            Thread thread = new Thread(runnable, "music-artwork-fetch");
            thread.setDaemon(true);
            return thread;
        }));
    }

    MusicArtworkRequestCoordinator(@NonNull File cacheDirectory,
                                   @NonNull ArtworkFetcher fetcher,
                                   @NonNull ExecutorService executor) {
        this.cache = new MusicArtworkCache(cacheDirectory);
        this.fetcher = fetcher;
        this.executor = executor;
    }

    @NonNull
    public synchronized Snapshot request(long requestSerial, @NonNull String trackKey,
                                         @NonNull String title, @NonNull String artist) {
        if (matches(latest, requestSerial, trackKey)) {
            return latest;
        }
        cancelActiveLocked();
        File cached = cache.find(trackKey);
        if (cached != null) {
            latest = new Snapshot(MusicArtworkContract.STATUS_READY,
                    requestSerial, trackKey, cached);
            return latest;
        }
        latest = new Snapshot(MusicArtworkContract.STATUS_PENDING,
                requestSerial, trackKey, null);
        CancellationToken token = new CancellationToken();
        activeToken = token;
        activeFuture = executor.submit(() -> fetch(requestSerial, trackKey, title, artist, token));
        return latest;
    }

    @NonNull
    public synchronized Snapshot get(long requestSerial, @NonNull String trackKey) {
        if (!matches(latest, requestSerial, trackKey)) {
            return new Snapshot(MusicArtworkContract.STATUS_STALE,
                    requestSerial, trackKey, null);
        }
        return latest;
    }

    public synchronized void close() {
        cancelActiveLocked();
        executor.shutdownNow();
    }

    private void fetch(long requestSerial, @NonNull String trackKey,
                       @NonNull String title, @NonNull String artist,
                       @NonNull CancellationToken token) {
        try {
            byte[] bytes = fetcher.fetch(title, artist, token);
            synchronized (this) {
                if (token.isCancelled() || !matches(latest, requestSerial, trackKey)) {
                    return;
                }
                File file = cache.put(trackKey, bytes);
                if (!token.isCancelled() && matches(latest, requestSerial, trackKey)) {
                    latest = new Snapshot(MusicArtworkContract.STATUS_READY,
                            requestSerial, trackKey, file);
                }
            }
        } catch (Exception error) {
            LOGGER.log(Level.WARNING, "Artwork request failed for current track", error);
            synchronized (this) {
                if (!token.isCancelled() && matches(latest, requestSerial, trackKey)) {
                    latest = new Snapshot(MusicArtworkContract.STATUS_FAILED,
                            requestSerial, trackKey, null);
                }
            }
        } finally {
            synchronized (this) {
                if (activeToken == token) {
                    activeToken = null;
                    activeFuture = null;
                }
            }
        }
    }

    private void cancelActiveLocked() {
        if (activeToken != null) {
            activeToken.cancel();
            activeToken = null;
        }
        if (activeFuture != null) {
            activeFuture.cancel(true);
            activeFuture = null;
        }
    }

    private static boolean matches(@NonNull Snapshot snapshot, long requestSerial,
                                   @NonNull String trackKey) {
        return snapshot.requestSerial == requestSerial && snapshot.trackKey.equals(trackKey);
    }
}

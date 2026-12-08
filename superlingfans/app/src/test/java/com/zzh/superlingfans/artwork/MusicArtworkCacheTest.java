package com.zzh.superlingfans.artwork;

import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.io.File;
import java.nio.file.Files;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;

public final class MusicArtworkCacheTest {
    @Rule
    public final TemporaryFolder temporaryFolder = new TemporaryFolder();

    @Test
    public void cacheHitReturnsStoredBytes() throws Exception {
        MusicArtworkCache cache = new MusicArtworkCache(temporaryFolder.newFolder("artwork"));
        byte[] expected = new byte[]{1, 2, 3, 4};

        cache.put("track-a", expected);
        File cached = cache.find("track-a");

        assertNotNull(cached);
        assertArrayEquals(expected, Files.readAllBytes(cached.toPath()));
    }

    @Test
    public void cacheKeepsAtMostEightEntries() throws Exception {
        MusicArtworkCache cache = new MusicArtworkCache(temporaryFolder.newFolder("artwork"));
        for (int index = 0; index < 10; index++) {
            cache.put("track-" + index, new byte[]{(byte) index});
            Thread.sleep(2);
        }

        assertEquals(8, cache.size());
        assertEquals(null, cache.find("track-0"));
        assertEquals(null, cache.find("track-1"));
        assertNotNull(cache.find("track-9"));
    }
}

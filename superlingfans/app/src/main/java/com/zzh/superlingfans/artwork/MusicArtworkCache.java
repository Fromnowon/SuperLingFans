package com.zzh.superlingfans.artwork;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.nio.file.AtomicMoveNotSupportedException;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.Comparator;

final class MusicArtworkCache {
    private static final int MAX_ENTRIES = 8;
    private final File directory;

    MusicArtworkCache(@NonNull File directory) {
        this.directory = directory;
    }

    @Nullable
    synchronized File find(@NonNull String trackKey) {
        File file = fileFor(trackKey);
        if (!file.isFile() || file.length() == 0) {
            return null;
        }
        // 最近读取也计入 LRU，失败不影响缓存命中。
        file.setLastModified(System.currentTimeMillis());
        return file;
    }

    @NonNull
    synchronized File put(@NonNull String trackKey, @NonNull byte[] bytes) throws IOException {
        if (bytes.length == 0) {
            throw new IOException("empty artwork");
        }
        ensureDirectory();
        File target = fileFor(trackKey);
        File temporary = new File(directory, target.getName() + ".tmp");
        try (FileOutputStream output = new FileOutputStream(temporary, false)) {
            output.write(bytes);
            output.flush();
            output.getFD().sync();
        }
        try {
            Files.move(temporary.toPath(), target.toPath(),
                    StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
        } catch (AtomicMoveNotSupportedException unsupported) {
            Files.move(temporary.toPath(), target.toPath(), StandardCopyOption.REPLACE_EXISTING);
        }
        target.setLastModified(System.currentTimeMillis());
        trim();
        return target;
    }

    synchronized int size() {
        File[] files = artworkFiles();
        return files == null ? 0 : files.length;
    }

    private void ensureDirectory() throws IOException {
        if (!directory.isDirectory() && !directory.mkdirs() && !directory.isDirectory()) {
            throw new IOException("cannot create artwork cache directory");
        }
    }

    private void trim() {
        File[] files = artworkFiles();
        if (files == null || files.length <= MAX_ENTRIES) {
            return;
        }
        Arrays.sort(files, Comparator.comparingLong(File::lastModified));
        for (int index = 0; index < files.length - MAX_ENTRIES; index++) {
            files[index].delete();
        }
    }

    @Nullable
    private File[] artworkFiles() {
        return directory.listFiles((dir, name) -> name.endsWith(".img"));
    }

    @NonNull
    private File fileFor(@NonNull String trackKey) {
        return new File(directory, sha256(trackKey) + ".img");
    }

    @NonNull
    private static String sha256(@NonNull String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(value.getBytes(java.nio.charset.StandardCharsets.UTF_8));
            StringBuilder result = new StringBuilder(hash.length * 2);
            for (byte item : hash) {
                result.append(String.format(java.util.Locale.US, "%02x", item & 0xff));
            }
            return result.toString();
        } catch (NoSuchAlgorithmException impossible) {
            throw new IllegalStateException("SHA-256 unavailable", impossible);
        }
    }
}

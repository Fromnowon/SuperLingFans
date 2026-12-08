package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbProcessEventStream;
import com.zzh.superlingfans.hook.ProcessRestartObserver;

import java.util.Collections;
import java.util.IdentityHashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;

/** Wakes a foreground lifecycle operation when every restarted process has a replacement PID. */
final class ProcessRestartEventObserver implements ProcessRestartObserver {
    private final Object lock = new Object();
    private final Set<RestartWatch> watches =
            Collections.newSetFromMap(new IdentityHashMap<>());
    private boolean listening;

    @Nullable
    @Override
    public Watch begin(@NonNull Map<String, Set<Integer>> oldPids) {
        synchronized (lock) {
            if (!listening || oldPids.isEmpty()) return null;
            RestartWatch watch = new RestartWatch(oldPids);
            if (watch.isEmpty()) return null;
            watches.add(watch);
            return watch;
        }
    }

    @Override
    public boolean awaitReplacement(@NonNull Watch watch, long timeoutMillis) {
        if (!(watch instanceof RestartWatch)) return false;
        RestartWatch restartWatch = (RestartWatch) watch;
        long deadlineNanos = System.nanoTime()
                + TimeUnit.MILLISECONDS.toNanos(Math.max(1L, timeoutMillis));
        synchronized (lock) {
            while (listening && watches.contains(restartWatch)
                    && !restartWatch.hasAllReplacements()) {
                long remainingNanos = deadlineNanos - System.nanoTime();
                if (remainingNanos <= 0L) break;
                long remainingMs = TimeUnit.NANOSECONDS.toMillis(remainingNanos);
                if (remainingMs <= 0L) remainingMs = 1L;
                try {
                    lock.wait(remainingMs);
                } catch (InterruptedException error) {
                    Thread.currentThread().interrupt();
                    return false;
                }
            }
            return restartWatch.hasAllReplacements();
        }
    }

    @Override
    public void close(@NonNull Watch watch) {
        if (!(watch instanceof RestartWatch)) return;
        synchronized (lock) {
            watches.remove((RestartWatch) watch);
            lock.notifyAll();
        }
    }

    void onEvent(@NonNull AdbProcessEventStream.Event event) {
        if (event.tag != AdbProcessEventStream.Tag.PROC_START) return;
        onProcessStarted(event.processName, event.pid);
    }

    void onProcessStarted(@NonNull String processName, int pid) {
        synchronized (lock) {
            if (!listening || pid <= 0) return;
            boolean changed = false;
            for (RestartWatch watch : watches) {
                changed |= watch.recordReplacement(processName, pid);
            }
            if (changed) lock.notifyAll();
        }
    }

    void onListeningChanged(boolean listening) {
        synchronized (lock) {
            this.listening = listening;
            if (!listening) lock.notifyAll();
        }
    }

    private static final class RestartWatch implements Watch {
        @NonNull private final Map<String, Set<Integer>> oldPids;
        @NonNull private final Map<String, Integer> replacements = new LinkedHashMap<>();

        RestartWatch(@NonNull Map<String, Set<Integer>> oldPids) {
            Map<String, Set<Integer>> copy = new LinkedHashMap<>();
            for (Map.Entry<String, Set<Integer>> entry : oldPids.entrySet()) {
                if (entry.getValue() == null || entry.getValue().isEmpty()) continue;
                copy.put(entry.getKey(), new LinkedHashSet<>(entry.getValue()));
            }
            this.oldPids = Collections.unmodifiableMap(copy);
        }

        boolean isEmpty() {
            return oldPids.isEmpty();
        }

        boolean recordReplacement(@NonNull String processName, int pid) {
            Set<Integer> previous = oldPids.get(processName);
            if (previous == null || previous.contains(pid)) return false;
            Integer current = replacements.put(processName, pid);
            return current == null || current != pid;
        }

        boolean hasAllReplacements() {
            return !oldPids.isEmpty() && replacements.keySet().containsAll(oldPids.keySet());
        }
    }
}

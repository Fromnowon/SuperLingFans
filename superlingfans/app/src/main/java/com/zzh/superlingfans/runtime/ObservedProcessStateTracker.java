package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbProcessEventStream;

import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executor;

/** Publishes process liveness for hook-side command routing without scheduling recovery. */
final class ObservedProcessStateTracker {
    interface Shell {
        boolean isConnected();

        @NonNull
        String execute(@NonNull String command);
    }

    private static final String PROP_PREFIX = "debug.lf.process.";

    private final Shell shell;
    private final Executor publishExecutor;
    private final Object stateLock = new Object();
    private final ConcurrentHashMap<String, Set<Integer>> pidsByProcess =
            new ConcurrentHashMap<>();

    ObservedProcessStateTracker(@NonNull Shell shell) {
        this(shell, Runnable::run);
    }

    ObservedProcessStateTracker(@NonNull Shell shell, @NonNull Executor publishExecutor) {
        this.shell = shell;
        this.publishExecutor = publishExecutor;
    }

    void updateObservedProcesses(@NonNull Set<String> processes, boolean initialize) {
        LinkedHashSet<String> normalized = new LinkedHashSet<>();
        for (String process : processes) {
            if (process != null && !process.trim().isEmpty()) {
                normalized.add(process.trim());
            }
        }
        synchronized (stateLock) {
            for (String existing : new LinkedHashSet<>(pidsByProcess.keySet())) {
                if (!normalized.contains(existing)) {
                    pidsByProcess.remove(existing);
                    schedulePublish(existing, Collections.emptySet());
                }
            }
            for (String process : normalized) {
                pidsByProcess.computeIfAbsent(process, ignored -> ConcurrentHashMap.newKeySet());
            }
        }
        if (!initialize || !shell.isConnected()) return;
        for (String process : normalized) {
            Set<Integer> current = parsePids(shell.execute("pidof " + shellArg(process)
                    + " 2>/dev/null"));
            Set<Integer> snapshot;
            synchronized (stateLock) {
                if (!pidsByProcess.containsKey(process)) continue;
                Set<Integer> live = ConcurrentHashMap.newKeySet();
                live.addAll(current);
                pidsByProcess.put(process, live);
                snapshot = new TreeSet<>(live);
            }
            schedulePublish(process, snapshot);
        }
    }

    void initializeCurrentIfConnected() {
        if (!shell.isConnected()) return;
        updateObservedProcesses(new LinkedHashSet<>(pidsByProcess.keySet()), true);
    }

    boolean onEvent(@NonNull AdbProcessEventStream.Event event) {
        return onProcessEvent(event.processName, event.pid,
                event.tag == AdbProcessEventStream.Tag.PROC_START);
    }

    boolean onProcessEvent(@NonNull String processName, int pid, boolean started) {
        Set<Integer> snapshot;
        synchronized (stateLock) {
            Set<Integer> pids = pidsByProcess.get(processName);
            if (pids == null) return false;
            if (started) {
                pids.add(pid);
            } else {
                pids.remove(pid);
            }
            snapshot = new TreeSet<>(pids);
        }
        schedulePublish(processName, snapshot);
        return true;
    }

    @NonNull
    Set<Integer> pids(@NonNull String process) {
        synchronized (stateLock) {
            Set<Integer> pids = pidsByProcess.get(process);
            return pids == null ? Collections.emptySet() : new TreeSet<>(pids);
        }
    }

    private void schedulePublish(@NonNull String process, @NonNull Set<Integer> pids) {
        Set<Integer> immutableCopy = new TreeSet<>(pids);
        publishExecutor.execute(() -> publish(process, immutableCopy));
    }

    private void publish(@NonNull String process, @NonNull Set<Integer> pids) {
        String running = pids.isEmpty() ? "0" : "1";
        String joined = joinPids(pids);
        shell.execute("setprop " + shellArg(prop(process, "running")) + " "
                + shellArg(running) + "; setprop " + shellArg(prop(process, "pids")) + " "
                + shellArg(joined));
    }

    @NonNull
    private static Set<Integer> parsePids(@NonNull String output) {
        TreeSet<Integer> pids = new TreeSet<>();
        for (String token : output.trim().split("\\s+")) {
            if (token.isEmpty()) continue;
            try {
                int pid = Integer.parseInt(token);
                if (pid > 0) pids.add(pid);
            } catch (NumberFormatException ignored) {
                return Collections.emptySet();
            }
        }
        return pids;
    }

    @NonNull
    private static String joinPids(@NonNull Set<Integer> pids) {
        StringBuilder joined = new StringBuilder();
        for (Integer pid : new TreeSet<>(pids)) {
            if (joined.length() > 0) joined.append(' ');
            joined.append(pid);
        }
        return joined.toString();
    }

    @NonNull
    private static String prop(@NonNull String process, @NonNull String suffix) {
        return PROP_PREFIX + process.replaceAll("[^A-Za-z0-9]", "_") + "." + suffix;
    }

    @NonNull
    private static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }
}

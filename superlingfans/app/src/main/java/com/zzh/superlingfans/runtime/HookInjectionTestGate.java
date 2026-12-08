package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

/** 仅在当前应用进程内暂停自动 Hook 注入与守护恢复。 */
public final class HookInjectionTestGate {
    public static final String METHOD_SET_PAUSED = "setHookInjectionTestPause";
    public static final String METHOD_GET_PAUSED = "getHookInjectionTestPause";

    public static final class Snapshot {
        public final boolean paused;
        @NonNull
        public final String processStartId;
        public final long processStartedAtMillis;
        public final long changedAtMillis;
        public final boolean automaticWorkQuiescent;

        private Snapshot(boolean paused, @NonNull String processStartId,
                         long processStartedAtMillis, long changedAtMillis,
                         boolean automaticWorkQuiescent) {
            this.paused = paused;
            this.processStartId = processStartId;
            this.processStartedAtMillis = processStartedAtMillis;
            this.changedAtMillis = changedAtMillis;
            this.automaticWorkQuiescent = automaticWorkQuiescent;
        }
    }

    @NonNull
    private final String processStartId;
    private final long processStartedAtMillis;
    private boolean paused;
    private long changedAtMillis;
    private boolean automaticWorkQuiescent = true;

    public HookInjectionTestGate(@NonNull String processStartId, long processStartedAtMillis) {
        this.processStartId = processStartId;
        this.processStartedAtMillis = processStartedAtMillis;
        changedAtMillis = processStartedAtMillis;
    }

    @NonNull
    public synchronized Snapshot setPaused(boolean paused, long changedAtMillis) {
        if (this.paused != paused) {
            this.paused = paused;
            this.changedAtMillis = changedAtMillis;
            automaticWorkQuiescent = !paused;
        }
        return snapshotLocked();
    }

    @NonNull
    public synchronized Snapshot markAutomaticWorkQuiescent(long changedAtMillis) {
        if (paused && !automaticWorkQuiescent) {
            automaticWorkQuiescent = true;
            this.changedAtMillis = changedAtMillis;
        }
        return snapshotLocked();
    }

    public synchronized boolean isPaused() {
        return paused;
    }

    @NonNull
    public synchronized Snapshot snapshot() {
        return snapshotLocked();
    }

    @NonNull
    private Snapshot snapshotLocked() {
        return new Snapshot(paused, processStartId, processStartedAtMillis, changedAtMillis,
                automaticWorkQuiescent);
    }
}

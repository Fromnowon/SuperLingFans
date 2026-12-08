package com.zzh.superlingfans.startup;

import androidx.annotation.NonNull;

/** 将密集请求合并为当前轮；只有主动请求可追加最多一轮补偿巡检。 */
public final class GuardianRunCoalescer {
    public enum RequestKind { ACTIVE, PASSIVE }
    public static final long NO_TOKEN = -1L;

    private long latestToken;
    private boolean active;
    private boolean rerunRequested;

    public synchronized long request(@NonNull RequestKind kind) {
        if (active) {
            if (kind == RequestKind.ACTIVE) rerunRequested = true;
            return NO_TOKEN;
        }
        active = true;
        return ++latestToken;
    }

    public synchronized long request() {
        return request(RequestKind.ACTIVE);
    }

    public synchronized long finish(long token) {
        if (!active || token != latestToken) {
            return NO_TOKEN;
        }
        if (rerunRequested) {
            rerunRequested = false;
            return ++latestToken;
        }
        active = false;
        return NO_TOKEN;
    }

    public synchronized boolean isActive(long token) {
        return active && token == latestToken;
    }

    public synchronized void cancel() {
        active = false;
        rerunRequested = false;
        latestToken++;
    }
}

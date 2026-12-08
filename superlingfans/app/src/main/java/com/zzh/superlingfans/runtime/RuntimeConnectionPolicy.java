package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

/** Pure decisions for reconnecting the vehicle session and refreshing the injector. */
final class RuntimeConnectionPolicy {
    private RuntimeConnectionPolicy() {}

    static boolean shouldConnectEmptyCatalog(boolean privilegedSessionReady,
                                             @NonNull String connectionState) {
        return !privilegedSessionReady || !"connected".equals(connectionState);
    }

    static boolean shouldAutoRefreshInjector(boolean privilegedSessionReady,
                                             @NonNull String connectionState,
                                             boolean injectorReady) {
        return !injectorReady && privilegedSessionReady
                && "connected".equals(connectionState);
    }
}

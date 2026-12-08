package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

/** Thread-visible mutable runtime values shared by HookEngine coordinators. */
final class HookEngineRuntimeState {
    @NonNull private volatile VehicleProfileResolver.Profile profile;
    @NonNull private volatile String injectorExecutable = "";
    @NonNull private volatile String confirmedBootId = "";

    HookEngineRuntimeState(@NonNull VehicleProfileResolver.Profile profile) {
        this.profile = profile;
    }

    @NonNull
    VehicleProfileResolver.Profile profile() {
        return profile;
    }

    void setProfile(@NonNull VehicleProfileResolver.Profile profile) {
        this.profile = profile;
    }

    @NonNull
    String injectorExecutable() {
        return injectorExecutable;
    }

    void setInjectorExecutable(@NonNull String injectorExecutable) {
        this.injectorExecutable = injectorExecutable;
    }

    @NonNull
    String confirmedBootId() {
        return confirmedBootId;
    }

    void setConfirmedBootId(@NonNull String confirmedBootId) {
        this.confirmedBootId = confirmedBootId;
    }
}

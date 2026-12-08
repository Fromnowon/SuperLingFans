package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.List;

/** Immutable result of inspecting one Hook plan against the live target process. */
final class HookPlanInspection {
    final List<Integer> targetPids;
    final int remotePid;
    @NonNull final String remoteState;
    @NonNull final String remoteVersion;
    final boolean hotDisableEnabled;
    final boolean configurationMatches;
    final boolean liveRuntimePresent;
    final boolean runtimeContractMatches;
    /** 版本串不同但配置、方法与目标覆盖一致，可按声明复用现有中立运行时。 */
    final boolean runtimeCompatible;
    final boolean remoteProtocolComplete;
    final boolean active;
    @NonNull final HookProcessIdentityPolicy.Action identityAction;
    @NonNull final String reason;

    HookPlanInspection(@NonNull List<Integer> targetPids,
                       int remotePid,
                       @NonNull String remoteState,
                       @NonNull String remoteVersion,
                       boolean hotDisableEnabled,
                       boolean configurationMatches,
                       boolean liveRuntimePresent,
                       boolean runtimeContractMatches,
                       boolean runtimeCompatible,
                       boolean remoteProtocolComplete,
                       boolean active,
                       @NonNull HookProcessIdentityPolicy.Action identityAction,
                       @NonNull String reason) {
        this.targetPids = targetPids;
        this.remotePid = remotePid;
        this.remoteState = remoteState;
        this.remoteVersion = remoteVersion;
        this.hotDisableEnabled = hotDisableEnabled;
        this.configurationMatches = configurationMatches;
        this.liveRuntimePresent = liveRuntimePresent;
        this.runtimeContractMatches = runtimeContractMatches;
        this.runtimeCompatible = runtimeCompatible;
        this.remoteProtocolComplete = remoteProtocolComplete;
        this.active = active;
        this.identityAction = identityAction;
        this.reason = reason;
    }

    boolean hasTarget() {
        return !targetPids.isEmpty();
    }

    boolean hasLiveVersionConflict(@NonNull String expectedProtocolVersion) {
        return !runtimeCompatible
                && remotePid > 0
                && targetPids.contains(remotePid)
                && !remoteVersion.isEmpty()
                && !expectedProtocolVersion.isEmpty()
                && !expectedProtocolVersion.equals(remoteVersion);
    }

    boolean hasLiveRuntimeMismatch() {
        return liveRuntimePresent && !runtimeContractMatches && !runtimeCompatible;
    }
}

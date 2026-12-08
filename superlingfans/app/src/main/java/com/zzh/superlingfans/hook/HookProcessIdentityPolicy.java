package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.List;

/** 将持久化身份和本轮只读结果收敛为唯一注入判定。 */
final class HookProcessIdentityPolicy {
    enum Action {
        REUSE,
        INJECT_NEW_INSTANCE,
        REAPPLY_REQUIRED,
        VERIFICATION_FAILED
    }

    private HookProcessIdentityPolicy() {
    }

    @NonNull
    static Action resolve(boolean readSuccess,
                          boolean storedValuePresent,
                          @Nullable List<HookProcessIdentity> stored,
                          @NonNull List<HookProcessIdentity> current,
                          boolean remoteProtocolComplete,
                          boolean nextInstanceAuthorized,
                          boolean injectionUnverified) {
        return resolve(readSuccess, storedValuePresent, stored, current, remoteProtocolComplete,
                nextInstanceAuthorized, injectionUnverified, false);
    }

    @NonNull
    static Action resolve(boolean readSuccess,
                          boolean storedValuePresent,
                          @Nullable List<HookProcessIdentity> stored,
                          @NonNull List<HookProcessIdentity> current,
                          boolean remoteProtocolComplete,
                          boolean nextInstanceAuthorized,
                          boolean injectionUnverified,
                          boolean compatibleSharedRuntime) {
        if (injectionUnverified || !readSuccess || (storedValuePresent && stored == null)) {
            return Action.VERIFICATION_FAILED;
        }
        if (compatibleSharedRuntime && remoteProtocolComplete) {
            // 桌面等既有运行时会话可能使用旧版本标识；同脚本且配置/方法/目标均匹配时，
            // 独立版按 plan 避让，不因本地身份不同而再次注入。
            return Action.REUSE;
        }
        if (stored != null) {
            return HookProcessIdentity.sameSet(stored, current)
                    ? Action.REUSE : Action.INJECT_NEW_INSTANCE;
        }
        if (remoteProtocolComplete) {
            // 远端 marker 的 state/version/pid/profile/mode 已全部匹配当前目录契约且目标
            // 进程存活，说明插件已按当前目录完整生效。本地没有身份存储只可能是记录缺失，
            // 或该功能由共享注入提供（如悬浮画中画复用桌面写入的 system_server
            // 权限脚本）。此时直接复用现有运行时，禁止误报“旧版本仍在运行”。
            return Action.REUSE;
        }
        return nextInstanceAuthorized
                ? Action.INJECT_NEW_INSTANCE : Action.REAPPLY_REQUIRED;
    }

}

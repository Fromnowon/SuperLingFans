package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.List;

/** 用户可见插件的领域差异；远端推送和注入仍由统一执行器完成。 */
public interface HookFeatureBehavior {
    enum RuntimeSupport { SUPPORTED, UNSUPPORTED, CONNECTION_UNAVAILABLE }

    boolean accepts(@Nullable String value);
    /** 在保存和下发前生成稳定的持久化值。 */
    @NonNull
    default String normalize(@NonNull String value) {
        return value.trim();
    }
    boolean desiredEnabled(@NonNull String value);
    default boolean requiresReconciliation(@NonNull String value) {
        return desiredEnabled(value) || restoreAvailable();
    }
    RuntimeSupport checkRuntimeSupport(@NonNull HookRuntimeTransport transport);
    @NonNull PreparedHookRequest prepare(@NonNull String value,
                                         @NonNull HookRuntimeTransport transport);
    @NonNull HookFeatureReadback readActual(@NonNull HookRuntimeTransport transport);
    default boolean shouldYieldToDesktop(@NonNull HookRuntimeTransport transport) {
        return false;
    }
    boolean actualMatches(@NonNull String value, @NonNull HookFeatureReadback actual);
    default boolean storedConfigurationMatches(@NonNull String value,
                                               @NonNull HookFeatureReadback actual) {
        return actualMatches(value, actual);
    }
    boolean restoreAvailable();
    void commitSuccess(@NonNull String value);

    /** 返回当前设备真实可用的目录选项；返回 null 表示尚未完成运行时读取。 */
    @Nullable
    default List<HookCatalog.Option> resolveOptions(
            @NonNull List<HookCatalog.Option> declaredOptions,
            @NonNull HookRuntimeTransport transport) {
        return declaredOptions;
    }
}

package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.LinkedHashMap;
import java.util.Map;

/** Pure decisions for feature value changes and lifecycle refresh. */
final class HookFeatureMutationPolicy {
    private static final String TOPBAR_CONFIG_FEATURE_ID = "systemui_topbar_config_hook";

    private HookFeatureMutationPolicy() {
    }

    static boolean shouldAuthorizeValueTransition(boolean wasDesiredEnabled,
                                                  boolean willBeDesiredEnabled) {
        return !wasDesiredEnabled && willBeDesiredEnabled;
    }

    static boolean isLifecycleDisableValue(@NonNull String value, boolean configurable) {
        return HookLifecycleActionCoordinator.isLifecycleDisableValue(value, configurable);
    }

    @Nullable
    static String resolveInitialEnableValue(@NonNull String featureId,
                                            @Nullable String selected,
                                            @Nullable String initialValue) {
        return (TOPBAR_CONFIG_FEATURE_ID.equals(featureId)
                || "dji_dvr_usb_quota_hook".equals(featureId)
                || "sr_zoom_hook".equals(featureId)) && "off".equals(selected)
                && initialValue != null ? initialValue : selected;
    }

    static boolean lifecycleRefreshesAllFixedTargets(@NonNull HookCatalog.Variant variant) {
        HookCatalog.LifecycleScope scope = variant.lifecycleScope();
        if (scope == HookCatalog.LifecycleScope.BLUETOOTH_STACK_RESTART) return true;
        if (scope != HookCatalog.LifecycleScope.PROCESS_RESTART) return false;
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.dynamicTargetProperty != null || plan.targetProcesses.length == 0) {
                return false;
            }
        }
        return true;
    }

    @NonNull
    static String hotEnableCommand(@NonNull HookCatalog.Variant variant) {
        Map<String, String> properties = new LinkedHashMap<>();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.hasHotDisable()) properties.put(plan.enabledProp, plan.enabledValue);
        }
        StringBuilder command = new StringBuilder();
        for (Map.Entry<String, String> property : properties.entrySet()) {
            command.append("setprop ")
                    .append(HookSystemPropertyStore.shellArg(property.getKey())).append(' ')
                    .append(HookSystemPropertyStore.shellArg(property.getValue())).append("; ");
        }
        return command.toString();
    }
}

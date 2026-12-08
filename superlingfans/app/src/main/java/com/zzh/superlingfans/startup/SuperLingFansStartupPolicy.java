package com.zzh.superlingfans.startup;

/** 纯动作筛选，Direct Boot 阶段只允许进入设备保护的保活路径。 */
public final class SuperLingFansStartupPolicy {
    public static final String ACTION_LOCKED_BOOT_COMPLETED =
            "android.intent.action.LOCKED_BOOT_COMPLETED";
    public static final String ACTION_BOOT_COMPLETED = "android.intent.action.BOOT_COMPLETED";
    public static final String ACTION_USER_UNLOCKED = "android.intent.action.USER_UNLOCKED";
    public static final String ACTION_QUICKBOOT_POWERON =
            "android.intent.action.QUICKBOOT_POWERON";
    public static final String ACTION_REBOOT = "android.intent.action.REBOOT";
    public static final String ACTION_BOOT_HU = "android.intent.action.ACTION_BOOT_HU";
    public static final String ACTION_BOOT_IPO = "android.intent.action.ACTION_BOOT_IPO";
    public static final String ACTION_PREBOOT_IPO = "android.intent.action.ACTION_PREBOOT_IPO";
    public static final String ACTION_MY_PACKAGE_REPLACED =
            "android.intent.action.MY_PACKAGE_REPLACED";
    public static final String ACTION_SHUTDOWN = "android.intent.action.SHUTDOWN";
    public static final String ACTION_SHUTDOWN_HU = "android.intent.action.ACTION_SHUTDOWN_HU";
    public static final String ACTION_SHUTDOWN_IPO = "android.intent.action.ACTION_SHUTDOWN_IPO";

    public enum Dispatch {
        IGNORE,
        WAIT_FOR_USER_UNLOCK,
        START_GUARDIAN,
        RECORD_EXPECTED_SHUTDOWN
    }

    private SuperLingFansStartupPolicy() {
    }

    public static Dispatch resolve(String action, boolean userUnlocked) {
        if (action == null || action.isEmpty()) {
            return Dispatch.IGNORE;
        }
        if (ACTION_LOCKED_BOOT_COMPLETED.equals(action)) {
            return Dispatch.START_GUARDIAN;
        }
        if (isShutdownAction(action)) {
            return Dispatch.RECORD_EXPECTED_SHUTDOWN;
        }
        if (isStartAction(action)) {
            return userUnlocked ? Dispatch.START_GUARDIAN : Dispatch.WAIT_FOR_USER_UNLOCK;
        }
        return Dispatch.IGNORE;
    }

    private static boolean isStartAction(String action) {
        return ACTION_BOOT_COMPLETED.equals(action)
                || ACTION_USER_UNLOCKED.equals(action)
                || ACTION_QUICKBOOT_POWERON.equals(action)
                || ACTION_REBOOT.equals(action)
                || ACTION_BOOT_HU.equals(action)
                || ACTION_BOOT_IPO.equals(action)
                || ACTION_PREBOOT_IPO.equals(action)
                || ACTION_MY_PACKAGE_REPLACED.equals(action);
    }

    private static boolean isShutdownAction(String action) {
        return ACTION_SHUTDOWN.equals(action)
                || ACTION_SHUTDOWN_HU.equals(action)
                || ACTION_SHUTDOWN_IPO.equals(action);
    }
}

package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

/** 蓝牙 BLE 修复的声明式栈切换与原车蓝牙恢复。 */
final class BluetoothBleStackTransitionCoordinator {
    static final String HUAQIN_KEY = "bluetooth_ble_repair_huaqin";
    static final String F510S_KEY = "bluetooth_ble_repair_f510s";

    private static final String STATE_PROP = "debug.lf.bluetooth_ble_repair_state";
    private static final String PID_PROP = "debug.lf.bluetooth_ble_repair_pid";
    private static final String VERSION_PROP = "debug.lf.bluetooth_ble_repair_version";
    private static final String PROFILE_PROP = "debug.lf.bluetooth_ble_repair_profile";
    private static final String ENABLED_PROP = "debug.lf.bluetooth_ble_repair_enabled";
    private static final String TRIGGER_PROP = "debug.lf.bluetooth_ble_repair_trigger";
    private static final String HUAQIN_GOC_STATE_PROP =
            "debug.lf.bluetooth_ble_repair_gocsdk_state";
    private static final String HUAQIN_GOC_PID_PROP =
            "debug.lf.bluetooth_ble_repair_gocsdk_pid";
    private static final String HUAQIN_GOC_VERSION_PROP =
            "debug.lf.bluetooth_ble_repair_gocsdk_version";
    private static final String HUAQIN_GOC_PROFILE_PROP =
            "debug.lf.bluetooth_ble_repair_gocsdk_profile";
    private static final String GOC_SERVICE = "gocsdk_bluetooth";
    private static final String HUAQIN_GOC_SERVICE = "gocsdk";
    private static final String HAL_SERVICE = "bluetooth-1-0";
    private static final String HUAQIN_HAL_SERVICE = "vendor.bluetooth-1-0-qti";
    private static final String BLUETOOTH_PROCESS = "com.android.bluetooth";
    private static final String COMMAND_OK = "LF_BLE_TRANSITION_OK";
    private static final String PID_END = "LF_BLE_TRANSITION_PID_END";
    private static final int POLL_ATTEMPTS = 40;
    private static final long POLL_DELAY_MS = 250L;

    interface CommandRunner {
        @NonNull String shell(@NonNull String command);
    }

    interface PollWaiter {
        void waitForNextPoll(long millis) throws InterruptedException;
    }

    static final class Result {
        final boolean success;
        final boolean waitingForTarget;
        @NonNull final String message;

        private Result(boolean success, boolean waitingForTarget, @NonNull String message) {
            this.success = success;
            this.waitingForTarget = waitingForTarget;
            this.message = message;
        }

        @NonNull static Result success(@NonNull String message) {
            return new Result(true, false, message);
        }

        @NonNull static Result waiting(@NonNull String message) {
            return new Result(true, true, message);
        }

        @NonNull static Result failure(@NonNull String message) {
            return new Result(false, false, message);
        }
    }

    private final CommandRunner commandRunner;
    private final PollWaiter pollWaiter;

    BluetoothBleStackTransitionCoordinator(@NonNull HookRuntimeTransport transport) {
        this(transport::shell, Thread::sleep);
    }

    BluetoothBleStackTransitionCoordinator(@NonNull CommandRunner commandRunner,
                                           @NonNull PollWaiter pollWaiter) {
        this.commandRunner = commandRunner;
        this.pollWaiter = pollWaiter;
    }

    @NonNull
    Result prepareForApply(@NonNull HookCatalog.HookPlan plan,
                           @NonNull String runtimeVersion) {
        if (!plan.hasRuntimeTransition()) return Result.success("");
        if (HUAQIN_KEY.equals(plan.runtimeTransitionKey)) {
            int currentPid = queryUniquePid(BLUETOOTH_PROCESS);
            boolean currentRuntime = currentPid > 0
                    && "ready".equals(property(STATE_PROP))
                    && Integer.toString(currentPid).equals(property(PID_PROP))
                    && runtimeVersion.equals(property(VERSION_PROP))
                    && plan.expectedProfile != null
                    && plan.expectedProfile.equals(property(PROFILE_PROP));
            if (currentRuntime || property(VERSION_PROP).isEmpty()) return Result.success("");
            return restartHuaqinForReapply(false);
        }
        if (!F510S_KEY.equals(plan.runtimeTransitionKey)) {
            return Result.failure("功能目录中的蓝牙运行模式无效");
        }
        String gocState = serviceState(GOC_SERVICE);
        if (gocState.isEmpty()) return Result.failure("无法确认原车蓝牙服务状态");
        if ("running".equals(gocState)) {
            return setProperty(TRIGGER_PROP, "0")
                    ? Result.success("") : Result.failure("无法准备蓝牙运行模式");
        }
        int currentPid = queryUniquePid(BLUETOOTH_PROCESS);
        boolean validRawRuntime = "stopped".equals(gocState)
                && currentPid > 0
                && "ready".equals(property(STATE_PROP))
                && Integer.toString(currentPid).equals(property(PID_PROP))
                && runtimeVersion.equals(property(VERSION_PROP))
                && plan.expectedProfile != null
                && plan.expectedProfile.equals(property(PROFILE_PROP));
        if (validRawRuntime) return Result.success("");

        Result restored = restoreF510s();
        return restored.success
                ? Result.waiting("原车蓝牙已恢复，等待重新应用") : restored;
    }

    @NonNull
    Result activate(@NonNull HookCatalog.HookPlan plan,
                    @NonNull String runtimeVersion,
                    int expectedPid) {
        if (!plan.hasRuntimeTransition() || expectedPid <= 0) {
            return Result.failure("蓝牙运行模式参数无效");
        }
        if (HUAQIN_KEY.equals(plan.runtimeTransitionKey)) {
            return runtimeMatches(plan, runtimeVersion, expectedPid, "ready")
                    ? Result.success("蓝牙 BLE 修复已就绪")
                    : Result.failure("蓝牙 BLE 修复状态未确认");
        }
        if (!F510S_KEY.equals(plan.runtimeTransitionKey)) {
            return Result.failure("功能目录中的蓝牙运行模式无效");
        }
        if (!runtimeMatches(plan, runtimeVersion, expectedPid, "waiting")) {
            return failAndRestore("蓝牙等待状态未确认");
        }
        if (!runMarked("stop " + GOC_SERVICE) || !"stopped".equals(serviceState(GOC_SERVICE))) {
            return failAndRestore("原车蓝牙未能暂停");
        }
        if (!runMarked("stop " + HAL_SERVICE)
                || !runMarked("start " + HAL_SERVICE)
                || !"running".equals(serviceState(HAL_SERVICE))) {
            return failAndRestore("蓝牙服务未能切换运行模式");
        }
        if (queryUniquePid(BLUETOOTH_PROCESS) != expectedPid) {
            return failAndRestore("蓝牙服务在切换时发生变化");
        }
        if (!setProperty(TRIGGER_PROP, "1")) {
            return failAndRestore("蓝牙运行模式未能启动");
        }
        for (int attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
            String state = property(STATE_PROP);
            if ("fatal".equals(state)) return failAndRestore("蓝牙运行模式初始化失败");
            if (runtimeMatches(plan, runtimeVersion, expectedPid, "ready")) {
                return Result.success("蓝牙 BLE 修复已就绪");
            }
            if (!waitForPoll()) return failAndRestore("蓝牙运行模式切换被中断");
        }
        return failAndRestore("蓝牙运行模式启动超时");
    }

    @NonNull
    Result restore(@NonNull HookCatalog.HookPlan plan) {
        if (F510S_KEY.equals(plan.runtimeTransitionKey)) return restoreF510s();
        if (HUAQIN_KEY.equals(plan.runtimeTransitionKey)) return restoreHuaqin();
        return Result.failure("功能目录中的蓝牙运行模式无效");
    }

    @NonNull
    Result restartForReapply(@NonNull HookCatalog.HookPlan plan) {
        return restartForReapply(plan, false);
    }

    @NonNull
    Result restartForReapply(@NonNull HookCatalog.HookPlan plan,
                             boolean hotDisableAlreadySet) {
        if (HUAQIN_KEY.equals(plan.runtimeTransitionKey)) {
            return restartHuaqinForReapply(hotDisableAlreadySet);
        }
        if (F510S_KEY.equals(plan.runtimeTransitionKey)) return restoreF510s();
        return Result.failure("功能目录中的蓝牙运行模式无效");
    }

    @NonNull
    private Result failAndRestore(@NonNull String failure) {
        Result restored = restoreF510s();
        return restored.success
                ? Result.failure(failure + "，已恢复原车蓝牙")
                : Result.failure(failure + "，且原车蓝牙恢复未确认");
    }

    @NonNull
    private Result restoreF510s() {
        int oldPid = queryUniquePid(BLUETOOTH_PROCESS);
        if (!setProperty(TRIGGER_PROP, "0") || !setProperty(ENABLED_PROP, "0")) {
            return Result.failure("无法清除蓝牙切换状态");
        }
        if (!runMarked("start " + GOC_SERVICE)
                || !runMarked("stop " + HAL_SERVICE)
                || !runMarked("start " + HAL_SERVICE)) {
            return Result.failure("原车蓝牙服务恢复命令未完成");
        }
        if (oldPid > 0 && !runMarked("kill -TERM " + oldPid)) {
            return Result.failure("蓝牙服务未能重新启动");
        }
        if (!runMarked("svc bluetooth enable")) {
            return Result.failure("蓝牙未能重新开启");
        }
        for (int attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
            int currentPid = queryUniquePid(BLUETOOTH_PROCESS);
            if ("running".equals(serviceState(GOC_SERVICE))
                    && "running".equals(serviceState(HAL_SERVICE))
                    && "1".equals(bluetoothEnabled())
                    && currentPid > 0 && (oldPid <= 0 || currentPid != oldPid)) {
                return Result.success("原车蓝牙已恢复");
            }
            if (!waitForPoll()) return Result.failure("恢复原车蓝牙时被中断");
        }
        return Result.failure("原车蓝牙恢复状态未确认");
    }

    @NonNull
    private Result restoreHuaqin() {
        int oldPid = queryUniquePid(BLUETOOTH_PROCESS);
        if (!setProperty(ENABLED_PROP, "0")) {
            return Result.failure("无法关闭蓝牙 BLE 修复");
        }
        if (!runMarked("svc bluetooth disable")) {
            return failHuaqinAndRecover("原车蓝牙未能关闭");
        }
        if (!runMarked("stop " + HUAQIN_GOC_SERVICE)) {
            return failHuaqinAndRecover("原车蓝牙服务未能停止");
        }
        if (!runMarked("stop " + HUAQIN_HAL_SERVICE)
                || !runMarked("start " + HUAQIN_HAL_SERVICE)) {
            return failHuaqinAndRecover("蓝牙底层服务未能重新启动");
        }
        if (!runMarked("svc bluetooth enable")) {
            return failHuaqinAndRecover("蓝牙未能重新开启");
        }
        if (!runMarked("start " + HUAQIN_GOC_SERVICE)) {
            return failHuaqinAndRecover("原车蓝牙服务未能重新启动");
        }
        for (int attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
            int currentPid = queryUniquePid(BLUETOOTH_PROCESS);
            if ("running".equals(serviceState(HUAQIN_GOC_SERVICE))
                    && "running".equals(serviceState(HUAQIN_HAL_SERVICE))
                    && "1".equals(bluetoothEnabled()) && currentPid > 0
                    && (oldPid <= 0 || currentPid != oldPid)) {
                if (!clearHuaqinRuntimeProperties()) {
                    return Result.failure("蓝牙运行状态未能清理");
                }
                return Result.success("原车蓝牙已恢复");
            }
            if (!waitForPoll()) return Result.failure("恢复原车蓝牙时被中断");
        }
        return Result.failure("原车蓝牙恢复状态未确认");
    }

    @NonNull
    private Result restartHuaqinForReapply(boolean hotDisableAlreadySet) {
        int oldPid = queryUniquePid(BLUETOOTH_PROCESS);
        if (oldPid <= 0) {
            return Result.failure("无法确认蓝牙服务状态，未执行重新应用");
        }
        if (!hotDisableAlreadySet && !setProperty(ENABLED_PROP, "0")) {
            return Result.failure("无法准备蓝牙 BLE 修复重新应用");
        }
        if (!runMarked("stop " + HUAQIN_GOC_SERVICE)) {
            return Result.failure("原车蓝牙服务未能暂停");
        }
        if (!runMarked("kill -TERM " + oldPid)) {
            runMarked("start " + HUAQIN_GOC_SERVICE);
            return Result.failure("蓝牙服务未能重新启动");
        }
        for (int attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
            int currentPid = queryUniquePid(BLUETOOTH_PROCESS);
            if (currentPid > 0 && currentPid != oldPid) {
                if (!runMarked("start " + HUAQIN_GOC_SERVICE)) {
                    return Result.failure("原车蓝牙服务未能重新启动");
                }
                for (int serviceAttempt = 0;
                     serviceAttempt < POLL_ATTEMPTS; serviceAttempt++) {
                    if ("running".equals(serviceState(HUAQIN_GOC_SERVICE))) {
                        if (!hotDisableAlreadySet && !clearHuaqinRuntimeProperties()) {
                            return Result.failure("蓝牙运行状态未能清理");
                        }
                        return Result.success("蓝牙服务已重启");
                    }
                    if (!waitForPoll()) {
                        return Result.failure("重新应用蓝牙 BLE 修复时被中断");
                    }
                }
                return Result.failure("原车蓝牙服务启动状态未确认");
            }
            if (!waitForPoll()) {
                runMarked("start " + HUAQIN_GOC_SERVICE);
                return Result.failure("重新应用蓝牙 BLE 修复时被中断");
            }
        }
        runMarked("start " + HUAQIN_GOC_SERVICE);
        return Result.failure("蓝牙服务重启状态未确认");
    }

    @NonNull
    private Result failHuaqinAndRecover(@NonNull String failure) {
        boolean commandsCompleted = true;
        commandsCompleted &= runMarked("start " + HUAQIN_HAL_SERVICE);
        commandsCompleted &= runMarked("svc bluetooth enable");
        commandsCompleted &= runMarked("start " + HUAQIN_GOC_SERVICE);
        if (commandsCompleted) {
            for (int attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
                if ("running".equals(serviceState(HUAQIN_GOC_SERVICE))
                        && "running".equals(serviceState(HUAQIN_HAL_SERVICE))
                        && "1".equals(bluetoothEnabled())
                        && queryUniquePid(BLUETOOTH_PROCESS) > 0) {
                    clearHuaqinRuntimeProperties();
                    return Result.failure(failure + "，已恢复原车蓝牙");
                }
                if (!waitForPoll()) break;
            }
        }
        return Result.failure(failure + "，且原车蓝牙恢复未确认");
    }

    private boolean clearHuaqinRuntimeProperties() {
        boolean cleared = true;
        cleared &= setProperty(STATE_PROP, "");
        cleared &= setProperty(PID_PROP, "");
        cleared &= setProperty(VERSION_PROP, "");
        cleared &= setProperty(PROFILE_PROP, "");
        cleared &= setProperty(HUAQIN_GOC_STATE_PROP, "");
        cleared &= setProperty(HUAQIN_GOC_PID_PROP, "");
        cleared &= setProperty(HUAQIN_GOC_VERSION_PROP, "");
        cleared &= setProperty(HUAQIN_GOC_PROFILE_PROP, "");
        return cleared;
    }

    private boolean runtimeMatches(@NonNull HookCatalog.HookPlan plan,
                                   @NonNull String runtimeVersion,
                                   int expectedPid,
                                   @NonNull String expectedState) {
        return queryUniquePid(BLUETOOTH_PROCESS) == expectedPid
                && expectedState.equals(property(STATE_PROP))
                && Integer.toString(expectedPid).equals(property(PID_PROP))
                && runtimeVersion.equals(property(VERSION_PROP))
                && plan.expectedProfile != null
                && plan.expectedProfile.equals(property(PROFILE_PROP));
    }

    private boolean setProperty(@NonNull String name, @NonNull String value) {
        String output = commandRunner.shell("setprop " + name + " '" + value
                + "'; echo " + COMMAND_OK + "$(getprop " + name + ")");
        if (output.startsWith("ADB_")) return false;
        String expected = COMMAND_OK + value;
        for (String line : output.replace("\r", "").split("\n")) {
            if (expected.equals(line)) return true;
        }
        return false;
    }

    private boolean runMarked(@NonNull String command) {
        return commandRunner.shell(command + " && echo " + COMMAND_OK).contains(COMMAND_OK);
    }

    @NonNull
    private String property(@NonNull String name) {
        return firstLine(commandRunner.shell("getprop " + name));
    }

    @NonNull
    private String serviceState(@NonNull String service) {
        return property("init.svc." + service);
    }

    @NonNull
    private String bluetoothEnabled() {
        return firstLine(commandRunner.shell("settings get global bluetooth_on"));
    }

    private int queryUniquePid(@NonNull String process) {
        String output = commandRunner.shell("pidof '" + process + "' 2>/dev/null; echo " + PID_END);
        int marker = output.indexOf(PID_END);
        if (marker < 0) return -1;
        String raw = output.substring(0, marker).trim();
        if (!raw.matches("[1-9][0-9]*")) return -1;
        try {
            return Integer.parseInt(raw);
        } catch (NumberFormatException ignored) {
            return -1;
        }
    }

    private boolean waitForPoll() {
        try {
            pollWaiter.waitForNextPoll(POLL_DELAY_MS);
            return true;
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
            return false;
        }
    }

    @NonNull
    private static String firstLine(@NonNull String raw) {
        if (raw.startsWith("ADB_")) return "";
        int newline = raw.indexOf('\n');
        return (newline < 0 ? raw : raw.substring(0, newline)).trim();
    }
}

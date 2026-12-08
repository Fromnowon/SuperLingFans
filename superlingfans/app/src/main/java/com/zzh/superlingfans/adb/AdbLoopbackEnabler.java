package com.zzh.superlingfans.adb;

import android.os.Build;
import android.os.SystemClock;
import android.util.Log;

import androidx.annotation.NonNull;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

/** 按安装器已验证的系统属性链开启 5557 本机 ADB。 */
public final class AdbLoopbackEnabler {
    private static final String TAG = "SuperLingFansAdbEnable";
    private static final long COMMAND_TIMEOUT_MS = 5_000L;
    private static final long READY_TIMEOUT_MS = 15_000L;
    private static final long READY_POLL_MS = 500L;

    private static final List<String> LOOPBACK_COMMANDS = Arrays.asList(
            "setprop persist.service.adb.enable 1",
            "setprop persist.sv.debug.adb_enable 1",
            "setprop persist.sys.adb.enable 1",
            "setprop persist.sys.usb.adb on",
            "setprop persist.service.adb.button.visible ON",
            "settings put global adb_enabled 1",
            "setprop persist.internet.adb_enable 1",
            "setprop persist.sys.adb.wiress.enable 1",
            "setprop sys.connect.adb.wiress 5557",
            "setprop persist.adb.tcpip 5557",
            "setprop persist.adb.tcp.port 5557",
            "setprop service.adb.tcp.port 5557"
    );

    private static final List<String> ANDROID_9_PREPARATION_COMMANDS = Arrays.asList(
            "setprop ro.debuggable 1",
            "setprop service.adb.root 1",
            "setprop ro.secure 0",
            "setprop ro.adb.secure 0",
            "setenforce 0",
            "mount -o remount,rw /system",
            "mount -o remount,rw /"
    );

    private final AdbAvailabilityProbe availabilityProbe;
    private final CommandRunner commandRunner;

    public AdbLoopbackEnabler(@NonNull AdbAvailabilityProbe availabilityProbe) {
        this(availabilityProbe, new ProcessCommandRunner());
    }

    AdbLoopbackEnabler(@NonNull AdbAvailabilityProbe availabilityProbe,
                       @NonNull CommandRunner commandRunner) {
        this.availabilityProbe = availabilityProbe;
        this.commandRunner = commandRunner;
    }

    /**
     * 调用方已完成真实 ADB 连接与观察窗口检查；这里只处理确定不可达的运行态。
     */
    public boolean enableIfUnavailable() {
        if (availabilityProbe.isLoopbackSocketReachable()) {
            Log.i(TAG, "5557 已可达，跳过回环配置和 adbd 重启");
            return true;
        }

        List<String> commands = preparationCommandsForSdk(Build.VERSION.SDK_INT);
        for (String command : commands) {
            CommandResult result = commandRunner.run(command, COMMAND_TIMEOUT_MS);
            Log.i(TAG, "回环准备命令完成: command=" + command
                    + ", exitCode=" + result.exitCode
                    + (result.detail.isEmpty() ? "" : ", detail=" + result.detail));
        }

        // 属性写入可能已触发厂商服务拉起端口；另一应用也可能在此期间完成恢复。
        // 再次探活，健康时绝不重启 adbd。
        if (availabilityProbe.isLoopbackSocketReachable()) {
            Log.i(TAG, "回环准备后 5557 已可达，复用现有 adbd");
            return true;
        }

        CommandResult restart = commandRunner.run("setprop ctl.restart adbd", COMMAND_TIMEOUT_MS);
        Log.i(TAG, "adbd 单次重启命令完成: exitCode=" + restart.exitCode
                + (restart.detail.isEmpty() ? "" : ", detail=" + restart.detail));
        return waitForSocketReady();
    }

    private boolean waitForSocketReady() {
        long deadline = SystemClock.elapsedRealtime() + READY_TIMEOUT_MS;
        while (SystemClock.elapsedRealtime() < deadline) {
            if (availabilityProbe.isLoopbackSocketReachable()) {
                Log.i(TAG, "5557 回环已恢复");
                return true;
            }
            SystemClock.sleep(READY_POLL_MS);
        }
        Log.w(TAG, "等待 5557 回环恢复超时: runtimePort="
                + availabilityProbe.isRuntimePortConfigured()
                + ", adbdRunning=" + availabilityProbe.isAdbdRunning());
        return false;
    }

    @NonNull
    static List<String> preparationCommandsForSdk(int sdkInt) {
        List<String> commands = new ArrayList<>(LOOPBACK_COMMANDS);
        if (sdkInt == Build.VERSION_CODES.P) {
            commands.addAll(ANDROID_9_PREPARATION_COMMANDS);
        }
        return commands;
    }

    interface CommandRunner {
        @NonNull CommandResult run(@NonNull String command, long timeoutMs);
    }

    static final class CommandResult {
        final int exitCode;
        @NonNull final String detail;

        CommandResult(int exitCode, @NonNull String detail) {
            this.exitCode = exitCode;
            this.detail = detail;
        }
    }

    private static final class ProcessCommandRunner implements CommandRunner {
        @NonNull
        @Override
        public CommandResult run(@NonNull String command, long timeoutMs) {
            Process process = null;
            try {
                process = new ProcessBuilder("sh", "-c", command)
                        .redirectErrorStream(true)
                        .start();
                if (!process.waitFor(timeoutMs, TimeUnit.MILLISECONDS)) {
                    process.destroy();
                    return new CommandResult(-1, "timeout");
                }
                return new CommandResult(process.exitValue(), readOutput(process));
            } catch (Exception error) {
                return new CommandResult(-1, error.getClass().getSimpleName() + ":"
                        + safeMessage(error));
            } finally {
                if (process != null) {
                    process.destroy();
                }
            }
        }

        @NonNull
        private static String readOutput(@NonNull Process process) {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                    process.getInputStream(), StandardCharsets.UTF_8))) {
                String line = reader.readLine();
                return line == null ? "" : line.trim();
            } catch (Exception ignored) {
                return "";
            }
        }

        @NonNull
        private static String safeMessage(@NonNull Exception error) {
            String message = error.getMessage();
            return message == null ? "" : message;
        }
    }
}

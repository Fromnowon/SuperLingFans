package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class BluetoothBleStackTransitionCoordinatorTest {
    private static final String RUNTIME_VERSION =
            "bluetooth_ble_repair_hook@0123456789abcdef";

    @Test
    public void f510sActivationUsesFixedOrderAndKeepsBluetoothPid() {
        FakeBluetoothShell shell = new FakeBluetoothShell(f510sPlan());
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result =
                coordinator.activate(f510sPlan(), RUNTIME_VERSION, 123);

        assertTrue(result.success);
        assertTrue(indexOf(shell.commands, "stop gocsdk_bluetooth ")
                < indexOf(shell.commands, "stop bluetooth-1-0 "));
        assertTrue(indexOf(shell.commands, "stop bluetooth-1-0 ")
                < indexOf(shell.commands, "start bluetooth-1-0 "));
        assertTrue(indexOf(shell.commands,
                "setprop debug.lf.bluetooth_ble_repair_trigger '1'")
                > indexOf(shell.commands, "start bluetooth-1-0 "));
        assertFalse(containsPrefix(shell.commands, "start gocsdk_bluetooth "));
    }

    @Test
    public void pidChangeDuringActivationFailsAndRestoresOriginalStack() {
        FakeBluetoothShell shell = new FakeBluetoothShell(f510sPlan());
        shell.changePidAfterHalRestart = true;
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result =
                coordinator.activate(f510sPlan(), RUNTIME_VERSION, 123);

        assertFalse(result.success);
        assertTrue(result.message.contains("已恢复原车蓝牙"));
        assertTrue(containsPrefix(shell.commands, "start gocsdk_bluetooth "));
        assertTrue(containsPrefix(shell.commands, "svc bluetooth enable "));
    }

    @Test
    public void f510sRestoreClearsTriggerBeforeServicesAndRestartsBluetoothLast() {
        FakeBluetoothShell shell = new FakeBluetoothShell(f510sPlan());
        shell.services.put("gocsdk_bluetooth", "stopped");
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result = coordinator.restore(f510sPlan());

        assertTrue(result.success);
        int trigger = indexOf(shell.commands,
                "setprop debug.lf.bluetooth_ble_repair_trigger '0'");
        int enabled = indexOf(shell.commands,
                "setprop debug.lf.bluetooth_ble_repair_enabled '0'");
        int goc = indexOf(shell.commands, "start gocsdk_bluetooth ");
        int stopHal = indexOf(shell.commands, "stop bluetooth-1-0 ");
        int startHal = indexOf(shell.commands, "start bluetooth-1-0 ");
        int kill = indexOf(shell.commands, "kill -TERM 123 ");
        int enable = indexOf(shell.commands, "svc bluetooth enable ");
        assertTrue(trigger < enabled && enabled < goc && goc < stopHal
                && stopHal < startHal && startHal < kill && kill < enable);
    }

    @Test
    public void huaqinRestoreRestartsPatchedGocsdkAndClearsRuntimeState() {
        HookCatalog.HookPlan plan = huaqinPlan();
        FakeBluetoothShell shell = new FakeBluetoothShell(plan);
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result = coordinator.restore(plan);

        assertTrue(result.success);
        int disableBluetooth = indexOf(shell.commands, "svc bluetooth disable ");
        int stopGoc = indexOf(shell.commands, "stop gocsdk ");
        int stopHal = indexOf(shell.commands, "stop vendor.bluetooth-1-0-qti ");
        int startHal = indexOf(shell.commands, "start vendor.bluetooth-1-0-qti ");
        int enableBluetooth = indexOf(shell.commands, "svc bluetooth enable ");
        int startGoc = indexOf(shell.commands, "start gocsdk ");
        assertTrue(disableBluetooth < stopGoc && stopGoc < stopHal
                && stopHal < startHal && startHal < enableBluetooth
                && enableBluetooth < startGoc);
        assertEquals("", shell.props.get("debug.lf.bluetooth_ble_repair_version"));
        assertEquals("", shell.props.get("debug.lf.bluetooth_ble_repair_gocsdk_version"));
    }

    @Test
    public void staleHuaqinRuntimeIsCleanedBeforeReapply() {
        HookCatalog.HookPlan plan = huaqinPlan();
        FakeBluetoothShell shell = new FakeBluetoothShell(plan);
        shell.props.put("debug.lf.bluetooth_ble_repair_version", "stale-version");
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result =
                coordinator.prepareForApply(plan, RUNTIME_VERSION);

        assertTrue(result.success);
        assertFalse(result.waitingForTarget);
        assertTrue(containsPrefix(shell.commands, "stop gocsdk "));
        assertTrue(containsPrefix(shell.commands, "kill -TERM 123 "));
        assertTrue(containsPrefix(shell.commands, "start gocsdk "));
        assertFalse(containsPrefix(shell.commands, "svc bluetooth disable "));
        assertFalse(containsPrefix(shell.commands, "stop vendor.bluetooth-1-0-qti "));
        assertFalse(containsPrefix(shell.commands, "start vendor.bluetooth-1-0-qti "));
    }

    @Test
    public void huaqinReapplyRestartsOnlyHookHostsAndKeepsBluetoothStackRunning() {
        HookCatalog.HookPlan plan = huaqinPlan();
        FakeBluetoothShell shell = new FakeBluetoothShell(plan);
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result =
                coordinator.restartForReapply(plan);

        assertTrue(result.success);
        assertTrue(indexOf(shell.commands, "stop gocsdk ")
                < indexOf(shell.commands, "kill -TERM 123 "));
        assertTrue(indexOf(shell.commands, "kill -TERM 123 ")
                < indexOf(shell.commands, "start gocsdk "));
        assertFalse(containsPrefix(shell.commands, "svc bluetooth disable "));
        assertFalse(containsPrefix(shell.commands, "svc bluetooth enable "));
        assertFalse(containsPrefix(shell.commands, "stop vendor.bluetooth-1-0-qti "));
        assertFalse(containsPrefix(shell.commands, "start vendor.bluetooth-1-0-qti "));
        assertEquals("running", shell.services.get("vendor.bluetooth-1-0-qti"));
        assertTrue(shell.bluetoothEnabled);
        assertEquals("", shell.props.get("debug.lf.bluetooth_ble_repair_version"));
        assertEquals("", shell.props.get("debug.lf.bluetooth_ble_repair_gocsdk_version"));
    }

    @Test
    public void huaqinLifecycleReapplyDoesNotRepeatHotDisableOrMarkerCleanup() {
        HookCatalog.HookPlan plan = huaqinPlan();
        FakeBluetoothShell shell = new FakeBluetoothShell(plan);
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result =
                coordinator.restartForReapply(plan, true);

        assertTrue(result.success);
        assertFalse(containsPrefix(shell.commands,
                "setprop debug.lf.bluetooth_ble_repair_enabled "));
        assertFalse(containsPrefix(shell.commands,
                "setprop debug.lf.bluetooth_ble_repair_state "));
        assertEquals(RUNTIME_VERSION,
                shell.props.get("debug.lf.bluetooth_ble_repair_version"));
    }

    @Test
    public void f510sReapplyKeepsExistingFullRestoreSequence() {
        HookCatalog.HookPlan plan = f510sPlan();
        FakeBluetoothShell shell = new FakeBluetoothShell(plan);
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result =
                coordinator.restartForReapply(plan);

        assertTrue(result.success);
        assertTrue(containsPrefix(shell.commands, "stop bluetooth-1-0 "));
        assertTrue(containsPrefix(shell.commands, "start bluetooth-1-0 "));
        assertTrue(containsPrefix(shell.commands, "svc bluetooth enable "));
    }

    @Test
    public void huaqinHalRestartFailureRestoresOriginalBluetoothStack() {
        HookCatalog.HookPlan plan = huaqinPlan();
        FakeBluetoothShell shell = new FakeBluetoothShell(plan);
        shell.failOncePrefix = "start vendor.bluetooth-1-0-qti ";
        BluetoothBleStackTransitionCoordinator coordinator =
                new BluetoothBleStackTransitionCoordinator(shell::run, millis -> { });

        BluetoothBleStackTransitionCoordinator.Result result = coordinator.restore(plan);

        assertFalse(result.success);
        assertTrue(result.message.contains("蓝牙底层服务未能重新启动，已恢复原车蓝牙"));
        assertEquals("running", shell.services.get("vendor.bluetooth-1-0-qti"));
        assertEquals("running", shell.services.get("gocsdk"));
        assertTrue(shell.bluetoothEnabled);
        assertTrue(shell.pid > 0);
        assertEquals("", shell.props.get("debug.lf.bluetooth_ble_repair_version"));
    }

    private static HookCatalog.HookPlan f510sPlan() {
        HookCatalog.Feature feature = HookCatalog.find("bluetooth_ble_repair_hook");
        assertNotNull(feature);
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F510S";
            if ("getprop ro.build.display.id".equals(command)) return "V4.02.63";
            return "";
        }).resolve();
        HookCatalog.Variant variant = feature.resolve(profile);
        assertNotNull(variant);
        return variant.primaryPlan;
    }

    private static HookCatalog.HookPlan huaqinPlan() {
        HookCatalog.Feature feature = HookCatalog.find("bluetooth_ble_repair_hook");
        assertNotNull(feature);
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "33";
            if ("settings get global tice_car_model".equals(command)) return "F511S";
            if ("getprop ro.build.display.id".equals(command)) return "TKQ1.231110.001";
            return "";
        }).resolve();
        HookCatalog.Variant variant = feature.resolve(profile);
        assertNotNull(variant);
        return variant.primaryPlan;
    }

    private static int indexOf(List<String> commands, String prefix) {
        for (int index = 0; index < commands.size(); index++) {
            if (commands.get(index).startsWith(prefix)) return index;
        }
        throw new AssertionError("未执行命令: " + prefix + "\n" + commands);
    }

    private static boolean containsPrefix(List<String> commands, String prefix) {
        for (String command : commands) {
            if (command.startsWith(prefix)) return true;
        }
        return false;
    }

    private static final class FakeBluetoothShell {
        final List<String> commands = new ArrayList<>();
        final Map<String, String> props = new LinkedHashMap<>();
        final Map<String, String> services = new LinkedHashMap<>();
        int pid = 123;
        boolean bluetoothEnabled = true;
        boolean changePidAfterHalRestart;
        String failOncePrefix = "";

        FakeBluetoothShell(HookCatalog.HookPlan plan) {
            boolean huaqin = "HUAQIN".equals(plan.expectedProfile);
            props.put("debug.lf.bluetooth_ble_repair_state", huaqin ? "ready" : "waiting");
            props.put("debug.lf.bluetooth_ble_repair_pid", "123");
            props.put("debug.lf.bluetooth_ble_repair_version", RUNTIME_VERSION);
            props.put("debug.lf.bluetooth_ble_repair_profile", plan.expectedProfile);
            props.put("debug.lf.bluetooth_ble_repair_enabled", "1");
            props.put("debug.lf.bluetooth_ble_repair_trigger", "0");
            if (huaqin) {
                props.put("debug.lf.bluetooth_ble_repair_gocsdk_state", "ready");
                props.put("debug.lf.bluetooth_ble_repair_gocsdk_pid", "124");
                props.put("debug.lf.bluetooth_ble_repair_gocsdk_version",
                        "bluetooth-ble-repair-huaqin-gocsdk-v2");
                props.put("debug.lf.bluetooth_ble_repair_gocsdk_profile", "HUAQIN");
                services.put("gocsdk", "running");
                services.put("vendor.bluetooth-1-0-qti", "running");
            } else {
                services.put("gocsdk_bluetooth", "running");
            }
            services.put("bluetooth-1-0", "running");
        }

        String run(String command) {
            commands.add(command);
            if (!failOncePrefix.isEmpty() && command.startsWith(failOncePrefix)) {
                failOncePrefix = "";
                return "command failed";
            }
            if (command.startsWith("pidof 'com.android.bluetooth'")) {
                return pid + " LF_BLE_TRANSITION_PID_END";
            }
            if (command.startsWith("getprop init.svc.")) {
                String name = command.substring("getprop init.svc.".length()).trim();
                return services.getOrDefault(name, "");
            }
            if (command.startsWith("getprop ")) {
                return props.getOrDefault(command.substring("getprop ".length()).trim(), "");
            }
            if (command.startsWith("setprop ")) {
                int nameStart = "setprop ".length();
                int nameEnd = command.indexOf(' ', nameStart);
                int valueStart = command.indexOf('\'', nameEnd) + 1;
                int valueEnd = command.indexOf('\'', valueStart);
                String name = command.substring(nameStart, nameEnd);
                String value = command.substring(valueStart, valueEnd);
                props.put(name, value);
                if ("debug.lf.bluetooth_ble_repair_trigger".equals(name)
                        && "1".equals(value)) {
                    props.put("debug.lf.bluetooth_ble_repair_state", "ready");
                }
                return "LF_BLE_TRANSITION_OK" + value;
            }
            if (command.startsWith("stop gocsdk_bluetooth ")) {
                services.put("gocsdk_bluetooth", "stopped");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("start gocsdk_bluetooth ")) {
                services.put("gocsdk_bluetooth", "running");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("stop gocsdk ")) {
                services.put("gocsdk", "stopped");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("start gocsdk ")) {
                services.put("gocsdk", "running");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("stop vendor.bluetooth-1-0-qti ")) {
                services.put("vendor.bluetooth-1-0-qti", "stopped");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("start vendor.bluetooth-1-0-qti ")) {
                services.put("vendor.bluetooth-1-0-qti", "running");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("stop bluetooth-1-0 ")) {
                services.put("bluetooth-1-0", "stopped");
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("start bluetooth-1-0 ")) {
                services.put("bluetooth-1-0", "running");
                if (changePidAfterHalRestart) {
                    pid = 456;
                    props.put("debug.lf.bluetooth_ble_repair_pid", "123");
                    changePidAfterHalRestart = false;
                }
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("kill -TERM ")) {
                pid += 333;
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("svc bluetooth enable ")) {
                bluetoothEnabled = true;
                return "LF_BLE_TRANSITION_OK";
            }
            if (command.startsWith("svc bluetooth disable ")) {
                bluetoothEnabled = false;
                pid += 333;
                return "LF_BLE_TRANSITION_OK";
            }
            if ("settings get global bluetooth_on".equals(command)) {
                return bluetoothEnabled ? "1" : "0";
            }
            return "";
        }
    }
}

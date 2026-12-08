package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;


import java.nio.charset.StandardCharsets;

import java.util.ArrayList;
import java.util.List;

public final class HookPlanExecutorTest {
    @Test
    public void f510sBleAcceptsWaitingOutputBeforeRuntimeTransition() {
        VehicleProfileResolver.Profile bleProfile = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F510S";
            if ("getprop ro.build.display.id".equals(command)) return "V4.02.63";
            return "";
        }).resolve();
        HookCatalog.HookPlan plan = HookCatalog.find("bluetooth_ble_repair_hook")
                .resolve(bleProfile).primaryPlan;
        String version = "bluetooth_ble_repair_f510s_hook@0123456789abcdef";
        String[] markers = {
                "fingerprint_verified",
                "raw_jni_method_names_verified count=19",
                "java_available android=28",
                "ble_repair_waiting version=" + version + " profile=F510S"
        };
        String output = String.join("\n", markers) + "\nLF_SUPERLINGFANS_EXIT:0";
        assertEquals(null, HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), version, output));
        for (String marker : markers) {
            assertEquals("连接未通过运行环境校验", HookPlanExecutor.outputFailure(
                    plan, PreparedHookRequest.empty(), version, output.replace(marker, "")));
        }
        assertEquals("连接未通过运行环境校验", HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), version,
                output.replace(version, "bluetooth_ble_repair_f510s_hook@fedcba9876543210")));
        assertEquals("连接未通过运行环境校验", HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), version, output.replace("profile=F510S", "profile=HUAQIN")));
        assertEquals("目标服务不支持当前功能", HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), version, output + "\nfatal reason=test"));
        assertEquals("连接失败", HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), version,
                output.replace("LF_SUPERLINGFANS_EXIT:0", "LF_SUPERLINGFANS_EXIT:1")));
    }

    private static final String AMAP_RUNTIME_VERSION =
            "amapauto_immersive_huaqin_hook@0123456789abcdef";

    @Test
    public void fullscreenGestureBroadcastsAreDirectedAndCarryExpectedHash() {
        HookCatalog.Feature feature = HookCatalog.find("fullscreen_gesture_hook");
        HookCatalog.HookPlan f510c = feature.resolve(profile("F510C", 28)).primaryPlan;
        HookCatalog.HookPlan huaqin = feature.resolve(profile("HUAQIN", 33)).primaryPlan;

        assertEquals("am broadcast --user 0 -a "
                        + "'com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED'"
                        + " -p 'android' --es config_hash 'afd071e5'",
                HookPlanExecutor.runtimeConfigBroadcastCommand(f510c, "afd071e5"));
        assertEquals("am broadcast --user 0 -a "
                        + "'com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED'"
                        + " -p 'com.android.systemui' --es config_hash 'afd071e5'",
                HookPlanExecutor.runtimeConfigBroadcastCommand(huaqin, "afd071e5"));
        assertEquals("afd071e5", HookPlanExecutor.configHash("test"));
    }

    @Test
    public void waitingOutputRequiresDeclaredTokenAndSuccessfulExit() {
        HookCatalog.HookPlan plan = HookCatalog.find("amapauto_immersive_hook")
                .resolve(profile("HUAQIN", 33)).primaryPlan;

        assertTrue(HookPlanExecutor.outputIndicatesWaiting(plan,
                "hook_waiting_target reason=main_root_missing\nLF_SUPERLINGFANS_EXIT:0"));
        assertFalse(HookPlanExecutor.outputIndicatesWaiting(plan,
                "hook_waiting_target reason=main_root_missing\nLF_SUPERLINGFANS_EXIT:1"));
        assertFalse(HookPlanExecutor.outputIndicatesWaiting(plan,
                "hooks_installed version=amapauto-immersive-huaqin-v1 profile=HUAQIN\n"
                        + "LF_SUPERLINGFANS_EXIT:0"));
    }

    @Test
    public void transientScriptPathsAreRandomAndStrictlyScoped() {
        String first = HookPlanExecutor.randomRemoteScriptPath();
        String second = HookPlanExecutor.randomRemoteScriptPath();

        assertTrue(first.matches("^/data/local/tmp/lf_superlingfans_[0-9a-f]{24}\\.js$"));
        assertTrue(second.matches("^/data/local/tmp/lf_superlingfans_[0-9a-f]{24}\\.js$"));
        assertFalse(first.equals(second));
    }

    @Test
    public void huaqinAmapUsesBoundedStrictVerifiedOutputCompletion() {
        HookCatalog.HookPlan plan = HookCatalog.find("amapauto_immersive_hook")
                .resolve(profile("HUAQIN", 33)).primaryPlan;

        String command = HookPlanExecutor.injectionCommand(plan,
                "/data/local/tmp/lingfans-inject", 4940,
                "/data/local/tmp/lf_superlingfans_test.js",
                "/data/local/tmp/lf_superlingfans_test.js.output",
                "/data/local/tmp/lf_superlingfans_test.js.diagnostic",
                AMAP_RUNTIME_VERSION);

        assertTrue(command.contains("logcat -b all --pid=4940 -v raw -T \"$since\""));
        assertTrue(command.contains("'LINGFANS_AMAP_IMMERSIVE:I'"));
        assertTrue(command.contains("test -s "
                + "'/data/local/tmp/lf_superlingfans_test.js.output'"));
        assertTrue(command.contains("$(getprop 'debug.lf.amapauto_immersive_state')"));
        assertTrue(command.contains("$(getprop 'debug.lf.amapauto_immersive_pid')"));
        assertTrue(command.contains("$(getprop 'debug.lf.amapauto_immersive_version')"));
        assertTrue(command.contains("$(getprop 'debug.lf.amapauto_immersive_profile')"));
        assertTrue(command.contains("[ -d '/proc/4940' ]"));
        assertTrue(command.contains("sleep 0.3; kill -9 \"$injector\""));
        assertTrue(command.contains("cat '/data/local/tmp/lf_superlingfans_test.js.output'; "
                + "cat '/data/local/tmp/lf_superlingfans_test.js.diagnostic'"));
        assertTrue(command.contains("LF_SUPERLINGFANS_EXIT:124"));

        String completeOutput = "java_available android=13\n"
                + "cross_hooks_installed inset=88,80\n"
                + "main_looper_callback_enter\n"
                + "edge_overlays_ready top_gradient=192 left_fill=88 "
                + "ui=android.view.SurfaceView raised=true\n"
                + "hooks_installed version=" + AMAP_RUNTIME_VERSION + " profile=HUAQIN\n"
                + "LF_SUPERLINGFANS_EXIT:0";
        assertEquals(null, HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), AMAP_RUNTIME_VERSION, completeOutput));
        assertEquals("连接未通过运行环境校验", HookPlanExecutor.outputFailure(
                plan, PreparedHookRequest.empty(), AMAP_RUNTIME_VERSION,
                completeOutput.replace("main_looper_callback_enter\n", "")));
    }

    @Test
    public void ordinaryPlansStillRequireInjectorExitCode() {
        HookCatalog.HookPlan plan = HookCatalog.find("fullscreen_gesture_hook")
                .resolve(profile("HUAQIN", 33)).primaryPlan;

        String command = HookPlanExecutor.injectionCommand(plan,
                "/data/local/tmp/lingfans-inject", 1234,
                "/data/local/tmp/lf_superlingfans_test.js",
                "/data/local/tmp/lf_superlingfans_test.js.output",
                "/data/local/tmp/lf_superlingfans_test.js.diagnostic",
                plan.scriptId + "@0123456789abcdef");

        String invocation = "'/data/local/tmp/lingfans-inject' -p 1234 -s "
                + "'/data/local/tmp/lf_superlingfans_test.js' -e; code=$?";
        assertTrue(command.contains(invocation));
        assertTrue(command.indexOf("LF_SUPERLINGFANS_EXIT:$code") > command.indexOf(invocation));
        assertTrue(command.indexOf("flock -xn 0") < command.indexOf(invocation));
        assertTrue(command.contains(") <'/proc/1234/stat'"));
        assertTrue(command.contains("LF_SUPERLINGFANS_EXIT:125"));
    }

    @Test
    public void verifiedInjectionChecksAllRemoteFilesBeforeAttach() {
        HookCatalog.HookPlan plan = HookCatalog.find("fullscreen_gesture_hook")
                .resolve(profile("HUAQIN", 33)).primaryPlan;

        String command = HookPlanExecutor.verifiedInjectionCommand(plan,
                "/data/local/tmp/lingfans-inject", 1234,
                "/data/local/tmp/lf_superlingfans_test.js",
                "/data/local/tmp/lf_superlingfans_test.js.output",
                "/data/local/tmp/lf_superlingfans_test.js.diagnostic",
                plan.scriptId + "@0123456789abcdef",
                new String[]{"/data/local/tmp/feature-config.json"});

        int attachIndex = command.indexOf("'/data/local/tmp/lingfans-inject' -p 1234");
        assertTrue(command.startsWith("if chmod 644 "));
        assertTrue(command.contains("&& test -s '/data/local/tmp/lf_superlingfans_test.js'"));
        assertTrue(command.contains("&& test -s '/data/local/tmp/feature-config.json'"));
        assertTrue(attachIndex > command.indexOf("test -s '/data/local/tmp/feature-config.json'"));
        assertTrue(command.contains(HookPlanExecutor.SCRIPT_NOT_READY_MARKER));
        assertTrue(command.contains(HookPlanExecutor.EXIT_MARKER + "125"));
    }

    @Test
    public void huaqinGocsdkCompletesAfterVerifiedRuntimeOutput() {
        HookCatalog.HookPlan plan = HookCatalog.find("bluetooth_ble_repair_hook")
                .resolve(profile("HUAQIN", 33)).auxiliaryPlans.get(0);

        String command = HookPlanExecutor.injectionCommand(plan,
                "/data/local/tmp/lingfans-inject", 19287,
                "/data/local/tmp/lf_superlingfans_test.js",
                "/data/local/tmp/lf_superlingfans_test.js.output",
                "/data/local/tmp/lf_superlingfans_test.js.diagnostic",
                plan.scriptId + "@0123456789abcdef");

        assertTrue(plan.completeOnVerifiedOutput);
        assertTrue(command.contains("'BLE_REPAIR_HUAQIN_GOC:I'"));
        assertTrue(command.contains("$(getprop 'debug.lf.bluetooth_ble_repair_gocsdk_state')"));
        assertTrue(command.contains("$(getprop 'debug.lf.bluetooth_ble_repair_gocsdk_pid')"));
        assertTrue(command.contains("$(getprop 'debug.lf.bluetooth_ble_repair_gocsdk_version')"));
        assertTrue(command.contains("$(getprop 'debug.lf.bluetooth_ble_repair_gocsdk_profile')"));
        assertTrue(command.contains("$(getprop 'debug.lf.bluetooth_ble_repair_gocsdk_state')"
                + "\" = 'ready' ]"));
        assertTrue(command.contains("kill -9 \"$injector\""));
        assertTrue(command.contains("LF_SUPERLINGFANS_EXIT:0"));
    }

    @Test
    public void preparedExecutionPushesOneScriptForMultipleTargetPids() throws Exception {
        HookCatalog.HookPlan plan = HookCatalog.find("bluetooth_ble_repair_hook")
                .resolve(profile("HUAQIN", 33)).auxiliaryPlans.get(0);
        FakePlanTransport transport = new FakePlanTransport();
        HookPlanExecutor executor = new HookPlanExecutor(transport,
                (ignoredRef, ignoredPlan) -> new byte[]{1, 2, 3});
        HookScriptRef scriptRef = new HookScriptRef(
                new java.io.File("unused"), 1, "build", plan.planId,
                plan.runtimeContractId, plan.scriptId + "@0123456789abcdef",
                "sha", 1);

        try (HookPlanExecutor.PreparedExecution prepared =
                     executor.prepare(plan, scriptRef, PreparedHookRequest.empty())) {
            executor.executePrepared(prepared, plan, "/data/local/tmp/lingfans-inject", 101);
            executor.executePrepared(prepared, plan, "/data/local/tmp/lingfans-inject", 202);
        }

        assertEquals(1, transport.scriptPushes);
        assertEquals(2, transport.shellCommands.size());
        assertTrue(transport.shellCommands.get(0).startsWith("if chmod 644 "));
        assertTrue(transport.shellCommands.get(0).contains(" && test -s "));
        assertTrue(transport.shellCommands.get(0).contains(" -p 101 "));
        assertTrue(transport.shellCommands.get(1).contains(" -p 202 "));
        assertEquals(1, transport.cleanupCalls);
        assertEquals(3, transport.deletedPaths.size());
    }

    @Test
    public void independentPreparedPlansAttachInOneDelimitedShellTransaction() throws Exception {
        HookCatalog.Variant variant = HookCatalog.find("steering_key_hook")
                .resolve(profile("HUAQIN", 33));
        HookCatalog.HookPlan primary = variant.primaryPlan;
        HookCatalog.HookPlan auxiliary = variant.auxiliaryPlans.get(0);
        FakePlanTransport transport = new FakePlanTransport();
        HookPlanExecutor executor = new HookPlanExecutor(transport,
                (ignoredRef, ignoredPlan) -> new byte[]{1, 2, 3});
        HookScriptRef primaryScript = scriptRef(primary);
        HookScriptRef auxiliaryScript = scriptRef(auxiliary);
        HookPlanExecutor.PreparedExecution primaryPrepared =
                executor.prepare(primary, primaryScript, PreparedHookRequest.empty());
        HookPlanExecutor.PreparedExecution auxiliaryPrepared =
                executor.prepare(auxiliary, auxiliaryScript, PreparedHookRequest.empty());
        transport.shellResponse = postSnapshotOutput() + "\n"
                + "LF_SUPERLINGFANS_BATCH_ITEM_BEGIN:0\n"
                + "hardkey_ready\nLF_SUPERLINGFANS_BATCH_EXIT:0\n"
                + "LF_SUPERLINGFANS_BATCH_ITEM_END:0\n"
                + "LF_SUPERLINGFANS_BATCH_ITEM_BEGIN:1\n"
                + "voice_ready\nLF_SUPERLINGFANS_BATCH_EXIT:0\n"
                + "LF_SUPERLINGFANS_BATCH_ITEM_END:1";

        List<HookPlanExecutor.PreparedInvocation> invocations = new ArrayList<>();
        invocations.add(new HookPlanExecutor.PreparedInvocation(primaryPrepared, primary,
                "/data/local/tmp/lingfans-inject", 101));
        invocations.add(new HookPlanExecutor.PreparedInvocation(auxiliaryPrepared, auxiliary,
                "/data/local/tmp/lingfans-inject", 202));
        HookPlanExecutor.ConcurrentExecution execution =
                executor.executePreparedConcurrently(invocations);
        executor.closePreparedBatch(java.util.Arrays.asList(
                primaryPrepared, auxiliaryPrepared));

        List<String> outputs = execution.outputs;
        assertEquals(2, outputs.size());
        assertEquals("hardkey_ready\nLF_SUPERLINGFANS_EXIT:0", outputs.get(0));
        assertEquals("voice_ready\nLF_SUPERLINGFANS_EXIT:0", outputs.get(1));
        assertTrue(execution.afterSnapshots.get(0).success);
        assertEquals(java.util.Arrays.asList(101),
                execution.afterSnapshots.get(0).targetPids);
        assertTrue(execution.afterSnapshots.get(1).success);
        assertEquals(java.util.Arrays.asList(202),
                execution.afterSnapshots.get(1).targetPids);
        String command = transport.shellCommands.get(0);
        assertTrue(command.contains(" -p 101 "));
        assertTrue(command.contains(" -p 202 "));
        assertTrue(command.contains("& lf_batch_job_0=$!;"));
        assertTrue(command.contains("wait \"$lf_batch_job_1\""));
        assertEquals(1, transport.cleanupCalls);
        assertEquals(4, transport.deletedPaths.size());
    }

    @Test(expected = IllegalStateException.class)
    public void concurrentOutputRejectsMissingPlanBoundary() {
        HookPlanExecutor.parseBatchOutputs(
                "LF_SUPERLINGFANS_BATCH_ITEM_BEGIN:0\n"
                        + "LF_SUPERLINGFANS_BATCH_EXIT:0\n"
                        + "LF_SUPERLINGFANS_BATCH_ITEM_END:0", 2);
    }

    private static HookScriptRef scriptRef(HookCatalog.HookPlan plan) {
        return new HookScriptRef(new java.io.File("unused"), 1, "build",
                plan.planId, plan.runtimeContractId,
                plan.scriptId + "@0123456789abcdef", "sha", 1);
    }

    private static String postSnapshotOutput() {
        String bootId = "12345678-abcd-4321-abcd-1234567890ab";
        return HookPlanInspector.MULTI_INJECTION_BEGIN + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_BEGIN + "0\n"
                + HookPlanInspector.INJECTION_BEGIN + "\nBOOT=" + bootId + "\n"
                + "T0=101\nS101=" + procStat(101, 9001) + "\nC101=0\n"
                + HookPlanInspector.INJECTION_END + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_END + "0\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_BEGIN + "1\n"
                + HookPlanInspector.INJECTION_BEGIN + "\nBOOT=" + bootId + "\n"
                + "T0=202\nS202=" + procStat(202, 9002) + "\nC202=0\n"
                + HookPlanInspector.INJECTION_END + "\n"
                + HookPlanInspector.MULTI_INJECTION_ITEM_END + "1\n"
                + HookPlanInspector.MULTI_INJECTION_END;
    }

    private static String procStat(int pid, long startTicks) {
        return pid + " (process " + pid + ") S 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 "
                + startTicks;
    }

    @Test
    public void systemServerPlansWaitForStableServerBeforeInjection() {
        HookCatalog.HookPlan systemServer = HookCatalog.find("fullscreen_gesture_hook")
                .resolve(profile("F510C", 28)).primaryPlan;
        HookCatalog.HookPlan systemUi = HookCatalog.find("systemui_sidebar_config_hook")
                .resolve(profile("F510C", 28)).primaryPlan;
        assertTrue(HookPlanExecutor.targetsSystemServer(systemServer));
        assertFalse(HookPlanExecutor.targetsSystemServer(systemUi));
        String command = HookPlanExecutor.systemServerReadyCommand();
        assertTrue(command.contains("getprop sys.boot_completed"));
        assertTrue(command.contains("/proc/sys/kernel/random/boot_id"));
        assertTrue(command.contains("/proc/$lf_pid/stat"));
        assertTrue(command.contains("/proc/$lf_pid/cmdline"));
        assertTrue(command.contains("lf_attempt=0"));
        assertTrue(command.contains("-lt 3"));
        assertTrue(command.contains("sleep 0.25"));
        assertTrue(command.contains(HookPlanExecutor.SYSTEM_READY_MARKER));
        assertTrue(command.contains(HookPlanExecutor.SYSTEM_NOT_READY_MARKER));
        assertFalse(command.contains("/proc/uptime"));
        assertFalse(command.contains("120"));
        assertEquals("系统尚未就绪，稍后自动重试", HookPlanExecutor.outputFailure(
                systemServer, PreparedHookRequest.empty(), "x",
                HookPlanExecutor.SYSTEM_NOT_READY_MARKER + "\n"
                        + HookPlanExecutor.EXIT_MARKER + "126"));
        assertTrue(HookPlanExecutor.outputIndicatesSystemNotReady(
                HookPlanExecutor.SYSTEM_NOT_READY_MARKER));
        assertTrue(HookPlanExecutor.outputIndicatesLockBusy(
                HookPlanExecutor.LOCK_BUSY_MARKER + "\n" + HookPlanExecutor.EXIT_MARKER + "125"));
        assertEquals("目标正在执行另一项注入，稍后重试", HookPlanExecutor.outputFailure(
                systemServer, PreparedHookRequest.empty(), "x",
                HookPlanExecutor.LOCK_BUSY_MARKER + "\n" + HookPlanExecutor.EXIT_MARKER + "125"));
        assertTrue(HookPlanExecutor.isSystemServerReadyOutput(
                HookPlanExecutor.SYSTEM_READY_MARKER, 0L));
        assertTrue(HookPlanExecutor.isSystemServerReadyOutput(
                HookPlanExecutor.SYSTEM_READY_MARKER, 5_000L));
        assertFalse(HookPlanExecutor.isSystemServerReadyOutput(
                HookPlanExecutor.SYSTEM_READY_MARKER, 5_001L));
        assertFalse(HookPlanExecutor.isSystemServerReadyOutput(
                HookPlanExecutor.SYSTEM_NOT_READY_MARKER, 1_000L));
    }

    @Test
    public void systemServerPreparedExecutionRunsReadinessProbeBeforeAttach() throws Exception {
        HookCatalog.HookPlan plan = HookCatalog.find("fullscreen_gesture_hook")
                .resolve(profile("F510C", 28)).primaryPlan;
        FakePlanTransport transport = new FakePlanTransport();
        HookPlanExecutor executor = new HookPlanExecutor(transport,
                (ignoredRef, ignoredPlan) -> new byte[]{1, 2, 3});
        HookScriptRef scriptRef = scriptRef(plan);

        try (HookPlanExecutor.PreparedExecution prepared = executor.prepare(
                plan, scriptRef, PreparedHookRequest.empty())) {
            String output = executor.executePrepared(prepared, plan,
                    "/data/local/tmp/lingfans-inject", 101);
            assertEquals(HookPlanExecutor.EXIT_MARKER + "0", output);
        }

        assertEquals(2, transport.shellCommands.size());
        assertTrue(transport.shellCommands.get(0).contains("lf_attempt=0"));
        assertTrue(transport.shellCommands.get(1).startsWith("if chmod 644 "));
        assertTrue(transport.shellCommands.get(1).contains(" -p 101 "));
    }

    @Test
    public void systemServerPreparedExecutionStopsBeforeAttachWhenNotReady() throws Exception {
        HookCatalog.HookPlan plan = HookCatalog.find("fullscreen_gesture_hook")
                .resolve(profile("F510C", 28)).primaryPlan;
        FakePlanTransport transport = new FakePlanTransport();
        transport.systemServerReadyResponse = HookPlanExecutor.SYSTEM_NOT_READY_MARKER;
        HookPlanExecutor executor = new HookPlanExecutor(transport,
                (ignoredRef, ignoredPlan) -> new byte[]{1, 2, 3});
        HookScriptRef scriptRef = scriptRef(plan);

        try (HookPlanExecutor.PreparedExecution prepared = executor.prepare(
                plan, scriptRef, PreparedHookRequest.empty())) {
            String output = executor.executePrepared(prepared, plan,
                    "/data/local/tmp/lingfans-inject", 101);
            assertTrue(HookPlanExecutor.outputIndicatesSystemNotReady(output));
        }

        assertEquals(1, transport.shellCommands.size());
        assertTrue(transport.shellCommands.get(0).contains("lf_attempt=0"));
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }

    private static final class FakePlanTransport implements HookPlanExecutor.Transport {
        final List<String> shellCommands = new ArrayList<>();
        final List<String> deletedPaths = new ArrayList<>();
        int scriptPushes;
        int cleanupCalls;
        byte[] lastScript = new byte[0];
        String shellResponse = HookPlanExecutor.EXIT_MARKER + "0";
        String systemServerReadyResponse = HookPlanExecutor.SYSTEM_READY_MARKER;

        @Override
        public String shell(String command) {
            shellCommands.add(command);
            if (command.contains("lf_attempt=0")) return systemServerReadyResponse;
            return shellResponse;
        }

        @Override
        public void pushScript(byte[] plaintext, String remote) {
            scriptPushes++;
            lastScript = plaintext.clone();
        }

        @Override
        public void pushText(String text, String remote) { }

        @Override
        public void deleteTransientScripts(String... remotes) {
            cleanupCalls++;
            deletedPaths.addAll(java.util.Arrays.asList(remotes));
        }
    }
}

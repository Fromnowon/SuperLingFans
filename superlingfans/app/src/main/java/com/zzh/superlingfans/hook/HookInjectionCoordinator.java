package com.zzh.superlingfans.hook;

import android.content.Context;
import android.os.SystemClock;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.floating.FloatingActivityViewHostService;
import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;
import com.zzh.superlingfans.safemode.SafetyModeEventSink;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/** Prepares application hosts and performs one verified Hook injection transaction. */
final class HookInjectionCoordinator {
    interface ScriptResolver {
        @Nullable HookScriptRef resolve(@NonNull HookCatalog.Feature feature,
                                        @NonNull HookCatalog.HookPlan plan);
    }

    interface ResultFactory {
        @NonNull HookEngine.OperationResult create(@NonNull HookCatalog.Feature feature,
                                                   boolean success,
                                                   @NonNull String state,
                                                   @NonNull String message,
                                                   boolean desiredEnabled);
    }

    interface DiagnosticSink {
        void record(@NonNull HookCatalog.Feature feature,
                    @NonNull String stage,
                    @NonNull PluginDiagnosticLogStore.Level level,
                    @NonNull String summary,
                    @Nullable String detail,
                    int retryAttempt);
    }

    interface ExecutableProvider {
        @NonNull
        default String currentExecutable() {
            return currentExecutable(-1);
        }

        @NonNull String currentExecutable(int targetPid);
    }

    private static final String TAG = "SuperLingFansHook";
    private static final String APP_HOST_READY_MARKER = "LF_SUPERLINGFANS_APP_HOST_READY";

    private static final class ConcurrentAttempt {
        @NonNull final HookCatalog.HookPlan plan;
        @NonNull final HookScriptRef script;
        @NonNull final HookPlanInspector.InjectionTargetSnapshot beforeSnapshot;
        @NonNull final List<Integer> targetPids;
        @NonNull final List<Integer> identityTargets;
        @NonNull final List<HookProcessIdentity> beforeIdentities;
        @NonNull final HookPlanExecutor.PreparedExecution prepared;
        final int injectionPid;
        final long flowStartedAt;
        final long prepareStartedAt;
        final long scriptPreparedAt;

        ConcurrentAttempt(@NonNull HookCatalog.HookPlan plan,
                          @NonNull HookScriptRef script,
                          @NonNull HookPlanInspector.InjectionTargetSnapshot beforeSnapshot,
                          @NonNull List<Integer> targetPids,
                          @NonNull List<Integer> identityTargets,
                          @NonNull List<HookProcessIdentity> beforeIdentities,
                          @NonNull HookPlanExecutor.PreparedExecution prepared,
                          int injectionPid,
                          long flowStartedAt,
                          long prepareStartedAt,
                          long scriptPreparedAt) {
            this.plan = plan;
            this.script = script;
            this.beforeSnapshot = beforeSnapshot;
            this.targetPids = targetPids;
            this.identityTargets = identityTargets;
            this.beforeIdentities = beforeIdentities;
            this.prepared = prepared;
            this.injectionPid = injectionPid;
            this.flowStartedAt = flowStartedAt;
            this.prepareStartedAt = prepareStartedAt;
            this.scriptPreparedAt = scriptPreparedAt;
        }
    }

    @NonNull private final Context appContext;
    private final AdbShellClient adbClient;
    private final HookPlanExecutor planExecutor;
    private final HookLifecycleExecutor lifecycleExecutor;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookPlanInspector planInspector;
    private final HookSystemPropertyStore propertyStore;
    private final ScriptResolver scriptResolver;
    private final ResultFactory resultFactory;
    private final DiagnosticSink diagnosticSink;
    private final ExecutableProvider executableProvider;
    private final SafetyModeEventSink safetyModeEventSink;

    HookInjectionCoordinator(@NonNull Context context,
                             @NonNull AdbShellClient adbClient,
                             @NonNull HookPlanExecutor planExecutor,
                             @NonNull HookLifecycleExecutor lifecycleExecutor,
                             @NonNull HookProcessIdentityRegistry identityRegistry,
                             @NonNull HookPlanInspector planInspector,
                             @NonNull HookSystemPropertyStore propertyStore,
                             @NonNull ScriptResolver scriptResolver,
                             @NonNull ResultFactory resultFactory,
                             @NonNull DiagnosticSink diagnosticSink,
                             @NonNull ExecutableProvider executableProvider,
                             @NonNull SafetyModeEventSink safetyModeEventSink) {
        appContext = context.getApplicationContext();
        this.adbClient = adbClient;
        this.planExecutor = planExecutor;
        this.lifecycleExecutor = lifecycleExecutor;
        this.identityRegistry = identityRegistry;
        this.planInspector = planInspector;
        this.propertyStore = propertyStore;
        this.scriptResolver = scriptResolver;
        this.resultFactory = resultFactory;
        this.diagnosticSink = diagnosticSink;
        this.executableProvider = executableProvider;
        this.safetyModeEventSink = safetyModeEventSink;
    }

    @NonNull
    HookEngine.OperationResult inject(@NonNull HookCatalog.Feature feature,
                                      @NonNull HookCatalog.HookPlan plan) {
        return injectInternal(feature, plan, PreparedHookRequest.empty());
    }

    @NonNull
    HookEngine.OperationResult inject(@NonNull HookCatalog.Feature feature,
                                      @NonNull HookCatalog.HookPlan plan,
                                      @NonNull PreparedHookRequest request) {
        return injectInternal(feature, plan, request);
    }

    @NonNull
    HookEngine.OperationResult injectWithoutPreinspection(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.HookPlan plan) {
        return injectInternal(feature, plan, PreparedHookRequest.empty());
    }

    static boolean supportsConcurrentFixedPlans(@NonNull HookCatalog.Variant variant) {
        List<HookCatalog.HookPlan> plans = variant.allPlans();
        if (plans.size() < 2) return false;
        Set<String> targets = new LinkedHashSet<>();
        Set<String> properties = new LinkedHashSet<>();
        for (HookCatalog.HookPlan plan : plans) {
            if (plan.dynamicTargetProperty != null || plan.targetProcesses.length != 1
                    || plan.injectAllRunningTargets || plan.hasRuntimeTransition()
                    || plan.adoptableRuntime
                    || plan.shellManagedState || plan.hostPackage != null
                    || plan.hostServiceComponent != null
                    || !targets.add(plan.targetProcesses[0])
                    || !properties.add(plan.stateProp)
                    || !properties.add(plan.pidProp)
                    || !properties.add(plan.versionProp)) {
                return false;
            }
        }
        return true;
    }

    /**
     * 生命周期已确认新进程后，为互相独立的固定计划并发执行 attach。
     * 每个计划仍保留独立的注入前快照、输出校验和注入后身份复核。
     */
    @NonNull
    List<HookEngine.OperationResult> injectFixedPlansConcurrentlyWithoutPreinspection(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                    confirmedInjectionSnapshots) {
        if (!supportsConcurrentFixedPlans(variant)) {
            throw new IllegalArgumentException("当前计划不满足并发连接约束");
        }
        List<HookCatalog.HookPlan> plans = variant.allPlans();
        List<HookEngine.OperationResult> results = new ArrayList<>(
                Collections.nCopies(plans.size(), (HookEngine.OperationResult) null));
        String executable = executableProvider.currentExecutable();
        if (executable == null || executable.trim().isEmpty()) {
            HookEngine.OperationResult missing = result(feature, false,
                    "INJECTOR_MISSING", "请先安装或更新 lingfans 超级插件", true);
            Collections.fill(results, missing);
            return results;
        }

        List<ConcurrentAttempt> attempts = new ArrayList<>();
        List<Integer> attemptIndexes = new ArrayList<>();
        List<HookPlanInspector.InjectionTargetSnapshot> beforeSnapshots;
        if (confirmedInjectionSnapshots.isEmpty()) {
            beforeSnapshots = planInspector.readInjectionTargetSnapshots(plans);
        } else if (confirmedInjectionSnapshots.size() == plans.size()) {
            beforeSnapshots = confirmedInjectionSnapshots;
            Log.i(TAG, "复用生命周期注入快照 feature=" + feature.id
                    + ", plans=" + plans.size());
        } else {
            HookEngine.OperationResult failure = result(feature, false,
                    "VERIFICATION_FAILED", "无法确认运行状态，请刷新后重试", true);
            Collections.fill(results, failure);
            return results;
        }
        Set<Integer> uniqueSnapshotPids = new LinkedHashSet<>();
        for (HookPlanInspector.InjectionTargetSnapshot snapshot : beforeSnapshots) {
            if (!snapshot.success) continue;
            for (Integer pid : snapshot.targetPids) {
                if (!uniqueSnapshotPids.add(pid)) {
                    HookEngine.OperationResult failure = result(feature, false,
                            "VERIFICATION_FAILED", "目标服务状态重叠，请刷新后重试", true);
                    Collections.fill(results, failure);
                    return results;
                }
            }
        }
        for (int index = 0; index < plans.size(); index++) {
            HookCatalog.HookPlan plan = plans.get(index);
            long flowStartedAt = SystemClock.elapsedRealtime();
            try {
                HookScriptRef script = scriptResolver.resolve(feature, plan);
                if (script == null) {
                    results.set(index, result(feature, false, "SCRIPT_UNAVAILABLE",
                            "功能文件正在准备，通常十几秒内自动完成，无需操作", true));
                    continue;
                }
                HookPlanInspection existingRuntime = planInspector.inspect(feature, plan);
                if (existingRuntime.runtimeCompatible && existingRuntime.remoteProtocolComplete) {
                    diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.NORMAL,
                            "检测到同插件现有运行时，独立版避让复用",
                            "script=" + plan.scriptId + "; version=" + existingRuntime.remoteVersion
                                    + "; pid=" + existingRuntime.remotePid,
                            retryAttempt(feature.id));
                    results.set(index, result(feature, true, "RUNNING",
                            "已由桌面同插件运行时提供，独立版避让", true));
                    continue;
                }
                HookPlanInspector.InjectionTargetSnapshot beforeSnapshot =
                        beforeSnapshots.get(index);
                if (!beforeSnapshot.success) {
                    results.set(index, result(feature, false, "VERIFICATION_FAILED",
                            "无法确认运行状态，请刷新后重试", true));
                    continue;
                }
                List<Integer> targetPids = beforeSnapshot.targetPids;
                if (targetPids.isEmpty()) {
                    diagnostic(feature, "目标进程检查",
                            PluginDiagnosticLogStore.Level.ATTENTION,
                            plan.waitingMessage, "targetCount=0", retryAttempt(feature.id));
                    results.set(index, result(feature, false, "WAITING_TARGET",
                            plan.waitingMessage, true));
                    continue;
                }
                List<Integer> identityTargets =
                        Collections.singletonList(targetPids.get(0));
                List<HookProcessIdentity> beforeIdentities = identitiesForPids(
                        beforeSnapshot.identities, identityTargets);
                if (beforeIdentities == null) {
                    results.set(index, result(feature, false, "VERIFICATION_FAILED",
                            "无法确认运行状态，请刷新后重试", true));
                    continue;
                }
                List<HookProcessIdentity> stored = identityRegistry.load(feature.id, plan);
                Set<Integer> coveredTargets = plan.verifyTargetCoverage
                        ? coveredTargetsForPids(beforeSnapshot.agentCoveredTargets, identityTargets)
                        : null;
                List<Integer> injectionTargets = selectMissingTargets(
                        plan.verifyTargetCoverage, coveredTargets, identityTargets,
                        beforeIdentities, stored);
                diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.NORMAL,
                        "已找到目标进程，开始准备插件文件",
                        "targetPids=" + identityTargets + "; injectionPids=" + injectionTargets
                                + "; version=" + script.runtimeVersion,
                        retryAttempt(feature.id));
                if (injectionTargets.size() != 1) {
                    results.set(index, injectWithoutPreinspection(feature, plan));
                    continue;
                }
                long prepareStartedAt = SystemClock.elapsedRealtime();
                HookPlanExecutor.PreparedExecution prepared = planExecutor.prepare(
                        plan, script, PreparedHookRequest.empty());
                long scriptPreparedAt = SystemClock.elapsedRealtime();
                if (!identityRegistry.beginInjection(feature.id, plan, beforeIdentities)) {
                    prepared.close();
                    results.set(index, result(feature, false, "VERIFICATION_FAILED",
                            "无法保存运行状态，请重新应用", true));
                    continue;
                }
                attempts.add(new ConcurrentAttempt(plan, script, beforeSnapshot,
                        targetPids, identityTargets, beforeIdentities, prepared,
                        injectionTargets.get(0), flowStartedAt, prepareStartedAt,
                        scriptPreparedAt));
                attemptIndexes.add(index);
            } catch (Exception error) {
                Log.w(TAG, "并发 Hook 准备失败: " + feature.id + "/" + plan.planId, error);
                diagnostic(feature, "注入执行", PluginDiagnosticLogStore.Level.ERROR,
                        "插件文件准备或连接失败", error.toString(), retryAttempt(feature.id));
                results.set(index, result(feature, false, "VERIFICATION_FAILED",
                        "应用结果未确认，请重新应用", true));
            }
        }
        if (attempts.isEmpty()) return results;

        for (ConcurrentAttempt attempt : attempts) {
            diagnostic(feature, "注入执行", PluginDiagnosticLogStore.Level.NORMAL,
                    "开始连接目标服务", "pid=" + attempt.injectionPid + "; version="
                            + attempt.script.runtimeVersion, retryAttempt(feature.id));
        }
        long attachStartedAt = SystemClock.elapsedRealtime();
        long injectionCompletedAt;
        long cleanupCompletedAt;
        List<String> outputs = null;
        List<HookPlanInspector.InjectionTargetSnapshot> afterSnapshots = null;
        Exception executionError = null;
        try {
            if (attempts.size() == 1) {
                ConcurrentAttempt attempt = attempts.get(0);
                outputs = Collections.singletonList(planExecutor.executePrepared(
                        attempt.prepared, attempt.plan, executable, attempt.injectionPid));
            } else {
                List<HookPlanExecutor.PreparedInvocation> invocations = new ArrayList<>();
                for (ConcurrentAttempt attempt : attempts) {
                    invocations.add(new HookPlanExecutor.PreparedInvocation(
                            attempt.prepared, attempt.plan, executable, attempt.injectionPid));
                }
                HookPlanExecutor.ConcurrentExecution execution =
                        planExecutor.executePreparedConcurrently(invocations);
                outputs = execution.outputs;
                afterSnapshots = execution.afterSnapshots;
            }
        } catch (Exception error) {
            executionError = error;
        } finally {
            injectionCompletedAt = SystemClock.elapsedRealtime();
            if (attempts.size() == 1) {
                attempts.get(0).prepared.close();
            } else {
                List<HookPlanExecutor.PreparedExecution> prepared = new ArrayList<>();
                for (ConcurrentAttempt attempt : attempts) prepared.add(attempt.prepared);
                planExecutor.closePreparedBatch(prepared);
            }
            cleanupCompletedAt = SystemClock.elapsedRealtime();
        }
        if (executionError != null || outputs == null || outputs.size() != attempts.size()) {
            String detail = executionError == null ? "batchOutputCountMismatch"
                    : executionError.toString();
            for (int index = 0; index < attempts.size(); index++) {
                ConcurrentAttempt attempt = attempts.get(index);
                diagnostic(feature, "注入执行", PluginDiagnosticLogStore.Level.ERROR,
                        "插件文件准备或连接失败", detail, retryAttempt(feature.id));
                results.set(attemptIndexes.get(index), result(feature, false,
                        "VERIFICATION_FAILED", "应用结果未确认，请重新应用", true));
            }
            return results;
        }
        if (afterSnapshots == null) {
            List<HookCatalog.HookPlan> completedPlans = new ArrayList<>();
            for (ConcurrentAttempt attempt : attempts) completedPlans.add(attempt.plan);
            afterSnapshots = planInspector.readInjectionTargetSnapshots(completedPlans);
        }
        for (int index = 0; index < attempts.size(); index++) {
            ConcurrentAttempt attempt = attempts.get(index);
            try {
                results.set(attemptIndexes.get(index), finishConcurrentAttempt(
                        feature, attempt, outputs.get(index), afterSnapshots.get(index),
                        attachStartedAt,
                        injectionCompletedAt, cleanupCompletedAt,
                        attempts.size() > 1));
            } catch (Exception error) {
                Log.w(TAG, "并发 Hook 结果确认失败: " + feature.id + "/"
                        + attempt.plan.planId, error);
                diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                        "插件运行状态确认失败", error.toString(), retryAttempt(feature.id));
                results.set(attemptIndexes.get(index), result(feature, false,
                        "VERIFICATION_FAILED", "应用结果未确认，请重新应用", true));
            }
        }
        return results;
    }

    @NonNull
    private HookEngine.OperationResult finishConcurrentAttempt(
            @NonNull HookCatalog.Feature feature,
            @NonNull ConcurrentAttempt attempt,
            @NonNull String output,
            @NonNull HookPlanInspector.InjectionTargetSnapshot afterSnapshot,
            long attachStartedAt,
            long injectionCompletedAt,
            long cleanupCompletedAt,
            boolean concurrent) {
        HookCatalog.HookPlan plan = attempt.plan;
        if (HookPlanExecutor.outputIndicatesLockBusy(output)
                || HookPlanExecutor.outputIndicatesSystemNotReady(output)) {
            if (!identityRegistry.cancelInjection(feature.id, plan)) {
                return result(feature, false, "VERIFICATION_FAILED",
                        "无法保存运行状态，请重新应用", true);
            }
            String waitMsg = HookPlanExecutor.outputIndicatesLockBusy(output)
                    ? "目标正在执行另一项注入，稍后重试" : "系统尚未就绪，稍后自动重试";
            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ATTENTION,
                    waitMsg, output, retryAttempt(feature.id));
            return result(feature, false, "WAITING_TARGET", waitMsg, true);
        }
        if (HookPlanExecutor.outputIndicatesWaiting(plan, output)) {
            if (!identityRegistry.cancelInjection(feature.id, plan)) {
                return result(feature, false, "VERIFICATION_FAILED",
                        "无法保存运行状态，请重新应用", true);
            }
            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ATTENTION,
                    plan.waitingMessage, output, retryAttempt(feature.id));
            return result(feature, false, "WAITING_TARGET", plan.waitingMessage, true);
        }
        String failure = HookPlanExecutor.outputFailure(plan, PreparedHookRequest.empty(),
                attempt.script.runtimeVersion, output);
        if (failure != null) {
            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                    failure, output, retryAttempt(feature.id));
            return result(feature, false, "VERIFICATION_FAILED",
                    "应用结果未确认，请重新应用", true);
        }
        List<HookProcessIdentity> afterIdentities = afterSnapshot.success
                ? identitiesForPids(afterSnapshot.identities, attempt.identityTargets) : null;
        boolean identityStable = afterIdentities != null
                && samePidSet(attempt.targetPids, afterSnapshot.targetPids)
                && HookProcessIdentity.sameSet(attempt.beforeSnapshot.identities,
                afterSnapshot.identities);
        if (!identityStable) {
            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                    "目标服务在应用过程中发生变化", "identityStable=false",
                    retryAttempt(feature.id));
            return result(feature, false, "VERIFICATION_FAILED",
                    "目标服务已变化，请刷新后重试", true);
        }
        if (!identityRegistry.save(feature.id, plan, afterIdentities)) {
            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                    "无法保存插件运行身份", "identitySaved=false", retryAttempt(feature.id));
            return result(feature, false, "VERIFICATION_FAILED",
                    "无法保存运行状态，请重新应用", true);
        }
        long verificationCompletedAt = SystemClock.elapsedRealtime();
        safetyModeEventSink.recordInjection(feature.id, plan.planId,
                Arrays.asList(plan.targetProcesses), attempt.identityTargets);
        diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.NORMAL,
                "插件注入输出校验通过", "exitCode=0; requiredOutput=present"
                        + "; precheckMs=" + (attempt.prepareStartedAt - attempt.flowStartedAt)
                        + "; pushMs=" + (attempt.scriptPreparedAt - attempt.prepareStartedAt)
                        + "; attachMs=" + (injectionCompletedAt - attachStartedAt)
                        + "; cleanupMs=" + (cleanupCompletedAt - injectionCompletedAt)
                        + "; postVerifyMs=" + (verificationCompletedAt - cleanupCompletedAt)
                        + "; totalMs=" + (verificationCompletedAt - attempt.flowStartedAt)
                        + "; concurrent=" + concurrent,
                retryAttempt(feature.id));
        return HookEngine.OperationResult.ok("PENDING", "已请求连接");
    }

    @NonNull
    private HookEngine.OperationResult injectInternal(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.HookPlan plan,
            @NonNull PreparedHookRequest request) {
        HookScriptRef script = scriptResolver.resolve(feature, plan);
        if (script == null) {
            return result(feature, false, "SCRIPT_UNAVAILABLE",
                    "功能文件正在准备，通常十几秒内自动完成，无需操作", true);
        }
        String executable = executableProvider.currentExecutable();
        if (executable == null || executable.trim().isEmpty()) {
            diagnostic(feature, "运行环境", PluginDiagnosticLogStore.Level.ERROR,
                    "lingfans 超级插件参数不一致，已停止注入",
                    "injectorReady=false; executable=" + executable,
                    retryAttempt(feature.id));
            return result(feature, false, "INJECTOR_MISSING",
                    "请先安装或更新 lingfans 超级插件", true);
        }
        if (!prepareApplicationHost(feature, plan)) {
            diagnostic(feature, "宿主准备", PluginDiagnosticLogStore.Level.ERROR,
                    "悬浮应用宿主未就绪", "hostService=" + plan.hostServiceComponent,
                    retryAttempt(feature.id));
            return result(feature, false, "WAITING_TARGET", "正在准备悬浮应用", true);
        }
        HookPlanInspection existingRuntime = planInspector.inspect(feature, plan);
        if (existingRuntime.runtimeCompatible && existingRuntime.remoteProtocolComplete) {
            diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.NORMAL,
                    "检测到同插件现有运行时，独立版避让复用",
                    "script=" + plan.scriptId + "; version=" + existingRuntime.remoteVersion
                            + "; pid=" + existingRuntime.remotePid,
                    retryAttempt(feature.id));
            return result(feature, true, "RUNNING", "已由现有同插件运行时提供", true);
        }
        String liveRuntimeBlock = liveRuntimeBlockState(plan, existingRuntime);
        if (liveRuntimeBlock != null) {
            boolean mismatch = "RUNTIME_MISMATCH".equals(liveRuntimeBlock);
            diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.ERROR,
                    mismatch ? "现有共享运行时与当前插件不匹配" : "现有共享运行时等待接管",
                    "pid=" + existingRuntime.remotePid
                            + "; version=" + existingRuntime.remoteVersion,
                    retryAttempt(feature.id));
            return result(feature, false, liveRuntimeBlock,
                    mismatch ? "当前画中画运行环境不匹配，请重启后重试"
                            : "正在接管现有画中画运行环境",
                    true);
        }
        if (!plan.adoptableRuntime
                && existingRuntime.hasLiveVersionConflict(script.runtimeVersion)) {
            diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.ERROR,
                    "目标进程已存在其他版本实例，阻止重复注入",
                    "pid=" + existingRuntime.remotePid
                            + "; version=" + existingRuntime.remoteVersion,
                    retryAttempt(feature.id));
            return result(feature, false, "REAPPLY_REQUIRED",
                    "目标服务仍在运行旧版本，请重启后重新应用", true);
        }
        long injectionFlowStartedAt = SystemClock.elapsedRealtime();
        boolean useCombinedSnapshot = plan.dynamicTargetProperty == null
                && plan.targetProcesses.length > 0;
        HookPlanInspector.InjectionTargetSnapshot beforeSnapshot = useCombinedSnapshot
                ? planInspector.readInjectionTargetSnapshot(plan) : null;
        if (beforeSnapshot != null && !beforeSnapshot.success) {
            diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.ERROR,
                    "无法确认目标进程快照", "snapshotRead=false", retryAttempt(feature.id));
            return result(feature, false, "VERIFICATION_FAILED",
                    "无法确认运行状态，请刷新后重试", true);
        }
        HookPlanInspector.TargetPidSnapshot targetPidSnapshot = beforeSnapshot == null
                ? planInspector.readTargetPids(plan) : null;
        if (targetPidSnapshot != null && !targetPidSnapshot.success) {
            diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.ERROR,
                    "无法确认目标进程", "pidSnapshotRead=false", retryAttempt(feature.id));
            return result(feature, false, "VERIFICATION_FAILED",
                    "无法确认运行状态，请刷新后重试", true);
        }
        List<Integer> targetPids = beforeSnapshot != null
                ? beforeSnapshot.targetPids : targetPidSnapshot.targetPids;
        if (targetPids.isEmpty()) {
            diagnostic(feature, "目标进程检查", PluginDiagnosticLogStore.Level.ATTENTION,
                    plan.waitingMessage, "targetCount=0", retryAttempt(feature.id));
            return result(feature, false, "WAITING_TARGET", plan.waitingMessage, true);
        }
        try {
            List<Integer> identityTargets = plan.injectAllRunningTargets
                    ? targetPids : Collections.singletonList(targetPids.get(0));
            List<HookProcessIdentity> beforeIdentities;
            Set<Integer> snapshotCoveredTargets = null;
            if (beforeSnapshot != null) {
                beforeIdentities = identitiesForPids(
                        beforeSnapshot.identities, identityTargets);
                snapshotCoveredTargets = coveredTargetsForPids(
                        beforeSnapshot.agentCoveredTargets, identityTargets);
            } else {
                HookProcessIdentityRegistry.ReadResult before =
                        identityRegistry.read(identityTargets);
                beforeIdentities = before.success ? before.identities : null;
            }
            if (beforeIdentities == null) {
                diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.ERROR,
                        "无法确认目标进程身份", "identityRead=false", retryAttempt(feature.id));
                return result(feature, false, "VERIFICATION_FAILED",
                        "无法确认运行状态，请刷新后重试", true);
            }
            List<HookProcessIdentity> stored = identityRegistry.load(feature.id, plan);
            // /proc/<pid>/maps 只能证明进程中存在某个 Frida agent，不能证明当前
            // 计划的脚本已附着。多个计划共享同一进程时，不能把其他计划的 agent
            // 当作本计划覆盖证据；只有目录明确声明了同一计划的覆盖校验时才使用它。
            boolean inspectAgentCoverage = plan.verifyTargetCoverage;
            Set<Integer> agentCovered = inspectAgentCoverage
                    ? (beforeSnapshot == null
                    ? planInspector.findAgentCoveredTargets(identityTargets)
                    : snapshotCoveredTargets) : null;
            List<Integer> injectionTargets = selectMissingTargets(
                    inspectAgentCoverage, agentCovered,
                    identityTargets, beforeIdentities, stored);
            diagnostic(feature, "注入准备", PluginDiagnosticLogStore.Level.NORMAL,
                    "已找到目标进程，开始准备插件文件",
                    "targetPids=" + identityTargets + "; injectionPids=" + injectionTargets
                            + "; version=" + script.runtimeVersion,
                    retryAttempt(feature.id));
            if (injectionTargets.isEmpty()) {
                HookPlanInspection running = planInspector.inspect(feature, plan);
                if (!samePidSet(identityTargets, running.targetPids)
                        || !running.remoteProtocolComplete) {
                    String state = running.hasLiveVersionConflict(script.runtimeVersion)
                            ? "REAPPLY_REQUIRED" : "VERIFICATION_FAILED";
                    String message = "REAPPLY_REQUIRED".equals(state)
                            ? "目标服务仍在运行旧版本，请重启后重新应用"
                            : "当前运行状态未确认，请刷新后重试";
                    return result(feature, false, state, message, true);
                }
                HookProcessIdentityRegistry.ReadResult confirmed =
                        identityRegistry.read(identityTargets);
                if (!confirmed.success || !HookProcessIdentity.sameSet(
                        beforeIdentities, confirmed.identities)) {
                    return result(feature, false, "VERIFICATION_FAILED",
                            "目标服务已变化，请刷新后重试", true);
                }
                int livePid = identityTargets.get(0);
                boolean livePidMissing = !targetPids.contains(
                        parsePid(propertyStore.read(plan.pidProp)));
                if (livePidMissing
                        && !propertyStore.write(plan.pidProp, Integer.toString(livePid))) {
                    return result(feature, false, "VERIFICATION_FAILED",
                            "无法收敛运行状态，请刷新后重试", true);
                }
                if (!identityRegistry.save(feature.id, plan, confirmed.identities)) {
                    return result(feature, false, "VERIFICATION_FAILED",
                            "无法保存运行状态，请重新应用", true);
                }
                diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.NORMAL,
                        "目标进程集合已收敛，无需重复连接",
                        "targetPids=" + identityTargets, retryAttempt(feature.id));
                return HookEngine.OperationResult.ok("PENDING", "运行目标已更新");
            }
            long planPrepareStartedAt = SystemClock.elapsedRealtime();
            long scriptPreparedAt;
            long injectionCompletedAt;
            List<HookProcessIdentity> injectedIdentities = new ArrayList<>();
            if (stored != null) {
                for (HookProcessIdentity candidate : beforeIdentities) {
                    for (HookProcessIdentity existing : stored) {
                        if (candidate.sameInstance(existing)) {
                            injectedIdentities.add(candidate);
                            break;
                        }
                    }
                }
            }
            int newlyInjectedCount = 0;
            try (HookPlanExecutor.PreparedExecution prepared =
                         planExecutor.prepare(plan, script, request)) {
                scriptPreparedAt = SystemClock.elapsedRealtime();
                if (!identityRegistry.beginInjection(feature.id, plan, beforeIdentities)) {
                    return result(feature, false, "VERIFICATION_FAILED",
                            "无法保存运行状态，请重新应用", true);
                }
                for (Integer pid : injectionTargets) {
                    diagnostic(feature, "注入执行", PluginDiagnosticLogStore.Level.NORMAL,
                            "开始连接目标服务", "pid=" + pid + "; version="
                                    + script.runtimeVersion,
                            retryAttempt(feature.id));
                    String targetExecutable = executableProvider.currentExecutable(pid);
                    String output;
                    if (plan.scriptId.startsWith("amapauto_immersive_")
                            && !awaitForegroundTarget(plan, pid)) {
                        output = "hook_waiting_target reason=main_activity_missing\n"
                                + "LF_SUPERLINGFANS_EXIT:0";
                    } else {
                        if (targetExecutable.endsWith("lingfans-inject32")) {
                            SystemClock.sleep(3_000L);
                        }
                        output = planExecutor.executePrepared(prepared, plan,
                                targetExecutable, pid);
                    }
                    boolean preAttachRetryable = HookPlanExecutor.outputIndicatesLockBusy(output)
                            || HookPlanExecutor.outputIndicatesSystemNotReady(output);
                    if (preAttachRetryable || HookPlanExecutor.outputIndicatesWaiting(plan, output)) {
                        String waitMessage = HookPlanExecutor.outputIndicatesLockBusy(output)
                                ? "目标正在执行另一项注入，稍后重试"
                                : (HookPlanExecutor.outputIndicatesSystemNotReady(output)
                                ? "系统尚未就绪，稍后自动重试" : plan.waitingMessage);
                        boolean persisted = newlyInjectedCount == 0
                                ? identityRegistry.cancelInjection(feature.id, plan)
                                : identityRegistry.save(feature.id, plan, injectedIdentities);
                        if (!persisted) {
                            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                                    "无法更新未完成的运行状态", output, retryAttempt(feature.id));
                            return result(feature, false, "VERIFICATION_FAILED",
                                    "无法保存运行状态，请重新应用", true);
                        }
                        diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ATTENTION,
                                waitMessage, output, retryAttempt(feature.id));
                        return result(feature, false, "WAITING_TARGET", waitMessage, true);
                    }
                    String failure = HookPlanExecutor.outputFailure(
                            plan, request, script.runtimeVersion, output);
                    if (failure != null) {
                        if (newlyInjectedCount > 0 && !injectedIdentities.isEmpty()) {
                            identityRegistry.save(feature.id, plan, injectedIdentities);
                        }
                        diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                                failure, output, retryAttempt(feature.id));
                        Log.w(TAG, "Hook 结果未确认: " + feature.id + ": " + failure);
                        return result(feature, false, "VERIFICATION_FAILED",
                                "应用结果未确认，请重新应用", true);
                    }
                    for (HookProcessIdentity identity : beforeIdentities) {
                        if (identity.pid == pid) {
                            injectedIdentities.add(identity);
                            break;
                        }
                    }
                    newlyInjectedCount++;
                    if (plan.hasRuntimeTransition()) {
                        HookLifecycleExecutor.Result transition =
                                lifecycleExecutor.activateRuntimeTransition(
                                        plan, script.runtimeVersion, pid);
                        if (!transition.success) {
                            // 仅当目标进程已重启更换实例时才可取消注入标记；若原进程仍存活，
                            // 保存已注入身份防止下一轮对账二次叠加注入。
                            HookProcessIdentityRegistry.ReadResult currentCheck =
                                    identityRegistry.read(Collections.singletonList(pid));
                            boolean sameLiveInstance = currentCheck.success
                                    && hasAnyIdentityMatch(currentCheck.identities, beforeIdentities);
                            if (sameLiveInstance && !injectedIdentities.isEmpty()) {
                                identityRegistry.save(feature.id, plan, injectedIdentities);
                            } else {
                                identityRegistry.cancelInjection(feature.id, plan);
                            }
                            diagnostic(feature, "蓝牙模式切换",
                                    PluginDiagnosticLogStore.Level.ERROR,
                                    transition.message, "pid=" + pid,
                                    retryAttempt(feature.id));
                            return result(feature, false, "VERIFICATION_FAILED",
                                    transition.message, true);
                        }
                    }
                    if (plan.shellManagedState && !writeShellManagedState(
                            feature, plan, script.runtimeVersion, pid)) {
                        diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                                "无法登记宿主运行状态", "pid=" + pid,
                                retryAttempt(feature.id));
                        return result(feature, false, "VERIFICATION_FAILED",
                                "无法确认悬浮应用状态，请重新应用", true);
                    }
                }
                injectionCompletedAt = SystemClock.elapsedRealtime();
            }
            long cleanupCompletedAt = SystemClock.elapsedRealtime();
            List<HookProcessIdentity> afterIdentities;
            boolean identityStable;
            if (beforeSnapshot != null) {
                HookPlanInspector.InjectionTargetSnapshot afterSnapshot =
                        planInspector.readInjectionTargetSnapshot(plan);
                afterIdentities = afterSnapshot.success
                        ? identitiesForPids(afterSnapshot.identities, identityTargets) : null;
                identityStable = afterIdentities != null
                        && samePidSet(targetPids, afterSnapshot.targetPids)
                        && HookProcessIdentity.sameSet(
                        beforeSnapshot.identities, afterSnapshot.identities);
            } else {
                HookProcessIdentityRegistry.ReadResult after =
                        identityRegistry.read(identityTargets);
                afterIdentities = after.success ? after.identities : null;
                identityStable = afterIdentities != null
                        && HookProcessIdentity.sameSet(beforeIdentities, afterIdentities);
            }
            if (!identityStable) {
                diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                        "目标服务在应用过程中发生变化", "identityStable=false",
                        retryAttempt(feature.id));
                return result(feature, false, "VERIFICATION_FAILED",
                        "目标服务已变化，请刷新后重试", true);
            }
            if (!identityRegistry.save(feature.id, plan, afterIdentities)) {
                diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.ERROR,
                        "无法保存插件运行身份", "identitySaved=false", retryAttempt(feature.id));
                return result(feature, false, "VERIFICATION_FAILED",
                        "无法保存运行状态，请重新应用", true);
            }
            long verificationCompletedAt = SystemClock.elapsedRealtime();
            safetyModeEventSink.recordInjection(feature.id, plan.planId,
                    Arrays.asList(plan.targetProcesses), identityTargets);
            diagnostic(feature, "结果校验", PluginDiagnosticLogStore.Level.NORMAL,
                    "插件注入输出校验通过", "exitCode=0; requiredOutput=present"
                            + "; precheckMs=" + (planPrepareStartedAt - injectionFlowStartedAt)
                            + "; pushMs=" + (scriptPreparedAt - planPrepareStartedAt)
                            + "; attachMs=" + (injectionCompletedAt - scriptPreparedAt)
                            + "; cleanupMs=" + (cleanupCompletedAt - injectionCompletedAt)
                            + "; postVerifyMs=" + (verificationCompletedAt - cleanupCompletedAt)
                            + "; totalMs=" + (verificationCompletedAt - injectionFlowStartedAt),
                    retryAttempt(feature.id));
            return HookEngine.OperationResult.ok("PENDING", "已请求连接");
        } catch (Exception error) {
            Log.w(TAG, "Hook 执行失败: " + feature.id, error);
            diagnostic(feature, "注入执行", PluginDiagnosticLogStore.Level.ERROR,
                    "插件文件准备或连接失败", error.toString(), retryAttempt(feature.id));
            return result(feature, false, "VERIFICATION_FAILED",
                    "应用结果未确认，请重新应用", true);
        }
    }

    boolean prepareApplicationHost(@NonNull HookCatalog.Feature feature,
                                   @NonNull HookCatalog.HookPlan plan) {
        if (plan.hostPackage == null || plan.hostServiceComponent == null) return true;
        String packageArg = HookSystemPropertyStore.shellArg(plan.hostPackage);
        if (!FloatingActivityViewHostService.start(appContext, plan.hostServiceComponent)) {
            return false;
        }
        StringBuilder appOpsCommand = new StringBuilder();
        for (String appOp : plan.hostAppOps) {
            appOpsCommand.append("appops set ").append(packageArg).append(' ')
                    .append(HookSystemPropertyStore.shellArg(appOp))
                    .append(" allow && appops get ").append(packageArg).append(' ')
                    .append(HookSystemPropertyStore.shellArg(appOp)).append(" && ");
        }
        appOpsCommand.append("echo ").append(APP_HOST_READY_MARKER);
        String output = adbClient.execute(appOpsCommand.toString());
        if (!output.contains(APP_HOST_READY_MARKER)) return false;
        for (String appOp : plan.hostAppOps) {
            if (!output.contains(appOp + ": allow")) return false;
        }
        for (int attempt = 0; attempt < 12; attempt++) {
            if (!planInspector.findTargetPids(plan).isEmpty()) return true;
            try {
                Thread.sleep(250L);
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
                return false;
            }
        }
        return false;
    }

    @NonNull
    static List<Integer> selectIncrementalInjectionTargets(
            @NonNull List<HookProcessIdentity> current,
            @Nullable List<HookProcessIdentity> stored) {
        if (stored == null) {
            List<Integer> all = new ArrayList<>();
            for (HookProcessIdentity identity : current) all.add(identity.pid);
            return all;
        }
        List<Integer> added = new ArrayList<>();
        for (HookProcessIdentity candidate : current) {
            boolean alreadyInjected = false;
            for (HookProcessIdentity existing : stored) {
                if (candidate.sameInstance(existing)) {
                    alreadyInjected = true;
                    break;
                }
            }
            if (!alreadyInjected) added.add(candidate.pid);
        }
        return added;
    }

    /**
     * 选择本轮需要补投的目标 PID。
     * 启用覆盖校验且覆盖检查成功时，只补投缺少 agent 映射的进程；
     * 覆盖检查不可用或未启用时，回退到身份增量判定，避免对已注入进程重复注入。
     */
    @NonNull
    static List<Integer> selectMissingTargets(boolean verifyTargetCoverage,
                                              @Nullable Set<Integer> agentCoveredTargets,
                                              @NonNull List<Integer> identityTargets,
                                              @NonNull List<HookProcessIdentity> current,
                                              @Nullable List<HookProcessIdentity> stored) {
        if (!verifyTargetCoverage || agentCoveredTargets == null) {
            return selectIncrementalInjectionTargets(current, stored);
        }
        List<Integer> missing = new ArrayList<>(identityTargets);
        missing.removeAll(agentCoveredTargets);
        return missing;
    }

    @Nullable
    static String liveRuntimeBlockState(@NonNull HookCatalog.HookPlan plan,
                                        @NonNull HookPlanInspection inspection) {
        if (!plan.adoptableRuntime || !inspection.liveRuntimePresent) return null;
        return inspection.runtimeContractMatches || inspection.runtimeCompatible
                ? "RUNTIME_PRESENT" : "RUNTIME_MISMATCH";
    }

    @Nullable
    private static List<HookProcessIdentity> identitiesForPids(
            @NonNull List<HookProcessIdentity> identities,
            @NonNull List<Integer> expectedPids) {
        List<HookProcessIdentity> selected = new ArrayList<>();
        for (Integer expectedPid : expectedPids) {
            HookProcessIdentity match = null;
            for (HookProcessIdentity identity : identities) {
                if (identity.pid != expectedPid) continue;
                if (match != null) return null;
                match = identity;
            }
            if (match == null) return null;
            selected.add(match);
        }
        return selected;
    }

    @NonNull
    private static Set<Integer> coveredTargetsForPids(
            @NonNull Set<Integer> coveredTargets,
            @NonNull List<Integer> expectedPids) {
        LinkedHashSet<Integer> selected = new LinkedHashSet<>();
        for (Integer pid : expectedPids) {
            if (coveredTargets.contains(pid)) selected.add(pid);
        }
        return selected;
    }

    private static boolean hasAnyIdentityMatch(@NonNull List<HookProcessIdentity> current,
                                               @NonNull List<HookProcessIdentity> expected) {
        for (HookProcessIdentity left : current) {
            for (HookProcessIdentity right : expected) {
                if (left.sameInstance(right)) return true;
            }
        }
        return false;
    }

    private static boolean samePidSet(@NonNull List<Integer> first,
                                      @NonNull List<Integer> second) {
        return first.size() == second.size()
                && new LinkedHashSet<>(first).equals(new LinkedHashSet<>(second));
    }

    private boolean writeShellManagedState(@NonNull HookCatalog.Feature feature,
                                           @NonNull HookCatalog.HookPlan plan,
                                           @NonNull String runtimeVersion,
                                           int pid) {
        if (!propertyStore.write(plan.pidProp, Integer.toString(pid))
                || !propertyStore.write(plan.versionProp, runtimeVersion)) return false;
        if (plan.profileProp != null && plan.expectedProfile != null
                && !propertyStore.write(plan.profileProp, plan.expectedProfile)) return false;
        if (plan.modeProp != null && plan.expectedMode != null
                && !propertyStore.write(plan.modeProp, plan.expectedMode)) return false;
        return propertyStore.write(plan.stateProp, "installed");
    }

    @NonNull
    private HookEngine.OperationResult result(@NonNull HookCatalog.Feature feature,
                                              boolean success,
                                              @NonNull String state,
                                              @NonNull String message,
                                              boolean desiredEnabled) {
        return resultFactory.create(feature, success, state, message, desiredEnabled);
    }

    private void diagnostic(@NonNull HookCatalog.Feature feature,
                            @NonNull String stage,
                            @NonNull PluginDiagnosticLogStore.Level level,
                            @NonNull String summary,
                            @Nullable String detail,
                            int retryAttempt) {
        diagnosticSink.record(feature, stage, level, summary, detail, retryAttempt);
    }

    private static int retryAttempt(@NonNull String featureId) {
        return 0;
    }

    private static int parsePid(@Nullable String raw) {
        if (raw == null) return -1;
        try {
            int pid = Integer.parseInt(raw.trim());
            return pid > 0 ? pid : -1;
        } catch (Exception ignored) {
            return -1;
        }
    }

    private boolean awaitForegroundTarget(@NonNull HookCatalog.HookPlan plan, int pid) {
        if (plan.targetProcesses.length == 0 || pid <= 0) return false;
        String targetProcess = plan.targetProcesses[0];
        // 快速非阻塞瞬检高德是否在前台，彻底消除后台驻留时 30s 死循环阻塞唯一串行恢复线程的问题；
        // 后续用户切入高德前台时由 AdbProcessEventStream 前台切换事件实时触发注入。
        String focus = adbClient.execute(
                "dumpsys activity activities | grep mResumedActivity | head -n 1");
        return focus.contains(targetProcess);
    }
}

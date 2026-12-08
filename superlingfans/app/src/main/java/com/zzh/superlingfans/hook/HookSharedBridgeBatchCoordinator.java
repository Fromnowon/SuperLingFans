package com.zzh.superlingfans.hook;

import android.os.SystemClock;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 方案二受控跨进程并发波次批注协调器：
 * 1. 前置单次脚本探针一次性读取所有候选目标 PID、身份与已有 marker，并优先推进非桌面共享插件；
 * 2. 不同目标 PID 最多 3 路并发在单条受控 ADB shell 波次脚本内并行执行（保留每 PID 独占 /proc/<pid>/stat flock 内核锁）；
 * 3. 同目标 PID 内的多脚本严格保持各自独立的 frida-java-bridge 与 QuickJS 运行时（单波同 PID 最多 3 项串行独立调用 lingfans-inject -e），
 *    杜绝跨脚本共享 Bridge 引发的 JNI GlobalRef 释放冲突；
 * 4. 每波次结束后单次校验全部 marker，任何未通过项自动降级由原单插件恢复链路补齐。
 */
final class HookSharedBridgeBatchCoordinator {
    private static final String TAG = "SuperLingFansBatch";
    static final int MAX_CONCURRENT_PROCESS_GROUPS = 3;
    static final int MAX_SCRIPTS_PER_PID_PER_WAVE = 3;
    private static final SecureRandom RANDOM = new SecureRandom();

    private static final class Candidate {
        @NonNull final HookCatalog.Feature feature;
        @NonNull final HookCatalog.Variant variant;
        @NonNull final HookCatalog.HookPlan plan;
        @NonNull final HookScriptRef scriptRef;
        final boolean configurable;
        @Nullable final HookFeatureBehavior behavior;
        @NonNull final String selected;
        @NonNull final PreparedHookRequest request;

        Candidate(@NonNull HookCatalog.Feature feature,
                  @NonNull HookCatalog.Variant variant,
                  @NonNull HookCatalog.HookPlan plan,
                  @NonNull HookScriptRef scriptRef,
                  boolean configurable,
                  @Nullable HookFeatureBehavior behavior,
                  @NonNull String selected,
                  @NonNull PreparedHookRequest request) {
            this.feature = feature;
            this.variant = variant;
            this.plan = plan;
            this.scriptRef = scriptRef;
            this.configurable = configurable;
            this.behavior = behavior;
            this.selected = selected;
            this.request = request;
        }
    }

    private static final class ProcessGroup {
        @NonNull final String targetProcess;
        final int pid;
        @NonNull final HookProcessIdentity beforeIdentity;
        @NonNull final String executable;
        @NonNull final List<Candidate> candidates = new ArrayList<>();
        @NonNull final List<String> remoteScripts = new ArrayList<>();
        @NonNull String remoteBatchOut = "";

        ProcessGroup(@NonNull String targetProcess,
                     int pid,
                     @NonNull HookProcessIdentity beforeIdentity,
                     @NonNull String executable) {
            this.targetProcess = targetProcess;
            this.pid = pid;
            this.beforeIdentity = beforeIdentity;
            this.executable = executable;
        }
    }

    private final HookRuntimeTransport transport;
    private final HookPlanExecutor planExecutor;
    private final HookPlanInspector planInspector;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookFeatureStateResolver featureStateResolver;
    private final HookScriptAccess scriptAccess;
    private final HookEngineProfileCoordinator profileCoordinator;
    private final HookEngineRuntimeState runtimeState;
    private final HookEngineResultRecorder resultRecorder;
    private final HookEngine.InjectorExecutableProvider executableProvider;
    private final HookFeaturePolicyGate policyGate;

    HookSharedBridgeBatchCoordinator(
            @NonNull HookRuntimeTransport transport,
            @NonNull HookPlanExecutor planExecutor,
            @NonNull HookPlanInspector planInspector,
            @NonNull HookProcessIdentityRegistry identityRegistry,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookScriptAccess scriptAccess,
            @NonNull HookEngineProfileCoordinator profileCoordinator,
            @NonNull HookEngineRuntimeState runtimeState,
            @NonNull HookEngineResultRecorder resultRecorder,
            @NonNull HookEngine.InjectorExecutableProvider executableProvider,
            @NonNull HookFeaturePolicyGate policyGate) {
        this.transport = transport;
        this.planExecutor = planExecutor;
        this.planInspector = planInspector;
        this.identityRegistry = identityRegistry;
        this.featureStateResolver = featureStateResolver;
        this.scriptAccess = scriptAccess;
        this.profileCoordinator = profileCoordinator;
        this.runtimeState = runtimeState;
        this.resultRecorder = resultRecorder;
        this.executableProvider = executableProvider;
        this.policyGate = policyGate;
    }

    /**
     * 将每个 PID 的候选列表拆成单波不超过 MAX_SCRIPTS_PER_PID_PER_WAVE 的切片，
     * 并按每波最多 MAX_CONCURRENT_PROCESS_GROUPS 个**互不相同 PID** 排波，
     * 既保证同 PID 严格串行又避免单波内脚本过多触发 shell 30s 超时。
     */
    @NonNull
    static <T> List<List<T>> buildDisjointPidWaves(@NonNull List<List<T>> perPidSlices,
                                                   int maxConcurrentGroups) {
        List<List<T>> waves = new ArrayList<>();
        int maxDepth = 0;
        for (List<T> slices : perPidSlices) {
            if (slices.size() > maxDepth) maxDepth = slices.size();
        }
        for (int depth = 0; depth < maxDepth; depth++) {
            List<T> roundItems = new ArrayList<>();
            for (List<T> slices : perPidSlices) {
                if (depth < slices.size()) {
                    roundItems.add(slices.get(depth));
                }
            }
            for (int start = 0; start < roundItems.size(); start += maxConcurrentGroups) {
                int end = Math.min(roundItems.size(), start + maxConcurrentGroups);
                waves.add(new ArrayList<>(roundItems.subList(start, end)));
            }
        }
        return waves;
    }

    /** 非共享插件排在桌面共享插件之前，使共存开机时独立版与桌面真正并行。 */
    @NonNull
    static List<String> orderNonSharedFirst(@NonNull Set<String> featureIds) {
        List<String> nonShared = new ArrayList<>();
        List<String> shared = new ArrayList<>();
        for (String id : featureIds) {
            if (HookToggleExecutionCoordinator.isDesktopSharedFeature(id)) {
                shared.add(id);
            } else {
                nonShared.add(id);
            }
        }
        nonShared.addAll(shared);
        return nonShared;
    }

    /**
     * 对一组待恢复插件执行批注（跨 PID 3 路并发 + 同 PID 共享单 Bridge 单次注入）。
     * 返回已确认进入 RUNNING 的 featureId 集合；未包含项由原单插件恢复链路自动补齐。
     */
    @NonNull
    Set<String> reconcileBatch(@NonNull Set<String> featureIds) {
        Set<String> succeeded = new LinkedHashSet<>();
        if (featureIds.size() < 2) return succeeded;
        long batchStartedAt = SystemClock.elapsedRealtime();
        VehicleProfileResolver.Profile profile = profileCoordinator.prepareProfile();
        String baseExecutable = runtimeState.injectorExecutable();
        if (baseExecutable.isEmpty()) return succeeded;

        // 共存模式（桌面进程在线）时排除全部桌面共享功能，确保桌面 100% 优先持有；
        // 独立模式（桌面未运行/已禁用）时全部符合条件的功能均可纳入极速批注。
        boolean desktopRunning = isDesktopProcessRunning();
        List<Candidate> eligible = new ArrayList<>();
        List<HookCatalog.HookPlan> eligiblePlans = new ArrayList<>();
        for (String featureId : orderNonSharedFirst(featureIds)) {
            HookCatalog.Feature feature = HookCatalog.find(featureId);
            if (feature == null || !featureStateResolver.isManagedDesired(feature)) continue;
            if (desktopRunning && HookToggleExecutionCoordinator.isDesktopSharedFeature(featureId)) {
                continue;
            }
            if (policyGate.blockingResult(feature) != null) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null || !variant.auxiliaryPlans.isEmpty()) continue;
            HookCatalog.HookPlan plan = variant.primaryPlan;
            if (!isBatchEligiblePlan(plan)) continue;
            HookScriptRef scriptRef = scriptAccess.resolve(feature, plan);
            if (scriptRef == null) continue;
            boolean configurable = featureStateResolver.isConfigurable(feature);
            HookFeatureBehavior behavior = configurable ? featureStateResolver.behavior(feature) : null;
            String selected = configurable ? featureStateResolver.desiredValue(feature) : "true";
            if (behavior != null) {
                if (behavior.checkRuntimeSupport(transport) != HookFeatureBehavior.RuntimeSupport.SUPPORTED) {
                    continue;
                }
                if (desktopRunning && behavior.shouldYieldToDesktop(transport)) {
                    continue;
                }
            }
            PreparedHookRequest request;
            try {
                request = behavior != null
                        ? behavior.prepare(selected, transport)
                        : PreparedHookRequest.empty();
            } catch (Exception ignored) {
                continue;
            }
            eligible.add(new Candidate(feature, variant, plan, scriptRef,
                    configurable, behavior, selected, request));
            eligiblePlans.add(plan);
        }
        if (eligible.size() < 2) {
            Log.i(TAG, "批量极速注入跳过 desktopRunning=" + desktopRunning
                    + ", input=" + featureIds.size() + ", eligible=" + eligible.size());
            return succeeded;
        }

        // 通过临时脚本一次性读取全部候选目标的 PID、身份与已有 marker，彻底规避 adbd 4KB A_OPEN 命令长度上限。
        Map<String, ProcessProbe> probesByProcess = probeTargetsViaScript(eligible);
        if (probesByProcess.isEmpty()) {
            Log.w(TAG, "批量极速注入前置探针为空，降级单注 eligible=" + eligible.size());
            return succeeded;
        }

        Map<Integer, ProcessGroup> groupsByPid = new LinkedHashMap<>();
        boolean targetsSystemServer = false;
        for (Candidate c : eligible) {
            ProcessProbe matchedProbe = null;
            for (String proc : c.plan.targetProcesses) {
                ProcessProbe probe = probesByProcess.get(proc);
                if (probe != null && probe.pid > 0 && probe.identity != null) {
                    matchedProbe = probe;
                    break;
                }
            }
            if (matchedProbe == null) continue;
            int pid = matchedProbe.pid;
            String livePid = matchedProbe.props.getOrDefault(c.plan.pidProp, "");
            String liveState = matchedProbe.props.getOrDefault(c.plan.stateProp, "");
            if (Integer.toString(pid).equals(livePid) && !liveState.isEmpty()) {
                continue;
            }
            String exe = executableProvider.verifiedExecutablePath(pid);
            if (exe.isEmpty() || exe.endsWith("lingfans-inject32")) continue;
            ProcessGroup group = groupsByPid.get(pid);
            if (group == null) {
                group = new ProcessGroup(matchedProbe.processName, pid, matchedProbe.identity, exe);
                groupsByPid.put(pid, group);
            }
            group.candidates.add(c);
            if ("system_server".equals(group.targetProcess)) {
                targetsSystemServer = true;
            }
        }
        if (groupsByPid.isEmpty()) {
            Log.i(TAG, "批量极速注入无可注分组 desktopRunning=" + desktopRunning
                    + ", eligible=" + eligible.size());
            return succeeded;
        }
        if (targetsSystemServer && !planExecutor.isSystemServerReady()) {
            // 暂移除 system_server 组，先让其他进程完成注入。
            groupsByPid.values().removeIf(g -> "system_server".equals(g.targetProcess));
            if (groupsByPid.isEmpty()) return succeeded;
        }

        // 按每波最多 3 个互不相同 PID 并发执行；同 PID 内脚本按单波最多 3 项切片并各自独立调用 lingfans-inject -e。
        List<List<ProcessGroup>> perPidSlices = new ArrayList<>(groupsByPid.size());
        for (ProcessGroup fullGroup : groupsByPid.values()) {
            List<ProcessGroup> slices = new ArrayList<>();
            for (int start = 0; start < fullGroup.candidates.size(); start += MAX_SCRIPTS_PER_PID_PER_WAVE) {
                int end = Math.min(fullGroup.candidates.size(), start + MAX_SCRIPTS_PER_PID_PER_WAVE);
                ProcessGroup slice = new ProcessGroup(
                        fullGroup.targetProcess, fullGroup.pid, fullGroup.beforeIdentity, fullGroup.executable);
                slice.candidates.addAll(fullGroup.candidates.subList(start, end));
                slices.add(slice);
            }
            perPidSlices.add(slices);
        }
        List<List<ProcessGroup>> waves = buildDisjointPidWaves(perPidSlices, MAX_CONCURRENT_PROCESS_GROUPS);
        for (List<ProcessGroup> wave : waves) {
            executeWave(wave, succeeded);
        }
        Log.i(TAG, "批量极速注入完成 desktopRunning=" + desktopRunning
                + ", eligible=" + eligible.size()
                + ", groups=" + groupsByPid.size()
                + ", waves=" + waves.size()
                + ", succeeded=" + succeeded.size() + " " + succeeded
                + ", elapsedMs=" + (SystemClock.elapsedRealtime() - batchStartedAt));
        return succeeded;
    }

    private void executeWave(@NonNull List<ProcessGroup> wave, @NonNull Set<String> succeeded) {
        List<String> cleanupPaths = new ArrayList<>();
        List<ProcessGroup> preparedGroups = new ArrayList<>();
        try {
            for (ProcessGroup group : wave) {
                if (!prepareGroupArtifacts(group, cleanupPaths)) continue;
                preparedGroups.add(group);
            }
            if (preparedGroups.isEmpty()) return;

            // 将整波并发脚本推送到远端临时文件后仅以 ~65 字节命令执行，彻底避免超过 adbd 4KB A_OPEN 载荷上限；
            // 末尾注释携带 EXIT_MARKER 文本让 AdbShellClient 自动切入 30s 注入超时预算。
            String waveScriptPath = "/data/local/tmp/lf_sf_wave_" + randomHex() + ".sh";
            cleanupPaths.add(waveScriptPath);
            StringBuilder script = new StringBuilder("#!/system/bin/sh\n");
            for (int i = 0; i < preparedGroups.size(); i++) {
                ProcessGroup group = preparedGroups.get(i);
                String jobCmd = buildGroupLockedCommand(group);
                script.append("( ").append(jobCmd).append(" ) >")
                        .append(shellArg(group.remoteBatchOut))
                        .append(" 2>&1 & lf_wave_job_").append(i).append("=$!\n");
            }
            for (int i = 0; i < preparedGroups.size(); i++) {
                script.append("wait \"$lf_wave_job_").append(i).append("\" >/dev/null 2>&1 || true\n");
            }
            script.append(buildPostWaveVerifyCommand(preparedGroups)).append('\n');
            for (int i = 0; i < preparedGroups.size(); i++) {
                script.append("printf '\\nLF_WAVE_OUT_").append(i).append("\\n'\n")
                        .append("sed 's/").append(HookPlanExecutor.EXIT_MARKER)
                        .append("/LF_WAVE_EXIT:/g' ").append(shellArg(preparedGroups.get(i).remoteBatchOut))
                        .append(" 2>/dev/null || true\n");
            }
            transport.pushText(script.toString(), waveScriptPath);
            String output = transport.shell(
                    "sh " + shellArg(waveScriptPath) + " # " + HookPlanExecutor.EXIT_MARKER);
            verifyAndCommitWave(preparedGroups, output, succeeded);
        } catch (Throwable error) {
            Log.w(TAG, "批量极速注入波次异常，将由单插件链路自动兜底", error);
        } finally {
            if (!cleanupPaths.isEmpty()) {
                transport.deleteTransientScripts(cleanupPaths.toArray(new String[0]));
            }
        }
    }

    private boolean prepareGroupArtifacts(@NonNull ProcessGroup group,
                                          @NonNull List<String> cleanupPaths) {
        try {
            group.remoteScripts.clear();
            for (Candidate c : group.candidates) {
                for (Map.Entry<String, String> entry : c.request.remoteTexts.entrySet()) {
                    transport.pushText(entry.getValue(), entry.getKey());
                }
            }
            String hex = randomHex();
            group.remoteBatchOut = "/data/local/tmp/lf_sf_batch_" + group.pid + "_" + hex + ".out";
            cleanupPaths.add(group.remoteBatchOut);
            for (int i = 0; i < group.candidates.size(); i++) {
                Candidate c = group.candidates.get(i);
                byte[] payload = c.scriptRef.readValidated();
                String scriptPath = "/data/local/tmp/lf_sf_batch_" + group.pid + "_" + i + "_" + hex + ".js";
                cleanupPaths.add(scriptPath);
                transport.pushScript(payload, scriptPath);
                group.remoteScripts.add(scriptPath);
            }
            for (Candidate c : group.candidates) {
                identityRegistry.beginInjection(c.feature.id, c.plan,
                        Collections.singletonList(group.beforeIdentity));
            }
            return true;
        } catch (Exception error) {
            Log.w(TAG, "准备批注分组失败 target=" + group.targetProcess + " pid=" + group.pid, error);
            return false;
        }
    }

    @NonNull
    private static String buildGroupLockedCommand(@NonNull ProcessGroup group) {
        StringBuilder props = new StringBuilder();
        for (Candidate c : group.candidates) {
            if (c.plan.hasHotDisable()) {
                props.append("setprop ").append(shellArg(c.plan.enabledProp))
                        .append(' ').append(shellArg(c.plan.enabledValue))
                        .append(" 2>/dev/null || true; ");
            }
        }
        StringBuilder injects = new StringBuilder("code=0");
        for (String remoteScript : group.remoteScripts) {
            injects.append("; chmod 644 ").append(shellArg(remoteScript))
                    .append(" && test -s ").append(shellArg(remoteScript))
                    .append(" && ").append(shellArg(group.executable))
                    .append(" -p ").append(group.pid)
                    .append(" -s ").append(shellArg(remoteScript))
                    .append(" -e; lf_sc=$?; if [ \"$lf_sc\" -ne 0 ]; then code=$lf_sc; fi");
        }
        String waitReady = buildSystemUiGroupWait(group);
        String inner = props.toString() + injects.toString() + waitReady
                + "; echo " + HookPlanExecutor.EXIT_MARKER + "$code";
        return HookPlanExecutor.withTargetInjectionLock(group.pid, inner);
    }

    @NonNull
    private static String buildSystemUiGroupWait(@NonNull ProcessGroup group) {
        if (!"com.android.systemui".equals(group.targetProcess)) return "";
        StringBuilder cond = new StringBuilder();
        for (Candidate c : group.candidates) {
            if (cond.length() > 0) cond.append(" && ");
            cond.append("[ \"$(getprop ").append(shellArg(c.plan.stateProp)).append(")\" = ")
                    .append(shellArg(c.plan.verifiedStateValue)).append(" ]")
                    .append(" && [ \"$(getprop ").append(shellArg(c.plan.pidProp)).append(")\" = ")
                    .append(shellArg(Integer.toString(group.pid))).append(" ]")
                    .append(" && [ \"$(getprop ").append(shellArg(c.plan.versionProp)).append(")\" = ")
                    .append(shellArg(c.scriptRef.runtimeVersion)).append(" ]");
            if (c.plan.methodsProp != null && c.plan.requiredMethodGroups.length > 0) {
                cond.append(" && lf_m=$(getprop ").append(shellArg(c.plan.methodsProp)).append(")");
                for (String reqGroup : c.plan.requiredMethodGroups) {
                    if (reqGroup == null || reqGroup.trim().isEmpty()) continue;
                    String[] alts = reqGroup.split("\\|");
                    cond.append(" && ( ");
                    boolean added = false;
                    for (String alt : alts) {
                        String trimmed = alt.trim();
                        if (trimmed.isEmpty()) continue;
                        if (added) cond.append(" || ");
                        cond.append("printf '%s\\n' \"$lf_m\" | grep -Fq ").append(shellArg(trimmed));
                        added = true;
                    }
                    if (!added) cond.append("true");
                    cond.append(" )");
                }
            }
        }
        return "; if [ \"$code\" = 0 ]; then lf_r=0; until " + cond
                + "; do lf_r=$((lf_r + 1)); if [ \"$lf_r\" -ge 100 ] || [ ! -d /proc/"
                + group.pid + " ]; then code=124; break; fi; sleep 0.1; done; fi";
    }

    @NonNull
    private static String buildPostWaveVerifyCommand(@NonNull List<ProcessGroup> groups) {
        StringBuilder sb = new StringBuilder("printf 'LF_WAVE_VERIFY_BEGIN\\n'");
        sb.append("; printf 'BOOT=%s\\n' \"$(cat /proc/sys/kernel/random/boot_id 2>/dev/null)\"");
        Set<String> propNames = new LinkedHashSet<>();
        for (ProcessGroup g : groups) {
            sb.append("; printf 'STAT_").append(g.pid).append("=%s\\n' \"$(cat /proc/")
                    .append(g.pid).append("/stat 2>/dev/null)\"");
            for (Candidate c : g.candidates) {
                propNames.add(c.plan.stateProp);
                propNames.add(c.plan.pidProp);
                propNames.add(c.plan.versionProp);
                if (c.plan.methodsProp != null) propNames.add(c.plan.methodsProp);
                if (c.plan.runtimeConfigHashProp != null) propNames.add(c.plan.runtimeConfigHashProp);
            }
        }
        for (String prop : propNames) {
            sb.append("; printf 'PROP:").append(prop).append("=%s\\n' \"$(getprop ")
                    .append(shellArg(prop)).append(" 2>/dev/null)\"");
        }
        sb.append("; printf 'LF_WAVE_VERIFY_END\\n'");
        return sb.toString();
    }

    private void verifyAndCommitWave(@NonNull List<ProcessGroup> groups,
                                     @NonNull String output,
                                     @NonNull Set<String> succeeded) {
        Map<String, String> props = new LinkedHashMap<>();
        Map<Integer, String> stats = new LinkedHashMap<>();
        String bootId = "";
        boolean inVerify = false;
        for (String rawLine : output.replace("\r", "").split("\n")) {
            if ("LF_WAVE_VERIFY_BEGIN".equals(rawLine)) { inVerify = true; continue; }
            if ("LF_WAVE_VERIFY_END".equals(rawLine)) { inVerify = false; continue; }
            if (!inVerify) continue;
            if (rawLine.startsWith("BOOT=")) {
                bootId = rawLine.substring(5).trim();
            } else if (rawLine.startsWith("STAT_")) {
                int eq = rawLine.indexOf('=');
                if (eq > 5) {
                    try {
                        stats.put(Integer.parseInt(rawLine.substring(5, eq)), rawLine.substring(eq + 1));
                    } catch (NumberFormatException ignored) { }
                }
            } else if (rawLine.startsWith("PROP:")) {
                int eq = rawLine.indexOf('=');
                if (eq > 5) {
                    props.put(rawLine.substring(5, eq), rawLine.substring(eq + 1).trim());
                }
            }
        }
        for (ProcessGroup group : groups) {
            String afterStat = stats.get(group.pid);
            HookProcessIdentity afterId = afterStat == null || bootId.isEmpty()
                    ? null : HookProcessIdentity.fromProcStat(bootId, group.pid, afterStat);
            boolean identityIntact = afterId != null && afterId.sameInstance(group.beforeIdentity);
            for (Candidate c : group.candidates) {
                boolean ok = identityIntact && matchesVerifiedMarkers(c, group.pid, props);
                if (!ok) {
                    identityRegistry.cancelInjection(c.feature.id, c.plan);
                    continue;
                }
                if (c.configurable && c.plan.hasRuntimeConfigUpdate()) {
                    try {
                        planExecutor.notifyRuntimeConfig(c.plan, c.request);
                    } catch (Exception ignored) {
                        identityRegistry.cancelInjection(c.feature.id, c.plan);
                        continue;
                    }
                }
                if (c.configurable && c.behavior != null) {
                    HookFeatureReadback readback = c.behavior.readActual(transport);
                    if (!c.behavior.actualMatches(c.selected, readback)) {
                        // 配置尚未读回匹配时交由原配置协调器重试/补通知，避免漏效。
                        identityRegistry.save(c.feature.id, c.plan,
                                Collections.singletonList(afterId));
                        continue;
                    }
                    c.behavior.commitSuccess(c.selected);
                    identityRegistry.save(c.feature.id, c.plan, Collections.singletonList(afterId));
                    resultRecorder.rememberConfigured(c.feature, "RUNNING",
                            featureStateResolver.appliedMessage(c.feature, c.selected),
                            c.selected, readback, true);
                } else {
                    identityRegistry.save(c.feature.id, c.plan, Collections.singletonList(afterId));
                    resultRecorder.remember(c.feature, "RUNNING", "已启用", true);
                }
                resultRecorder.diagnostic(c.feature, "运行确认", PluginDiagnosticLogStore.Level.NORMAL,
                        "批注运行正常", "pid=" + group.pid + "; batchSize=" + group.candidates.size()
                                + "; version=" + c.scriptRef.runtimeVersion, 0);
                succeeded.add(c.feature.id);
            }
        }
    }

    private static boolean matchesVerifiedMarkers(@NonNull Candidate c,
                                                  int pid,
                                                  @NonNull Map<String, String> props) {
        String state = props.getOrDefault(c.plan.stateProp, "");
        String pidStr = props.getOrDefault(c.plan.pidProp, "");
        String version = props.getOrDefault(c.plan.versionProp, "");
        boolean stateOk = c.plan.verifiedStateValue.equals(state)
                || (c.plan.healthyStates != null && c.plan.healthyStates.contains(state));
        if (!stateOk || !Integer.toString(pid).equals(pidStr)
                || !c.scriptRef.runtimeVersion.equals(version)) {
            return false;
        }
        if (c.plan.methodsProp != null && c.plan.requiredMethodGroups.length > 0) {
            String methods = props.getOrDefault(c.plan.methodsProp, "");
            for (String group : c.plan.requiredMethodGroups) {
                if (group == null || group.trim().isEmpty()) continue;
                boolean matched = false;
                for (String alt : group.split("\\|")) {
                    String trimmed = alt.trim();
                    if (!trimmed.isEmpty() && methods.contains(trimmed)) {
                        matched = true;
                        break;
                    }
                }
                if (!matched) return false;
            }
        }
        return true;
    }

    private static final class ProcessProbe {
        @NonNull final String processName;
        final int pid;
        @Nullable final HookProcessIdentity identity;
        @NonNull final Map<String, String> props;

        ProcessProbe(@NonNull String processName, int pid,
                     @Nullable HookProcessIdentity identity,
                     @NonNull Map<String, String> props) {
            this.processName = processName;
            this.pid = pid;
            this.identity = identity;
            this.props = props;
        }
    }

    @NonNull
    private Map<String, ProcessProbe> probeTargetsViaScript(@NonNull List<Candidate> candidates) {
        Set<String> processes = new LinkedHashSet<>();
        Set<String> propNames = new LinkedHashSet<>();
        for (Candidate c : candidates) {
            for (String proc : c.plan.targetProcesses) {
                if (proc != null && !proc.trim().isEmpty()) processes.add(proc.trim());
            }
            propNames.add(c.plan.stateProp);
            propNames.add(c.plan.pidProp);
        }
        String probePath = "/data/local/tmp/lf_sf_probe_" + randomHex() + ".sh";
        StringBuilder sh = new StringBuilder("#!/system/bin/sh\n");
        sh.append("printf 'LF_PROBE_BEGIN\\n'\n");
        sh.append("printf 'BOOT=%s\\n' \"$(cat /proc/sys/kernel/random/boot_id 2>/dev/null)\"\n");
        for (String proc : processes) {
            sh.append("p=$(pidof ").append(shellArg(proc))
                    .append(" 2>/dev/null | tr ' ' '\\n' | head -n 1)\n");
            sh.append("printf 'PROC:").append(proc).append("=%s\\n' \"$p\"\n");
            sh.append("if [ -n \"$p\" ] && [ -r \"/proc/$p/stat\" ]; then ");
            sh.append("printf 'STAT:").append(proc)
                    .append("=%s\\n' \"$(cat \"/proc/$p/stat\" 2>/dev/null)\"; fi\n");
        }
        for (String prop : propNames) {
            sh.append("printf 'PROP:").append(prop).append("=%s\\n' \"$(getprop ")
                    .append(shellArg(prop)).append(" 2>/dev/null)\"\n");
        }
        sh.append("printf 'LF_PROBE_END\\n'\n");
        String out;
        try {
            transport.pushText(sh.toString(), probePath);
            out = transport.shell("sh " + shellArg(probePath));
        } catch (Exception error) {
            Log.w(TAG, "前置批探针推送失败", error);
            return Collections.emptyMap();
        } finally {
            transport.deleteTransientScripts(probePath);
        }
        if (out.startsWith("ADB_") || !out.contains("LF_PROBE_BEGIN")
                || !out.contains("LF_PROBE_END")) {
            return Collections.emptyMap();
        }
        String bootId = "";
        Map<String, Integer> pids = new LinkedHashMap<>();
        Map<String, String> stats = new LinkedHashMap<>();
        Map<String, String> allProps = new LinkedHashMap<>();
        boolean active = false;
        for (String line : out.replace("\r", "").split("\n")) {
            if ("LF_PROBE_BEGIN".equals(line)) { active = true; continue; }
            if ("LF_PROBE_END".equals(line)) { active = false; continue; }
            if (!active) continue;
            if (line.startsWith("BOOT=")) {
                bootId = line.substring(5).trim();
            } else if (line.startsWith("PROC:")) {
                int eq = line.indexOf('=');
                if (eq > 5) {
                    String proc = line.substring(5, eq);
                    String val = line.substring(eq + 1).trim();
                    try {
                        int pid = Integer.parseInt(val);
                        if (pid > 0) pids.put(proc, pid);
                    } catch (NumberFormatException ignored) { }
                }
            } else if (line.startsWith("STAT:")) {
                int eq = line.indexOf('=');
                if (eq > 5) stats.put(line.substring(5, eq), line.substring(eq + 1));
            } else if (line.startsWith("PROP:")) {
                int eq = line.indexOf('=');
                if (eq > 5) allProps.put(line.substring(5, eq), line.substring(eq + 1).trim());
            }
        }
        if (bootId.isEmpty()) return Collections.emptyMap();
        Map<String, ProcessProbe> result = new LinkedHashMap<>();
        for (Map.Entry<String, Integer> entry : pids.entrySet()) {
            String proc = entry.getKey();
            int pid = entry.getValue();
            String stat = stats.get(proc);
            HookProcessIdentity id = stat == null
                    ? null : HookProcessIdentity.fromProcStat(bootId, pid, stat);
            if (id != null) {
                result.put(proc, new ProcessProbe(proc, pid, id, allProps));
            }
        }
        return result;
    }

    private boolean isDesktopProcessRunning() {
        String out = transport.shell(
                "echo PID=$(pidof com.zzh.launcher50s.alpha 2>/dev/null); "
                        + "echo DIS=$(pm list packages -d com.zzh.launcher50s.alpha 2>/dev/null)");
        if (out.startsWith("ADB_") || out.contains("com.zzh.launcher50s.alpha")) {
            return false;
        }
        for (String line : out.replace("\r", "").split("\n")) {
            if (line.startsWith("PID=") && !line.substring(4).trim().isEmpty()) {
                return true;
            }
        }
        return false;
    }

    private static boolean isBatchEligiblePlan(@NonNull HookCatalog.HookPlan plan) {
        return plan.targetProcesses.length >= 1
                && plan.dynamicTargetProperty == null
                && plan.hostServiceComponent == null
                && !plan.shellManagedState
                && !plan.injectAllRunningTargets
                && !plan.completeOnVerifiedOutput
                && plan.runtimeTransitionKey == null;
    }

    @NonNull
    private static String randomHex() {
        byte[] bytes = new byte[8];
        RANDOM.nextBytes(bytes);
        StringBuilder sb = new StringBuilder(16);
        for (byte b : bytes) sb.append(String.format("%02x", b & 0xff));
        return sb.toString();
    }

    @NonNull
    private static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }
}

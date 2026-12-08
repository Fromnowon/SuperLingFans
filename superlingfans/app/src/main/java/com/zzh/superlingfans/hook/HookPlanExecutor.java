package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

/** 统一准备动态参数、脚本并执行 Frida。 */
public final class HookPlanExecutor {
    public static final String EXIT_MARKER = "LF_SUPERLINGFANS_EXIT:";
    public static final String LOCK_BUSY_MARKER = "LF_SUPERLINGFANS_LOCK:BUSY";
    static final String SCRIPT_NOT_READY_MARKER = "LF_SUPERLINGFANS_SCRIPT:NOT_READY";
    static final String SYSTEM_READY_MARKER = "LF_SUPERLINGFANS_SYSTEM:READY";
    static final String SYSTEM_NOT_READY_MARKER = "LF_SUPERLINGFANS_SYSTEM:WAIT_TIMEOUT";
    private static final long SYSTEM_SERVER_READY_MAX_MS = 5_000L;
    private static final int LOCK_WAIT_ATTEMPTS = 150;
    private static final String BATCH_ITEM_BEGIN = "LF_SUPERLINGFANS_BATCH_ITEM_BEGIN:";
    private static final String BATCH_ITEM_END = "LF_SUPERLINGFANS_BATCH_ITEM_END:";
    private static final String BATCH_EXIT_MARKER = "LF_SUPERLINGFANS_BATCH_EXIT:";
    private static final int VERIFIED_OUTPUT_POLL_ATTEMPTS = 100;
    private static final SecureRandom RANDOM = new SecureRandom();
    interface Transport {
        @NonNull String shell(@NonNull String command);
        void pushScript(@NonNull byte[] plaintext, @NonNull String remote) throws Exception;
        void pushText(@NonNull String text, @NonNull String remote) throws Exception;
        void deleteTransientScripts(@NonNull String... remotes);
    }

    interface ScriptReader {
        @NonNull byte[] read(@NonNull HookScriptRef scriptRef,
                             @NonNull HookCatalog.HookPlan plan) throws Exception;
    }

    interface ScriptDecorator {
        @NonNull byte[] decorate(@NonNull byte[] plaintext,
                                 @NonNull HookScriptRef scriptRef,
                                 @NonNull HookCatalog.HookPlan plan);
    }

    static final class PreparedExecution implements AutoCloseable {
        private final HookPlanExecutor owner;
        private final HookCatalog.HookPlan plan;
        @NonNull final String runtimeVersion;
        @NonNull final String remoteScript;
        @NonNull final String remoteOutput;
        @NonNull final String remoteDiagnostic;
        @NonNull final String remoteBatchOutput;
        @NonNull final String[] remoteInputs;
        private boolean closed;
        private boolean batchExecuted;

        private PreparedExecution(@NonNull HookPlanExecutor owner,
                                   @NonNull HookCatalog.HookPlan plan,
                                   @NonNull String runtimeVersion,
                                   @NonNull String remoteScript,
                                   @NonNull String[] remoteInputs) {
            this.owner = owner;
            this.plan = plan;
            this.runtimeVersion = runtimeVersion;
            this.remoteScript = remoteScript;
            this.remoteInputs = remoteInputs.clone();
            remoteOutput = remoteScript + ".output";
            remoteDiagnostic = remoteScript + ".diagnostic";
            remoteBatchOutput = remoteScript + ".batch";
        }

        @Override
        public void close() {
            if (closed) return;
            closed = true;
            owner.cleanup(this);
        }
    }

    static final class PreparedInvocation {
        @NonNull final PreparedExecution prepared;
        @NonNull final HookCatalog.HookPlan plan;
        @NonNull final String fridaExecutable;
        final int pid;

        PreparedInvocation(@NonNull PreparedExecution prepared,
                           @NonNull HookCatalog.HookPlan plan,
                           @NonNull String fridaExecutable,
                           int pid) {
            this.prepared = prepared;
            this.plan = plan;
            this.fridaExecutable = fridaExecutable;
            this.pid = pid;
        }
    }

    static final class ConcurrentExecution {
        @NonNull final List<String> outputs;
        @NonNull final List<HookPlanInspector.InjectionTargetSnapshot> afterSnapshots;

        ConcurrentExecution(
                @NonNull List<String> outputs,
                @NonNull List<HookPlanInspector.InjectionTargetSnapshot> afterSnapshots) {
            this.outputs = outputs;
            this.afterSnapshots = afterSnapshots;
        }
    }

    private final Transport transport;
    private final ScriptReader scriptReader;
    private final ScriptDecorator scriptDecorator;

    public HookPlanExecutor(@NonNull HookRuntimeTransport transport) {
        this(new Transport() {
            @NonNull
            @Override
            public String shell(@NonNull String command) {
                return transport.shell(command);
            }

            @Override
            public void pushScript(@NonNull byte[] plaintext,
                                   @NonNull String remote) throws Exception {
                transport.pushScript(plaintext, remote);
            }

            @Override
            public void pushText(@NonNull String text,
                                 @NonNull String remote) throws Exception {
                transport.pushText(text, remote);
            }

            @Override
            public void deleteTransientScripts(@NonNull String... remotes) {
                transport.deleteTransientScripts(remotes);
            }
        }, (scriptRef, plan) -> scriptRef.readValidated(),
                (plaintext, scriptRef, plan) -> plaintext);
    }

    HookPlanExecutor(@NonNull Transport transport,
                     @NonNull ScriptReader scriptReader) {
        this(transport, scriptReader, (plaintext, scriptRef, plan) -> plaintext);
    }

    HookPlanExecutor(@NonNull Transport transport,
                     @NonNull ScriptReader scriptReader,
                     @NonNull ScriptDecorator scriptDecorator) {
        this.transport = transport;
        this.scriptReader = scriptReader;
        this.scriptDecorator = scriptDecorator;
    }

    @NonNull
    public String execute(@NonNull HookCatalog.HookPlan plan,
                          @NonNull HookScriptRef scriptRef,
                          @NonNull PreparedHookRequest request,
                          @NonNull String fridaExecutable,
                          int pid) throws Exception {
        try (PreparedExecution prepared = prepare(plan, scriptRef, request)) {
            return executePrepared(prepared, plan, fridaExecutable, pid);
        }
    }

    @NonNull
    PreparedExecution prepare(@NonNull HookCatalog.HookPlan plan,
                              @NonNull HookScriptRef scriptRef,
                              @NonNull PreparedHookRequest request) throws Exception {
        String remoteScript = randomRemoteScriptPath();
        PreparedExecution prepared = new PreparedExecution(
                this, plan, scriptRef.runtimeVersion, remoteScript,
                request.remoteTexts.keySet().toArray(new String[0]));
        byte[] plaintext = null;
        try {
            for (Map.Entry<String, String> entry : request.remoteTexts.entrySet()) {
                transport.pushText(entry.getValue(), entry.getKey());
            }
            plaintext = scriptReader.read(scriptRef, plan);
            byte[] decrypted = plaintext;
            plaintext = scriptDecorator.decorate(decrypted, scriptRef, plan);
            if (plaintext != decrypted) Arrays.fill(decrypted, (byte) 0);
            transport.pushScript(plaintext, remoteScript);
            Arrays.fill(plaintext, (byte) 0);
            plaintext = null;
            return prepared;
        } catch (Exception error) {
            prepared.close();
            throw error;
        } finally {
            if (plaintext != null) Arrays.fill(plaintext, (byte) 0);
        }
    }

    @NonNull
    String executePrepared(@NonNull PreparedExecution prepared,
                           @NonNull HookCatalog.HookPlan plan,
                           @NonNull String fridaExecutable,
                           int pid) {
        if (prepared.closed || prepared.plan != plan) {
            throw new IllegalStateException("功能文件准备会话无效");
        }
        if (targetsSystemServer(plan) && !isSystemServerReady()) {
            return SYSTEM_NOT_READY_MARKER + "\n" + EXIT_MARKER + "126";
        }
        return transport.shell(verifiedInjectionCommand(plan, fridaExecutable, pid,
                prepared.remoteScript, prepared.remoteOutput, prepared.remoteDiagnostic,
                prepared.runtimeVersion, prepared.remoteInputs));
    }

    /** 在同一个受控 ADB shell 内并发连接互相独立的目标进程。 */
    @NonNull
    ConcurrentExecution executePreparedConcurrently(
            @NonNull List<PreparedInvocation> invocations) {
        if (invocations.size() < 2) {
            throw new IllegalArgumentException("并发连接至少需要两个独立计划");
        }
        boolean systemServerTargeted = false;
        for (PreparedInvocation invocation : invocations) {
            if (targetsSystemServer(invocation.plan)) {
                systemServerTargeted = true;
                break;
            }
        }
        if (systemServerTargeted && !isSystemServerReady()) {
            throw new IllegalStateException("系统尚未就绪，稍后自动重试");
        }
        StringBuilder command = new StringBuilder();
        for (int index = 0; index < invocations.size(); index++) {
            PreparedInvocation invocation = invocations.get(index);
            PreparedExecution prepared = invocation.prepared;
            if (prepared.closed || prepared.plan != invocation.plan) {
                throw new IllegalStateException("功能文件准备会话无效");
            }
            prepared.batchExecuted = true;
            if (command.length() > 0) command.append(' ');
            command.append("( ").append(verifiedInjectionCommand(
                            invocation.plan, invocation.fridaExecutable, invocation.pid,
                            prepared.remoteScript, prepared.remoteOutput,
                            prepared.remoteDiagnostic, prepared.runtimeVersion,
                            prepared.remoteInputs))
                    .append(" ) >").append(shellArg(prepared.remoteBatchOutput))
                    .append(" 2>&1 & lf_batch_job_").append(index).append("=$!;");
        }
        for (int index = 0; index < invocations.size(); index++) {
            command.append(" wait \"$lf_batch_job_").append(index)
                    .append("\" >/dev/null 2>&1 || true;");
        }
        List<HookCatalog.HookPlan> plans = new ArrayList<>();
        List<Integer> processCounts = new ArrayList<>();
        for (PreparedInvocation invocation : invocations) {
            plans.add(invocation.plan);
            processCounts.add(invocation.plan.targetProcesses.length);
        }
        String snapshotCommand = HookPlanInspector.injectionTargetSnapshotsCommand(plans);
        if (snapshotCommand == null) {
            throw new IllegalStateException("无法建立并发连接后验命令");
        }
        command.append(' ').append(snapshotCommand).append(';');
        for (int index = 0; index < invocations.size(); index++) {
            PreparedExecution prepared = invocations.get(index).prepared;
            command.append(" printf '\\n").append(BATCH_ITEM_BEGIN).append(index)
                    .append("\\n'; sed 's/").append(EXIT_MARKER).append('/')
                    .append(BATCH_EXIT_MARKER).append("/g' ")
                    .append(shellArg(prepared.remoteBatchOutput))
                    .append("; printf '\\n").append(BATCH_ITEM_END).append(index)
                    .append("\\n';");
        }
        String output = transport.shell(command.toString());
        return new ConcurrentExecution(
                parseBatchOutputs(output, invocations.size()),
                HookPlanInspector.parseInjectionTargetSnapshotsFromCombinedOutput(
                        output, processCounts));
    }

    void closePreparedBatch(@NonNull List<PreparedExecution> executions) {
        List<String> remotes = new ArrayList<>();
        for (PreparedExecution prepared : executions) {
            if (prepared.owner != this || prepared.closed) continue;
            prepared.closed = true;
            collectCleanupPaths(prepared, remotes);
        }
        if (!remotes.isEmpty()) {
            transport.deleteTransientScripts(remotes.toArray(new String[0]));
        }
    }

    private void cleanup(@NonNull PreparedExecution prepared) {
        List<String> remotes = new ArrayList<>();
        collectCleanupPaths(prepared, remotes);
        transport.deleteTransientScripts(remotes.toArray(new String[0]));
    }

    private static void collectCleanupPaths(@NonNull PreparedExecution prepared,
                                            @NonNull List<String> remotes) {
        remotes.add(prepared.remoteScript);
        if (prepared.plan.completeOnVerifiedOutput) {
            remotes.add(prepared.remoteOutput);
            remotes.add(prepared.remoteDiagnostic);
        }
        if (prepared.batchExecuted) remotes.add(prepared.remoteBatchOutput);
    }

    @NonNull
    static String verifiedInjectionCommand(@NonNull HookCatalog.HookPlan plan,
                                           @NonNull String fridaExecutable,
                                           int pid,
                                           @NonNull String remoteScript,
                                           @NonNull String remoteOutput,
                                           @NonNull String remoteDiagnostic,
                                           @NonNull String runtimeVersion,
                                           @NonNull String[] remoteInputs) {
        StringBuilder readiness = new StringBuilder("chmod 644 ")
                .append(shellArg(remoteScript));
        for (String remoteInput : remoteInputs) {
            readiness.append(' ').append(shellArg(remoteInput));
        }
        readiness.append(" && test -s ").append(shellArg(remoteScript));
        for (String remoteInput : remoteInputs) {
            readiness.append(" && test -s ").append(shellArg(remoteInput));
        }
        return "if " + readiness + "; then "
                + injectionCommand(plan, fridaExecutable, pid, remoteScript,
                remoteOutput, remoteDiagnostic, runtimeVersion)
                + "; else echo " + SCRIPT_NOT_READY_MARKER + "; echo "
                + EXIT_MARKER + "125; fi";
    }

    @NonNull
    static String injectionCommand(@NonNull HookCatalog.HookPlan plan,
                                   @NonNull String fridaExecutable,
                                   int pid,
                                   @NonNull String remoteScript,
                                   @NonNull String remoteOutput,
                                   @NonNull String remoteDiagnostic,
                                   @NonNull String runtimeVersion) {
        return withTargetInjectionLock(pid, injectionCommandLocked(plan,
                fridaExecutable, pid, remoteScript, remoteOutput,
                remoteDiagnostic, runtimeVersion));
    }

    @NonNull
    private static String injectionCommandLocked(@NonNull HookCatalog.HookPlan plan,
                                                  @NonNull String fridaExecutable,
                                                  int pid,
                                                  @NonNull String remoteScript,
                                                  @NonNull String remoteOutput,
                                                  @NonNull String remoteDiagnostic,
                                                  @NonNull String runtimeVersion) {
        String injection = shellArg(fridaExecutable) + " -p " + pid + " -s "
                + shellArg(remoteScript) + " -e";
        if (!plan.completeOnVerifiedOutput) {
            String readiness = "";
            if (Arrays.asList(plan.targetProcesses).contains("com.android.systemui")) {
                StringBuilder condition = new StringBuilder();
                condition.append("[ \"$(getprop ").append(shellArg(plan.stateProp))
                        .append(")\" = ").append(shellArg(plan.verifiedStateValue)).append(" ]")
                        .append(" && [ \"$(getprop ").append(shellArg(plan.pidProp))
                        .append(")\" = ").append(shellArg(Integer.toString(pid))).append(" ]")
                        .append(" && [ \"$(getprop ").append(shellArg(plan.versionProp))
                        .append(")\" = ").append(shellArg(runtimeVersion)).append(" ]");
                if (plan.methodsProp != null && plan.requiredMethodGroups.length > 0) {
                    condition.append(" && lf_methods=$(getprop ").append(shellArg(plan.methodsProp))
                            .append(")");
                    for (String group : plan.requiredMethodGroups) {
                        if (group == null || group.trim().isEmpty()) continue;
                        String[] alternatives = group.split("\\|");
                        condition.append(" && ( ");
                        boolean added = false;
                        for (String alternative : alternatives) {
                            String trimmed = alternative.trim();
                            if (trimmed.isEmpty()) continue;
                            if (added) condition.append(" || ");
                            condition.append("printf '%s\\n' \"$lf_methods\" | grep -Fq ")
                                    .append(shellArg(trimmed));
                            added = true;
                        }
                        if (!added) condition.append("true");
                        condition.append(" )");
                    }
                }
                readiness = "; if [ \"$code\" = 0 ]; then lf_ready_attempt=0; until "
                        + condition + "; do lf_ready_attempt=$((lf_ready_attempt + 1)); "
                        + "if [ \"$lf_ready_attempt\" -ge 100 ] || [ ! -d /proc/" + pid
                        + " ]; then code=124; break; fi; sleep 0.1; done; fi";
            }
            return injection + "; code=$?" + readiness + "; echo " + EXIT_MARKER + "$code";
        }

        String verified = runtimeCompletionCondition(plan, pid, remoteOutput,
                runtimeVersion);
        String waiting = outputTokenCondition(remoteOutput, plan.waitingOutputTokens, false);
        String diagnosticWaiting = outputTokenCondition(
                remoteDiagnostic, plan.waitingOutputTokens, false);
        if (!waiting.isEmpty() && !diagnosticWaiting.isEmpty()) {
            waiting = waiting + " || " + diagnosticWaiting;
        } else if (waiting.isEmpty()) {
            waiting = diagnosticWaiting;
        }
        String combinedOutput = "cat " + shellArg(remoteOutput) + "; cat "
                + shellArg(remoteDiagnostic);
        return "since=\"$(date '+%m-%d %H:%M:%S.%3N')\"; "
                + "logcat -b all --pid=" + pid + " -v raw -T \"$since\" -s "
                + shellArg(plan.diagnosticTag + ":I") + " >" + shellArg(remoteDiagnostic)
                + " 2>&1 </dev/null & diagnostic_logger=$!; sleep 0.1; "
                + injection + " >" + shellArg(remoteOutput)
                + " 2>&1 & injector=$!; attempt=0; "
                + "while [ \"$attempt\" -lt " + VERIFIED_OUTPUT_POLL_ATTEMPTS + " ]; do "
                + "if " + verified + "; then "
                + "sleep 0.3; "
                + "kill -9 \"$injector\" >/dev/null 2>&1 || true; "
                + "kill -9 \"$diagnostic_logger\" >/dev/null 2>&1 || true; "
                + "wait \"$injector\" >/dev/null 2>&1 || true; "
                + "wait \"$diagnostic_logger\" >/dev/null 2>&1 || true; "
                + combinedOutput + "; echo " + EXIT_MARKER + "0; exit 0; fi; "
                + "if ! kill -0 \"$injector\" >/dev/null 2>&1; then "
                + "wait \"$injector\"; code=$?; "
                + "kill -9 \"$diagnostic_logger\" >/dev/null 2>&1 || true; "
                + "wait \"$diagnostic_logger\" >/dev/null 2>&1 || true; "
                + combinedOutput
                + "; echo " + EXIT_MARKER + "$code; exit 0; fi; "
                + "attempt=$((attempt + 1)); sleep 0.1; done; "
                + "kill -9 \"$injector\" >/dev/null 2>&1 || true; "
                + "kill -9 \"$diagnostic_logger\" >/dev/null 2>&1 || true; "
                + "wait \"$injector\" >/dev/null 2>&1 || true; "
                + "wait \"$diagnostic_logger\" >/dev/null 2>&1 || true; "
                + combinedOutput + "; "
                + (waiting.isEmpty()
                ? "echo " + EXIT_MARKER + "124"
                : "if " + waiting + "; then echo " + EXIT_MARKER + "0; else echo "
                        + EXIT_MARKER + "124; fi");
    }

    /** 目标 stat inode 的内核锁；子 shell 退出即释放，无锁文件。 */
    @NonNull
    static String withTargetInjectionLock(int pid, @NonNull String command) {
        // mksh 对额外 fd 设置 CLOEXEC，使用外层子 shell 的 stdin 持有 flock；
        // 内层命令用 ( command ) </dev/null 切断 stdin 继承，防止 lingfans-inject 派生的 logcat -b crash -B 等守护子进程永久泄漏锁；
        // 等锁上限 15s，兼顾另一端单次注入耗时与外层 30s 命令超时预算。
        return "( lf_lock_attempt=0; "
                + "until /system/bin/flock -xn 0 2>/dev/null; do "
                + "lf_lock_attempt=$((lf_lock_attempt + 1)); "
                + "if [ \"$lf_lock_attempt\" -ge " + LOCK_WAIT_ATTEMPTS + " ]; then "
                + "echo " + LOCK_BUSY_MARKER + "; exit 125; fi; sleep 0.1; done; "
                + "cat <&0 >/dev/null 2>&1 || exit 125; "
                + "( " + command + " ) </dev/null ) <" + shellArg("/proc/" + pid + "/stat")
                + "; lf_lock_result=$?; if [ \"$lf_lock_result\" -ne 0 ]; then echo "
                + EXIT_MARKER + "125; fi";
    }

    @NonNull
    private static String runtimeCompletionCondition(@NonNull HookCatalog.HookPlan plan,
                                                     int pid,
                                                     @NonNull String remoteOutput,
                                                     @NonNull String runtimeVersion) {
        StringBuilder condition = new StringBuilder("test -s ")
                .append(shellArg(remoteOutput));
        condition.append(" && [ \"$(getprop ").append(shellArg(plan.stateProp))
                .append(")\" = ").append(shellArg(plan.verifiedStateValue)).append(" ]")
                .append(" && [ \"$(getprop ").append(shellArg(plan.pidProp))
                .append(")\" = ").append(shellArg(Integer.toString(pid))).append(" ]")
                .append(" && [ \"$(getprop ").append(shellArg(plan.versionProp))
                .append(")\" = ").append(shellArg(runtimeVersion)).append(" ]")
                .append(" && [ -d ").append(shellArg("/proc/" + pid)).append(" ]");
        if (plan.profileProp != null && plan.expectedProfile != null) {
            condition.append(" && [ \"$(getprop ").append(shellArg(plan.profileProp))
                    .append(")\" = ").append(shellArg(plan.expectedProfile)).append(" ]");
        }
        if (plan.modeProp != null && plan.expectedMode != null) {
            condition.append(" && [ \"$(getprop ").append(shellArg(plan.modeProp))
                    .append(")\" = ").append(shellArg(plan.expectedMode)).append(" ]");
        }
        return condition.toString();
    }

    @NonNull
    private static String outputTokenCondition(@NonNull String remoteOutput,
                                               @NonNull String[] tokens,
                                               boolean requireAll) {
        if (tokens.length == 0) return "";
        StringBuilder condition = new StringBuilder();
        String separator = requireAll ? " && " : " || ";
        for (String token : tokens) {
            if (condition.length() > 0) condition.append(separator);
            condition.append("grep -Fq ").append(shellArg(token)).append(' ')
                    .append(shellArg(remoteOutput));
        }
        return condition.toString();
    }

    @NonNull
    static String randomRemoteScriptPath() {
        byte[] random = new byte[12];
        RANDOM.nextBytes(random);
        StringBuilder token = new StringBuilder(random.length * 2);
        for (byte value : random) token.append(String.format("%02x", value & 0xff));
        Arrays.fill(random, (byte) 0);
        return "/data/local/tmp/lf_superlingfans_" + token + ".js";
    }

    @NonNull
    static List<String> parseBatchOutputs(@Nullable String rawOutput, int expectedCount) {
        if (rawOutput == null || rawOutput.startsWith("ADB_") || expectedCount < 2) {
            throw new IllegalStateException("并发连接输出不完整");
        }
        String output = rawOutput.replace("\r", "");
        List<String> results = new ArrayList<>(expectedCount);
        int previousEnd = -1;
        for (int index = 0; index < expectedCount; index++) {
            String begin = BATCH_ITEM_BEGIN + index;
            String end = BATCH_ITEM_END + index;
            int beginIndex = output.indexOf(begin, previousEnd + 1);
            int endIndex = beginIndex < 0 ? -1 : output.indexOf(end, beginIndex + begin.length());
            if (beginIndex < 0 || endIndex < 0
                    || output.indexOf(begin, beginIndex + begin.length()) >= 0
                    || output.indexOf(end, endIndex + end.length()) >= 0) {
                throw new IllegalStateException("并发连接输出边界无效");
            }
            String item = output.substring(beginIndex + begin.length(), endIndex);
            if (item.startsWith("\n")) item = item.substring(1);
            if (item.endsWith("\n")) item = item.substring(0, item.length() - 1);
            results.add(item.replace(BATCH_EXIT_MARKER, EXIT_MARKER));
            previousEnd = endIndex + end.length();
        }
        return results;
    }

    public void updateRemoteTexts(@NonNull HookCatalog.HookPlan plan,
                                  @NonNull PreparedHookRequest request) throws Exception {
        if (request.remoteTexts.isEmpty()) {
            throw new IllegalArgumentException("没有可更新的功能参数");
        }
        List<String> temporaries = new ArrayList<>();
        try {
            StringBuilder verify = new StringBuilder();
            for (Map.Entry<String, String> entry : request.remoteTexts.entrySet()) {
                String temporary = entry.getKey() + ".lf.tmp";
                temporaries.add(temporary);
                transport.pushText(entry.getValue(), temporary);
                if (verify.length() > 0) verify.append(" && ");
                verify.append("test -s ").append(shellArg(temporary))
                        .append(" && mv -f ").append(shellArg(temporary)).append(' ')
                        .append(shellArg(entry.getKey()));
            }
            verify.append(" && echo LF_SUPERLINGFANS_CONFIG:READY");
            if (!transport.shell(verify.toString()).contains("LF_SUPERLINGFANS_CONFIG:READY")) {
                throw new IllegalStateException("功能参数校验失败");
            }
        } catch (Exception error) {
            if (!temporaries.isEmpty()) {
                transport.deleteTransientScripts(temporaries.toArray(new String[0]));
            }
            throw error;
        }
        notifyRuntimeConfig(plan, request);
    }

    public void notifyRuntimeConfig(@NonNull HookCatalog.HookPlan plan,
                                    @NonNull PreparedHookRequest request) throws Exception {
        if (!plan.hasRuntimeConfigUpdate()) return;
        String expectedHash = configHash(request.expectedValue);
        String command = runtimeConfigBroadcastCommand(plan, expectedHash);
        for (int attempt = 0; attempt < 2; attempt++) {
            transport.shell(command);
            String actualHash = firstLine(transport.shell(
                    "getprop " + plan.runtimeConfigHashProp));
            if (expectedHash.equals(actualHash)) return;
        }
        throw new RuntimeConfigNotConfirmedException();
    }

    static final class RuntimeConfigNotConfirmedException extends Exception {
        RuntimeConfigNotConfirmedException() {
            super("设置已保存，尚未确认生效");
        }
    }

    @NonNull
    static String runtimeConfigBroadcastCommand(@NonNull HookCatalog.HookPlan plan,
                                                @NonNull String expectedHash) {
        if (!plan.hasRuntimeConfigUpdate()) {
            throw new IllegalArgumentException("当前脚本未声明配置通知协议");
        }
        return "am broadcast --user 0 -a " + shellArg(plan.runtimeConfigAction)
                + " -p " + shellArg(plan.runtimeConfigTargetPackage)
                + " --es config_hash " + shellArg(expectedHash);
    }

    @NonNull
    static String configHash(@NonNull String value) {
        int hash = 0x811c9dc5;
        for (int index = 0; index < value.length(); index++) {
            hash ^= value.charAt(index);
            hash *= 0x01000193;
        }
        return String.format(java.util.Locale.ROOT, "%08x", hash);
    }

    @NonNull
    private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }

    public static boolean outputIndicatesWaiting(@NonNull HookCatalog.HookPlan plan,
                                                 @NonNull String output) {
        if (!output.contains(EXIT_MARKER + "0")) return false;
        for (String token : plan.waitingOutputTokens) {
            if (output.contains(token)) return true;
        }
        return false;
    }

    static boolean targetsSystemServer(@NonNull HookCatalog.HookPlan plan) {
        for (String target : plan.targetProcesses) {
            if ("system_server".equals(target)) return true;
        }
        return false;
    }

    private static final long SYSTEM_SERVER_READY_CACHE_TTL_NANOS = 30_000_000_000L;
    private volatile long systemServerReadyUntilNanos;

    boolean isSystemServerReady() {
        if (System.nanoTime() < systemServerReadyUntilNanos) {
            return true;
        }
        long startedAt = System.nanoTime();
        String output = transport.shell(systemServerReadyCommand());
        long elapsedMs = (System.nanoTime() - startedAt) / 1_000_000L;
        boolean ready = isSystemServerReadyOutput(output, elapsedMs);
        if (ready) {
            systemServerReadyUntilNanos = System.nanoTime() + SYSTEM_SERVER_READY_CACHE_TTL_NANOS;
        }
        return ready;
    }

    static boolean isSystemServerReadyOutput(@NonNull String output, long elapsedMs) {
        return elapsedMs >= 0L && elapsedMs <= SYSTEM_SERVER_READY_MAX_MS
                && output.contains(SYSTEM_READY_MARKER);
    }

    /**
     * 复用桌面端已验证的 system_server 快速就绪判据：开机完成、目标身份完整，
     * 并在同一受控 shell 内连续确认三次身份稳定；单次 ADB 调用仍由上层限制在 5 秒内。
     */
    @NonNull
    static String systemServerReadyCommand() {
        return "lf_attempt=0; lf_previous=; "
                + "while [ \"$lf_attempt\" -lt 3 ]; do "
                + "lf_boot=$(getprop sys.boot_completed 2>/dev/null); "
                + "if [ \"$lf_boot\" != '1' ]; then echo "
                + SYSTEM_NOT_READY_MARKER + "; exit 1; fi; "
                + "lf_pid=$(pidof system_server 2>/dev/null | tr ' ' '\\n' | head -1); "
                + "if [ -z \"$lf_pid\" ] || [ ! -r \"/proc/$lf_pid/stat\" ] "
                + "|| [ ! -r \"/proc/$lf_pid/cmdline\" ]; then echo "
                + SYSTEM_NOT_READY_MARKER + "; exit 1; fi; "
                + "lf_stat=$(cat \"/proc/$lf_pid/stat\" 2>/dev/null); "
                + "lf_rest=${lf_stat##*) }; set -- $lf_rest; lf_start=${20}; "
                + "lf_boot_id=$(cat /proc/sys/kernel/random/boot_id 2>/dev/null); "
                + "lf_cmd=$(tr '\\0' ' ' < \"/proc/$lf_pid/cmdline\" 2>/dev/null); "
                + "case \"$lf_pid\" in ''|*[!0-9]*) echo "
                + SYSTEM_NOT_READY_MARKER + "; exit 1;; esac; "
                + "case \"$lf_start\" in ''|*[!0-9]*) echo "
                + SYSTEM_NOT_READY_MARKER + "; exit 1;; esac; "
                + "if [ -z \"$lf_boot_id\" ]; then echo "
                + SYSTEM_NOT_READY_MARKER + "; exit 1; fi; "
                + "case \"$lf_cmd\" in system_server|system_server\\ *|*/system_server|*/system_server\\ *) "
                + ";; *) echo " + SYSTEM_NOT_READY_MARKER + "; exit 1;; esac; "
                + "lf_identity=\"$lf_boot_id:$lf_pid:$lf_start:$lf_cmd\"; "
                + "if [ -z \"$lf_previous\" ]; then lf_previous=$lf_identity; "
                + "elif [ \"$lf_previous\" != \"$lf_identity\" ]; then echo "
                + SYSTEM_NOT_READY_MARKER + "; exit 1; fi; "
                + "lf_attempt=$((lf_attempt+1)); "
                + "if [ \"$lf_attempt\" -lt 3 ]; then sleep 0.25; fi; "
                + "done; echo " + SYSTEM_READY_MARKER + "; exit 0";
    }

    public static boolean outputIndicatesLockBusy(@NonNull String output) {
        return output.contains(LOCK_BUSY_MARKER);
    }

    public static boolean outputIndicatesSystemNotReady(@NonNull String output) {
        return output.contains(SYSTEM_NOT_READY_MARKER);
    }

    @Nullable
    public static String outputFailure(@NonNull HookCatalog.HookPlan plan,
                                       @NonNull PreparedHookRequest request,
                                       @NonNull String runtimeVersion,
                                       @NonNull String output) {
        if (output.contains(LOCK_BUSY_MARKER)) {
            return "目标正在执行另一项注入，稍后重试";
        }
        if (output.contains(SYSTEM_NOT_READY_MARKER)) {
            return "系统尚未就绪，稍后自动重试";
        }
        if (!output.contains(EXIT_MARKER + "0")) return "连接失败";
        for (String token : plan.forbiddenOutputTokens) {
            if (output.contains(token)) return "目标服务不支持当前功能";
        }
        for (String token : plan.requiredOutputTokens) {
            String expected = token.replace("__LINGFANS_RUNTIME_VERSION__", runtimeVersion);
            if (!output.contains(expected)) return "连接未通过运行环境校验";
        }
        for (String token : request.requiredOutputTokens) {
            if (!output.contains(token)) return "原车状态回读不一致";
        }
        return null;
    }

    @NonNull
    private static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }
}

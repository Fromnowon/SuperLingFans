package com.zzh.superlingfans.hook;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.floating.FloatingActivityViewHostService;
import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;
import com.zzh.superlingfans.safemode.SafetyModeEvidenceCollector;
import com.zzh.superlingfans.safemode.SafetyModeStore;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.HashSet;

/**
 * 独立 Hook 生命周期：持久化用户意图、校验本地脚本身份并在目标进程变化后有限重试。
 */
public final class HookEngine {
    private static final String TAG = "SuperLingFansHook";

    public enum ConfigurationPreflightState { READY, NEED_RECONCILIATION, FAILED }

    public static final class ConfigurationPreflightResult {
        @NonNull public final ConfigurationPreflightState state;
        @NonNull public final String source;
        @NonNull public final String message;

        ConfigurationPreflightResult(@NonNull ConfigurationPreflightState state,
                                     @NonNull String source,
                                     @NonNull String message) {
            this.state = state;
            this.source = source;
            this.message = message;
        }
    }
    public static final class OperationResult {
        public final boolean success;
        public final String state;
        public final String message;
        public final boolean retryRequired;
        @NonNull public final String retryReason;
        public final long nextRetryDelayMillis;

        private OperationResult(boolean success, @NonNull String state, @NonNull String message) {
            this.success = success;
            this.state = state;
            this.message = message;
            retryRequired = HookReconciliationPolicy.shouldRetry(state);
            retryReason = retryRequired ? state : "";
            nextRetryDelayMillis = retryRequired ? 5_000L : 0L;
        }

        @NonNull
        static OperationResult ok(@NonNull String state, @NonNull String message) {
            return new OperationResult(true, state, message);
        }

        @NonNull
        static OperationResult fail(@NonNull String state, @NonNull String message) {
            return new OperationResult(false, state, message);
        }
    }

    /** 已开启功能供运行时生成用户可读巡检记录的最小状态。 */
    public static final class EnabledFeatureState {
        @NonNull
        public final String title;
        @NonNull
        public final String state;
        @NonNull
        public final String message;

        EnabledFeatureState(@NonNull String title,
                            @NonNull String state,
                            @NonNull String message) {
            this.title = title;
            this.state = state;
            this.message = message;
        }
    }

    /** 目录状态发生完整更新后的通知，不在引擎锁内回调。 */
    public interface StateListener {
        void onStateChanged();
    }

    public interface InjectorExecutableProvider {
        @NonNull
        default String verifiedExecutablePath() {
            return verifiedExecutablePath(-1);
        }

        @NonNull String verifiedExecutablePath(int targetPid);
    }

    @NonNull private final Context appContext;
    private final AdbShellClient adbClient;
    private final HookFeatureStateResolver featureStateResolver;
    private final SafetyModeCoordinator safetyModeCoordinator;
    private final HookLifecycleExecutor lifecycleExecutor;
    private final HookLifecycleActionCoordinator lifecycleActionCoordinator;
    private final HookEngineReadModel readModel;
    private final HookEngineConfigurationCoordinator configurationCoordinator;
    private final HookBootCycleCoordinator bootCycleCoordinator;
    private final Object operationLock = new Object();
    private final HookEngineCatalogState catalogState = new HookEngineCatalogState();
    private final HookEngineDiagnostics diagnostics;
    private final HookEngineRuntimeState runtimeState;
    private final HookEngineProfileCoordinator profileCoordinator;
    private final HookEngineResultRecorder resultRecorder;
    private final HookEngineReconciliationCoordinator reconciliationCoordinator;
    private final HookSharedBridgeBatchCoordinator sharedBridgeBatchCoordinator;
    private final HookEngineSafetyCoordinator safetyCoordinator;
    private final HookEngineFeatureCommandCoordinator featureCommandCoordinator;
    @Nullable
    private volatile StateListener stateListener;

    public HookEngine(@NonNull Context context,
                      @NonNull AdbShellClient adbClient,
                      @NonNull InjectorExecutableProvider injectorExecutableProvider) {
        appContext = context.getApplicationContext();
        this.adbClient = adbClient;
        HookRuntimeTransport transport = new HookRuntimeTransport(adbClient);
        HookPlanExecutor planExecutor = new HookPlanExecutor(transport);
        HookScriptRepository scriptRepository = new HookScriptRepository(appContext);
        lifecycleExecutor = new HookLifecycleExecutor(transport);
        HookFeatureBehaviorRegistry behaviorRegistry =
                new HookFeatureBehaviorRegistry(context.getApplicationContext());
        diagnostics = new HookEngineDiagnostics(appContext, adbClient);
        VehicleProfileResolver profileResolver = new VehicleProfileResolver(adbClient);
        HookEnginePreferenceStore preferenceStore = new HookEnginePreferenceStore(appContext);
        safetyModeCoordinator = new SafetyModeCoordinator(
                new SafetyModeStore(appContext),
                new SafetyModeEvidenceCollector(adbClient::execute));
        runtimeState = new HookEngineRuntimeState(profileResolver.current());
        featureStateResolver = new HookFeatureStateResolver(
                preferenceStore, behaviorRegistry, transport, runtimeState::profile,
                () -> !safetyModeCoordinator.isActive());
        resultRecorder = new HookEngineResultRecorder(
                catalogState, featureStateResolver, safetyModeCoordinator, diagnostics,
                preferenceStore);
        safetyModeCoordinator.setSnapshotProvider(resultRecorder::captureSafetySnapshotJson);
        HookScriptAccess scriptAccess = new HookScriptAccess(
                scriptRepository, runtimeState::profile, resultRecorder::result);
        HookFeaturePolicyGate policyGate = new HookFeaturePolicyGate(
                runtimeState::profile, resultRecorder::result);
        HookProcessIdentityRegistry identityRegistry = new HookProcessIdentityRegistry(
                transport, preferenceStore.preferences());
        HookPlanInspector planInspector = new HookPlanInspector(
                adbClient, identityRegistry, scriptAccess::expectedProtocolVersion);
        HookSystemPropertyStore propertyStore = new HookSystemPropertyStore(adbClient);
        TopbarResolvedOptionsCache topbarResolvedOptionsCache = new TopbarResolvedOptionsCache(
                preferenceStore.preferences());
        configurationCoordinator = new HookEngineConfigurationCoordinator(
                adbClient, transport, behaviorRegistry, catalogState,
                topbarResolvedOptionsCache, runtimeState::profile,
                scriptAccess::expectedProtocolVersion, this::notifyStateChanged);
        bootCycleCoordinator = new HookBootCycleCoordinator(
                adbClient, diagnostics, preferenceStore, configurationCoordinator,
                identityRegistry, featureStateResolver, runtimeState::profile,
                resultRecorder::diagnostic, safetyModeCoordinator);
        profileCoordinator = new HookEngineProfileCoordinator(
                profileResolver, injectorExecutableProvider, runtimeState,
                bootCycleCoordinator, configurationCoordinator, safetyModeCoordinator,
                diagnostics);
        HookInjectionCoordinator injectionCoordinator = new HookInjectionCoordinator(
                appContext, adbClient, planExecutor, lifecycleExecutor, identityRegistry,
                planInspector, propertyStore, scriptAccess::resolve, resultRecorder::result,
                resultRecorder::diagnostic,
                targetPid -> injectorExecutableProvider.verifiedExecutablePath(targetPid),
                safetyModeCoordinator);
        lifecycleActionCoordinator = new HookLifecycleActionCoordinator(
                preferenceStore, featureStateResolver, identityRegistry, lifecycleExecutor,
                planInspector, propertyStore, profileCoordinator::profileForUserOperation,
                resultRecorder::result, resultRecorder::diagnostic,
                scriptAccess::blockingResult, resultRecorder::remember,
                this::executeAfterLifecycleAction);
        HookExistingRuntimeAdopter existingRuntimeAdopter = new HookExistingRuntimeAdopter(
                identityRegistry, planInspector, resultRecorder::diagnostic);
        HookToggleExecutionCoordinator toggleExecutionCoordinator =
                new HookToggleExecutionCoordinator(
                featureStateResolver, transport, lifecycleExecutor, existingRuntimeAdopter,
                propertyStore, injectionCoordinator, planInspector, policyGate::blockingResult,
                scriptAccess::blockingResult, scriptAccess::expectedProtocolVersion,
                runtimeState::profile, () -> !runtimeState.injectorExecutable().isEmpty(),
                resultRecorder::result, resultRecorder::diagnostic);
        HookConfiguredFeatureCoordinator configuredFeatureCoordinator =
                new HookConfiguredFeatureCoordinator(
                featureStateResolver, transport, identityRegistry, propertyStore,
                injectionCoordinator, planInspector, planExecutor, toggleExecutionCoordinator,
                policyGate::blockingResult, scriptAccess::blockingResult,
                scriptAccess::expectedProtocolVersion,
                () -> !runtimeState.injectorExecutable().isEmpty(),
                resultRecorder::result, resultRecorder::diagnostic,
                resultRecorder::rememberConfigured);
        reconciliationCoordinator = new HookEngineReconciliationCoordinator(
                profileCoordinator, runtimeState, featureStateResolver,
                configuredFeatureCoordinator, toggleExecutionCoordinator,
                scriptAccess, resultRecorder);
        sharedBridgeBatchCoordinator = new HookSharedBridgeBatchCoordinator(
                transport, planExecutor, planInspector, identityRegistry,
                featureStateResolver, scriptAccess, profileCoordinator,
                runtimeState, resultRecorder, injectorExecutableProvider, policyGate);
        safetyCoordinator = new HookEngineSafetyCoordinator(
                runtimeState, featureStateResolver,
                lifecycleActionCoordinator, reconciliationCoordinator, resultRecorder,
                safetyModeCoordinator, adbClient, preferenceStore, profileCoordinator);
        readModel = new HookEngineReadModel(
                catalogState, featureStateResolver, scriptRepository, identityRegistry,
                planInspector, runtimeState::profile,
                () -> !runtimeState.injectorExecutable().isEmpty());
        featureCommandCoordinator = new HookEngineFeatureCommandCoordinator(
                safetyModeCoordinator, runtimeState, profileCoordinator, preferenceStore,
                featureStateResolver, transport, policyGate, scriptAccess, identityRegistry,
                configuredFeatureCoordinator, toggleExecutionCoordinator,
                lifecycleActionCoordinator, configurationCoordinator, catalogState, readModel,
                resultRecorder, adbClient);
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            boolean desired = featureStateResolver.isDesiredEnabled(feature.id);
            catalogState.initialize(feature, HookReconciliationPolicy.initialFeatureStatus(
                            feature, desired,
                            featureStateResolver.desiredValue(feature),
                            featureStateResolver.behavior(feature).restoreAvailable()),
                    ("multi_select_dialog".equals(feature.controlType)
                            || "topbar_config_dialog".equals(feature.controlType))
                            || "ordered_items_dialog".equals(feature.controlType));
        }
        configurationCoordinator.refreshLocalResolvedOptions(runtimeState.profile());
    }

    public void setProcessRestartObserver(@NonNull ProcessRestartObserver observer) {
        lifecycleExecutor.setProcessRestartObserver(observer);
    }

    /** 刷新车型、Frida 可用性和本地状态；不会无限重试。 */
    @NonNull
    public VehicleProfileResolver.Profile refresh() {
        VehicleProfileResolver.Profile refreshed;
        synchronized (operationLock) {
            refreshed = reconciliationCoordinator.refresh();
        }
        notifyStateChanged();
        return refreshed;
    }

    /** 设置手动车型覆盖；空串恢复自动识别。 */
    public void setManualVehicleModel(@Nullable String model) {
        profileCoordinator.setManualModel(model);
    }

    @NonNull
    public String manualVehicleModel() {
        return profileCoordinator.manualModel();
    }

    /** 单项协调入口，复用统一的车型解析、身份校验、注入和业务回读链路。 */
    @NonNull
    public OperationResult reconcileFeature(@NonNull String featureId) {
        OperationResult result;
        synchronized (operationLock) {
            result = reconciliationCoordinator.reconcileFeature(featureId);
        }
        notifyStateChanged();
        return result;
    }

    /** 批量极速协调入口：跨目标进程 3 路并发 + 同目标 PID 共享单 Bridge 单次注入。 */
    @NonNull
    public Set<String> reconcileBatch(@NonNull Set<String> featureIds) {
        Set<String> succeeded;
        synchronized (operationLock) {
            succeeded = sharedBridgeBatchCoordinator.reconcileBatch(featureIds);
        }
        if (!succeeded.isEmpty()) {
            notifyStateChanged();
        }
        return succeeded;
    }

    public static boolean isDesktopSharedFeature(@NonNull String featureId) {
        return HookToggleExecutionCoordinator.isDesktopSharedFeature(featureId);
    }

    /** 批量健康快照专用入口；主计划正常时不重复遍历和恢复其他计划。 */
    @NonNull
    public OperationResult reconcileHealthPlans(@NonNull String featureId,
                                                @NonNull Set<String> planIds) {
        OperationResult operationResult;
        synchronized (operationLock) {
            operationResult = reconciliationCoordinator.reconcileHealthPlans(featureId, planIds);
        }
        notifyStateChanged();
        return operationResult;
    }

    @NonNull
    public OperationResult markPreparationUnavailable(@NonNull String featureId,
                                                      @NonNull String state,
                                                      @NonNull String message) {
        synchronized (operationLock) {
            return reconciliationCoordinator.markPreparationUnavailable(
                    featureId, state, message);
        }
    }

    public void setStateListener(@Nullable StateListener listener) {
        stateListener = listener;
    }

    /** 仅反映当前 owner 可执行的持久化启用意图，不以目标进程是否存在作为条件。 */
    public boolean hasAnyDesiredEnabledFeatures() {
        return !filterAutomaticFeatureIds(readModel.desiredEnabledFeatureIds()).isEmpty();
    }

    /** 仅用于实时画中画就绪判断；调用方仍必须先完成本轮远端检查。 */
    public boolean isFeatureDesiredEnabled(@NonNull String featureId) {
        return featureStateResolver.isDesiredEnabled(featureId);
    }

    @NonNull
    public Set<String> desiredEnabledFeatureIds() {
        return readModel.desiredEnabledFeatureIds();
    }

    /** 应用自有宿主可由执行器主动启动，不需要按外部目标进程等待。 */
    public boolean waitingPlansIncludeApplicationHost(
            @NonNull String featureId, @NonNull Set<String> planIds) {
        synchronized (operationLock) {
            HookCatalog.Feature feature = HookCatalog.find(featureId);
            HookCatalog.Variant variant = feature == null
                    ? null : feature.resolve(runtimeState.profile());
            return variant != null && variant.hasApplicationHostPlan(planIds);
        }
    }

    /** 已启用插件的静态目标进程 → 功能 ID 映射，供进程事件监听器即时触发调和。 */
    @NonNull
    public Map<String, Set<String>> enabledTargetProcessMap() {
        synchronized (operationLock) {
            Map<String, Set<String>> source = readModel.enabledTargetProcessMap();
            Map<String, Set<String>> filtered = new LinkedHashMap<>();
            for (Map.Entry<String, Set<String>> entry : source.entrySet()) {
                Set<String> featureIds = filterAutomaticFeatureIds(entry.getValue());
                if (!featureIds.isEmpty()) {
                    filtered.put(entry.getKey(), featureIds);
                }
            }
            return Collections.unmodifiableMap(filtered);
        }
    }

    /** 已启用功能声明的辅助观察进程，不作为注入或自动恢复目标。 */
    @NonNull
    public Map<String, Set<String>> enabledObservedProcessMap() {
        synchronized (operationLock) {
            Map<String, Set<String>> source = readModel.enabledObservedProcessMap();
            Map<String, Set<String>> filtered = new LinkedHashMap<>();
            for (Map.Entry<String, Set<String>> entry : source.entrySet()) {
                Set<String> featureIds = filterAutomaticFeatureIds(entry.getValue());
                if (!featureIds.isEmpty()) {
                    filtered.put(entry.getKey(), featureIds);
                }
            }
            return Collections.unmodifiableMap(filtered);
        }
    }

    @NonNull
    public Set<String> desiredFeatureIdsNeedingScriptPreparation() {
        return filterAutomaticFeatureIds(
                readModel.desiredFeatureIdsNeedingScriptPreparation());
    }

    /** 补充批量快照无法静态枚举的动态目标，仍由统一调和队列执行注入。 */
    @NonNull
    public Set<String> dynamicTargetFeatureIdsNeedingReconciliation() {
        synchronized (operationLock) {
            return filterAutomaticFeatureIds(
                    readModel.dynamicTargetFeatureIdsNeedingReconciliation());
        }
    }

    /** 批量巡检补充发现的动态目标，保留到具体计划，禁止退化为整项恢复。 */
    @NonNull
    public Map<String, Set<String>> dynamicTargetPlansNeedingReconciliation() {
        synchronized (operationLock) {
            Map<String, Set<String>> source =
                    readModel.dynamicTargetPlansNeedingReconciliation();
            Map<String, Set<String>> filtered = new LinkedHashMap<>();
            for (Map.Entry<String, Set<String>> entry : source.entrySet()) {
                if (automaticWorkAllowed(entry.getKey())) {
                    filtered.put(entry.getKey(), entry.getValue());
                }
            }
            return Collections.unmodifiableMap(filtered);
        }
    }

    /** 健康快照使用的期望配置哈希，仅从本地持久化意图计算，不读取 ADB。 */
    @NonNull
    public Map<String, String> expectedRuntimeConfigHashes() {
        return readModel.expectedRuntimeConfigHashes();
    }

    /** 健康巡检只使用当前已验证 Variant 的脚本协议版本。 */
    @NonNull
    public Map<String, String> expectedScriptProtocolVersions() {
        return readModel.expectedScriptProtocolVersions();
    }

    @NonNull
    public Map<String, Set<String>> expectedProcessIdentities() {
        return readModel.expectedProcessIdentities();
    }

    /** 从目录中的相同运行计划推导联动项，不维护硬编码插件表。 */
    @NonNull
    public Set<String> relatedFeatureIds(@NonNull String featureId) {
        return readModel.relatedFeatureIds(featureId);
    }

    /** 重试由运行时队列管理，单项结果结束后引擎不再持有后台任务。 */
    public boolean isAutomaticRetryExhausted(@NonNull String featureId) {
        return true;
    }

    @NonNull
    public VehicleProfileResolver.Profile profile() {
        return runtimeState.profile();
    }


    /** 连接建立时准备批量健康检查元数据，不逐项读取插件状态或执行恢复。 */
    @NonNull
    public VehicleProfileResolver.Profile prepareHealthSnapshot() {
        synchronized (operationLock) {
            return reconciliationCoordinator.prepareHealthSnapshot();
        }
    }

    /** 用单次批量快照确认健康插件，避免再为每项执行重复 ADB 检查。 */
    public void applyHealthEvaluation(@NonNull HookHealthEvaluator.Evaluation evaluation) {
        boolean changed;
        synchronized (operationLock) {
            changed = reconciliationCoordinator.applyHealthEvaluation(evaluation);
        }
        if (changed) notifyStateChanged();
    }

    @NonNull
    public String getCatalogJson() {
        return readModel.catalogJson();
    }

    /** 插件效果预览可见性缓存（服务端 enabled-map），供页面打开时刷新。 */
    @NonNull
    public String getFeatureAvailabilityJson(@NonNull String featureId) {
        return readModel.featureAvailabilityJson(featureId);
    }

    public boolean beginFeatureConfigurationRead(@NonNull String featureId) {
        return catalogState.beginOptionResolution(featureId);
    }

    public void failFeatureConfigurationRead(@NonNull String featureId,
                                             @NonNull String message) {
        catalogState.markOptionResolution(featureId, "error", message);
        notifyStateChanged();
    }

    @NonNull
    public ConfigurationPreflightResult preflightFeatureConfiguration(@NonNull String featureId) {
        return configurationCoordinator.preflight(
                featureId, runtimeState.profile(), runtimeState.confirmedBootId());
    }

    /** 同步已启用插件声明的可选脚本 tag；未声明 tag 的插件仍有完整引擎日志。 */
    public void refreshPluginDiagnostics() {
        synchronized (operationLock) {
            profileCoordinator.synchronizeBootCycle();
            for (HookCatalog.Feature feature : HookCatalog.all()) {
                HookCatalog.Variant variant = feature.resolve(runtimeState.profile());
                if (variant != null && featureStateResolver.isManagedDesired(feature)) {
                    diagnostics.synchronize(feature, variant);
                }
            }
        }
    }

    public void recordSystemDiagnostic(@NonNull PluginDiagnosticLogStore.Level level,
                                       @NonNull String stage, @NonNull String summary) {
        diagnostics.recordSystem(level, stage, summary);
    }

    /** 本地诊断导出用：导出本启动周期的结构化诊断时间线。 */
    @NonNull
    public String getDiagnosticsJson() {
        return diagnostics.toJson(adbClient.isConnected());
    }

    /** 本地诊断导出用：当前开启插件声明的车机日志 tag，用于定向抓取 logcat。 */
    @NonNull
    public Set<String> getActiveDiagnosticTags() {
        return diagnosticTags();
    }

    /** 供运行时核对单项操作遮罩；只读取内存状态，不触发刷新、重试或持久化。 */
    @Nullable
    public HookCatalog.FeatureStatus getFeatureStatus(@NonNull String featureId) {
        return catalogState.status(featureId);
    }

    /**
     * 返回当前车机支持且用户明确开启的功能状态。
     *
     * <p>此方法不返回 Hook 命令、进程、远端文件或原始注入输出。</p>
     */
    @NonNull
    public List<EnabledFeatureState> getEnabledFeatureStates() {
        return readModel.enabledFeatureStates();
    }

    /** 安全模式门禁：active 期间所有插件按关闭意图处理，守护不再注入。 */
    public boolean isSafetyModeActive() {
        return safetyModeCoordinator.isActive();
    }

    @NonNull
    public String getSafetyModeJson() {
        return safetyModeCoordinator.snapshotJson();
    }

    /** 健康检查发现异常后扫描当前 boot 的 crash buffer，登记同周期归因崩溃。 */
    public void scanCurrentBootCrashIncidents() {
        safetyModeCoordinator.scanAndRecordCurrentBootIncidents(diagnosticTags());
        if (safetyModeCoordinator.isActive()) {
            diagnostics.recordSystem(PluginDiagnosticLogStore.Level.ERROR, "安全模式",
                    "检测到目标服务反复异常，已自动暂停全部插件");
        }
    }

    @NonNull
    private Set<String> diagnosticTags() {
        java.util.LinkedHashSet<String> tags = new java.util.LinkedHashSet<>();
        VehicleProfileResolver.Profile current = runtimeState.profile();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!featureStateResolver.isManagedDesired(feature)) continue;
            HookCatalog.Variant variant = feature.resolve(current);
            if (variant == null) continue;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                if (plan.diagnosticTag != null && !plan.diagnosticTag.isEmpty()) {
                    tags.add(plan.diagnosticTag);
                }
            }
        }
        return tags;
    }

    /**
     * 进入安全模式后的尽力热清理：只写热停用标记，不重启任何进程；
     * 失败只记录，不阻塞安全模式。
     */
    public void cleanupForSafetyMode() {
        boolean changed;
        synchronized (operationLock) {
            changed = safetyCoordinator.cleanupForSafetyMode();
        }
        if (changed) notifyStateChanged();
    }

    /** 用户解除安全模式：清空门禁与计数，并按原持久化意图重建目录状态。 */
    public boolean releaseSafetyMode() {
        synchronized (operationLock) {
            safetyCoordinator.releaseSafetyMode();
        }
        notifyStateChanged();
        return true;
    }

    @NonNull
    public String getRuntimeJson() {
        return readModel.runtimeJson();
    }

    @NonNull
    public OperationResult setEnabled(@NonNull String featureId, boolean enabled) {
        OperationResult result;
        synchronized (operationLock) {
            result = featureCommandCoordinator.setEnabled(featureId, enabled);
        }
        stopFloatingHostIfDisabled(featureId);
        notifyStateChanged();
        return result;
    }

    /** 模式选择器与布尔开关共享的值提交入口。 */
    @NonNull
    public OperationResult setFeatureValue(@NonNull String featureId, @NonNull String value) {
        OperationResult result;
        synchronized (operationLock) {
            result = featureCommandCoordinator.setFeatureValue(featureId, value);
        }
        stopFloatingHostIfDisabled(featureId);
        notifyStateChanged();
        return result;
    }

    public boolean wouldEnableFeatureValue(@NonNull String featureId,
                                           @NonNull String value) {
        return featureCommandCoordinator.wouldEnableFeatureValue(featureId, value);
    }

    /** 配置弹窗打开前执行通用运行时读取；关闭态只注入读取，不改变原车显示。 */
    @NonNull
    public OperationResult prepareFeatureConfiguration(@NonNull String featureId) {
        OperationResult result;
        synchronized (operationLock) {
            result = featureCommandCoordinator.prepareFeatureConfiguration(featureId);
        }
        notifyStateChanged();
        return result;
    }

    /** 结束旧承载进程，再由守护对新进程重新应用；绝不向旧 PID 重复注入。 */
    @NonNull
    public OperationResult restartAndReapply(@NonNull String featureId) {
        OperationResult result;
        synchronized (operationLock) {
            result = featureCommandCoordinator.restartAndReapply(featureId);
        }
        notifyStateChanged();
        return result;
    }

    /** 关闭持久化意图并清除当前承载进程中的 Hook。 */
    @NonNull
    public OperationResult disableAndClear(@NonNull String featureId) {
        OperationResult result;
        synchronized (operationLock) {
            result = featureCommandCoordinator.disableAndClear(featureId);
        }
        stopFloatingHostIfDisabled(featureId);
        notifyStateChanged();
        return result;
    }

    @NonNull
    private OperationResult executeAfterLifecycleAction(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            boolean forceReconciliation,
            @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                    confirmedInjectionSnapshots) {
        return featureCommandCoordinator.executeAfterLifecycleAction(
                feature, variant, forceReconciliation, confirmedInjectionSnapshots);
    }

    private void notifyStateChanged() {
        StateListener listener = stateListener;
        if (listener == null) {
            return;
        }
        try {
            listener.onStateChanged();
        } catch (Exception error) {
            Log.w(TAG, "状态监听回调失败", error);
        }
    }

    private void stopFloatingHostIfDisabled(@NonNull String featureId) {
        if (!"floating_activityview_hook".equals(featureId)
                || featureStateResolver.isDesiredEnabled(featureId)) return;
        FloatingActivityViewHostService.stop(appContext);
    }

    @NonNull
    private Set<String> filterAutomaticFeatureIds(@NonNull Set<String> source) {
        Set<String> filtered = new LinkedHashSet<>();
        for (String featureId : source) {
            if (automaticWorkAllowed(featureId)) {
                filtered.add(featureId);
            }
        }
        return Collections.unmodifiableSet(filtered);
    }

    private boolean automaticWorkAllowed(@NonNull String featureId) {
        return true;
    }

    @NonNull
    public static String safeFeatureReason(@NonNull String state, @Nullable String message) {
        return HookEngineResultRecorder.safeFeatureReason(state, message);
    }

}

package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbProcessEventStream;
import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.hook.OpenSourceMigration;
import com.zzh.superlingfans.hook.PluginPreparationCoordinator;
import com.zzh.superlingfans.injector.LingFansInjectorManager;
import com.zzh.superlingfans.status.SuperLingFansStatusStore;
import com.zzh.superlingfans.steering.SteeringRuleController;

/**
 * 独立应用唯一的 ADB、Hook 和方向盘规则运行时。
 *
 * <p>实例只能在用户已解锁后创建。Direct Boot 阶段由前台服务维护设备保护存活记录，
 * 不会触发本类、AndroidKeyStore 或普通用户存储读取。</p>
 */
public final class SuperLingFansRuntime {
    public interface StateListener {
        void onRuntimeStateChanged(@NonNull RuntimeSnapshot snapshot);
    }

    public interface GuardianCycleListener {
        void onGuardianCycleFinished();
    }

    /** 用户主动操作的真实完成回调；由 Bridge 异步信封转发给当前页面。 */
    public interface UserOperationCallback {
        void onComplete(boolean success, @NonNull String message);
    }

    public static final class RuntimeSnapshot {
        @NonNull
        public final String connectionState;
        @NonNull
        public final String message;
        public final boolean recoveringEnabledFeatures;
        public final boolean hasDesiredEnabledFeatures;

        RuntimeSnapshot(@NonNull String connectionState,
                        @NonNull String message,
                        boolean recoveringEnabledFeatures,
                        boolean hasDesiredEnabledFeatures) {
            this.connectionState = connectionState;
            this.message = message;
            this.recoveringEnabledFeatures = recoveringEnabledFeatures;
            this.hasDesiredEnabledFeatures = hasDesiredEnabledFeatures;
        }
    }

    private static final String TAG = "SuperLingFansRuntime";
    private static final String VEHICLE_MODEL_PREFERENCES = "superlingfans_vehicle_model";
    private static final String VEHICLE_MODEL_OVERRIDE = "vehicle_model_override";
    private static final Object INSTANCE_LOCK = new Object();
    @Nullable
    private static volatile SuperLingFansRuntime instance;

    private final Context appContext;
    private final AdbShellClient adbClient;
    private final HookEngine hookEngine;
    private final LingFansInjectorManager injectorManager;
    private final PluginPreparationCoordinator pluginPreparationCoordinator;
    private final HookInjectionTestGate hookInjectionTestGate;
    private final SteeringRuleController steeringRuleController;
    private final RuntimeWorkScheduler workScheduler;
    private final RuntimeStatePublisher statePublisher;
    private final SuperLingFansRuntimeReadModel readModel;
    private final RuntimeConnectionCoordinator connectionCoordinator;
    private final RuntimeHookReconciliationCoordinator reconciliationCoordinator;
    private final RuntimeGuardianCoordinator guardianCoordinator;
    private final RuntimeTaskExecutor taskExecutor;
    private final RuntimeFeatureOperationCoordinator featureOperationCoordinator;
    private final RuntimeUserOperationCoordinator userOperationCoordinator;
    /** 导出诊断日志入口；采集与导出都在独立线程，不占运行时调度。 */
    public final RuntimeDiagnosticExportCoordinator diagnosticExport;

    @NonNull
    public static SuperLingFansRuntime getInstance(@NonNull Context context) {
        SuperLingFansRuntime current = instance;
        if (current != null) {
            return current;
        }
        synchronized (INSTANCE_LOCK) {
            current = instance;
            if (current == null) {
                current = new SuperLingFansRuntime(context.getApplicationContext());
                instance = current;
            }
            return current;
        }
    }

    private SuperLingFansRuntime(@NonNull Context context) {
        appContext = context.getApplicationContext();
        // 迁移读取凭据加密偏好，必须等到解锁后的运行时初始化。
        OpenSourceMigration.run(appContext);
        SharedPreferences vehicleModelPreferences = appContext.getSharedPreferences(
                VEHICLE_MODEL_PREFERENCES, Context.MODE_PRIVATE);

        workScheduler = new RuntimeWorkScheduler();

        adbClient = new AdbShellClient(appContext);
        AdbProcessEventStream processEventStream = new AdbProcessEventStream(appContext);
        injectorManager = new LingFansInjectorManager(appContext, adbClient);
        hookEngine = new HookEngine(appContext, adbClient,
                injectorManager::verifiedExecutablePath);
        hookEngine.setManualVehicleModel(
                vehicleModelPreferences.getString(VEHICLE_MODEL_OVERRIDE, ""));
        pluginPreparationCoordinator = new PluginPreparationCoordinator(appContext);
        long processStartedElapsedMillis = android.os.Process.getStartElapsedRealtime();
        long processStartedAtMillis = System.currentTimeMillis() - Math.max(0L,
                android.os.SystemClock.elapsedRealtime() - processStartedElapsedMillis);
        hookInjectionTestGate = new HookInjectionTestGate(
                android.os.Process.myPid() + "-" + Long.toHexString(processStartedElapsedMillis),
                processStartedAtMillis);
        FeatureOperationTracker featureOperationTracker = new FeatureOperationTracker();
        RuntimeSteeringCaptureState steeringCaptureState = new RuntimeSteeringCaptureState();
        steeringRuleController = new SteeringRuleController(appContext, adbClient, hookEngine);
        statePublisher = new RuntimeStatePublisher(
                appContext, hookEngine::hasAnyDesiredEnabledFeatures);
        readModel = new SuperLingFansRuntimeReadModel(
                appContext, statePublisher, hookEngine, injectorManager, steeringRuleController,
                steeringCaptureState::rawCode, steeringCaptureState::rawAction,
                hookEngine::manualVehicleModel);
        RuntimeFacadeCallbacks callbacks = new RuntimeFacadeCallbacks(this);
        taskExecutor = new RuntimeTaskExecutor(workScheduler, statePublisher, callbacks);
        connectionCoordinator = new RuntimeConnectionCoordinator(
                appContext, adbClient, hookEngine, injectorManager,
                statePublisher, callbacks);
        guardianCoordinator = new RuntimeGuardianCoordinator(
                appContext, hookEngine, injectorManager, hookInjectionTestGate,
                workScheduler, statePublisher, connectionCoordinator, callbacks);
        reconciliationCoordinator = new RuntimeHookReconciliationCoordinator(
                adbClient, processEventStream, connectionCoordinator, hookEngine,
                hookInjectionTestGate, workScheduler, statePublisher,
                guardianCoordinator::generation, callbacks);
        guardianCoordinator.attachReconciliationCoordinator(reconciliationCoordinator);
        featureOperationCoordinator = new RuntimeFeatureOperationCoordinator(
                appContext, hookEngine, injectorManager,
                pluginPreparationCoordinator, featureOperationTracker,
                guardianCoordinator, reconciliationCoordinator,
                workScheduler, statePublisher, taskExecutor);
        userOperationCoordinator = new RuntimeUserOperationCoordinator(
                appContext, vehicleModelPreferences, hookEngine, connectionCoordinator,
                reconciliationCoordinator, taskExecutor, statePublisher,
                steeringRuleController, steeringCaptureState);
        diagnosticExport = new RuntimeDiagnosticExportCoordinator(
                appContext, adbClient, readModel, hookEngine);
        hookEngine.setProcessRestartObserver(
                reconciliationCoordinator.processRestartEventObserver());
        hookEngine.setStateListener(this::onHookStateChanged);
        injectorManager.setStateListener(snapshot -> notifyRuntimeStateListeners());
        // 定位优化：采集服务随开关启停，进程重启后要补一次；服务自己会按热停属性决定是否退出
        com.zzh.superlingfans.location.LocationProbeController.sync(appContext, true);
        recordSystemLog(PluginDiagnosticLogStore.Level.NORMAL, "启动", "已完成运行时初始化");
    }

    public void addStateListener(@NonNull StateListener listener) {
        statePublisher.addListener(listener);
    }

    public void removeStateListener(@Nullable StateListener listener) {
        statePublisher.removeListener(listener);
    }

    /** 当前进程已完整结束的后台检查次数，供启动页面区分“仍在检查”和终态失败。 */
    public long completedGuardianCycleCount() {
        return guardianCoordinator.completedCycleCount();
    }

    /** 车型档案仅在本次车机连接成功并完成识别后视为可用。 */
    public boolean isVehicleProfileKnown() {
        return hookEngine.profile().known;
    }

    public void addGuardianCycleListener(@NonNull GuardianCycleListener listener) {
        guardianCoordinator.addCycleListener(listener);
    }

    public void removeGuardianCycleListener(@Nullable GuardianCycleListener listener) {
        guardianCoordinator.removeCycleListener(listener);
    }

    @NonNull
    public HookInjectionTestGate.Snapshot getHookInjectionTestPause() {
        return hookInjectionTestGate.snapshot();
    }

    /**
     * 测试脚本期间只暂停自动巡检、调和与重试；用户手工操作及现有注入保持不变。
     */
    @NonNull
    public HookInjectionTestGate.Snapshot setHookInjectionTestPaused(boolean paused) {
        return guardianCoordinator.setHookInjectionTestPaused(paused);
    }

    /** Provider 刷新沿用既有快照协议，但实际检查只由共享运行时执行。 */
    @NonNull
    public SuperLingFansStatusStore.Snapshot requestProviderRefresh() {
        return guardianCoordinator.requestProviderRefresh();
    }

    /** 由前台服务调用；密集广播会合并为当前轮和最多一轮补偿巡检。 */
    public void requestGuardianCheck(@NonNull String reason) {
        guardianCoordinator.requestCheck(reason);
    }

    /** 服务销毁时停止本进程内的插件巡检；应用存活恢复由独立 Job/Alarm 负责。 */
    public void stopGuardianWork() {
        guardianCoordinator.stop();
    }

    public void connectVehicle() {
        connectVehicle(null);
    }

    public boolean connectVehicle(@Nullable UserOperationCallback callback) {
        return userOperationCoordinator.connectVehicle(callback);
    }

    public void refreshDevice() {
        refreshDevice(null);
    }

    public boolean refreshDevice(@Nullable UserOperationCallback callback) {
        return userOperationCoordinator.refreshDevice(callback);
    }

    @NonNull
    public String getInjectorStateJson() {
        return injectorManager.snapshot().toJson().toString();
    }

    public boolean isInjectorReady() {
        return injectorManager.isReady();
    }

    public boolean requiresInjectorForFeatureValue(@NonNull String featureId,
                                                   @NonNull String value) {
        return featureOperationCoordinator.requiresInjectorForFeatureValue(featureId, value);
    }

    public boolean refreshInjector() {
        return featureOperationCoordinator.refreshInjector();
    }

    public boolean installInjector() {
        return featureOperationCoordinator.installInjector();
    }

    @NonNull
    public String getStateJson() {
        return readModel.stateJson();
    }

    /** 供页面独立校准连接展示，避免复合状态读取异常被误判为断开。 */
    @NonNull
    public String getConnectionState() {
        return statePublisher.connectionState();
    }

    @NonNull
    public String getRuntimeMessage() {
        return statePublisher.message();
    }

    @NonNull
    public String manualVehicleModel() {
        return hookEngine.manualVehicleModel();
    }

    /** 设置手动车型覆盖；空串恢复自动识别。未知车型标识返回 false。 */
    public boolean setVehicleModel(@NonNull String model) {
        return userOperationCoordinator.setVehicleModel(model);
    }

    /** 手动车型切换的串行异步入口，避免与其他 ADB/Hook 用户操作并发。 */
    public boolean setVehicleModel(@NonNull String model,
                                   @Nullable UserOperationCallback callback) {
        return userOperationCoordinator.setVehicleModel(model, callback);
    }

    @NonNull
    public String getFeatureCatalogJson() {
        return readModel.featureCatalogJson();
    }

    @NonNull
    public String getSafetyModeJson() {
        return hookEngine.getSafetyModeJson();
    }

    /** 用户解除安全模式并立即请求守护恢复原插件状态。 */
    public boolean releaseSafetyMode() {
        return userOperationCoordinator.releaseSafetyMode();
    }

    @NonNull
    public String getFeatureAvailabilityJson(@NonNull String featureId) {
        return hookEngine.getFeatureAvailabilityJson(featureId);
    }

    public void recordSystemLog(@NonNull PluginDiagnosticLogStore.Level level,
                                @NonNull String stage, @NonNull String summary) {
        hookEngine.recordSystemDiagnostic(level, stage, summary);
    }

    public boolean setFeatureValue(@NonNull String featureId, @NonNull String value) {
        return featureOperationCoordinator.setFeatureValue(featureId, value);
    }

    public boolean prepareFeatureConfiguration(@NonNull String featureId) {
        return featureOperationCoordinator.prepareFeatureConfiguration(featureId);
    }

    @NonNull
    public String getSteeringRulesJson() {
        return steeringRuleController.getRulesJson();
    }

    @NonNull
    public String getSteeringCaptureJson() {
        return readModel.steeringCaptureJson();
    }

    public void refreshSteeringRules() {
        refreshSteeringRules(null);
    }

    public boolean refreshSteeringRules(@Nullable UserOperationCallback callback) {
        return userOperationCoordinator.refreshSteeringRules(callback);
    }

    public void saveSteeringRules(@NonNull String rulesJson) {
        saveSteeringRules(rulesJson, null);
    }

    public boolean saveSteeringRules(@NonNull String rulesJson,
                                     @Nullable UserOperationCallback callback) {
        return userOperationCoordinator.saveSteeringRules(rulesJson, callback);
    }

    public void startSteeringCapture() {
        userOperationCoordinator.startSteeringCapture();
    }

    public void stopSteeringCapture() {
        userOperationCoordinator.stopSteeringCapture();
    }

    public boolean setFeatureEnabled(@NonNull String featureId, boolean enabled) {
        return featureOperationCoordinator.setFeatureEnabled(featureId, enabled);
    }

    @NonNull
    public String featureEnableBlockCode(@NonNull String featureId) {
        return featureOperationCoordinator.featureEnableBlockCode(featureId);
    }

    @NonNull
    public String featureValueBlockCode(@NonNull String featureId, @NonNull String value) {
        return featureOperationCoordinator.featureValueBlockCode(featureId, value);
    }

    public boolean retryFeaturePreparation(@NonNull String featureId) {
        return featureOperationCoordinator.retryFeaturePreparation(featureId);
    }

    /** 用户确认后才下载并提交新脚本；已开启的功能会走统一重启重应用链路。 */
    public boolean restartAndReapplyFeature(@NonNull String featureId) {
        return featureOperationCoordinator.restartAndReapplyFeature(featureId);
    }

    public boolean disableAndClearFeature(@NonNull String featureId) {
        return featureOperationCoordinator.disableAndClearFeature(featureId);
    }

    /** 只读取当前功能是否明确开启，供统一清理协调器枚举使用。 */
    public boolean isFeatureDesiredEnabled(@NonNull String featureId) {
        return featureOperationCoordinator.isFeatureDesiredEnabled(featureId);
    }

    public void refreshHooks() {
        featureOperationCoordinator.refreshHooks();
    }

    private final java.util.concurrent.atomic.AtomicBoolean stateCallbackPending =
            new java.util.concurrent.atomic.AtomicBoolean(false);

    private void onHookStateChanged() {
        // 合并批量恢复期间连续产生的 STATE_CALLBACK，避免每恢复 1 个插件都插队全量序列化并同步 commit 落盘。
        if (!stateCallbackPending.compareAndSet(false, true)) {
            return;
        }
        taskExecutor.execute(RuntimeWorkScheduler.Priority.STATE_CALLBACK,
                "功能状态更新失败，请稍后重试", () -> {
            stateCallbackPending.set(false);
            featureOperationCoordinator.reconcilePendingFeatureOperations();
            // 冷启动时system_server需等待稳定，采集器可能已因热停属性未就绪退出。
            // 正式引擎状态收敛后按持久启用意图恢复应用采集，不另建注入或常驻链路。
            com.zzh.superlingfans.location.LocationProbeController.sync(appContext,
                    hookEngine.isFeatureDesiredEnabled(
                            com.zzh.superlingfans.location.LocationProbeController.FEATURE_ID));
            // Hook 的异步状态回调不能替代守护巡检：它可能只反映上一次进程的持久化 RUNNING。
            publishRuntimeSnapshotFromCoordinator();
        });
    }

    void publishFromCoordinator(@NonNull String state, @NonNull String message) {
        taskExecutor.publish(state, message);
    }

    void publishRuntimeSnapshotFromCoordinator() {
        boolean persist = !guardianCoordinator.isStatusRefreshInProgress()
                && !reconciliationCoordinator.hasPendingReconciliations();
        statePublisher.publishRuntimeSnapshot(readModel.featureCatalogJson(), persist);
    }

    void refreshProcessEventTargetsFromCoordinator() {
        reconciliationCoordinator.refreshProcessEventTargets();
    }

    void startProcessEventStreamFromCoordinator() {
        reconciliationCoordinator.startProcessEventStream();
    }

    boolean isGuardianTokenActiveFromCoordinator(long token) {
        return guardianCoordinator.isGuardianTokenActive(token);
    }

    @NonNull
    HookEngine.OperationResult prepareAndReconcileFeatureFromCoordinator(
            @NonNull String featureId) {
        return featureOperationCoordinator.prepareAndReconcileFeature(featureId);
    }

    private void notifyRuntimeStateListeners() {
        taskExecutor.notifyStateListeners();
    }

}

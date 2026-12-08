package com.zzh.superlingfans.ui;

import android.content.Context;
import android.content.res.Configuration;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog;
import com.zzh.superlingfans.runtime.SuperLingFansRuntime;
import com.zzh.superlingfans.disclaimer.DisclaimerStore;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

/** 原生界面命令的参数校验和运行时分发。 */
public final class NativeCommandRouter {
    public interface HostActions {
        void openDisclaimer();
        @NonNull JSONObject disableAndClear();
    }
    private static final int MAX_FEATURE_ID_CHARS = 96;
    private static final int MAX_FEATURE_VALUE_CHARS = 32 * 1024;
    private static final int MAX_RULES_JSON_CHARS = 48 * 1024;
    /** 异步变更白名单：全部串行，避免车型和运行时操作互相覆盖。 */
    private static final Set<NativeCommand> ASYNC_EXECUTE_COMMANDS =
            Collections.unmodifiableSet(new HashSet<>(Arrays.asList(
                    NativeCommand.CONNECTION_CONNECT,
                    NativeCommand.DEVICE_REFRESH,
                    NativeCommand.FEATURE_ENABLE,
                    NativeCommand.STEERING_RULES_REFRESH,
                    NativeCommand.STEERING_RULES_SAVE,
                    NativeCommand.VEHICLE_MODEL_SET,
                    NativeCommand.DIAGNOSTIC_EXPORT,
                    NativeCommand.SAFETY_MODE_RELEASE)));

    /** 异步命令完成后的结果推送器（由外壳注入，负责把结果送回页面）。 */
    public interface CommandResultDispatcher {
        void dispatch(@NonNull String requestId, @NonNull String resultJson);
    }

    private final Context themeContext;
    private final SuperLingFansRuntime runtime;
    private final HostActions hostActions;
    private final ExecutorService mutationExecutor = Executors.newSingleThreadExecutor(runnable -> {
        Thread thread = new Thread(runnable, "superlingfans-command-mutation");
        thread.setDaemon(true);
        return thread;
    });
    private final ExecutorService queryExecutor = new ThreadPoolExecutor(
            3, 3, 0L, TimeUnit.MILLISECONDS, new ArrayBlockingQueue<>(16), runnable -> {
                Thread thread = new Thread(runnable, "superlingfans-command-query");
                thread.setDaemon(true);
                return thread;
            }, new ThreadPoolExecutor.AbortPolicy());
    private final AtomicBoolean asyncMutationBusy = new AtomicBoolean();
    private volatile CommandResultDispatcher commandResultDispatcher;

    public NativeCommandRouter(@NonNull Context context,
                               @NonNull SuperLingFansRuntime runtime,
                               @NonNull HostActions hostActions) {
        themeContext = context;
        this.runtime = runtime;
        this.hostActions = hostActions;
    }

    @NonNull
    public String query(@NonNull String action, @NonNull String payloadJson) {
        return route(false, action, payloadJson);
    }

    @NonNull
    public String execute(@NonNull String action, @NonNull String payloadJson) {
        return route(true, action, payloadJson);
    }

    /** 异步白名单命令：立即返回 PENDING，后台完成后经同一 requestId 回推结果。 */
    @NonNull
    public String executeAsync(@NonNull String action, @NonNull String payloadJson) {
        String requestId = "";
        try {
            if (action.length() > 96) {
                return NativeCommandResult.failure("", "UNKNOWN_ACTION", "不支持该操作");
            }
            NativeCommand command = NativeCommand.find(action);
            if (command == null) {
                return NativeCommandResult.failure("", "UNKNOWN_ACTION", "不支持该操作");
            }
            if (!supportsAsyncCommand(command)) {
                return NativeCommandResult.failure("", "ASYNC_UNSUPPORTED",
                        "该操作不支持异步执行");
            }
            NativeCommandRequest request = NativeCommandRequest.parse(payloadJson);
            requestId = request.requestId;
            if (command.mutating) {
                if (!asyncMutationBusy.compareAndSet(false, true)) {
                    return NativeCommandResult.failure(requestId, "BUSY",
                            "上一操作仍在处理中");
                }
                try {
                    mutationExecutor.execute(() -> executeMutationAsync(command, request));
                } catch (RejectedExecutionException error) {
                    asyncMutationBusy.set(false);
                    return NativeCommandResult.failure(requestId, "BUSY",
                            "操作队列暂时繁忙");
                }
            } else {
                try {
                    queryExecutor.execute(() -> executeQueryAsync(command, request));
                } catch (RejectedExecutionException error) {
                    return NativeCommandResult.failure(requestId, "BUSY",
                            "查询队列暂时繁忙");
                }
            }
            return NativeCommandResult.success(requestId, "PENDING",
                    new JSONObject().put("requestId", requestId));
        } catch (NativeCommandRequest.ProtocolException error) {
            return NativeCommandResult.failure(requestId, error.code, "请求内容不受支持");
        } catch (Exception error) {
            return NativeCommandResult.failure(requestId, "INVALID_PAYLOAD", "请求内容无效");
        }
    }

    public void setCommandResultDispatcher(
            @Nullable CommandResultDispatcher commandResultDispatcher) {
        this.commandResultDispatcher = commandResultDispatcher;
    }

    static boolean supportsAsyncExecute(@NonNull NativeCommand command) {
        return ASYNC_EXECUTE_COMMANDS.contains(command);
    }

    static boolean supportsAsyncQuery(@NonNull NativeCommand command) {
        return false;
    }

    public static boolean supportsAsyncCommand(@NonNull NativeCommand command) {
        return command.mutating ? supportsAsyncExecute(command) : supportsAsyncQuery(command);
    }

    private void executeQueryAsync(@NonNull NativeCommand command,
                                   @NonNull NativeCommandRequest request) {
        String result;
        try {
            result = query(command, request);
        } catch (Exception error) {
            result = NativeCommandResult.failure(request.requestId,
                    "INVALID_PAYLOAD", "请求内容无效");
        }
        dispatchResult(request.requestId, result);
    }

    private void executeMutationAsync(@NonNull NativeCommand command,
                                      @NonNull NativeCommandRequest request) {
        try {
            if (startRuntimeMutation(command, request)) return;
            String result = execute(command, request);
            asyncMutationBusy.set(false);
            dispatchResult(request.requestId, result);
        } catch (Exception error) {
            asyncMutationBusy.set(false);
            dispatchResult(request.requestId, NativeCommandResult.failure(request.requestId,
                    "INVALID_PAYLOAD", "请求内容无效"));
        }
    }

    /** 需要等待 RuntimeWorkScheduler 真实终态的命令在回调到达前保持 busy。 */
    private boolean startRuntimeMutation(@NonNull NativeCommand command,
                                         @NonNull NativeCommandRequest request) throws Exception {
        if (command == NativeCommand.DEVICE_REFRESH) {
            request.requirePayloadFields();
            return startDeviceRefresh(request);
        }
        SuperLingFansRuntime.UserOperationCallback callback = (success, message) -> {
            JSONObject data = new JSONObject();
            try {
                data.put("accepted", success);
                data.put("message", message);
                data.put("connectionState", runtime.getConnectionState());
                if (command == NativeCommand.STEERING_RULES_REFRESH
                        || command == NativeCommand.STEERING_RULES_SAVE) {
                    data.put("rules", new JSONArray(runtime.getSteeringRulesJson()));
                }
                if (command == NativeCommand.VEHICLE_MODEL_SET) {
                    data.put("model", runtime.manualVehicleModel());
                }
            } catch (Exception ignored) {
                // 最小 accepted 字段仍可表达终态，附加快照失败不覆盖真实操作结果。
            }
            String result = success
                    ? NativeCommandResult.success(request.requestId, "OK", data)
                    : NativeCommandResult.failure(request.requestId,
                    "OPERATION_FAILED", message, data);
            asyncMutationBusy.set(false);
            dispatchResult(request.requestId, result);
        };
        switch (command) {
            case CONNECTION_CONNECT:
                request.requirePayloadFields();
                runtime.connectVehicle(callback);
                return true;
            case STEERING_RULES_REFRESH:
                request.requirePayloadFields();
                runtime.refreshSteeringRules(callback);
                return true;
            case STEERING_RULES_SAVE:
                request.requirePayloadFields("rulesJson");
                runtime.saveSteeringRules(requiredString(request.payload, "rulesJson",
                        MAX_RULES_JSON_CHARS), callback);
                return true;
            case VEHICLE_MODEL_SET:
                request.requirePayloadFields("model");
                runtime.setVehicleModel(optionalString(request.payload, "model", 96), callback);
                return true;
            case DIAGNOSTIC_EXPORT:
                request.requirePayloadFields("symptom", "note");
                startDiagnosticExport(request);
                return true;
            default:
                return false;
        }
    }

    /** 导出诊断日志：采集与文件写入都在运行时后台线程，回调到达前保持 busy 防止重复点击。 */
    private void startDiagnosticExport(@NonNull NativeCommandRequest request) throws Exception {
        String symptom = optionalString(request.payload, "symptom", 16);
        String note = optionalString(request.payload, "note", 256);
        runtime.diagnosticExport.export(symptom.isEmpty() ? "other" : symptom, note,
                (result, message) -> {
                    JSONObject data = new JSONObject();
                    try {
                        data.put("success", result != null);
                        data.put("message", message);
                        if (result != null) {
                            data.put("exportId", result.exportId);
                            data.put("byteSize", result.byteSize);
                            data.put("failedSections", result.failedSections);
                            data.put("failedSectionNames",
                                    new JSONArray(result.failedSectionNames));
                            data.put("localPath", result.localPath);
                        }
                    } catch (Exception ignored) {
                        // 结果字段缺失时仍保留 success/message 表达终态。
                    }
                    String response = result != null
                            ? NativeCommandResult.success(request.requestId, "OK", data)
                            : NativeCommandResult.failure(request.requestId,
                            "EXPORT_FAILED", message, data);
                    runtime.recordSystemLog(result != null
                                    ? com.zzh.superlingfans.runtime.PluginDiagnosticLogStore
                                    .Level.NORMAL
                                    : com.zzh.superlingfans.runtime.PluginDiagnosticLogStore
                                    .Level.ERROR,
                            "导出日志",
                            result != null ? "已导出日志 " + result.exportId : message);
                    asyncMutationBusy.set(false);
                    dispatchResult(request.requestId, response);
                });
    }

    private boolean startDeviceRefresh(@NonNull NativeCommandRequest request) {
        SuperLingFansRuntime.UserOperationCallback callback = (success, message) -> {
            JSONObject data = new JSONObject();
            try {
                data.put("accepted", success);
                data.put("message", message);
                data.put("connectionState", runtime.getConnectionState());
            } catch (Exception ignored) {
                // 最小 accepted 字段仍可表达终态，附加快照失败不覆盖真实操作结果。
            }
            String result = success
                    ? NativeCommandResult.success(request.requestId, "OK", data)
                    : NativeCommandResult.failure(request.requestId,
                    "OPERATION_FAILED", message, data);
            asyncMutationBusy.set(false);
            dispatchResult(request.requestId, result);
        };
        runtime.refreshDevice(callback);
        return true;
    }

    private void dispatchResult(@NonNull String requestId, @NonNull String resultJson) {
        CommandResultDispatcher current = commandResultDispatcher;
        if (current != null) current.dispatch(requestId, resultJson);
    }

    public void shutdown() {
        commandResultDispatcher = null;
        mutationExecutor.shutdownNow();
        queryExecutor.shutdownNow();
    }

    @NonNull
    private String route(boolean execute, @NonNull String action, @NonNull String payloadJson) {
        String requestId = "";
        try {
            if (action.length() > 96) {
                return NativeCommandResult.failure("", "UNKNOWN_ACTION", "不支持该操作");
            }
            NativeCommand command = NativeCommand.find(action);
            if (command == null || command.mutating != execute) {
                return NativeCommandResult.failure("", "UNKNOWN_ACTION", "不支持该操作");
            }
            NativeCommandRequest request = NativeCommandRequest.parse(payloadJson);
            requestId = request.requestId;
            return execute ? execute(command, request) : query(command, request);
        } catch (NativeCommandRequest.ProtocolException error) {
            return NativeCommandResult.failure(requestId, error.code, "请求内容不受支持");
        } catch (Exception error) {
            return NativeCommandResult.failure(requestId, "INVALID_PAYLOAD", "请求内容无效");
        }
    }

    @NonNull
    private String query(@NonNull NativeCommand command,
                         @NonNull NativeCommandRequest request) throws Exception {
        switch (command) {
            case SHELL_INFO:
                request.requirePayloadFields();
                return ok(request, ShellCapabilityCatalog.toJsonObject());
            case STATE_GET:
                request.requirePayloadFields();
                return ok(request, new JSONObject(runtime.getStateJson()));
            case CONNECTION_GET:
                request.requirePayloadFields();
                return ok(request, new JSONObject().put("state", runtime.getConnectionState()));
            case THEME_GET:
                request.requirePayloadFields();
                int nightMode = themeContext.getResources().getConfiguration().uiMode
                        & Configuration.UI_MODE_NIGHT_MASK;
                return ok(request, new JSONObject().put("theme",
                        nightMode == Configuration.UI_MODE_NIGHT_YES ? "dark" : "light"));
            case FEATURE_CATALOG_GET:
                request.requirePayloadFields();
                return ok(request, new JSONArray(runtime.getFeatureCatalogJson()));
            case FEATURE_AVAILABILITY_GET:
                request.requirePayloadFields("featureId");
                return ok(request, new JSONObject(runtime.getFeatureAvailabilityJson(
                        requireFeatureId(request))));
            case STEERING_RULES_GET:
                request.requirePayloadFields();
                return ok(request, new JSONArray(runtime.getSteeringRulesJson()));
            case STEERING_CAPTURE_GET:
                request.requirePayloadFields();
                return ok(request, new JSONObject(runtime.getSteeringCaptureJson()));
            case INJECTOR_STATE_GET:
                request.requirePayloadFields();
                return ok(request, new JSONObject(runtime.getInjectorStateJson()));
            case SAFETY_MODE_GET:
                request.requirePayloadFields();
                return ok(request, new JSONObject(runtime.getSafetyModeJson()));
            case DISCLAIMER_STATE_GET:
                request.requirePayloadFields();
                DisclaimerStore store = new DisclaimerStore(themeContext);
                return ok(request, new JSONObject().put("accepted", store.isCurrentVersionAccepted())
                        .put("version", DisclaimerStore.CURRENT_VERSION));
            default:
                return NativeCommandResult.failure(request.requestId, "UNKNOWN_ACTION",
                        "不支持该查询");
        }
    }

    @NonNull
    private String execute(@NonNull NativeCommand command,
                           @NonNull NativeCommandRequest request) throws Exception {
        boolean accepted = true;
        switch (command) {
            case CONNECTION_CONNECT:
                request.requirePayloadFields();
                runtime.connectVehicle();
                break;
            case DEVICE_REFRESH:
                request.requirePayloadFields();
                runtime.refreshDevice();
                break;
            case FEATURE_ENABLE:
                request.requirePayloadFields("featureId", "enabled");
                String enableFeatureId = requireFeatureId(request);
                boolean enabled = request.payload.getBoolean("enabled");
                if (enabled) {
                    String blockCode = runtime.featureEnableBlockCode(enableFeatureId);
                    if ("UNSUPPORTED".equals(blockCode)) {
                        return NativeCommandResult.failure(request.requestId,
                                blockCode, "当前车机不可用");
                    }
                    if ("SAFETY_MODE_ACTIVE".equals(blockCode)) {
                        return NativeCommandResult.failure(request.requestId,
                                blockCode, "安全模式中，插件已暂停");
                    }
                }
                if (enabled && !runtime.isInjectorReady()) {
                    return NativeCommandResult.failure(request.requestId,
                            "INJECTOR_REQUIRED", "插件未安装");
                }
                accepted = runtime.setFeatureEnabled(enableFeatureId, enabled);
                break;
            case FEATURE_PREPARE_RETRY:
                request.requirePayloadFields("featureId");
                accepted = runtime.retryFeaturePreparation(requireFeatureId(request));
                break;
            case FEATURE_VALUE_SET:
                request.requirePayloadFields("featureId", "value");
                String valueFeatureId = requireFeatureId(request);
                String featureValue = requiredString(request.payload, "value",
                        MAX_FEATURE_VALUE_CHARS);
                String valueBlockCode = runtime.featureValueBlockCode(
                        valueFeatureId, featureValue);
                if ("UNSUPPORTED".equals(valueBlockCode)) {
                    return NativeCommandResult.failure(request.requestId,
                            valueBlockCode, "当前车机不可用");
                }
                if ("SAFETY_MODE_ACTIVE".equals(valueBlockCode)) {
                    return NativeCommandResult.failure(request.requestId,
                            valueBlockCode, "安全模式中，插件已暂停");
                }
                if (runtime.requiresInjectorForFeatureValue(valueFeatureId, featureValue)) {
                    return NativeCommandResult.failure(request.requestId,
                            "INJECTOR_REQUIRED", "插件未安装");
                }
                accepted = runtime.setFeatureValue(valueFeatureId, featureValue);
                break;
            case FEATURE_CONFIGURATION_PREPARE:
                request.requirePayloadFields("featureId");
                accepted = runtime.prepareFeatureConfiguration(requireFeatureId(request));
                break;
            case FEATURE_REAPPLY:
                request.requirePayloadFields("featureId");
                accepted = runtime.restartAndReapplyFeature(requireFeatureId(request));
                break;
            case FEATURE_DISABLE_AND_CLEAR:
                request.requirePayloadFields("featureId");
                accepted = runtime.disableAndClearFeature(requireFeatureId(request));
                break;
            case STEERING_RULES_REFRESH:
                request.requirePayloadFields();
                runtime.refreshSteeringRules();
                break;
            case STEERING_RULES_SAVE:
                request.requirePayloadFields("rulesJson");
                runtime.saveSteeringRules(requiredString(request.payload, "rulesJson",
                        MAX_RULES_JSON_CHARS));
                break;
            case STEERING_CAPTURE_START:
                request.requirePayloadFields();
                runtime.startSteeringCapture();
                break;
            case STEERING_CAPTURE_STOP:
                request.requirePayloadFields();
                runtime.stopSteeringCapture();
                break;
            case FEATURE_STATUS_REFRESH:
                request.requirePayloadFields();
                runtime.refreshHooks();
                break;
            case INJECTOR_REFRESH:
                request.requirePayloadFields();
                accepted = runtime.refreshInjector();
                break;
            case INJECTOR_INSTALL:
                request.requirePayloadFields();
                accepted = runtime.installInjector();
                break;
            case SAFETY_MODE_RELEASE:
                request.requirePayloadFields();
                accepted = runtime.releaseSafetyMode();
                break;
            case DISCLAIMER_OPEN_AGAIN:
                request.requirePayloadFields();
                hostActions.openDisclaimer();
                break;
            case APP_DISABLE_AND_CLEAR:
                request.requirePayloadFields();
                return NativeCommandResult.success(request.requestId, "ACCEPTED",
                        hostActions.disableAndClear());
            case VEHICLE_MODEL_SET:
                request.requirePayloadFields("model");
                String vehicleModel = optionalString(request.payload, "model", 96);
                if (!runtime.setVehicleModel(vehicleModel)) {
                    return NativeCommandResult.failure(request.requestId,
                            "SCHEMA_UNSUPPORTED", "车型标识不受支持");
                }
                return NativeCommandResult.success(request.requestId, "OK",
                        new JSONObject().put("model", runtime.manualVehicleModel()));
            default:
                return NativeCommandResult.failure(request.requestId, "UNKNOWN_ACTION",
                        "不支持该操作");
        }
        JSONObject data = new JSONObject().put("accepted", accepted);
        return accepted
                ? NativeCommandResult.success(request.requestId, "ACCEPTED", data)
                : NativeCommandResult.failure(request.requestId, "REJECTED", "操作未能提交");
    }

    @NonNull
    private String requireFeatureId(@NonNull NativeCommandRequest request) throws Exception {
        String featureId = requiredString(request.payload, "featureId", MAX_FEATURE_ID_CHARS);
        if (HookCatalog.find(featureId) == null) throw new IllegalArgumentException();
        return featureId;
    }

    @NonNull
    private static String requiredIdentifier(@NonNull JSONObject payload, @NonNull String key,
                                             int maxChars) throws Exception {
        String value = requiredString(payload, key, maxChars);
        if (!value.matches("^[A-Za-z0-9][A-Za-z0-9._:-]*$")) {
            throw new IllegalArgumentException();
        }
        return value;
    }

    @NonNull
    private static String requiredString(@NonNull JSONObject payload, @NonNull String key,
                                         int maxChars) throws Exception {
        String value = payload.getString(key);
        if (value.isEmpty() || value.length() > maxChars) throw new IllegalArgumentException();
        return value;
    }

    @NonNull
    private static String optionalString(@NonNull JSONObject payload, @NonNull String key,
                                         int maxChars) throws Exception {
        if (!payload.has(key)) return "";
        String value = payload.getString(key);
        if (value.length() > maxChars) throw new IllegalArgumentException();
        return value;
    }

    @NonNull
    private static String ok(@NonNull NativeCommandRequest request,
                             @NonNull Object data) {
        return NativeCommandResult.success(request.requestId, "OK", data);
    }

}

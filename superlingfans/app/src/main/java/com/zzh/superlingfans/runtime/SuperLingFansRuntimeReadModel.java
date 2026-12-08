package com.zzh.superlingfans.runtime;

import android.content.Context;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.injector.LingFansInjectorManager;
import com.zzh.superlingfans.steering.SteeringRuleController;

import org.json.JSONObject;

/** 开源版状态只包含本地 ADB、Hook、注入器和方向盘能力。 */
final class SuperLingFansRuntimeReadModel {
    @NonNull private final Context appContext;
    @NonNull private final RuntimeStatePublisher statePublisher;
    @NonNull private final HookEngine hookEngine;
    @NonNull private final LingFansInjectorManager injectorManager;
    @NonNull private final SteeringRuleController steeringRuleController;
    @NonNull private final java.util.function.Supplier<Integer> rawSteeringCode;
    @NonNull private final java.util.function.Supplier<Integer> rawSteeringAction;
    @NonNull private final java.util.function.Supplier<String> manualVehicleModel;

    SuperLingFansRuntimeReadModel(
            @NonNull Context context,
            @NonNull RuntimeStatePublisher statePublisher,
            @NonNull HookEngine hookEngine,
            @NonNull LingFansInjectorManager injectorManager,
            @NonNull SteeringRuleController steeringRuleController,
            @NonNull java.util.function.Supplier<Integer> rawSteeringCode,
            @NonNull java.util.function.Supplier<Integer> rawSteeringAction,
            @NonNull java.util.function.Supplier<String> manualVehicleModel) {
        this.appContext = context.getApplicationContext();
        this.statePublisher = statePublisher;
        this.hookEngine = hookEngine;
        this.injectorManager = injectorManager;
        this.steeringRuleController = steeringRuleController;
        this.rawSteeringCode = rawSteeringCode;
        this.rawSteeringAction = rawSteeringAction;
        this.manualVehicleModel = manualVehicleModel;
    }

    @NonNull
    String stateJson() {
        try {
            JSONObject root = new JSONObject();
            root.put("adbState", statePublisher.connectionState());
            root.put("message", statePublisher.message());
            root.put("injectorState", injectorManager.snapshot().state.name());
            root.put("hooksReady", injectorManager.isReady());
            root.put("injector", injectorManager.snapshot().toJson());
            root.put("device", new JSONObject()
                    .put("modelLabel", hookEngine.profile().modelLabel)
                    .put("display", hookEngine.profile().display));
            root.put("hookRuntime", new JSONObject(hookEngine.getRuntimeJson()));
            root.put("pendingFeatureOperations", new JSONObject());
            root.put("safetyMode", new JSONObject(hookEngine.getSafetyModeJson()));
            root.put("identityState", "LOCAL");
            root.put("versionName", com.zzh.superlingfans.BuildConfig.VERSION_NAME);
            root.put("versionCode", com.zzh.superlingfans.BuildConfig.VERSION_CODE);
            root.put("manualVehicleModel", manualVehicleModel.get());
            return root.toString();
        } catch (Exception error) {
            return "{\"adbState\":\"ERROR\",\"message\":\"状态读取失败\","
                    + "\"pendingFeatureOperations\":{},\"safetyMode\":{\"active\":false},"
                    + "\"hookRuntime\":{\"profile\":{}},\"device\":{},\"injector\":{}}";
        }
    }

    @NonNull
    String featureCatalogJson() {
        return hookEngine.getCatalogJson();
    }

    @NonNull
    String steeringCaptureJson() {
        return "{\"active\":" + steeringRuleController.isCaptureActive()
                + ",\"rawCode\":\"" + JsonStringEscaper.escape(
                        String.valueOf(rawSteeringCode.get())) + "\""
                + ",\"rawAction\":\"" + JsonStringEscaper.escape(
                        String.valueOf(rawSteeringAction.get())) + "\"}";
    }

    @NonNull
    String featureAvailabilityJson(@NonNull String featureId) {
        return hookEngine.getFeatureAvailabilityJson(featureId);
    }

    @NonNull
    String diagnosticsJson() {
        return hookEngine.getDiagnosticsJson();
    }

    @NonNull
    Context context() {
        return appContext;
    }
}

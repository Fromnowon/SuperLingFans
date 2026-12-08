package com.zzh.superlingfans.ui;

import androidx.annotation.NonNull;

/** 原生界面允许调用的业务命令。 */
public enum NativeCommand {
    SHELL_INFO("shell.info", false),
    STATE_GET("state.get", false),
    CONNECTION_GET("connection.get", false),
    THEME_GET("theme.get", false),
    FEATURE_CATALOG_GET("feature.catalog.get", false),
    FEATURE_AVAILABILITY_GET("feature.availability.get", false),
    STEERING_RULES_GET("steering.rules.get", false),
    STEERING_CAPTURE_GET("steering.capture.get", false),
    DIAGNOSTIC_EXPORT("diagnostic.export", true),
    INJECTOR_STATE_GET("injector.state.get", false),
    SAFETY_MODE_GET("safetyMode.get", false),
    DISCLAIMER_STATE_GET("disclaimer.getState", false),
    CONNECTION_CONNECT("connection.connect", true),
    DEVICE_REFRESH("device.refresh", true),
    FEATURE_ENABLE("feature.enable", true),
    FEATURE_PREPARE_RETRY("feature.prepare.retry", true),
    FEATURE_VALUE_SET("feature.value.set", true),
    FEATURE_CONFIGURATION_PREPARE("feature.configuration.prepare", true),
    FEATURE_REAPPLY("feature.reapply", true),
    FEATURE_DISABLE_AND_CLEAR("feature.disableAndClear", true),
    STEERING_RULES_REFRESH("steering.rules.refresh", true),
    STEERING_RULES_SAVE("steering.rules.save", true),
    STEERING_CAPTURE_START("steering.capture.start", true),
    STEERING_CAPTURE_STOP("steering.capture.stop", true),
    FEATURE_STATUS_REFRESH("feature.status.refresh", true),
    VEHICLE_MODEL_SET("vehicle.model.set", true),
    INJECTOR_REFRESH("injector.refresh", true),
    INJECTOR_INSTALL("injector.install", true),
    SAFETY_MODE_RELEASE("safetyMode.release", true),
    DISCLAIMER_OPEN_AGAIN("disclaimer.openAgain", true),
    APP_DISABLE_AND_CLEAR("app.disableAndClear", true);

    @NonNull public final String action;
    public final boolean mutating;

    NativeCommand(@NonNull String action, boolean mutating) {
        this.action = action;
        this.mutating = mutating;
    }

    public static NativeCommand find(@NonNull String action) {
        for (NativeCommand command : values()) {
            if (command.action.equals(action)) return command;
        }
        return null;
    }
}

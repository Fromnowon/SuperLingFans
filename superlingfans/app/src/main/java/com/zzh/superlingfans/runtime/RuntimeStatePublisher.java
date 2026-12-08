package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.status.SuperLingFansStatusStore;

import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;
import java.util.function.BooleanSupplier;

/** Owns the runtime snapshot fields, listeners, and cross-process status persistence. */
final class RuntimeStatePublisher {
    private static final String TAG = "SuperLingFansRuntime";

    @Nullable private final SuperLingFansStatusStore statusStore;
    private final BooleanSupplier hasDesiredEnabledFeatures;
    private final Set<SuperLingFansRuntime.StateListener> listeners =
            new CopyOnWriteArraySet<>();
    @NonNull private volatile String connectionState;
    @NonNull private volatile String deviceJson;
    @NonNull private volatile String message;
    private volatile boolean recoveringEnabledFeatures;

    RuntimeStatePublisher(@NonNull Context context,
                          @NonNull BooleanSupplier hasDesiredEnabledFeatures) {
        statusStore = new SuperLingFansStatusStore(context);
        SuperLingFansStatusStore.Snapshot previous = statusStore.read();
        connectionState = "not_checked".equals(previous.connectionState)
                ? "connecting" : previous.connectionState;
        deviceJson = previous.deviceJson;
        message = "not_checked".equals(previous.connectionState)
                ? "正在准备车机连接" : previous.message;
        this.hasDesiredEnabledFeatures = hasDesiredEnabledFeatures;
    }

    RuntimeStatePublisher(@NonNull String connectionState,
                          @NonNull String deviceJson,
                          @NonNull String message,
                          @NonNull BooleanSupplier hasDesiredEnabledFeatures) {
        statusStore = null;
        this.connectionState = connectionState;
        this.deviceJson = deviceJson;
        this.message = message;
        this.hasDesiredEnabledFeatures = hasDesiredEnabledFeatures;
    }

    void addListener(@NonNull SuperLingFansRuntime.StateListener listener) {
        listeners.add(listener);
        notifyListener(listener, snapshot());
    }

    void removeListener(@Nullable SuperLingFansRuntime.StateListener listener) {
        if (listener != null) listeners.remove(listener);
    }

    @NonNull
    String connectionState() {
        return connectionState;
    }

    @NonNull
    String deviceJson() {
        return deviceJson;
    }

    @NonNull
    String message() {
        return message;
    }

    boolean recoveringEnabledFeatures() {
        return recoveringEnabledFeatures;
    }

    void updateState(@NonNull String state, @NonNull String message) {
        connectionState = state;
        this.message = message;
    }

    void setDeviceJson(@NonNull String deviceJson) {
        this.deviceJson = deviceJson;
    }

    void setRecoveringEnabledFeatures(boolean recoveringEnabledFeatures) {
        this.recoveringEnabledFeatures = recoveringEnabledFeatures;
    }

    void publishRuntimeSnapshot(@NonNull String featureCatalogJson, boolean persist) {
        if (persist && statusStore != null) {
            statusStore.publishRuntime(
                    connectionState, message, deviceJson, featureCatalogJson);
        }
        notifyListeners();
    }

    void notifyListeners() {
        SuperLingFansRuntime.RuntimeSnapshot snapshot = snapshot();
        for (SuperLingFansRuntime.StateListener listener : listeners) {
            notifyListener(listener, snapshot);
        }
    }

    @NonNull
    SuperLingFansRuntime.RuntimeSnapshot snapshot() {
        return new SuperLingFansRuntime.RuntimeSnapshot(
                connectionState, message, recoveringEnabledFeatures,
                hasDesiredEnabledFeatures.getAsBoolean());
    }

    @NonNull
    SuperLingFansStatusStore.Snapshot markRefreshing() {
        if (statusStore == null) throw new IllegalStateException("状态仓库不可用");
        return statusStore.markRefreshing();
    }

    @NonNull
    SuperLingFansStatusStore.Snapshot saveCompleted(
            @NonNull String connectionState,
            @NonNull String message,
            @NonNull String deviceJson,
            @NonNull String featureCatalogJson) {
        if (statusStore == null) throw new IllegalStateException("状态仓库不可用");
        return statusStore.saveCompleted(
                connectionState, message, deviceJson, featureCatalogJson);
    }

    private static void notifyListener(
            @NonNull SuperLingFansRuntime.StateListener listener,
            @NonNull SuperLingFansRuntime.RuntimeSnapshot snapshot) {
        try {
            listener.onRuntimeStateChanged(snapshot);
        } catch (Exception error) {
            Log.w(TAG, "运行时状态回调失败", error);
        }
    }
}

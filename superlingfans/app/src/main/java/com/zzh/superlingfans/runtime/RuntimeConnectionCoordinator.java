package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbAvailabilityProbe;
import com.zzh.superlingfans.adb.AdbLoopbackCoordinator;
import com.zzh.superlingfans.adb.AdbRootSessionCoordinator;
import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.hook.HookEngine;
import com.zzh.superlingfans.hook.VehicleProfileResolver;
import com.zzh.superlingfans.injector.LingFansInjectorManager;
/** 管理本机 ADB 提权、车机连接与后台运行授权。 */
final class RuntimeConnectionCoordinator {
    interface Callbacks {
        void publish(@NonNull String state, @NonNull String message);

        void record(@NonNull PluginDiagnosticLogStore.Level level,
                    @NonNull String category,
                    @NonNull String message);

        void refreshProcessEventTargets();

        void startProcessEventStream();
    }

    private static final String TAG = "SuperLingFansRuntime";

    private final AdbShellClient adbClient;
    private final AdbLoopbackCoordinator adbLoopbackCoordinator;
    private final AdbRootSessionCoordinator adbRootSessionCoordinator;
    private final BackgroundRunAuthorizationManager backgroundRunAuthorizationManager;
    private final OverlayAuthorizationManager overlayAuthorizationManager;
    private final HookEngine hookEngine;
    private final LingFansInjectorManager injectorManager;
    private final RuntimeStatePublisher statePublisher;
    private final Callbacks callbacks;
    private volatile boolean privilegedAdbBootstrapComplete;

    RuntimeConnectionCoordinator(
            @NonNull Context context,
            @NonNull AdbShellClient adbClient,
            @NonNull HookEngine hookEngine,
            @NonNull LingFansInjectorManager injectorManager,
            @NonNull RuntimeStatePublisher statePublisher,
            @NonNull Callbacks callbacks) {
        this.adbClient = adbClient;
        this.hookEngine = hookEngine;
        this.injectorManager = injectorManager;
        this.statePublisher = statePublisher;
        this.callbacks = callbacks;
        AdbAvailabilityProbe availabilityProbe = new AdbAvailabilityProbe();
        adbLoopbackCoordinator = new AdbLoopbackCoordinator(adbClient, availabilityProbe);
        adbRootSessionCoordinator = new AdbRootSessionCoordinator(adbClient);
        backgroundRunAuthorizationManager =
                new BackgroundRunAuthorizationManager(context, adbClient);
        overlayAuthorizationManager =
                new OverlayAuthorizationManager(context, adbClient);
    }

    boolean isPrivilegedSessionReady() {
        return privilegedAdbBootstrapComplete && adbClient.isRootVerifiedForCurrentConnection();
    }

    boolean isBackgroundRunAuthorizationConfirmed() {
        return backgroundRunAuthorizationManager.isConfirmed();
    }

    boolean connectVehicleSession(boolean publishProgress) {
        if (publishProgress) {
            callbacks.publish("connecting", "正在连接车机服务");
        }
        if (!ensurePrivilegedAdbSession()) {
            injectorManager.onConnectionUnavailable();
            statePublisher.setDeviceJson("{}");
            statePublisher.setRecoveringEnabledFeatures(false);
            String failureMessage = "车机权限服务暂时未就绪，将自动重试";
            callbacks.record(PluginDiagnosticLogStore.Level.ERROR, "连接", failureMessage);
            callbacks.publish("disconnected", failureMessage);
            return false;
        }
        if (publishProgress || "{}".equals(statePublisher.deviceJson())) {
            statePublisher.setDeviceJson(adbClient.getDeviceSnapshot());
        }
        recordConnectedVehicle();
        callbacks.publish("connected", "车机已连接");
        injectorManager.refresh();
        long healthPreparationStartedAt = System.currentTimeMillis();
        hookEngine.prepareHealthSnapshot();
        Log.i(TAG, "批量健康检查准备完成 elapsedMs="
                + (System.currentTimeMillis() - healthPreparationStartedAt));
        callbacks.refreshProcessEventTargets();
        callbacks.startProcessEventStream();
        return true;
    }

    void ensureBackgroundRunAuthorization() {
        if (backgroundRunAuthorizationManager.isConfirmed()) {
            return;
        }
        BackgroundRunAuthorizationManager.Result result =
                backgroundRunAuthorizationManager.ensureAuthorized();
        if (result.state == BackgroundRunAuthorizationManager.State.GRANTED) {
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "后台运行",
                    "后台运行授权已自动完成");
        } else if (result.state
                == BackgroundRunAuthorizationManager.State.ALREADY_AUTHORIZED) {
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "后台运行",
                    "后台运行授权已确认");
        } else {
            callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "后台运行",
                    "后台运行授权尚未完成，将在后续检查中重试");
        }
    }

    void ensureOverlayAuthorization() {
        if (overlayAuthorizationManager.isConfirmed()) {
            return;
        }
        OverlayAuthorizationManager.Result result =
                overlayAuthorizationManager.ensureAuthorized();
        if (result.state == OverlayAuthorizationManager.State.GRANTED) {
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "悬浮窗",
                    "悬浮窗权限已自动完成，用于开机保护提示");
        } else if (result.state == OverlayAuthorizationManager.State.ALREADY_AUTHORIZED) {
            callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "悬浮窗",
                    "悬浮窗权限已确认");
        } else {
            callbacks.record(PluginDiagnosticLogStore.Level.ATTENTION, "悬浮窗",
                    "悬浮窗权限尚未完成，将在后续检查中重试");
        }
    }

    boolean ensurePrivilegedAdbSession() {
        AdbLoopbackCoordinator.Result connection =
                adbLoopbackCoordinator.connectEnsuringLoopback();
        Log.i(TAG, "本机连接协调完成: connected=" + connection.connected
                + ", enableAttempted=" + connection.enableAttempted
                + ", loopbackReady=" + connection.loopbackReady
                + ", detail=" + connection.detail);
        if (!connection.connected) {
            privilegedAdbBootstrapComplete = false;
            return false;
        }
        AdbRootSessionCoordinator.Result rootSession =
                adbRootSessionCoordinator.ensureRootSession();
        Log.i(TAG, "ADB root 会话协调完成: rootReady=" + rootSession.rootReady
                + ", rootAttempted=" + rootSession.rootAttempted
                + ", reconnected=" + rootSession.reconnected
                + ", detail=" + rootSession.detail);
        if (rootSession.rootReady) {
            privilegedAdbBootstrapComplete = true;
            ensureBackgroundRunAuthorization();
            ensureOverlayAuthorization();
        } else {
            privilegedAdbBootstrapComplete = false;
        }
        return rootSession.rootReady;
    }

    private void recordConnectedVehicle() {
        VehicleProfileResolver.Profile profile = hookEngine.profile();
        StringBuilder message = new StringBuilder("车机连接成功");
        if (profile.known && !profile.modelLabel.trim().isEmpty()) {
            message.append("，车机：").append(profile.modelLabel);
        } else {
            message.append("，车型尚未识别");
        }
        if (!profile.display.trim().isEmpty()) {
            message.append("，系统显示版本：").append(profile.display);
        }
        callbacks.record(PluginDiagnosticLogStore.Level.NORMAL, "连接", message.toString());
    }
}

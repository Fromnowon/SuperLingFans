package com.zzh.superlingfans.status;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.os.Binder;
import android.os.Bundle;
import android.os.ParcelFileDescriptor;
import android.os.Process;
import android.os.UserManager;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.BuildConfig;
import com.zzh.superlingfans.artwork.KugouArtworkFetcher;
import com.zzh.superlingfans.artwork.MusicArtworkContract;
import com.zzh.superlingfans.artwork.MusicArtworkRequestCoordinator;
import com.zzh.superlingfans.disclaimer.DisclaimerStore;
import com.zzh.superlingfans.runtime.HookInjectionTestGate;
import com.zzh.superlingfans.runtime.SuperLingFansRuntime;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;
import com.zzh.superlingfans.ui.NativeCommand;
import com.zzh.superlingfans.ui.NativeCommandRouter;
import com.zzh.superlingfans.disclaimer.DisclaimerGate;

import java.io.File;
import java.io.FileNotFoundException;
import java.util.Locale;
import java.util.UUID;

import org.json.JSONObject;
import org.json.JSONArray;

/** 向本应用、shell/root 与 SystemUI 提供隔离接口，不向第三方桌面包开放。 */
public final class SuperLingFansStatusProvider extends ContentProvider {
    private static final String SYSTEM_UI_PACKAGE = "com.android.systemui";
    public static final String METHOD_SET_VEHICLE_MODEL = "setVehicleModel";
    /** 调试开关：命令行直接写入免责声明同意记录，避免逐台点击倒计时页面。 */
    public static final String METHOD_SET_DISCLAIMER_ACCEPTED = "setDisclaimerAccepted";
    /**
     * 调试接口：直接透传功能命令到 NativeCommandRouter，绕过 UI 点击。
     * arg=命令名（feature.enable / feature.reapply / feature.update / feature.disableAndClear /
     * feature.status.refresh / feature.catalog.get），extras 里放 payload(JSON 字符串)。
     */
    public static final String METHOD_FEATURE_COMMAND = "featureCommand";
    /** 定位优化的单向停用入口（shell/root 调试用），不接受任意功能或启用参数。 */
    public static final String METHOD_STOP_LOCATION = "stopLocationOptimization";
    public static final String METHOD_LOCATION_STATE = "getLocationOptimizationState";
    private static final String LOCATION_FEATURE = "location_stability_hook";

    @Nullable
    private SuperLingFansStatusStore statusStore;
    @Nullable
    private MusicArtworkRequestCoordinator artworkCoordinator;

    @Override
    public boolean onCreate() {
        Context context = getContext();
        if (context == null) {
            return false;
        }
        statusStore = new SuperLingFansStatusStore(context);
        artworkCoordinator = new MusicArtworkRequestCoordinator(
                new File(context.getFilesDir(), "music_artwork"), new KugouArtworkFetcher());
        return true;
    }

    @NonNull
    private static Bundle consentRequiredResult() {
        Bundle result = new Bundle();
        result.putBoolean("success", false);
        result.putBoolean("consent_required", true);
        result.putString("status", "consent_required");
        result.putString("reason", "请先阅读并同意免责声明");
        return result;
    }

    @Nullable
    @Override
    public Bundle call(@NonNull String method, @Nullable String arg, @Nullable Bundle extras) {
        Context gateContext = getContext();
        // 已运行功能的停用不受新的免责声明门禁阻拦；只允许 shell/root 调用。
        if (METHOD_STOP_LOCATION.equals(method) || METHOD_LOCATION_STATE.equals(method)) {
            if (!isAllowedSafetyModeGetCaller(getCallingPackage(), Binder.getCallingUid())) {
                throw new SecurityException("Caller is not allowed to stop location optimization");
            }
            return handleLocationStopCall(METHOD_STOP_LOCATION.equals(method));
        }
        // 免责声明调试开关必须在门禁之前处理：卸载重装后未同意时，Provider 自身也会被门禁拦截。
        if (METHOD_SET_DISCLAIMER_ACCEPTED.equals(method)) {
            enforceHookInjectionTestCaller();
            return handleDisclaimerAcceptedCall(arg);
        }
        if (gateContext != null && !DisclaimerGate.isAllowed(gateContext, "provider:" + method)) {
            return consentRequiredResult();
        }
        if (METHOD_FEATURE_COMMAND.equals(method)) {
            enforceHookInjectionTestCaller();
            return handleFeatureCommandCall(arg, extras);
        }
        if (HookInjectionTestGate.METHOD_SET_PAUSED.equals(method)
                || HookInjectionTestGate.METHOD_GET_PAUSED.equals(method)) {
            enforceHookInjectionTestCaller();
            return handleHookInjectionTestCall(method, arg);
        }
        if (METHOD_SET_VEHICLE_MODEL.equals(method)) {
            enforceHookInjectionTestCaller();
            return handleVehicleModelCall(arg);
        }
        if (SafetyModeCoordinator.METHOD_GET.equals(method)
                || SafetyModeCoordinator.METHOD_RELEASE.equals(method)) {
            return handleSafetyModeCall(method);
        }
        if (MusicArtworkContract.METHOD_REQUEST.equals(method)
                || MusicArtworkContract.METHOD_GET.equals(method)) {
            enforceSystemUiCaller();
            return handleArtworkCall(method, extras);
        }
        enforcePrivilegedOrSelfCaller();
        SuperLingFansStatusStore store = statusStore;
        if (store == null) {
            return unavailableResult();
        }
        if (SuperLingFansStatusStore.METHOD_GET_STATUS_SNAPSHOT.equals(method)) {
            return resultFor(store.read());
        }
        if (SuperLingFansStatusStore.METHOD_REFRESH_STATUS.equals(method)) {
            Context context = getContext();
            if (context == null) {
                return unavailableResult();
            }
            return resultFor(SuperLingFansRuntime.getInstance(context).requestProviderRefresh());
        }
        return unavailableResult();
    }

    @NonNull
    private Bundle handleSafetyModeCall(@NonNull String method) {
        if (SafetyModeCoordinator.METHOD_RELEASE.equals(method)) {
            enforceHookInjectionTestCaller();
        } else if (!isAllowedSafetyModeGetCaller(getCallingPackage(),
                Binder.getCallingUid())) {
            throw new SecurityException("Caller is not allowed to access safety mode");
        }
        Context context = getContext();
        if (context == null || !isUserUnlocked(context)) {
            return safetyModeResult(false, null, "用户尚未解锁");
        }
        SuperLingFansRuntime runtime = SuperLingFansRuntime.getInstance(context);
        if (SafetyModeCoordinator.METHOD_RELEASE.equals(method)) {
            boolean wasActive = runtime.releaseSafetyMode();
            return safetyModeResult(true, wasActive, "已解除安全模式，正在恢复插件");
        }
        try {
            return safetyModeResult(true, true, "",
                    new JSONObject(runtime.getSafetyModeJson()));
        } catch (Exception impossible) {
            return safetyModeResult(false, null, "安全模式状态不可用");
        }
    }

    @NonNull
    private static Bundle safetyModeResult(boolean success,
                                           @Nullable Boolean wasActive,
                                           @NonNull String reason) {
        Bundle result = new Bundle();
        result.putBoolean("success", success);
        result.putString("reason", reason);
        if (wasActive != null) {
            result.putBoolean("wasActive", wasActive);
        }
        return result;
    }

    @NonNull
    private static Bundle safetyModeResult(boolean success,
                                           @Nullable Boolean wasActive,
                                           @NonNull String reason,
                                           @NonNull JSONObject snapshot) {
        Bundle result = safetyModeResult(success, wasActive, reason);
        result.putBoolean("active", snapshot.optBoolean("active", false));
        result.putLong("enteredAtMillis", snapshot.optLong("enteredAtMillis", 0L));
        result.putInt("consecutiveCrashCount", snapshot.optInt("consecutiveCrashCount", 0));
        result.putInt("threshold", snapshot.optInt("threshold",
                com.zzh.superlingfans.safemode.SafetyModePolicy.THRESHOLD));
        result.putBoolean("cleanupCompleted", snapshot.optBoolean("cleanupCompleted", false));
        result.putString("lastReason", snapshot.optString("lastReason", ""));
        result.putInt("restoreSnapshotCount", snapshot.optInt("restoreSnapshotCount", 0));
        return result;
    }

    @NonNull
    private Bundle handleHookInjectionTestCall(@NonNull String method, @Nullable String arg) {
        Context context = getContext();
        if (context == null || !isUserUnlocked(context)) {
            return hookInjectionTestResult(false, null, "用户尚未解锁");
        }
        SuperLingFansRuntime runtime = SuperLingFansRuntime.getInstance(context);
        if (HookInjectionTestGate.METHOD_GET_PAUSED.equals(method)) {
            return hookInjectionTestResult(true, runtime.getHookInjectionTestPause(),
                    "已读取当前进程测试闸门");
        }
        String value = clean(arg).toLowerCase(java.util.Locale.ROOT);
        if (!"on".equals(value) && !"off".equals(value)) {
            return hookInjectionTestResult(false, runtime.getHookInjectionTestPause(),
                    "参数只能是 on 或 off");
        }
        boolean paused = "on".equals(value);
        HookInjectionTestGate.Snapshot snapshot = runtime.setHookInjectionTestPaused(paused);
        boolean success = !paused || snapshot.automaticWorkQuiescent;
        return hookInjectionTestResult(success, snapshot,
                paused ? (success
                        ? "已暂停自动注入与守护；现有注入和手工操作保持不变"
                        : "已关闭新自动任务，但旧任务尚未退出，请再次执行暂停命令")
                        : "已恢复自动注入与守护，并请求立即巡检");
    }

    @NonNull
    private Bundle handleDisclaimerAcceptedCall(@Nullable String arg) {
        Context context = getContext();
        if (context == null || !isUserUnlocked(context)) {
            return disclaimerAcceptedResult(false, "用户尚未解锁");
        }
        DisclaimerStore store = new DisclaimerStore(context);
        String value = clean(arg).toLowerCase(Locale.ROOT);
        if ("clear".equals(value)) {
            store.clear();
            return disclaimerAcceptedResult(true, "已清除免责声明同意记录");
        }
        boolean accepted = store.acceptCurrentVersion();
        return disclaimerAcceptedResult(accepted,
                accepted ? "已跳过免责声明（当前版本）" : "写入同意记录失败");
    }

    @NonNull
    private static Bundle disclaimerAcceptedResult(boolean success, @NonNull String reason) {
        Bundle result = new Bundle();
        result.putBoolean("success", success);
        result.putString("reason", reason);
        return result;
    }

    @NonNull
    private Bundle handleVehicleModelCall(@Nullable String arg) {
        Context context = getContext();
        if (context == null || !isUserUnlocked(context)) {
            return vehicleModelResult(false, "", "用户尚未解锁");
        }
        SuperLingFansRuntime runtime = SuperLingFansRuntime.getInstance(context);
        String value = clean(arg);
        if ("auto".equalsIgnoreCase(value)) {
            value = "";
        }
        boolean updated = runtime.setVehicleModel(value);
        return vehicleModelResult(updated, runtime.manualVehicleModel(),
                updated ? "车型已更新，插件目录已刷新" : "车型标识不受支持");
    }

    @NonNull
    private static Bundle vehicleModelResult(boolean success,
                                             @NonNull String model,
                                             @NonNull String reason) {
        Bundle result = new Bundle();
        result.putBoolean("success", success);
        result.putString("model", model);
        result.putString("reason", reason);
        return result;
    }

    @NonNull
    private Bundle handleArtworkCall(@NonNull String method, @Nullable Bundle extras) {
        MusicArtworkRequestCoordinator coordinator = artworkCoordinator;
        if (coordinator == null || extras == null) {
            return artworkResult(MusicArtworkContract.STATUS_FAILED, -1, "", null);
        }
        long requestSerial = extras.getLong(MusicArtworkContract.EXTRA_REQUEST_SERIAL, -1);
        String trackKey = clean(extras.getString(MusicArtworkContract.EXTRA_TRACK_KEY));
        if (requestSerial < 0 || trackKey.isEmpty()) {
            return artworkResult(MusicArtworkContract.STATUS_FAILED,
                    requestSerial, trackKey, null);
        }
        MusicArtworkRequestCoordinator.Snapshot snapshot;
        if (MusicArtworkContract.METHOD_REQUEST.equals(method)) {
            String title = clean(extras.getString(MusicArtworkContract.EXTRA_TITLE));
            String artist = clean(extras.getString(MusicArtworkContract.EXTRA_ARTIST));
            if (title.isEmpty()) {
                return artworkResult(MusicArtworkContract.STATUS_FAILED,
                        requestSerial, trackKey, null);
            }
            snapshot = coordinator.request(requestSerial, trackKey, title, artist);
        } else {
            snapshot = coordinator.get(requestSerial, trackKey);
        }
        return artworkResult(snapshot.status, snapshot.requestSerial, snapshot.trackKey,
                snapshot.file);
    }

    @NonNull
    private Bundle handleLocationStopCall(boolean stop) {
        Bundle out = new Bundle();
        try {
            Context context = getContext();
            if (context == null || !isUserUnlocked(context)) {
                out.putString("message", "车辆应用尚未就绪");
                return out;
            }
            SuperLingFansRuntime runtime = SuperLingFansRuntime.getInstance(context);
            // 与超级菱粉关闭按钮同一路径：保存关闭意图，再经HookEngine热停，不调用重启入口。
            boolean accepted = !stop || runtime.setFeatureEnabled(LOCATION_FEATURE, false);
            out.putBoolean("accepted", accepted);
            JSONArray catalog = new JSONArray(runtime.getFeatureCatalogJson());
            JSONObject feature = null;
            for (int i = 0; i < catalog.length(); i++) {
                JSONObject item = catalog.optJSONObject(i);
                if (item != null && LOCATION_FEATURE.equals(item.optString("id"))) { feature = item; break; }
            }
            String marker = "";
            try {
                marker = String.valueOf(Class.forName("android.os.SystemProperties")
                        .getMethod("get", String.class, String.class)
                        .invoke(null, "debug.lf.location_stability_enabled", ""));
            } catch (Exception ignored) { }
            boolean stopped = isLocationOptimizationStopped(feature, marker);
            out.putBoolean("known", feature != null);
            out.putBoolean("stopped", stopped);
            if (feature != null) {
                out.putString("state", feature.optString("state"));
                out.putBoolean("desiredEnabled", feature.optBoolean("desiredEnabled", true));
                out.putBoolean("applying", feature.optBoolean("applying", true));
            }
            out.putString("message", stopped ? "定位优化已停止，使用原始定位"
                    : !accepted ? "关闭未能提交，请到超级菱粉查看" : "关闭已提交，正在确认");
        } catch (Exception error) {
            out.putBoolean("accepted", false);
            out.putString("message", "暂时无法确认定位优化状态");
        }
        return out;
    }

    static boolean isLocationOptimizationStopped(@Nullable JSONObject feature, String marker) {
        return feature != null && "DISABLED".equals(feature.optString("state"))
                && !feature.optBoolean("desiredEnabled", true)
                && !feature.optBoolean("applying", true) && "0".equals(marker);
    }

    private void enforcePrivilegedOrSelfCaller() {
        int callingUid = Binder.getCallingUid();
        if (callingUid == Process.SHELL_UID || callingUid == Process.ROOT_UID
                || callingUid == Process.myUid()) {
            return;
        }
        throw new SecurityException("Caller is not allowed to access SuperLingFans status");
    }

    private void enforceSystemUiCaller() {
        String callingPackage = getCallingPackage();
        if (isAllowedArtworkPackage(callingPackage)) {
            return;
        }
        throw new SecurityException("Caller is not allowed to access music artwork");
    }

    /** 透传功能命令；同步命令直接执行，异步命令返回 PENDING 由 App 后台完成后刷新状态。 */
    @NonNull
    private Bundle handleFeatureCommandCall(@Nullable String action, @Nullable Bundle extras) {
        Bundle out = new Bundle();
        try {
            NativeCommand cmd = NativeCommand.find(action == null ? "" : action);
            if (cmd == null) {
                out.putBoolean("ok", false);
                out.putString("message", "unsupported action: " + action);
                return out;
            }
            Context context = getContext();
            if (context == null) {
                out.putBoolean("ok", false);
                out.putString("message", "no context");
                return out;
            }
            Context app = context.getApplicationContext();
            JSONObject payload = new JSONObject(extras == null ? "{}" : extras.getString("payload", "{}"));
            NativeCommandRouter router = new NativeCommandRouter(app,
                    SuperLingFansRuntime.getInstance(app),
                    new NativeCommandRouter.HostActions() {
                        @Override public void openDisclaimer() { }
                        @Override public JSONObject disableAndClear() { return new JSONObject(); }
                    });
            String request = new JSONObject()
                    .put("apiVersion", 1)
                    .put("requestId", UUID.randomUUID().toString())
                    .put("payload", payload)
                    .toString();
            String result = NativeCommandRouter.supportsAsyncCommand(cmd)
                    ? router.executeAsync(action, request)
                    : (cmd.mutating ? router.execute(action, request) : router.query(action, request));
            out.putBoolean("ok", true);
            out.putString("result", result);
        } catch (Throwable t) {
            out.putBoolean("ok", false);
            out.putString("message", t.getClass().getSimpleName() + ": " + t.getMessage());
        }
        return out;
    }

    private void enforceHookInjectionTestCaller() {
        if (isAllowedHookInjectionTestCallerUid(Binder.getCallingUid())) {
            return;
        }
        throw new SecurityException("Only adb shell or root may control Hook test pause");
    }

    static boolean isAllowedArtworkPackage(@Nullable String callingPackage) {
        return SYSTEM_UI_PACKAGE.equals(callingPackage);
    }

    static boolean isAllowedHookInjectionTestCallerUid(int callingUid) {
        return callingUid == Process.SHELL_UID || callingUid == Process.ROOT_UID;
    }

    static boolean isAllowedSafetyModeGetCaller(@Nullable String callingPackage,
                                                int callingUid) {
        return isAllowedHookInjectionTestCallerUid(callingUid);
    }

    @NonNull
    private static Bundle hookInjectionTestResult(boolean success,
                                                  @Nullable HookInjectionTestGate.Snapshot snapshot,
                                                  @NonNull String reason) {
        Bundle result = new Bundle();
        result.putBoolean("success", success);
        result.putString("reason", reason);
        result.putString("scope", "automatic_hook_injection_and_guardian_only");
        result.putBoolean("existingHooksRetained", true);
        result.putBoolean("manualOperationsAllowed", true);
        if (snapshot != null) {
            result.putBoolean("paused", snapshot.paused);
            result.putString("processStartId", snapshot.processStartId);
            result.putLong("processStartedAtMillis", snapshot.processStartedAtMillis);
            result.putLong("changedAtMillis", snapshot.changedAtMillis);
            result.putBoolean("automaticWorkQuiescent", snapshot.automaticWorkQuiescent);
        }
        return result;
    }

    @NonNull
    private static Bundle artworkResult(@NonNull String status, long requestSerial,
                                        @NonNull String trackKey, @Nullable File file) {
        Bundle result = new Bundle();
        result.putString(MusicArtworkContract.EXTRA_STATUS, status);
        result.putLong(MusicArtworkContract.EXTRA_REQUEST_SERIAL, requestSerial);
        result.putString(MusicArtworkContract.EXTRA_TRACK_KEY, trackKey);
        if (!MusicArtworkContract.STATUS_READY.equals(status) || file == null) {
            return result;
        }
        try {
            result.putParcelable(MusicArtworkContract.EXTRA_ARTWORK_FD,
                    ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY));
        } catch (FileNotFoundException error) {
            result.putString(MusicArtworkContract.EXTRA_STATUS,
                    MusicArtworkContract.STATUS_FAILED);
        }
        return result;
    }

    @NonNull
    private static String clean(@Nullable String value) {
        return value == null ? "" : value.trim();
    }

    @NonNull
    private static Bundle resultFor(@NonNull SuperLingFansStatusStore.Snapshot snapshot) {
        Bundle result = snapshot.toBundle();
        result.putString(SuperLingFansStatusStore.EXTRA_VERSION_NAME, BuildConfig.VERSION_NAME);
        return result;
    }


    @NonNull
    private static Bundle unavailableResult() {
        Bundle result = new Bundle();
        result.putBoolean(SuperLingFansStatusStore.EXTRA_OK, false);
        result.putString(SuperLingFansStatusStore.EXTRA_STATUS_MESSAGE, "状态服务暂不可用");
        return result;
    }


    private static boolean isUserUnlocked(@NonNull Context context) {
        UserManager userManager = (UserManager) context.getSystemService(Context.USER_SERVICE);
        return userManager == null || userManager.isUserUnlocked();
    }

    @Nullable
    @Override
    public Cursor query(@NonNull Uri uri, @Nullable String[] projection,
                        @Nullable String selection, @Nullable String[] selectionArgs,
                        @Nullable String sortOrder) {
        return null;
    }

    @Nullable
    @Override
    public String getType(@NonNull Uri uri) {
        return null;
    }

    @Nullable
    @Override
    public Uri insert(@NonNull Uri uri, @Nullable ContentValues values) {
        return null;
    }

    @Override
    public int delete(@NonNull Uri uri, @Nullable String selection,
                      @Nullable String[] selectionArgs) {
        return 0;
    }

    @Override
    public int update(@NonNull Uri uri, @Nullable ContentValues values,
                      @Nullable String selection, @Nullable String[] selectionArgs) {
        return 0;
    }
}

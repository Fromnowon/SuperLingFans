package com.zzh.superlingfans.hook;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 本地插件准备入口；只校验并复制 APK assets，不访问网络或桌面 Provider。 */
public final class PluginPreparationCoordinator {
    private static final String TAG = "SuperLingFansPluginPrepare";

    public enum State {
        COMMITTED,
        UNSUPPORTED,
        FAILED,
        INVALID
    }

    public static final class Result {
        @NonNull public final State state;
        @NonNull public final String message;
        public final boolean newCandidate;

        public Result(@NonNull State state, @NonNull String message, boolean newCandidate) {
            this.state = state;
            this.message = message;
            this.newCandidate = newCandidate;
        }
    }

    public interface ProgressListener {
        void onProgress(@NonNull String featureId, @NonNull String variantId,
                        @NonNull String state, long downloadedBytes, long totalBytes);
    }

    @NonNull private final LocalHookManifest manifest;
    @NonNull private final LocalHookArtifactStore artifacts;

    public PluginPreparationCoordinator(@NonNull Context context) {
        try {
            manifest = LocalHookManifest.load(context);
        } catch (Exception error) {
            throw new IllegalStateException("APK 内置插件目录无效", error);
        }
        artifacts = new LocalHookArtifactStore(context);
    }

    @NonNull
    public Result prepare(@NonNull HookCatalog.Feature feature,
                          @NonNull VehicleProfileResolver.Profile profile) {
        return prepare(feature, profile, null);
    }

    @NonNull
    public Result prepare(@NonNull HookCatalog.Feature feature,
                          @NonNull VehicleProfileResolver.Profile profile,
                          @Nullable ProgressListener listener) {
        HookCatalog.Variant variant = feature.resolve(profile);
        if (variant == null) return new Result(State.UNSUPPORTED, "当前车型不支持此功能", false);
        LocalHookManifest.Contract contract = manifest.findContract(
                feature.id, HookCatalog.variantId(profile));
        if (contract == null || !contract.matches(profile)) {
            return new Result(State.UNSUPPORTED, "当前系统版本不支持此功能", false);
        }
        try {
            artifacts.prepare(contract);
            return new Result(State.COMMITTED, "本地插件已就绪", false);
        } catch (SecurityException error) {
            Log.w(TAG, "本地插件校验失败 feature=" + feature.id, error);
            return new Result(State.INVALID, "本地插件校验失败", false);
        } catch (Exception error) {
            Log.w(TAG, "本地插件准备失败 feature=" + feature.id, error);
            return new Result(State.FAILED, "本地插件准备失败", false);
        }
    }

    @NonNull
    public Result prepareForManualReapply(@NonNull HookCatalog.Feature feature,
                                          @NonNull VehicleProfileResolver.Profile profile) {
        return prepare(feature, profile);
    }

    public void refreshPreparedRuntime() {
        // 本地脚本随 APK 固定，无远端运行版本需要刷新。
    }
}

package com.zzh.superlingfans.hook;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;

import java.io.File;
import java.util.LinkedHashMap;
import java.util.Map;

/** 只从 APK assets 解析本地插件，不读取控制快照、云清单或下载缓存。 */
public final class HookScriptRepository {
    private static final String TAG = "SuperLingFansHooks";

    public enum Status {
        VERIFIED_FILE,
        INCOMPATIBLE,
        MISSING_ARTIFACT,
        INVALID_ARTIFACT
    }

    public static final class Result {
        @NonNull public final Status status;
        @NonNull public final Map<String, HookScriptRef> scripts;
        @NonNull public final String buildId;

        private Result(@NonNull Status status, @NonNull Map<String, HookScriptRef> scripts,
                       @NonNull String buildId) {
            this.status = status;
            this.scripts = scripts;
            this.buildId = buildId;
        }

        @NonNull
        static Result success(@NonNull Map<String, HookScriptRef> scripts, @NonNull String buildId) {
            return new Result(Status.VERIFIED_FILE, scripts, buildId);
        }

        @NonNull
        static Result failure(@NonNull Status status) {
            return new Result(status, new LinkedHashMap<>(), "");
        }
    }

    @NonNull private final LocalHookManifest manifest;
    @NonNull private final LocalHookArtifactStore artifacts;
    // 按 key 缓存全部已校验变体，避免批量恢复多插件时单条目缓存 100% 抖动失效。
    private final Map<String, Result> cache = new LinkedHashMap<>();

    public HookScriptRepository(@NonNull Context context) {
        try {
            manifest = LocalHookManifest.load(context);
        } catch (Exception error) {
            throw new IllegalStateException("APK 内置插件目录无效", error);
        }
        artifacts = new LocalHookArtifactStore(context);
    }

    @NonNull
    public synchronized Result resolveVariant(@NonNull HookCatalog.Feature feature,
                                               @NonNull HookCatalog.Variant variant,
                                               @NonNull VehicleProfileResolver.Profile profile) {
        String variantId = HookCatalog.variantId(profile);
        String key = feature.id + "@" + variantId + "@" + profile.model + "@"
                + profile.sdkInt + "@" + profile.display + "@" + profile.systemVersionCode;
        Result existing = cache.get(key);
        if (existing != null && existing.status != Status.MISSING_ARTIFACT
                && existing.status != Status.INVALID_ARTIFACT
                && allCachedFilesPresent(existing)) {
            return existing;
        }
        LocalHookManifest.Contract contract = manifest.findContract(feature.id, variantId);
        if (contract == null || !contract.matches(profile)) {
            return remember(key, Result.failure(Status.INCOMPATIBLE));
        }
        Map<String, HookScriptRef> scripts = new LinkedHashMap<>();
        try {
            for (HookCatalog.HookPlan hookPlan : variant.allPlans()) {
                LocalHookManifest.Plan plan = null;
                for (LocalHookManifest.Plan candidate : contract.plans) {
                    if (candidate.planId.equals(hookPlan.planId)
                            && candidate.runtimeContractId.equals(hookPlan.runtimeContractId)) {
                        plan = candidate;
                        break;
                    }
                }
                if (plan == null) throw new SecurityException("本地目录缺少运行计划 " + hookPlan.planId);
                File file = artifacts.prepare(plan.script);
                HookScriptRef ref = new HookScriptRef(file, manifest.releaseSequence,
                        manifest.buildId, plan.planId, plan.runtimeContractId,
                        plan.script.runtimeVersion, plan.script.sha256, plan.script.bytes);
                if (!ref.verifyContent()) throw new SecurityException("本地脚本内容校验失败 " + plan.script.scriptId);
                scripts.put(plan.planId, ref);
            }
            return remember(key, Result.success(scripts, manifest.buildId));
        } catch (Exception error) {
            Log.w(TAG, "本地插件解析失败 feature=" + feature.id + " variant=" + variantId, error);
            return remember(key, Result.failure(Status.INVALID_ARTIFACT));
        }
    }

    @NonNull
    private Result remember(@NonNull String key, @NonNull Result result) {
        if (result.status != Status.MISSING_ARTIFACT && result.status != Status.INVALID_ARTIFACT) {
            cache.put(key, result);
        } else {
            cache.remove(key);
        }
        return result;
    }

    private static boolean allCachedFilesPresent(@NonNull Result result) {
        for (HookScriptRef ref : result.scripts.values()) {
            if (!ref.plaintextFile.isFile() || ref.plaintextFile.length() != ref.bytes) {
                return false;
            }
        }
        return true;
    }

    @NonNull
    public String buildId() {
        return manifest.buildId;
    }

}

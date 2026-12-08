package com.zzh.superlingfans.disclaimer;

import android.content.Context;
import android.util.Log;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.hook.HookCatalog;
import com.zzh.superlingfans.runtime.SuperLingFansRuntime;

import org.json.JSONArray;
import org.json.JSONObject;

/** 统一执行用户明确管理范围内的停用和清理，并返回逐项结果。 */
public final class DisclaimerCleanupCoordinator {
    private static final String TAG = "SuperLingFansCleanup";
    private DisclaimerCleanupCoordinator() {}

    @NonNull
    public static JSONObject run(@NonNull Context context) {
        JSONObject result = new JSONObject();
        JSONArray items = new JSONArray();
        try {
            SuperLingFansRuntime runtime = SuperLingFansRuntime.getInstance(context);
            for (HookCatalog.Feature feature : HookCatalog.all()) {
                if (!runtime.isFeatureDesiredEnabled(feature.id)) continue;
                boolean accepted = runtime.disableAndClearFeature(feature.id);
                items.put(item(feature.id, accepted ? "已提交停用和清理" : "需要手动处理"));
            }
            runtime.stopGuardianWork();
            result.put("success", true).put("items", items)
                    .put("message", "已停止守护并完成可自动处理的清理；部分项目可能仍需手动恢复");
        } catch (Exception error) {
            Log.w(TAG, "停用并清理失败", error);
            try { result.put("success", false).put("items", items)
                    .put("message", "清理未完成，请根据提示手动处理"); } catch (Exception ignored) { }
        }
        return result;
    }

    private static JSONObject item(String id, String status) throws Exception {
        return new JSONObject().put("featureId", id).put("status", status);
    }
}

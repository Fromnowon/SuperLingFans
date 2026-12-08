package com.zzh.superlingfans.steering;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.hook.HookEngine;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.LinkedHashMap;
import java.util.Map;

/** 独立应用持有方向盘规则、同步文件和按键录入广播。 */
public final class SteeringRuleController {
    public interface CaptureListener {
        void onCaptured(int rawCode, int rawAction);
    }

    public static final class OperationResult {
        public final boolean success;
        @NonNull
        public final String message;

        private OperationResult(boolean success, @NonNull String message) {
            this.success = success;
            this.message = message;
        }

        @NonNull
        static OperationResult ok(@NonNull String message) {
            return new OperationResult(true, message);
        }

        @NonNull
        static OperationResult fail(@NonNull String message) {
            return new OperationResult(false, message);
        }
    }

    private static final String TAG = "SteeringRuleController";
    private static final String PREFS = "super_lingfans_steering";
    private static final String PREF_RULES_JSON = "rules_json";
    private static final String FEATURE_ID = "steering_key_hook";
    private static final String RULES_DIRECTORY = "/data/local/tmp/js";
    private static final String REMOTE_RULES_FILE =
            RULES_DIRECTORY + "/steering_hardkey_rules.json";
    private static final String PROP_CAPTURE_ENABLED =
            "debug.lf.steering_hook_capture_enabled";
    private static final String ACTION_CAPTURED =
            "com.zzh.superlingfans.action.STEERING_KEY_CAPTURED";
    private static final String EXTRA_RAW_CODE = "raw_code";
    private static final String EXTRA_RAW_ACTION = "raw_action";
    private static final String SYNC_READY_MARKER = "LF_SUPERLINGFANS_RULES_DIR:READY";
    private static final String SYNC_FILE_MARKER = "LF_SUPERLINGFANS_RULES_FILE:READY";
    private static final String PROP_MARKER = "LF_SUPERLINGFANS_CAPTURE:";

    private final Context appContext;
    private final AdbShellClient adbClient;
    private final HookEngine hookEngine;
    private final Object lock = new Object();
    private volatile CaptureListener captureListener;
    private boolean captureActive;
    private boolean receiverRegistered;

    private final BroadcastReceiver captureReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            if (!ACTION_CAPTURED.equals(intent.getAction())) {
                return;
            }
            int rawCode = intent.getIntExtra(EXTRA_RAW_CODE, 0);
            int rawAction = intent.getIntExtra(EXTRA_RAW_ACTION, -1);
            if (rawCode <= 0 || rawAction != 0) {
                return;
            }
            CaptureListener listener;
            synchronized (lock) {
                if (!captureActive || captureListener == null) {
                    return;
                }
                // 首次按下先在本地完成状态切换，后续同键事件不能覆盖本次录入结果。
                listener = captureListener;
                captureActive = false;
                captureListener = null;
                unregisterReceiverLocked();
            }
            listener.onCaptured(rawCode, rawAction);
        }
    };

    public SteeringRuleController(@NonNull Context context,
                                  @NonNull AdbShellClient adbClient,
                                  @NonNull HookEngine hookEngine) {
        appContext = context.getApplicationContext();
        this.adbClient = adbClient;
        this.hookEngine = hookEngine;
    }

    /** 仅读取独立应用自己的持久化规则，不在界面线程执行 ADB。 */
    @NonNull
    public String getRulesJson() {
        synchronized (lock) {
            return readRulesJsonLocked();
        }
    }

    /** 从现有车机规则文件迁移，便于接续此前已生效的配置。 */
    @NonNull
    public OperationResult reloadFromVehicle() {
        String output = adbClient.execute("cat " + shellArg(REMOTE_RULES_FILE));
        if (isAdbFailure(output)) {
            return OperationResult.fail("无法读取车机按键规则：" + compact(output));
        }
        if (output.isEmpty() || output.contains("No such file") || output.contains("not found")) {
            synchronized (lock) {
                writeRulesJsonLocked("[]");
            }
            return OperationResult.ok("车机尚未保存按键规则");
        }
        String normalized = normalizeRulesJson(output);
        if (normalized == null) {
            return OperationResult.fail("车机按键规则格式无效，未覆盖本应用设置");
        }
        synchronized (lock) {
            writeRulesJsonLocked(normalized);
        }
        return OperationResult.ok("已读取车机按键规则");
    }

    /** 保存规则并立即写入 Hook 读取的共享文件。 */
    @NonNull
    public OperationResult saveRulesJson(@Nullable String rawJson) {
        String normalized = normalizeRulesJson(rawJson);
        if (normalized == null) {
            return OperationResult.fail("按键规则格式不正确");
        }
        String previous;
        synchronized (lock) {
            previous = readRulesJsonLocked();
        }
        OperationResult syncResult = syncRulesToVehicle(normalized);
        if (syncResult.success) {
            synchronized (lock) {
                writeRulesJsonLocked(normalized);
            }
            return OperationResult.ok("按键映射已保存并同步到车机");
        }
        OperationResult rollback = syncRulesToVehicle(previous);
        return rollback.success
                ? OperationResult.fail("保存未完成，已恢复原按键映射：" + syncResult.message)
                : OperationResult.fail("保存未完成，车机原映射恢复失败，请重新读取："
                + syncResult.message);
    }

    /** 启用目标 Hook 后只开启录入开关，不改变已保存的映射规则。 */
    @NonNull
    public OperationResult startCapture(@NonNull CaptureListener listener) {
        HookEngine.OperationResult hookResult = hookEngine.setEnabled(FEATURE_ID, true);
        if (!hookResult.success) {
            return OperationResult.fail(hookResult.message);
        }
        synchronized (lock) {
            captureListener = listener;
            if (!registerReceiverLocked()) {
                captureListener = null;
                return OperationResult.fail("无法开始按键录入");
            }
        }
        if (!setCaptureEnabled(true)) {
            synchronized (lock) {
                captureActive = false;
                captureListener = null;
                unregisterReceiverLocked();
            }
            return OperationResult.fail("车机未确认按键录入状态");
        }
        synchronized (lock) {
            // 车机置位成功后才对外声称处于录入态：界面据此判断"停止录入"能否点，
            // 提前置 true 会让用户按下的那一下落在开关还没打开的空档里。
            // captureListener 已被广播线程清空说明录入已经结束，此时不能再把状态拉回 true。
            if (captureListener != null) {
                captureActive = true;
            }
        }
        return OperationResult.ok("请按下需要映射的方向盘按键");
    }

    @NonNull
    public OperationResult stopCapture() {
        synchronized (lock) {
            captureActive = false;
            captureListener = null;
            unregisterReceiverLocked();
        }
        return setCaptureEnabled(false)
                ? OperationResult.ok("已停止按键录入")
                : OperationResult.fail("已停止本地录入，但车机状态未确认");
    }

    /** 首次按下已在广播线程结束本地录入；这里异步关闭车机侧抓取开关。 */
    @NonNull
    public OperationResult completeCapture() {
        return stopCapture();
    }

    public boolean isCaptureActive() {
        synchronized (lock) {
            return captureActive;
        }
    }

    @NonNull
    private OperationResult syncRulesToVehicle(@NonNull String normalizedRules) {
        String prepare = adbClient.execute("mkdir -p " + shellArg(RULES_DIRECTORY)
                + " && test -d " + shellArg(RULES_DIRECTORY)
                + " && echo " + SYNC_READY_MARKER);
        if (!prepare.contains(SYNC_READY_MARKER)) {
            return OperationResult.fail("无法准备车机规则目录");
        }
        try {
            adbClient.pushUtf8Text(normalizedRules, REMOTE_RULES_FILE);
        } catch (Exception error) {
            Log.w(TAG, "写入方向盘规则失败", error);
            return OperationResult.fail(compact(error.getMessage()));
        }
        String verify = adbClient.execute("chmod 644 " + shellArg(REMOTE_RULES_FILE)
                + " && test -s " + shellArg(REMOTE_RULES_FILE)
                + " && echo " + SYNC_FILE_MARKER
                + " && cat " + shellArg(REMOTE_RULES_FILE));
        if (!verify.contains(SYNC_FILE_MARKER)) {
            return OperationResult.fail("车机未确认规则文件");
        }
        int markerEnd = verify.indexOf(SYNC_FILE_MARKER) + SYNC_FILE_MARKER.length();
        String remoteJson = verify.substring(markerEnd).trim();
        String verified = normalizeRulesJson(remoteJson);
        return normalizedRules.equals(verified)
                ? OperationResult.ok("车机规则已同步")
                : OperationResult.fail("车机规则回读不一致");
    }

    private boolean setCaptureEnabled(boolean enabled) {
        String expected = enabled ? "1" : "0";
        String output = adbClient.execute("setprop " + shellArg(PROP_CAPTURE_ENABLED)
                + " " + expected + "; echo " + PROP_MARKER + "$(getprop "
                + shellArg(PROP_CAPTURE_ENABLED) + ")");
        return output.contains(PROP_MARKER + expected);
    }

    private boolean registerReceiverLocked() {
        if (receiverRegistered) {
            return true;
        }
        try {
            IntentFilter filter = new IntentFilter(ACTION_CAPTURED);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                appContext.registerReceiver(captureReceiver, filter, Context.RECEIVER_EXPORTED);
            } else {
                appContext.registerReceiver(captureReceiver, filter);
            }
            receiverRegistered = true;
            return true;
        } catch (Exception error) {
            Log.w(TAG, "注册按键录入广播失败", error);
            return false;
        }
    }

    private void unregisterReceiverLocked() {
        if (!receiverRegistered) {
            return;
        }
        try {
            appContext.unregisterReceiver(captureReceiver);
        } catch (IllegalArgumentException ignored) {
        }
        receiverRegistered = false;
    }

    @NonNull
    private String readRulesJsonLocked() {
        String stored = appContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .getString(PREF_RULES_JSON, "[]");
        String normalized = normalizeRulesJson(stored);
        return normalized == null ? "[]" : normalized;
    }

    private void writeRulesJsonLocked(@NonNull String normalizedRules) {
        appContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit()
                .putString(PREF_RULES_JSON, normalizedRules)
                .apply();
    }

    @Nullable
    private static String normalizeRulesJson(@Nullable String rawJson) {
        if (rawJson == null) {
            return null;
        }
        try {
            JSONArray source = new JSONArray(rawJson.trim());
            Map<Integer, JSONObject> normalized = new LinkedHashMap<>();
            for (int index = 0; index < source.length(); index++) {
                JSONObject rule = source.optJSONObject(index);
                if (rule == null) {
                    continue;
                }
                int rawCode = rule.optInt("rawCode", 0);
                int targetKeyCode = rule.optInt("targetKeyCode", 0);
                if (rawCode <= 0 || targetKeyCode <= 0) {
                    continue;
                }
                JSONObject cleanRule = new JSONObject();
                cleanRule.put("rawCode", rawCode);
                cleanRule.put("targetKeyCode", targetKeyCode);
                cleanRule.put("interceptOriginalAction",
                        rule.optBoolean("interceptOriginalAction", false));
                normalized.remove(rawCode);
                normalized.put(rawCode, cleanRule);
            }
            JSONArray result = new JSONArray();
            for (JSONObject rule : normalized.values()) {
                result.put(rule);
            }
            return result.toString();
        } catch (JSONException ignored) {
            return null;
        }
    }

    private static boolean isAdbFailure(@NonNull String output) {
        return output.startsWith("ADB_NOT_CONNECTED") || output.startsWith("ADB_ERROR:");
    }

    @NonNull
    private static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }

    @NonNull
    private static String compact(@Nullable String value) {
        if (value == null || value.trim().isEmpty()) {
            return "未知错误";
        }
        String normalized = value.replace('\r', ' ').replace('\n', ' ')
                .replaceAll("\\s+", " ").trim();
        return normalized.length() > 120 ? normalized.substring(0, 120) + "..." : normalized;
    }
}

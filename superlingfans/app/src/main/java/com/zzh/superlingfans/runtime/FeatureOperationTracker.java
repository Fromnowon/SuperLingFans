package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * 仅供独立应用 原生界面 呈现的内存操作状态。
 *
 * <p>该状态不写入偏好，也不会进入对外 Provider 快照；进程重启后由实际 Hook 状态重新呈现。</p>
 */
public final class FeatureOperationTracker {
    public enum Operation {
        ENABLE("enable"),
        PREPARE("prepare"),
        SET_VALUE("set_value"),
        UPDATE_SCRIPT("update_script"),
        RESTART_REAPPLY("restart_reapply"),
        DISABLE_CLEAR("disable_clear");

        @NonNull
        private final String jsonValue;

        Operation(@NonNull String jsonValue) {
            this.jsonValue = jsonValue;
        }

        @NonNull
        String jsonValue() {
            return jsonValue;
        }
    }

    private static final class PendingOperation {
        @NonNull
        final Operation operation;
        boolean awaitingFirstResult = true;

        PendingOperation(@NonNull Operation operation) {
            this.operation = operation;
        }
    }

    private final Object lock = new Object();
    private final Map<String, PendingOperation> pendingOperations = new LinkedHashMap<>();

    /** 在任务进入串行队列前登记，避免页面在排队期间允许重复提交。 */
    public void begin(@NonNull String featureId, @NonNull Operation operation) {
        synchronized (lock) {
            pendingOperations.put(featureId, new PendingOperation(operation));
        }
    }

    /** 队列拒绝或任务异常时撤销尚未得到功能状态确认的操作。 */
    public void cancel(@NonNull String featureId) {
        synchronized (lock) {
            pendingOperations.remove(featureId);
        }
    }

    /**
     * 用户操作得到首次 Hook 结果后调用。此前的后台刷新不会抢先清除刚排队的遮罩。
     *
     * @return 是否仍需要保持该功能卡的操作遮罩
     */
    public boolean confirmOperationResult(@NonNull String featureId,
                                          @Nullable HookCatalog.FeatureStatus status) {
        synchronized (lock) {
            PendingOperation pending = pendingOperations.get(featureId);
            if (pending == null) {
                return false;
            }
            pending.awaitingFirstResult = false;
            return reconcileLocked(featureId, pending, status);
        }
    }

    /** 状态刷新或自动重试后调用，持续以实际 Hook 状态决定是否保留遮罩。 */
    public boolean reconcile(@NonNull String featureId,
                             @Nullable HookCatalog.FeatureStatus status) {
        synchronized (lock) {
            PendingOperation pending = pendingOperations.get(featureId);
            if (pending == null || pending.awaitingFirstResult) {
                return pending != null;
            }
            return reconcileLocked(featureId, pending, status);
        }
    }

    public boolean isPending(@NonNull String featureId) {
        synchronized (lock) {
            return pendingOperations.containsKey(featureId);
        }
    }

    @Nullable
    public Operation operationFor(@NonNull String featureId) {
        synchronized (lock) {
            PendingOperation pending = pendingOperations.get(featureId);
            return pending == null ? null : pending.operation;
        }
    }

    @NonNull
    public List<String> pendingFeatureIds() {
        synchronized (lock) {
            return new ArrayList<>(pendingOperations.keySet());
        }
    }

    /** 仅供本地 原生界面 读取，键为功能 id，值中只暴露用户可理解的操作类型。 */
    @NonNull
    public String toJson() {
        synchronized (lock) {
            StringBuilder json = new StringBuilder("{");
            boolean first = true;
            for (Map.Entry<String, PendingOperation> entry : pendingOperations.entrySet()) {
                if (!first) {
                    json.append(',');
                }
                first = false;
                json.append('"').append(escape(entry.getKey())).append("\":{\"operation\":\"")
                        .append(entry.getValue().operation.jsonValue()).append("\"}");
            }
            return json.append('}').toString();
        }
    }

    private boolean reconcileLocked(@NonNull String featureId,
                                    @NonNull PendingOperation pending,
                                    @Nullable HookCatalog.FeatureStatus status) {
        if (status == null || keepsOverlay(pending.operation, status.state)) {
            return true;
        }
        pendingOperations.remove(featureId);
        return false;
    }

    private static boolean keepsOverlay(@NonNull Operation operation, @Nullable String state) {
        if (state == null) {
            return true;
        }
        if (operation == Operation.DISABLE_CLEAR) {
            return "CLEARING".equals(state);
        }
        if (operation == Operation.PREPARE || operation == Operation.UPDATE_SCRIPT
                || operation == Operation.RESTART_REAPPLY) {
            return "RESTARTING".equals(state);
        }
        if (operation == Operation.ENABLE) {
            return "PENDING".equals(state)
                    || "WAITING_CONNECTION".equals(state)
                    || "STALE".equals(state)
                    || "RUNNING_PARTIAL".equals(state);
        }
        return "PENDING".equals(state)
                || "WAITING_CONNECTION".equals(state)
                || "WAITING_TARGET".equals(state)
                || "STALE".equals(state)
                || "RUNNING_PARTIAL".equals(state);
    }

    @NonNull
    private static String escape(@NonNull String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}

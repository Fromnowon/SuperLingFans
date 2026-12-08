package com.zzh.superlingfans.ui;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONObject;

/** 原生业务命令统一返回信封。 */
public final class NativeCommandResult {
    private NativeCommandResult() {}

    @NonNull
    public static String success(@NonNull String requestId, @NonNull String code,
                                 @Nullable Object data) {
        return build(true, requestId, code, "", data);
    }

    @NonNull
    public static String failure(@NonNull String requestId, @NonNull String code,
                                 @NonNull String message) {
        return build(false, requestId, code, message, new JSONObject());
    }

    @NonNull
    public static String failure(@NonNull String requestId, @NonNull String code,
                                 @NonNull String message, @Nullable Object data) {
        return build(false, requestId, code, message,
                data == null ? new JSONObject() : data);
    }

    @NonNull
    private static String build(boolean ok, @NonNull String requestId, @NonNull String code,
                                @NonNull String message, @Nullable Object data) {
        try {
            JSONObject root = new JSONObject();
            root.put("ok", ok);
            root.put("requestId", requestId);
            root.put("code", code);
            root.put("message", message);
            root.put("data", data == null ? new JSONObject() : data);
            return root.toString();
        } catch (Exception impossible) {
            return "{\"ok\":false,\"requestId\":\"\",\"code\":\"INTERNAL_ERROR\","
                    + "\"message\":\"\",\"data\":{}}";
        }
    }
}

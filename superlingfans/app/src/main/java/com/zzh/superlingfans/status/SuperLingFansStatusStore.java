package com.zzh.superlingfans.status;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;

import androidx.annotation.NonNull;

/**
 * 保存可跨进程读取的超级菱粉运行状态快照。
 *
 * <p>快照只描述上一次检查结果，不以 Provider 被查询后进程启动来判断应用是否正在运行。</p>
 */
public final class SuperLingFansStatusStore {
    public static final String AUTHORITY = "com.zzh.superlingfans.status";
    public static final Uri CONTENT_URI = Uri.parse("content://" + AUTHORITY);

    public static final String METHOD_GET_STATUS_SNAPSHOT = "getStatusSnapshot";
    public static final String METHOD_REFRESH_STATUS = "refreshStatus";

    public static final String EXTRA_OK = "ok";
    public static final String EXTRA_CONNECTION_STATE = "connectionState";
    public static final String EXTRA_STATUS_MESSAGE = "statusMessage";
    public static final String EXTRA_DEVICE_JSON = "deviceJson";
    public static final String EXTRA_FEATURE_CATALOG_JSON = "featureCatalogJson";
    public static final String EXTRA_UPDATED_AT_MILLIS = "updatedAtMillis";
    public static final String EXTRA_REFRESHING = "refreshing";
    public static final String EXTRA_SCHEMA_VERSION = "schemaVersion";
    public static final String EXTRA_VERSION_NAME = "versionName";

    private static final int SCHEMA_VERSION = 1;
    private static final String PREFS = "superlingfans_status_snapshot";
    private static final String KEY_CONNECTION_STATE = "connection_state";
    private static final String KEY_STATUS_MESSAGE = "status_message";
    private static final String KEY_DEVICE_JSON = "device_json";
    private static final String KEY_FEATURE_CATALOG_JSON = "feature_catalog_json";
    private static final String KEY_UPDATED_AT_MILLIS = "updated_at_millis";
    private static final String KEY_REFRESHING = "refreshing";
    private static final String KEY_REFRESH_STARTED_AT_MILLIS = "refresh_started_at_millis";
    private static final long STALE_REFRESH_TIMEOUT_MILLIS = 60_000L;

    private final Context appContext;
    private final SharedPreferences preferences;

    public SuperLingFansStatusStore(@NonNull Context context) {
        appContext = context.getApplicationContext();
        preferences = appContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    @NonNull
    public Snapshot read() {
        String connectionState = safeString(
                preferences.getString(KEY_CONNECTION_STATE, "not_checked"), "not_checked");
        String message = safeString(preferences.getString(KEY_STATUS_MESSAGE, "尚未检查"), "尚未检查");
        String deviceJson = safeJson(preferences.getString(KEY_DEVICE_JSON, "{}"), "{}");
        String featureCatalogJson = safeJson(
                preferences.getString(KEY_FEATURE_CATALOG_JSON, "[]"), "[]");
        long updatedAtMillis = preferences.getLong(KEY_UPDATED_AT_MILLIS, 0L);
        boolean refreshing = preferences.getBoolean(KEY_REFRESHING, false);
        long refreshStartedAtMillis = preferences.getLong(KEY_REFRESH_STARTED_AT_MILLIS, 0L);
        if (refreshing && refreshStartedAtMillis > 0L
                && System.currentTimeMillis() - refreshStartedAtMillis > STALE_REFRESH_TIMEOUT_MILLIS) {
            refreshing = false;
            message = "上次状态检查未完成";
        }
        return new Snapshot(connectionState, message, deviceJson, featureCatalogJson,
                updatedAtMillis, refreshing);
    }

    @NonNull
    public Snapshot markRefreshing() {
        Snapshot current = read();
        SharedPreferences.Editor editor = preferences.edit()
                .putString(KEY_CONNECTION_STATE, current.connectionState)
                .putString(KEY_STATUS_MESSAGE, "正在更新状态")
                .putString(KEY_DEVICE_JSON, current.deviceJson)
                .putString(KEY_FEATURE_CATALOG_JSON, current.featureCatalogJson)
                .putLong(KEY_UPDATED_AT_MILLIS, current.updatedAtMillis)
                .putBoolean(KEY_REFRESHING, true)
                .putLong(KEY_REFRESH_STARTED_AT_MILLIS, System.currentTimeMillis());
        editor.apply();
        notifyChanged();
        return new Snapshot(current.connectionState, "正在更新状态", current.deviceJson,
                current.featureCatalogJson, current.updatedAtMillis, true);
    }

    @NonNull
    public Snapshot saveCompleted(@NonNull String connectionState,
                                  @NonNull String message,
                                  @NonNull String deviceJson,
                                  @NonNull String featureCatalogJson) {
        long now = System.currentTimeMillis();
        SharedPreferences.Editor editor = preferences.edit()
                .putString(KEY_CONNECTION_STATE, safeString(connectionState, "unknown"))
                .putString(KEY_STATUS_MESSAGE, safeString(message, "状态已更新"))
                .putString(KEY_DEVICE_JSON, safeJson(deviceJson, "{}"))
                .putString(KEY_FEATURE_CATALOG_JSON, safeJson(featureCatalogJson, "[]"))
                .putLong(KEY_UPDATED_AT_MILLIS, now)
                .putBoolean(KEY_REFRESHING, false)
                .remove(KEY_REFRESH_STARTED_AT_MILLIS);
        editor.commit();
        notifyChanged();
        return new Snapshot(safeString(connectionState, "unknown"),
                safeString(message, "状态已更新"), safeJson(deviceJson, "{}"),
                safeJson(featureCatalogJson, "[]"), now, false);
    }

    public void publishRuntime(@NonNull String connectionState,
                               @NonNull String message,
                               @NonNull String deviceJson,
                               @NonNull String featureCatalogJson) {
        saveCompleted(connectionState, message, deviceJson, featureCatalogJson);
    }

    private void notifyChanged() {
        appContext.getContentResolver().notifyChange(CONTENT_URI, null);
    }

    @NonNull
    private static String safeString(String value, @NonNull String fallback) {
        if (value == null || value.trim().isEmpty()) {
            return fallback;
        }
        return value;
    }

    @NonNull
    private static String safeJson(String value, @NonNull String fallback) {
        String safe = safeString(value, fallback).trim();
        return safe.startsWith("{") || safe.startsWith("[") ? safe : fallback;
    }

    /** 供 Provider 和主应用状态客户端使用的稳定 Bundle 结构。 */
    public static final class Snapshot {
        @NonNull
        public final String connectionState;
        @NonNull
        public final String message;
        @NonNull
        public final String deviceJson;
        @NonNull
        public final String featureCatalogJson;
        public final long updatedAtMillis;
        public final boolean refreshing;

        private Snapshot(@NonNull String connectionState,
                         @NonNull String message,
                         @NonNull String deviceJson,
                         @NonNull String featureCatalogJson,
                         long updatedAtMillis,
                         boolean refreshing) {
            this.connectionState = connectionState;
            this.message = message;
            this.deviceJson = deviceJson;
            this.featureCatalogJson = featureCatalogJson;
            this.updatedAtMillis = updatedAtMillis;
            this.refreshing = refreshing;
        }

        @NonNull
        public Bundle toBundle() {
            Bundle result = new Bundle();
            result.putBoolean(EXTRA_OK, true);
            result.putInt(EXTRA_SCHEMA_VERSION, SCHEMA_VERSION);
            result.putString(EXTRA_CONNECTION_STATE, connectionState);
            result.putString(EXTRA_STATUS_MESSAGE, message);
            result.putString(EXTRA_DEVICE_JSON, deviceJson);
            result.putString(EXTRA_FEATURE_CATALOG_JSON, featureCatalogJson);
            result.putLong(EXTRA_UPDATED_AT_MILLIS, updatedAtMillis);
            result.putBoolean(EXTRA_REFRESHING, refreshing);
            return result;
        }
    }
}

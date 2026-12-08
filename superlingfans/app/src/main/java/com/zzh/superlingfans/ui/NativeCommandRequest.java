package com.zzh.superlingfans.ui;

import androidx.annotation.NonNull;

import org.json.JSONObject;

import java.util.Iterator;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

/** 严格解析原生业务请求信封。 */
public final class NativeCommandRequest {
    public static final int API_VERSION = 1;
    public static final int MAX_JSON_CHARS = 64 * 1024;
    private static final int MAX_REQUEST_ID_CHARS = 80;
    private static final Set<String> ROOT_FIELDS = new HashSet<>(Arrays.asList(
            "apiVersion", "requestId", "payload"));

    public final int apiVersion;
    @NonNull public final String requestId;
    @NonNull public final JSONObject payload;

    private NativeCommandRequest(int apiVersion, @NonNull String requestId,
                                 @NonNull JSONObject payload) {
        this.apiVersion = apiVersion;
        this.requestId = requestId;
        this.payload = payload;
    }

    @NonNull
    public static NativeCommandRequest parse(@NonNull String json) throws Exception {
        if (json.length() > MAX_JSON_CHARS) throw new ProtocolException("PAYLOAD_TOO_LARGE");
        JSONObject root = new JSONObject(json);
        requireOnlyFields(root, ROOT_FIELDS);
        int version = root.getInt("apiVersion");
        if (version != API_VERSION) throw new ProtocolException("API_VERSION_UNSUPPORTED");
        String requestId = root.getString("requestId");
        if (requestId.isEmpty() || requestId.length() > MAX_REQUEST_ID_CHARS) {
            throw new ProtocolException("INVALID_REQUEST_ID");
        }
        Object payload = root.get("payload");
        if (!(payload instanceof JSONObject)) throw new ProtocolException("INVALID_PAYLOAD");
        return new NativeCommandRequest(version, requestId, (JSONObject) payload);
    }

    public void requirePayloadFields(@NonNull String... allowed) throws ProtocolException {
        requireOnlyFields(payload, new HashSet<>(Arrays.asList(allowed)));
    }

    private static void requireOnlyFields(@NonNull JSONObject object,
                                          @NonNull Set<String> allowed)
            throws ProtocolException {
        Iterator<String> keys = object.keys();
        while (keys.hasNext()) {
            if (!allowed.contains(keys.next())) throw new ProtocolException("UNKNOWN_FIELD");
        }
    }

    public static final class ProtocolException extends Exception {
        @NonNull public final String code;
        ProtocolException(@NonNull String code) {
            super(code);
            this.code = code;
        }
    }
}

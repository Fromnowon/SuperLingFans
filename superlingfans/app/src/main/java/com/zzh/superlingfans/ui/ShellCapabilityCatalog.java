package com.zzh.superlingfans.ui;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.BuildConfig;

import org.json.JSONArray;
import org.json.JSONObject;

/** 客户端协议版本和能力的唯一事实源。 */
public final class ShellCapabilityCatalog {
    public static final int SHELL_API_VERSION = 2;
    private static final String[] CAPABILITIES = {
            "ui.native", "startup.independent", "openSource.free", "local.plugins",
            "state.read", "feature.catalog.read", "feature.enable", "feature.configure",
            "feature.reapply", "injector.state.read", "injector.install"
    };

    private ShellCapabilityCatalog() {}

    public static boolean supports(@NonNull String capability) {
        for (String value : CAPABILITIES) {
            if (value.equals(capability)) return true;
        }
        return false;
    }

    @NonNull
    public static JSONObject toJsonObject() {
        try {
            JSONObject root = new JSONObject();
            root.put("shellApiVersion", SHELL_API_VERSION);
            root.put("appVersion", BuildConfig.VERSION_NAME);
            root.put("nativeUi", true);
            root.put("capabilities", new JSONArray(CAPABILITIES));
            return root;
        } catch (Exception impossible) {
            throw new IllegalStateException(impossible);
        }
    }
}

package com.zzh.superlingfans.disclaimer;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;

/** 原生免责声明同意记录；网页存储不参与门禁判断。 */
public final class DisclaimerStore {
    public static final String CURRENT_VERSION = "2026-08-13-v1";
    private static final String PREFS = "superlingfans_disclaimer";
    private static final String ACCEPTED_VERSION = "accepted_version";
    private static final String ACCEPTED_AT = "accepted_at_millis";
    private final SharedPreferences preferences;

    public DisclaimerStore(@NonNull Context context) {
        preferences = context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    public boolean isCurrentVersionAccepted() {
        return CURRENT_VERSION.equals(preferences.getString(ACCEPTED_VERSION, ""));
    }

    public boolean acceptCurrentVersion() {
        return preferences.edit().putString(ACCEPTED_VERSION, CURRENT_VERSION)
                .putLong(ACCEPTED_AT, System.currentTimeMillis()).commit();
    }

    public void clear() {
        preferences.edit().remove(ACCEPTED_VERSION).remove(ACCEPTED_AT).commit();
    }

    public String acceptedVersion() {
        return preferences.getString(ACCEPTED_VERSION, "");
    }
}

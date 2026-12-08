package com.zzh.superlingfans.audio;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** 星光 S 24 款四字段原子恢复快照。 */
public final class F510sAdvancedAudioRestoreStore implements F510sAdvancedAudioRestoreState {
    private static final String PREFS = "advanced_audio_f510s";
    private static final String KEY_SCHEMA = "schema";
    private static final String KEY_MODEL = "model";
    private static final String KEY_EQ = "original_eq";
    private static final String KEY_AKM_PRESENT = "original_akm_present";
    private static final String KEY_AKM = "original_akm";
    private static final String KEY_FADER = "original_fader";
    private static final String KEY_BALANCE = "original_balance";
    private static final String KEY_COMPLETE = "complete";
    private final SharedPreferences preferences;

    public F510sAdvancedAudioRestoreStore(@NonNull Context context) {
        preferences = context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    @Override public boolean hasSnapshot() {
        return preferences.getBoolean(KEY_COMPLETE, false)
                && preferences.getInt(KEY_SCHEMA, 0) == F510sAdvancedAudioSnapshot.SCHEMA
                && "F510S".equals(preferences.getString(KEY_MODEL, ""))
                && preferences.contains(KEY_EQ) && preferences.contains(KEY_AKM_PRESENT)
                && preferences.contains(KEY_AKM)
                && preferences.contains(KEY_FADER) && preferences.contains(KEY_BALANCE);
    }

    @Nullable @Override public F510sAdvancedAudioSnapshot snapshot() {
        if (!hasSnapshot()) return null;
        return new F510sAdvancedAudioSnapshot(preferences.getInt(KEY_EQ, -1),
                preferences.getBoolean(KEY_AKM_PRESENT, false),
                preferences.getInt(KEY_AKM, -1), preferences.getInt(KEY_FADER, 0),
                preferences.getInt(KEY_BALANCE, 0));
    }

    @Override public boolean saveIfAbsent(@NonNull F510sAdvancedAudioSnapshot snapshot) {
        if (hasSnapshot()) return true;
        return preferences.edit().clear()
                .putInt(KEY_SCHEMA, F510sAdvancedAudioSnapshot.SCHEMA)
                .putString(KEY_MODEL, "F510S")
                .putInt(KEY_EQ, snapshot.eq)
                .putBoolean(KEY_AKM_PRESENT, snapshot.akmPresent)
                .putInt(KEY_AKM, snapshot.akm)
                .putInt(KEY_FADER, snapshot.fader)
                .putInt(KEY_BALANCE, snapshot.balance)
                .putBoolean(KEY_COMPLETE, true).commit();
    }

    @Override public void clear() { preferences.edit().clear().commit(); }
}

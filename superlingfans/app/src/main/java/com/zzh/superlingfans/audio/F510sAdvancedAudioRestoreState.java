package com.zzh.superlingfans.audio;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

public interface F510sAdvancedAudioRestoreState {
    boolean hasSnapshot();
    @Nullable F510sAdvancedAudioSnapshot snapshot();
    boolean saveIfAbsent(@NonNull F510sAdvancedAudioSnapshot snapshot);
    void clear();
}

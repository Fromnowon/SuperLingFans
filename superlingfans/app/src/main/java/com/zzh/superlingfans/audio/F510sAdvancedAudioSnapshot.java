package com.zzh.superlingfans.audio;

/** 星光 S 24 款恢复所需的完整原车状态。 */
public final class F510sAdvancedAudioSnapshot {
    public static final int SCHEMA = 2;
    public final int eq;
    public final boolean akmPresent;
    public final int akm;
    public final int fader;
    public final int balance;

    public F510sAdvancedAudioSnapshot(int eq, boolean akmPresent, int akm,
                                      int fader, int balance) {
        this.eq = eq;
        this.akmPresent = akmPresent;
        this.akm = akm;
        this.fader = fader;
        this.balance = balance;
    }
}

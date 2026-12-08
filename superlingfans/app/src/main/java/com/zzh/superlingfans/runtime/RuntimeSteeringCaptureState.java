package com.zzh.superlingfans.runtime;

/** Thread-visible raw steering capture values shared with the read model. */
final class RuntimeSteeringCaptureState {
    private volatile int rawCode;
    private volatile int rawAction = -1;

    int rawCode() {
        return rawCode;
    }

    int rawAction() {
        return rawAction;
    }

    void reset() {
        rawCode = 0;
        rawAction = -1;
    }

    void update(int rawCode, int rawAction) {
        this.rawCode = rawCode;
        this.rawAction = rawAction;
    }
}

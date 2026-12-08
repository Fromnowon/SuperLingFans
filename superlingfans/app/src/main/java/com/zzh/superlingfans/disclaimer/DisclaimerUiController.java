package com.zzh.superlingfans.disclaimer;

import android.app.Activity;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

/** Owns disclaimer gate/review presentation, clock, and content restoration. */
public final class DisclaimerUiController {
    private final Activity activity;
    private DisclaimerView view;
    private boolean gate;
    private boolean destroyed;
    private Runnable restoreContent = () -> {};

    public DisclaimerUiController(@NonNull Activity activity) {
        this.activity = activity;
    }

    public boolean showInitialGateIfNeeded() {
        DisclaimerStore store = new DisclaimerStore(activity);
        gate = !store.isCurrentVersionAccepted();
        if (!gate) return false;
        show(store, true, () -> {});
        return true;
    }

    public void showForReview(@NonNull Runnable restoreContent) {
        show(new DisclaimerStore(activity), false, restoreContent);
    }

    public boolean blocksBack() {
        return gate;
    }

    public boolean isShowing() {
        return view != null;
    }

    @Nullable
    public DisclaimerView view() {
        return view;
    }

    public void onResume() {
        if (view != null) view.startClock();
    }

    public void onPause() {
        if (view != null) view.pauseClock();
    }

    public void onConfigurationChanged() {
        if (view != null) view.requestApplyInsets();
    }

    public void onWindowFocusChanged(boolean hasFocus) {
        if (hasFocus && view != null) view.requestApplyInsets();
    }

    public void destroy() {
        destroyed = true;
        if (view != null) view.pauseClock();
        view = null;
        restoreContent = () -> {};
    }

    private void show(@NonNull DisclaimerStore store,
                      boolean gate,
                      @NonNull Runnable restoreContent) {
        if (destroyed) return;
        this.gate = gate;
        this.restoreContent = restoreContent;
        view = new DisclaimerView(activity, gate, new DisclaimerView.Listener() {
            @Override public void onAccepted() {
                if (destroyed || view == null || !view.isReadingComplete()) return;
                if (!store.acceptCurrentVersion()) return;
                DisclaimerUiController.this.gate = false;
                activity.recreate();
            }

            @Override public void onDeclined() {
                if (!destroyed) activity.finishAndRemoveTask();
            }

            @Override public void onClosed() {
                view = null;
                if (!destroyed) DisclaimerUiController.this.restoreContent.run();
            }
        });
        activity.setContentView(view);
        view.startClock();
    }
}

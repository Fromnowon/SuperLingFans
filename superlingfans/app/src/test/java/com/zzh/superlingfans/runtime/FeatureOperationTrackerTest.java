package com.zzh.superlingfans.runtime;

import com.zzh.superlingfans.hook.HookCatalog;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class FeatureOperationTrackerTest {
    @Test
    public void setValueUsesGenericPendingLifecycle() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();
        tracker.begin("advanced_audio", FeatureOperationTracker.Operation.SET_VALUE);
        assertEquals(FeatureOperationTracker.Operation.SET_VALUE,
                tracker.operationFor("advanced_audio"));
        assertTrue(tracker.confirmOperationResult("advanced_audio",
                new HookCatalog.FeatureStatus("WAITING_TARGET", "等待", true)));
        assertFalse(tracker.reconcile("advanced_audio",
                new HookCatalog.FeatureStatus("RUNNING", "已应用", true)));
    }

    @Test
    public void keepsOperationsIndependentByFeature() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("first", FeatureOperationTracker.Operation.ENABLE);
        tracker.begin("second", FeatureOperationTracker.Operation.DISABLE_CLEAR);
        tracker.confirmOperationResult("first", status("WAITING_TARGET"));
        tracker.confirmOperationResult("second", status("CLEARING"));

        assertFalse(tracker.isPending("first"));
        assertTrue(tracker.isPending("second"));
        assertEquals(FeatureOperationTracker.Operation.DISABLE_CLEAR, tracker.operationFor("second"));
    }

    @Test
    public void clearsEnableOverlayWhenTargetIsNotReady() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.ENABLE);
        boolean pending = tracker.confirmOperationResult("feature", status("WAITING_TARGET"));

        assertFalse(pending);
        assertFalse(tracker.isPending("feature"));
        assertNull(tracker.operationFor("feature"));
    }

    @Test
    public void keepsEnableOverlayWhileOperationIsPending() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.ENABLE);
        boolean pending = tracker.confirmOperationResult("feature", status("PENDING"));

        assertTrue(pending);
        assertTrue(tracker.isPending("feature"));
        assertEquals(FeatureOperationTracker.Operation.ENABLE, tracker.operationFor("feature"));
    }

    @Test
    public void coldPreparationDoesNotExposeInterimMissingArtifactAsFinalResult() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.ENABLE);

        assertTrue(tracker.reconcile("feature", status("SCRIPT_UNAVAILABLE")));
        assertTrue(tracker.isPending("feature"));
        assertFalse(tracker.confirmOperationResult("feature", status("RUNNING")));
        assertFalse(tracker.isPending("feature"));
    }

    @Test
    public void clearsEnableOverlayWhenRunningIsConfirmed() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.ENABLE);
        boolean pending = tracker.confirmOperationResult("feature", status("RUNNING"));

        assertFalse(pending);
        assertFalse(tracker.isPending("feature"));
        assertNull(tracker.operationFor("feature"));
    }

    @Test
    public void clearsDisableOverlayWhenDisabledIsConfirmed() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.DISABLE_CLEAR);
        boolean pending = tracker.confirmOperationResult("feature", status("DISABLED"));

        assertFalse(pending);
        assertFalse(tracker.isPending("feature"));
    }

    @Test
    public void clearsOverlayWhenOperationFails() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("enable", FeatureOperationTracker.Operation.ENABLE);
        tracker.begin("disable", FeatureOperationTracker.Operation.DISABLE_CLEAR);

        assertFalse(tracker.confirmOperationResult("enable", status("FAILED")));
        assertFalse(tracker.confirmOperationResult("disable", status("FAILED")));
        assertFalse(tracker.isPending("enable"));
        assertFalse(tracker.isPending("disable"));
    }

    @Test
    public void clearsRestartOverlayWhenWaitingForNewTarget() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.RESTART_REAPPLY);
        boolean pending = tracker.confirmOperationResult("feature",
                status("WAITING_TARGET"));

        assertFalse(pending);
        assertFalse(tracker.isPending("feature"));
    }

    @Test
    public void scriptUpdateClearsWhenPreparedWhileFeatureRemainsDisabled() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();

        tracker.begin("feature", FeatureOperationTracker.Operation.UPDATE_SCRIPT);
        boolean pending = tracker.confirmOperationResult("feature", status("READY"));

        assertFalse(pending);
        assertFalse(tracker.isPending("feature"));
    }

    @Test
    public void preparationIsPublishedAndClearsAfterFirstResult() {
        FeatureOperationTracker tracker = new FeatureOperationTracker();
        tracker.begin("feature", FeatureOperationTracker.Operation.PREPARE);

        assertEquals("{\"feature\":{\"operation\":\"prepare\"}}", tracker.toJson());
        assertFalse(tracker.confirmOperationResult("feature", status("WAITING_TARGET")));
        assertFalse(tracker.isPending("feature"));
    }

    private static HookCatalog.FeatureStatus status(String state) {
        return new HookCatalog.FeatureStatus(state, "", true);
    }
}

package com.zzh.superlingfans.injector;

import org.json.JSONObject;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class InjectorSnapshotTest {
    @Test
    public void onlyReadyExposesExecutable() {
        assertFalse(InjectorSnapshot.waitingConnection().isExecutableReady());
        assertTrue(snapshot(InjectorSnapshot.State.READY).isExecutableReady());
        assertFalse(snapshot(InjectorSnapshot.State.UPDATE_AVAILABLE).isExecutableReady());
        assertFalse(snapshot(InjectorSnapshot.State.CORRUPT).isExecutableReady());
        assertFalse(snapshot(InjectorSnapshot.State.NOT_INSTALLED).isExecutableReady());
    }

    @Test
    public void updateAvailableBlocksInjectionUntilRequirementMatches() {
        InjectorSnapshot snapshot = snapshot(InjectorSnapshot.State.UPDATE_AVAILABLE);

        assertFalse(snapshot.isExecutableReady());
        assertTrue(snapshot.hasVerifiedInstallation());
    }

    @Test
    public void jsonUsesLingFansInjectorProtocol() throws Exception {
        JSONObject json = snapshot(InjectorSnapshot.State.NOT_INSTALLED).toJson();

        assertEquals("lingfans-inject", json.getString("componentName"));
        assertEquals("NOT_INSTALLED", json.getString("state"));
        assertEquals("INSTALL", json.getString("action"));
    }

    private static InjectorSnapshot snapshot(InjectorSnapshot.State state) {
        InjectorSnapshot.Action action = state == InjectorSnapshot.State.NOT_INSTALLED
                ? InjectorSnapshot.Action.INSTALL : InjectorSnapshot.Action.REFRESH;
        return new InjectorSnapshot(state, "17.4.0", "17.4.0", 100, "状态", action);
    }
}

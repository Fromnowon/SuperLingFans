package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class RuntimeConnectionPolicyTest {
    @Test
    public void emptyCatalogFirstRunRequiresFullVehicleConnection() {
        assertTrue(RuntimeConnectionPolicy.shouldConnectEmptyCatalog(false, "connecting"));
    }

    @Test
    public void emptyCatalogReconnectsWhenPublishedStateIsNotConnected() {
        assertTrue(RuntimeConnectionPolicy.shouldConnectEmptyCatalog(true, "disconnected"));
    }

    @Test
    public void emptyCatalogKeepsEstablishedVehicleSession() {
        assertFalse(RuntimeConnectionPolicy.shouldConnectEmptyCatalog(true, "connected"));
    }

    @Test
    public void establishedSessionWithUnreadyInjectorAutoRefreshesComponent() {
        assertTrue(RuntimeConnectionPolicy.shouldAutoRefreshInjector(
                true, "connected", false));
    }

    @Test
    public void unreadyInjectorRequiresFullConnectionBeforeDirectRefresh() {
        assertFalse(RuntimeConnectionPolicy.shouldAutoRefreshInjector(
                false, "connected", false));
        assertFalse(RuntimeConnectionPolicy.shouldAutoRefreshInjector(
                true, "disconnected", false));
    }

    @Test
    public void readyInjectorDoesNotNeedAutoRefresh() {
        assertFalse(RuntimeConnectionPolicy.shouldAutoRefreshInjector(
                true, "connected", true));
    }
}

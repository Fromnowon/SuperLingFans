package com.zzh.superlingfans.adb;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.concurrent.atomic.AtomicInteger;

public final class AdbLoopbackCoordinatorTest {
    @Test
    public void reusesExistingConnectionWithoutTouchingAdbd() {
        AtomicInteger enables = new AtomicInteger();
        AdbLoopbackCoordinator coordinator = coordinator(
                () -> true, () -> true, () -> {
                    enables.incrementAndGet();
                    return true;
                });

        AdbLoopbackCoordinator.Result result = coordinator.connectEnsuringLoopback();

        assertTrue(result.connected);
        assertFalse(result.enableAttempted);
        assertEquals("existing_connection", result.detail);
        assertEquals(0, enables.get());
    }

    @Test
    public void waitsForPeerRecoveryBeforeEnabling() {
        AtomicInteger connects = new AtomicInteger();
        AtomicInteger enables = new AtomicInteger();
        AdbLoopbackCoordinator coordinator = coordinator(
                () -> connects.incrementAndGet() >= 3,
                () -> true,
                () -> {
                    enables.incrementAndGet();
                    return true;
                });

        AdbLoopbackCoordinator.Result result = coordinator.connectEnsuringLoopback();

        assertTrue(result.connected);
        assertFalse(result.enableAttempted);
        assertEquals("peer_recovered", result.detail);
        assertEquals(0, enables.get());
    }

    @Test
    public void enablesOnlyOnceAfterObservationWindow() {
        AtomicInteger connects = new AtomicInteger();
        AtomicInteger enables = new AtomicInteger();
        AdbLoopbackCoordinator coordinator = coordinator(
                () -> connects.incrementAndGet() >= 19,
                () -> enables.get() > 0,
                () -> {
                    enables.incrementAndGet();
                    return true;
                });

        AdbLoopbackCoordinator.Result result = coordinator.connectEnsuringLoopback();

        assertTrue(result.connected);
        assertTrue(result.enableAttempted);
        assertEquals("enabled_and_connected", result.detail);
        assertEquals(1, enables.get());
    }

    @Test
    public void leavesReachableAdbdRunningWhileAuthenticationIsPending() {
        AtomicInteger enables = new AtomicInteger();
        AdbLoopbackCoordinator coordinator = coordinator(
                () -> false,
                () -> true,
                () -> {
                    enables.incrementAndGet();
                    return true;
                });

        AdbLoopbackCoordinator.Result result = coordinator.connectEnsuringLoopback();

        assertFalse(result.connected);
        assertFalse(result.enableAttempted);
        assertTrue(result.loopbackReady);
        assertEquals("socket_ready_auth_failed", result.detail);
        assertEquals(0, enables.get());
    }

    private static AdbLoopbackCoordinator coordinator(
            AdbLoopbackCoordinator.Connector connector,
            AdbLoopbackCoordinator.SocketProbe socketProbe,
            AdbLoopbackCoordinator.Enabler enabler) {
        return new AdbLoopbackCoordinator(connector, socketProbe, enabler, ignored -> { });
    }
}

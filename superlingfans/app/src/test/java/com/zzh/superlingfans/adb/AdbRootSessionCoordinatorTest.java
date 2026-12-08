package com.zzh.superlingfans.adb;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class AdbRootSessionCoordinatorTest {
    @Test
    public void reachableRootSessionDoesNotRestartAdbd() {
        FakeClient client = new FakeClient();
        client.root = true;

        AdbRootSessionCoordinator.Result result = coordinator(client).ensureRootSession();

        assertTrue(result.rootReady);
        assertFalse(result.rootAttempted);
        assertFalse(result.reconnected);
        assertEquals(0, client.rootRequests);
        assertEquals("existing_root_session", result.detail);
    }

    @Test
    public void reachableShellSessionRequestsRootAndVerifiesReconnect() {
        FakeClient client = new FakeClient();
        client.rootAfterRequest = true;

        AdbRootSessionCoordinator.Result result = coordinator(client).ensureRootSession();

        assertTrue(result.rootReady);
        assertTrue(result.rootAttempted);
        assertEquals(1, client.rootRequests);
        assertEquals("root_requested_and_verified", result.detail);
    }

    @Test
    public void expectedDisconnectWaitsUntilAdbdReconnects() {
        FakeClient client = new FakeClient();
        client.rootAfterRequest = true;
        client.failedReconnectsAfterRequest = 2;

        AdbRootSessionCoordinator.Result result = coordinator(client).ensureRootSession();

        assertTrue(result.rootReady);
        assertTrue(result.reconnected);
        assertEquals(4, client.connectCalls);
    }

    @Test
    public void reconnectingAsShellIsStrictFailure() {
        FakeClient client = new FakeClient();

        AdbRootSessionCoordinator.Result result = coordinator(client).ensureRootSession();

        assertFalse(result.rootReady);
        assertTrue(result.rootAttempted);
        assertTrue(result.reconnected);
        assertEquals("reconnected_without_root", result.detail);
    }

    @Test
    public void rejectedRootRequestFailsFastWithoutPollingReconnects() {
        FakeClient client = new FakeClient();
        client.acceptRootRequest = false;

        AdbRootSessionCoordinator.Result result = coordinator(client).ensureRootSession();

        assertFalse(result.rootReady);
        assertTrue(result.rootAttempted);
        assertFalse(result.reconnected);
        assertEquals("root_request_rejected", result.detail);
        assertEquals(1, client.connectCalls);
    }

    private static AdbRootSessionCoordinator coordinator(FakeClient client) {
        return new AdbRootSessionCoordinator(client, ignored -> { });
    }

    private static final class FakeClient implements AdbRootSessionCoordinator.Client {
        boolean root;
        boolean rootAfterRequest;
        boolean acceptRootRequest = true;
        boolean requested;
        int failedReconnectsAfterRequest;
        int connectCalls;
        int rootRequests;

        @Override
        public boolean connect() {
            connectCalls++;
            if (requested && failedReconnectsAfterRequest > 0) {
                failedReconnectsAfterRequest--;
                return false;
            }
            return true;
        }

        @Override
        public boolean isRootShell() {
            return root || (requested && rootAfterRequest);
        }

        @Override
        public boolean requestAdbdRoot() {
            requested = true;
            rootRequests++;
            return acceptRootRequest;
        }

        @Override
        public void disconnect() {
            // The coordinator intentionally drops the stale pre-restart session.
        }
    }
}

package com.zzh.superlingfans.runtime;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class OverlayAuthorizationManagerTest {
    @Test
    public void alreadyAuthorizedSkipsAppOpsCommand() {
        FakeAuthorization authorization = new FakeAuthorization();
        authorization.authorized = true;

        OverlayAuthorizationManager.Result result = manager(authorization).ensureAuthorized();

        assertEquals(OverlayAuthorizationManager.State.ALREADY_AUTHORIZED, result.state);
        assertTrue(result.isAuthorized());
        assertEquals(0, authorization.commandCount);
    }

    @Test
    public void grantsOverlayPermissionViaAppOpsAndConfirmsState() {
        FakeAuthorization authorization = new FakeAuthorization();
        authorization.authorizeAfterCommand = true;

        OverlayAuthorizationManager.Result result = manager(authorization).ensureAuthorized();

        assertEquals(OverlayAuthorizationManager.State.GRANTED, result.state);
        assertTrue(result.isAuthorized());
        assertEquals("appops set com.zzh.superlingfans SYSTEM_ALERT_WINDOW allow",
                authorization.lastCommand);
    }

    @Test
    public void unconfirmedOverlayGrantRetriesNextTime() {
        FakeAuthorization authorization = new FakeAuthorization();
        OverlayAuthorizationManager manager = manager(authorization);

        OverlayAuthorizationManager.Result first = manager.ensureAuthorized();
        authorization.authorizeAfterCommand = true;
        OverlayAuthorizationManager.Result second = manager.ensureAuthorized();

        assertEquals(OverlayAuthorizationManager.State.FAILED, first.state);
        assertFalse(first.isAuthorized());
        assertEquals(OverlayAuthorizationManager.State.GRANTED, second.state);
        assertEquals(2, authorization.commandCount);
    }

    private static OverlayAuthorizationManager manager(FakeAuthorization authorization) {
        return new OverlayAuthorizationManager("com.zzh.superlingfans",
                authorization::execute, authorization::isAuthorized);
    }

    private static final class FakeAuthorization {
        boolean authorized;
        boolean authorizeAfterCommand;
        int commandCount;
        String lastCommand = "";

        String execute(String command) {
            commandCount++;
            lastCommand = command;
            if (authorizeAfterCommand) {
                authorized = true;
            }
            return "";
        }

        boolean isAuthorized() {
            return authorized;
        }
    }
}

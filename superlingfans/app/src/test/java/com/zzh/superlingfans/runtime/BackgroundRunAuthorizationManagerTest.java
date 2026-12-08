package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public final class BackgroundRunAuthorizationManagerTest {
    @Test
    public void alreadyAuthorizedSkipsCommand() {
        FakeAuthorization authorization = new FakeAuthorization();
        authorization.authorized = true;

        BackgroundRunAuthorizationManager.Result result = manager(authorization)
                .ensureAuthorized();

        assertEquals(BackgroundRunAuthorizationManager.State.ALREADY_AUTHORIZED, result.state);
        assertTrue(result.isAuthorized());
        assertEquals(0, authorization.commandCount);
    }

    @Test
    public void commandResultMustBeConfirmedBySystemState() {
        FakeAuthorization authorization = new FakeAuthorization();
        authorization.authorizeAfterCommand = true;

        BackgroundRunAuthorizationManager.Result result = manager(authorization)
                .ensureAuthorized();

        assertEquals(BackgroundRunAuthorizationManager.State.GRANTED, result.state);
        assertTrue(result.isAuthorized());
        assertEquals("dumpsys deviceidle whitelist +com.zzh.superlingfans",
                authorization.lastCommand);
    }

    @Test
    public void unconfirmedCommandRetriesOnNextCheck() {
        FakeAuthorization authorization = new FakeAuthorization();
        BackgroundRunAuthorizationManager manager = manager(authorization);

        BackgroundRunAuthorizationManager.Result first = manager.ensureAuthorized();
        authorization.authorizeAfterCommand = true;
        BackgroundRunAuthorizationManager.Result second = manager.ensureAuthorized();

        assertEquals(BackgroundRunAuthorizationManager.State.FAILED, first.state);
        assertFalse(first.isAuthorized());
        assertEquals(BackgroundRunAuthorizationManager.State.GRANTED, second.state);
        assertEquals(2, authorization.commandCount);
    }

    @Test
    public void confirmedAuthorizationDoesNotRepeatCommand() {
        FakeAuthorization authorization = new FakeAuthorization();
        authorization.authorizeAfterCommand = true;
        BackgroundRunAuthorizationManager manager = manager(authorization);

        manager.ensureAuthorized();
        BackgroundRunAuthorizationManager.Result repeated = manager.ensureAuthorized();

        assertEquals(BackgroundRunAuthorizationManager.State.ALREADY_AUTHORIZED, repeated.state);
        assertEquals(1, authorization.commandCount);
    }

    private static BackgroundRunAuthorizationManager manager(FakeAuthorization authorization) {
        return new BackgroundRunAuthorizationManager("com.zzh.superlingfans",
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

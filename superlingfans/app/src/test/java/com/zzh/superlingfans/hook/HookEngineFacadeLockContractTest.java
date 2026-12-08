package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class HookEngineFacadeLockContractTest {
    @Test
    public void sideEffectFacadesOwnTheOnlyLockAndNotifyAfterUnlock() throws Exception {
        String source = source("HookEngine.java");
        assertEquals(1, count(source, "private final Object operationLock = new Object();"));

        assertLockedDelegation(source, "public VehicleProfileResolver.Profile refresh()",
                "reconciliationCoordinator.refresh()", true);
        assertLockedDelegation(source, "public OperationResult reconcileFeature(",
                "reconciliationCoordinator.reconcileFeature", true);
        assertLockedDelegation(source, "public OperationResult reconcileHealthPlans(",
                "reconciliationCoordinator.reconcileHealthPlans", true);
        assertFalse(source.contains("refreshControlPolicy"));
        assertFalse(source.contains("applyControlPolicy"));
        assertLockedDelegation(source, "public VehicleProfileResolver.Profile prepareHealthSnapshot()",
                "reconciliationCoordinator.prepareHealthSnapshot()", false);
        assertLockedDelegation(source, "public void applyHealthEvaluation(",
                "reconciliationCoordinator.applyHealthEvaluation", true);
        assertLockedDelegation(source, "public void cleanupForSafetyMode()",
                "safetyCoordinator.cleanupForSafetyMode()", true);
        assertLockedDelegation(source, "public boolean releaseSafetyMode()",
                "safetyCoordinator.releaseSafetyMode()", true);
        assertLockedDelegation(source, "public OperationResult setEnabled(",
                "featureCommandCoordinator.setEnabled", true);
        assertLockedDelegation(source, "public OperationResult setFeatureValue(",
                "featureCommandCoordinator.setFeatureValue", true);
        assertLockedDelegation(source, "public OperationResult prepareFeatureConfiguration(",
                "featureCommandCoordinator.prepareFeatureConfiguration", true);
        assertLockedDelegation(source, "public OperationResult restartAndReapply(",
                "featureCommandCoordinator.restartAndReapply", true);
        assertLockedDelegation(source, "public OperationResult disableAndClear(",
                "featureCommandCoordinator.disableAndClear", true);
    }

    @Test
    public void coordinatorsDoNotOwnLocksOrDispatchFacadeNotifications() throws Exception {
        for (String file : new String[]{"HookEngineReconciliationCoordinator.java",
                "HookEngineSafetyCoordinator.java",
                "HookEngineFeatureCommandCoordinator.java"}) {
            String source = source(file);
            assertFalse(file, source.contains("operationLock"));
            assertFalse(file, source.contains("notifyStateChanged"));
            assertFalse(file, source.contains("synchronized ("));
        }
    }

    private static void assertLockedDelegation(String source,
                                               String signature,
                                               String delegation,
                                               boolean expectsNotification) {
        String method = method(source, signature);
        int lock = method.indexOf("synchronized (operationLock)");
        int call = method.indexOf(delegation);
        assertTrue(signature, lock >= 0);
        assertTrue(signature, call > lock);
        int lockBlock = method.indexOf('{', lock);
        int unlock = matchingBrace(method, lockBlock);
        int notification = method.indexOf("notifyStateChanged()", unlock);
        if (expectsNotification) {
            assertTrue(signature, notification > unlock);
        } else {
            assertEquals(signature, -1, notification);
        }
    }

    private static String method(String source, String signature) {
        int signatureStart = source.indexOf(signature);
        assertTrue(signature, signatureStart >= 0);
        int bodyStart = source.indexOf('{', signatureStart);
        int bodyEnd = matchingBrace(source, bodyStart);
        return source.substring(signatureStart, bodyEnd + 1);
    }

    private static int matchingBrace(String source, int openingBrace) {
        int depth = 0;
        for (int index = openingBrace; index < source.length(); index++) {
            char value = source.charAt(index);
            if (value == '{') depth++;
            if (value == '}' && --depth == 0) return index;
        }
        throw new AssertionError("方法大括号未闭合");
    }

    private static int count(String source, String token) {
        int result = 0;
        int offset = 0;
        while ((offset = source.indexOf(token, offset)) >= 0) {
            result++;
            offset += token.length();
        }
        return result;
    }

    private static String source(String fileName) throws Exception {
        Path path = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/java/com/zzh/superlingfans/hook")
                .resolve(fileName);
        return new String(Files.readAllBytes(path), StandardCharsets.UTF_8);
    }
}

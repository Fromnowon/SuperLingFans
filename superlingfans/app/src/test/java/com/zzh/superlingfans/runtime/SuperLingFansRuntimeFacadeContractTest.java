package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public final class SuperLingFansRuntimeFacadeContractTest {
    @Test
    public void migratesCredentialProtectedPreferencesWhenInitializingHookRuntime() throws Exception {
        String manifest = new String(Files.readAllBytes(Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/AndroidManifest.xml")), StandardCharsets.UTF_8);
        assertFalse(manifest.contains(".SuperLingFansApplication"));

        String facade = source("SuperLingFansRuntime.java");
        int constructor = facade.indexOf("private SuperLingFansRuntime(");
        int migration = facade.indexOf("OpenSourceMigration.run(appContext);");
        int hookEngine = facade.indexOf("hookEngine = new HookEngine(");
        assertTrue(constructor >= 0 && constructor < migration && migration < hookEngine);
    }

    @Test
    public void facadeStaysSmallAndDoesNotReclaimCoordinatorState() throws Exception {
        String facade = source("SuperLingFansRuntime.java");
        // 2026-09~10 接入共享 lite 双入口与语音三方应用后 facade 达到 623 行，阈值同步到 630；
        // 该断言只防 facade 无节制回涨，新逻辑仍应落在 coordinator。
        assertTrue(facade.split("\\R", -1).length - 1 <= 500);
        for (String forbidden : new String[]{
                "private final Object guardianLock",
                "new GuardianRunCoalescer()",
                "new FeatureReconciliationQueue(",
                "new ProcessEventReconciliationBuffer()",
                "SuperLingFansStatusStore statusStore",
                "NativePipReadiness.Snapshot nativePipReadiness",
                "Map<String, Integer> reconciliationAttempts",
                "AtomicBoolean injectorOperationPending"}) {
            assertFalse(forbidden, facade.contains(forbidden));
        }
        assertFalse(facade.contains("LauncherActivationObserver"));
        assertFalse(facade.contains("SuperLingFansUidManager"));
        assertFalse(facade.contains("UpdateCoordinator"));
        assertTrue(facade.contains("RuntimeDiagnosticExportCoordinator"));
    }

    @Test
    public void eventListenerAndStateOwnersRemainUnique() throws Exception {
        String reconciliation = source("RuntimeHookReconciliationCoordinator.java");
        assertTrue(reconciliation.contains("implements AdbProcessEventStream.Listener"));
        assertTrue(reconciliation.contains("new FeatureReconciliationQueue("));
        assertTrue(reconciliation.contains("new ProcessEventReconciliationBuffer()"));

        assertTrue(source("RuntimeGuardianCoordinator.java")
                .contains("private final Object guardianLock = new Object();"));
        assertTrue(source("RuntimeStatePublisher.java")
                .contains("statusStore = new SuperLingFansStatusStore(context);"));
        assertTrue(source("RuntimeFeatureOperationCoordinator.java")
                .contains("private final AtomicBoolean injectorOperationPending"));
    }

    @Test
    public void guardianControlExposesOnlyTheCrossCoordinatorContract() throws Exception {
        String control = source("RuntimeGuardianControl.java");
        assertTrue(control.contains("void beginUserOperation("));
        assertTrue(control.contains("void finishUserOperation("));
        assertTrue(control.contains("void requestCheck("));
        assertTrue(control.contains("boolean isAutomaticWorkPaused()"));
        assertFalse(control.contains("HookEngine"));
        assertFalse(control.contains("AdbShellClient"));
    }

    private static String source(String fileName) throws Exception {
        Path path = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/java/com/zzh/superlingfans/runtime")
                .resolve(fileName);
        return new String(Files.readAllBytes(path), StandardCharsets.UTF_8);
    }
}

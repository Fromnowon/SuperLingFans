package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;

public final class NoPluginRuntimeProvisioningContractTest {
    @Test public void catalogAndExecutionHaveNoPluginToPluginRuntimeProvisioning() throws Exception {
        String catalog = read("src/main/java/com/zzh/superlingfans/hook/HookCatalog.java");
        String toggle = read(
                "src/main/java/com/zzh/superlingfans/hook/HookToggleExecutionCoordinator.java");
        String engine = read("src/main/java/com/zzh/superlingfans/hook/HookEngine.java");

        assertFalse(catalog.contains("ProvidedRuntime"));
        assertFalse(toggle.contains("ProvidedRuntime"));
        assertFalse(toggle.contains("HookSharedRuntimeCoordinator"));
        assertFalse(engine.contains("HookSharedRuntimeCoordinator"));
    }

    @Test public void neutralExistingRuntimeAdoptionRemainsExplicit() throws Exception {
        String adopter = read(
                "src/main/java/com/zzh/superlingfans/hook/HookExistingRuntimeAdopter.java");
        assertTrue(adopter.contains("plan.adoptableRuntime"));
        assertTrue(adopter.contains("inspection.remoteProtocolComplete"));
        assertTrue(adopter.contains("identityRegistry.save"));
        assertTrue(adopter.contains("planInspector.inspect(feature, plan)"));
        assertFalse(adopter.contains("enabledProp"));
        assertFalse(adopter.contains("featureId.equals"));
    }

    private static String read(String path) throws Exception {
        return new String(Files.readAllBytes(Paths.get(path)), StandardCharsets.UTF_8);
    }
}

package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

public final class HookScriptRefTest {
    @Rule
    public final TemporaryFolder temporaryFolder = new TemporaryFolder();

    @Test
    public void verifiesBuildMarkersWithWhitespaceAndCrLf() throws Exception {
        String planId = "plan.hvac_popup_f520m_hook";
        String runtimeContractId = "runtime.hvac_popup_f520m_hook.94078afc7556c36d";
        String runtimeVersion = "opensource-hvac_popup_f520m_hook@dd8cd1b1fb8a4887";
        byte[] bytes = ("console.log('hook');\r\n"
                + "/* LINGFANS_SCRIPT_ID: hvac_popup_f520m_hook */\r\n"
                + "/* LINGFANS_RUNTIME_VERSION: " + runtimeVersion + " */\r\n"
                + "/* LINGFANS_PLAN_BINDING: " + planId + "|" + runtimeContractId + " */\r\n")
                .getBytes(StandardCharsets.UTF_8);
        File file = temporaryFolder.newFile("hook.js");
        Files.write(file.toPath(), bytes);

        HookScriptRef ref = new HookScriptRef(file, 1, "build", planId, runtimeContractId,
                runtimeVersion, LocalHookManifest.sha256(bytes), bytes.length);

        assertTrue(ref.verifyContent());
    }

    @Test
    public void rejectsMismatchedPlanBinding() throws Exception {
        String planId = "plan.hvac_popup_f520m_hook";
        String runtimeContractId = "runtime.hvac_popup_f520m_hook.94078afc7556c36d";
        String runtimeVersion = "opensource-hvac_popup_f520m_hook@dd8cd1b1fb8a4887";
        byte[] bytes = ("/* LINGFANS_RUNTIME_VERSION: " + runtimeVersion + " */\n"
                + "/* LINGFANS_PLAN_BINDING: plan.other|runtime.other */\n")
                .getBytes(StandardCharsets.UTF_8);
        File file = temporaryFolder.newFile("hook.js");
        Files.write(file.toPath(), bytes);

        HookScriptRef ref = new HookScriptRef(file, 1, "build", planId, runtimeContractId,
                runtimeVersion, LocalHookManifest.sha256(bytes), bytes.length);

        assertFalse(ref.verifyContent());
    }
}

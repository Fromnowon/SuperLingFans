package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;

public final class TopbarRuntimeSnapshotPolicyTest {
    private static final String BOOT = "12345678-1234-1234-1234-123456789abc";
    private static final TopbarConfig CONFIG =
            TopbarConfig.defaultFor(TopbarConfig.PROFILE_HUAQIN);
    private static final TopbarRuntimeSnapshotPolicy.Expected EXPECTED =
            new TopbarRuntimeSnapshotPolicy.Expected(BOOT, "topbar-v2", "HUAQIN");
    private static final String VALID = "target_pids=321\nboot=" + BOOT
            + "\nstate=running\nversion=topbar-v2\nprofile=HUAQIN"
            + "\nmarker_pid=321\nelements=fff\nconfig_hash=" + CONFIG.hash()
            + "\nconfig_mask=" + CONFIG.mask(TopbarConfig.PROFILE_HUAQIN)
            + "\nconfig=" + CONFIG.toJson();

    @Test public void acceptsOnlyCompleteMatchingSnapshot() {
        assertNotNull(TopbarRuntimeSnapshotPolicy.parse(VALID, EXPECTED));
    }

    @Test public void rejectsOldPidVersionBootProfileAndInvalidOutput() {
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace("marker_pid=321", "marker_pid=99"), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace("topbar-v2", "topbar-v1"), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace(BOOT, "87654321-1234-1234-1234-123456789abc"), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace("profile=HUAQIN", "profile=f510s"), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse("ADB_NOT_CONNECTED", EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace("elements=fff", "elements="), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace(CONFIG.hash(), "00000000"), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace(
                "config_mask=" + CONFIG.mask(TopbarConfig.PROFILE_HUAQIN), "config_mask=0"), EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(VALID.replace(
                "\"popupAutoCloseSeconds\":5", "\"popupAutoCloseSeconds\":7"), EXPECTED));
    }

    @Test public void validatesOffSnapshotHashMaskAndProfile() {
        String off = "target_pids=321\nboot=" + BOOT
                + "\nstate=installed\nversion=topbar-v2\nprofile=HUAQIN"
                + "\nmarker_pid=321\nelements=fff\nconfig_hash="
                + HookPlanExecutor.configHash("off")
                + "\nconfig_mask=0\nconfig=off";
        assertNotNull(TopbarRuntimeSnapshotPolicy.parse(off, EXPECTED));
        assertNull(TopbarRuntimeSnapshotPolicy.parse(off.replace("config_mask=0", "config_mask=1"),
                EXPECTED));
    }
}

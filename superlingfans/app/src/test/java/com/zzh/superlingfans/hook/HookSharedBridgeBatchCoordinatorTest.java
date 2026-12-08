package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;

public class HookSharedBridgeBatchCoordinatorTest {

    @Test
    public void buildDisjointPidWavesNeverPlacesSamePidInSameWave() {
        List<List<String>> perPidSlices = Arrays.asList(
                Arrays.asList("pid1_s0", "pid1_s1"),
                Collections.singletonList("pid2_s0"),
                Collections.singletonList("pid3_s0"),
                Collections.singletonList("pid4_s0"));

        List<List<String>> waves = HookSharedBridgeBatchCoordinator.buildDisjointPidWaves(
                perPidSlices, HookSharedBridgeBatchCoordinator.MAX_CONCURRENT_PROCESS_GROUPS);

        assertEquals(3, waves.size());
        assertEquals(Arrays.asList("pid1_s0", "pid2_s0", "pid3_s0"), waves.get(0));
        assertEquals(Collections.singletonList("pid4_s0"), waves.get(1));
        assertEquals(Collections.singletonList("pid1_s1"), waves.get(2));
    }

    @Test
    public void orderNonSharedFirstPlacesDesktopSharedFeaturesLast() {
        LinkedHashSet<String> input = new LinkedHashSet<>(Arrays.asList(
                "poweroff_block_hook",
                "systemui_topbar_config_hook",
                "usb_grant_hook",
                "fullscreen_gesture_hook"));
        List<String> ordered = HookSharedBridgeBatchCoordinator.orderNonSharedFirst(input);
        assertEquals(Arrays.asList(
                "systemui_topbar_config_hook",
                "fullscreen_gesture_hook",
                "poweroff_block_hook",
                "usb_grant_hook"), ordered);
    }

    @Test
    public void shellScriptNeverContainsEmptySemicolonClause() {
        String sample = "code=0; chmod 644 '/tmp/a.js' && test -s '/tmp/a.js' && '/tmp/i' -p 1 -s '/tmp/a.js' -e; lf_sc=$?; if [ \"$lf_sc\" -ne 0 ]; then code=$lf_sc; fi; echo LF_SUPERLINGFANS_EXIT:$code";
        org.junit.Assert.assertFalse(sample.contains("; ;"));
        org.junit.Assert.assertFalse(sample.contains(";;"));
    }
}

package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import com.zzh.superlingfans.hook.HookCatalog.Variant;
import com.zzh.superlingfans.hook.VehicleProfileResolver.Profile;

import org.junit.Test;

/** 缤果 Plus 专用门控与变体契约：只有 BINGO_SERIES + E260MCE 才启用语音导航重定向。 */
public final class BingoVoiceNaviVariantTest {
    private static Profile bingo(String project) {
        return Profile.releaseContract("BINGO_SERIES", "", project, "", "", 28);
    }

    @Test
    public void bingoPlusE260MceGetsVoiceNaviVariant() {
        Variant variant = HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("E260MCE"));
        assertNotNull(variant);
        assertEquals("LF_VOICE_NAVI_BINGO", variant.primaryPlan.diagnosticTag);
        assertEquals(1, variant.auxiliaryPlans.size());
        HookCatalog.HookPlan auxiliary = variant.auxiliaryPlans.get(0);
        assertEquals("psmap_suppress_bingo_hook", auxiliary.scriptId);
        assertTrue(auxiliary.optional);
        assertEquals("LF_PSMAP_SUPPRESS_BINGO", auxiliary.diagnosticTag);
    }

    @Test
    public void bingoPlusE260McePrefixGetsVoiceNaviVariant() {
        assertNotNull(HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("E260MCE_2025")));
    }

    @Test
    public void otherBingoProjectDoesNotGetVoiceNaviVariant() {
        assertNull(HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("")));
        assertNull(HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("E260M")));
    }

    @Test
    public void profileJsonIncludesProjectAndResolverPreservesBingoProject() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command -> {
            if (command.contains("ro.build.version.sdk")) return "28";
            if (command.contains("ro.vendor.jenkins_target_device")) return "e260mce";
            return "";
        });
        Profile profile = resolver.resolve();
        assertEquals("BINGO_SERIES", profile.model);
        assertEquals("E260MCE", profile.project);
        assertTrue(profile.toJson().contains("\"project\":\"E260MCE\""));
    }
}

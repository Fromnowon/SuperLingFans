package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;

import com.zzh.superlingfans.hook.HookCatalog.Variant;
import com.zzh.superlingfans.hook.VehicleProfileResolver.Profile;

import org.junit.Test;

/** 缤果 Plus 专用门控：只有 BINGO_SERIES + E260MCE 才启用语音导航重定向。 */
public final class BingoVoiceNaviVariantTest {
    private static Profile bingo(String project) {
        return Profile.releaseContract("BINGO_SERIES", "", project, "", "", 28);
    }

    @Test
    public void bingoPlusE260MceGetsVoiceNaviVariant() {
        Variant variant = HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("E260MCE"));
        assertNotNull(variant);
    }

    @Test
    public void otherBingoProjectDoesNotGetVoiceNaviVariant() {
        assertNull(HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("")));
        assertNull(HookSteeringVoiceVariants.resolveVoiceNaviRedirect(bingo("E260M")));
    }
}

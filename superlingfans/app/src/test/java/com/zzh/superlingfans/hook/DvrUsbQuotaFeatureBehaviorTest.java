package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class DvrUsbQuotaFeatureBehaviorTest {
    private final DvrUsbQuotaFeatureBehavior behavior = new DvrUsbQuotaFeatureBehavior();

    @Test
    public void defaultsAre88_10_2WithCanonicalJson() {
        DvrUsbQuotaConfig def = DvrUsbQuotaConfig.DEFAULT;
        assertEquals(88, def.normal());
        assertEquals(10, def.emergent());
        assertEquals(2, def.album());
        assertEquals("{\"normal\":88,\"emergent\":10,\"album\":2}", def.toJson());
        assertEquals(def.hash(), HookPlanExecutor.configHash(def.toJson()));
        // 与顶栏相同的 FNV-1a 32 位哈希固定向量
        assertEquals("ab3a8a0a", HookPlanExecutor.configHash("off"));
    }

    @Test
    public void acceptsOnlyOffOrStrictJsonWithSum100() {
        assertTrue(behavior.accepts("off"));
        assertTrue(behavior.accepts("{\"normal\":88,\"emergent\":10,\"album\":2}"));
        assertTrue(behavior.accepts("{\"normal\":80,\"emergent\":15,\"album\":5}"));
        assertTrue(behavior.accepts("{\"normal\":92,\"emergent\":6,\"album\":2}"));
        assertTrue(behavior.accepts("{\"album\":2,\"normal\":88,\"emergent\":10}"));

        assertTrue(behavior.normalize("{\"album\":2,\"emergent\":10,\"normal\":88}")
                .equals("{\"normal\":88,\"emergent\":10,\"album\":2}"));
        assertFalse(behavior.accepts(null));
        assertFalse(behavior.accepts(""));
        assertFalse(behavior.accepts("none"));
        assertFalse(behavior.accepts("false"));
        // 合计不等于 100
        assertNotNull(DvrUsbQuotaConfig.tryParse("{\"normal\":70,\"emergent\":27,\"album\":3}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":70,\"emergent\":27,\"album\":5}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":88,\"emergent\":10,\"album\":3}"));
        // 零配额与越界
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":97,\"emergent\":0,\"album\":3}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":99,\"emergent\":0,\"album\":1}"));
        assertNotNull(DvrUsbQuotaConfig.tryParse("{\"normal\":80,\"emergent\":10,\"album\":10}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":65,\"emergent\":10,\"album\":25}")); // 相册超过上限 20%
        // 非整数、字符串、缺字段、多字段
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":87.5,\"emergent\":10.5,\"album\":2}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":\"88\",\"emergent\":10,\"album\":2}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":88,\"emergent\":10}"));
        assertNull(DvrUsbQuotaConfig.tryParse("{\"normal\":88,\"emergent\":10,\"album\":2,\"extra\":1}"));
    }

    @Test
    public void prepareWritesCanonicalSingleLineConfigFile() {
        PreparedHookRequest req = behavior.prepare(
                "{\"album\":2,\"normal\":88,\"emergent\":10}", null);
        assertEquals(DvrUsbQuotaConfig.DEFAULT.toJson(), req.expectedValue);
        assertEquals(DvrUsbQuotaConfig.DEFAULT.toJson() + "\n",
                req.remoteTexts.get(DvrUsbQuotaFeatureBehavior.CONFIG_PATH));

        PreparedHookRequest off = behavior.prepare("off", null);
        assertEquals("off", off.expectedValue);
        assertEquals("off\n",
                off.remoteTexts.get(DvrUsbQuotaFeatureBehavior.CONFIG_PATH));
    }

    @Test
    public void readbackValidatesEnabledHashProfileAndOffState() {
        DvrUsbQuotaConfig cfg = DvrUsbQuotaConfig.DEFAULT;
        HookFeatureReadback ok = DvrUsbQuotaFeatureBehavior.validateReadback(
                "1", cfg.toJson(), cfg.hash(), "F410S");
        assertTrue(ok.valid);
        assertEquals(cfg.toJson(), ok.value);
        assertTrue(behavior.actualMatches(cfg.toJson(), ok));

        assertFalse(DvrUsbQuotaFeatureBehavior.validateReadback(
                "1", cfg.toJson(), "00000000", "F410S").valid);
        assertFalse(DvrUsbQuotaFeatureBehavior.validateReadback(
                "1", cfg.toJson(), cfg.hash(), "F510S").valid);
        assertFalse(behavior.actualMatches(cfg.toJson(),
                DvrUsbQuotaFeatureBehavior.validateReadback("0", cfg.toJson(), cfg.hash(), "F410S")));

        HookFeatureReadback hotOff = DvrUsbQuotaFeatureBehavior.validateReadback(
                "0", cfg.toJson(), cfg.hash(), "F410S");
        assertTrue(hotOff.valid);
        assertTrue(behavior.actualMatches("off", hotOff));
        assertFalse(behavior.actualMatches(cfg.toJson(), hotOff));

        HookFeatureReadback fileOff = DvrUsbQuotaFeatureBehavior.validateReadback(
                "1", "off", HookPlanExecutor.configHash("off"), "F410S");
        assertTrue(fileOff.valid);
        assertTrue(behavior.actualMatches("off", fileOff));
    }

    @Test
    public void f410sVariantDeclaresQuotaDialogAndRuntimeConfigPlan() {
        HookCatalog.Feature feature = HookCatalog.find("dji_dvr_usb_quota_hook");
        assertNotNull(feature);
        assertEquals("quota_config_dialog", feature.controlType);
        assertEquals("dvr_usb_quota_config", feature.behaviorKey);
        assertEquals("off", feature.defaultValue);

        VehicleProfileResolver.Profile f410s = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F410S";
            return "";
        }).resolve();
        HookCatalog.Variant variant = feature.resolve(f410s);
        assertNotNull(variant);
        assertEquals("quota_config_dialog", variant.controlType);
        assertEquals("dvr_usb_quota_config", variant.behaviorKey);
        assertEquals("off", variant.defaultValue);
        assertEquals(DvrUsbQuotaConfig.DEFAULT.toJson(), variant.initialValue);
        assertEquals("off", HookEnginePreferenceStore.resolveValue(
                null, variant.behaviorKey, variant.defaultValue, behavior, false));
        assertEquals("off", HookEnginePreferenceStore.resolveValue(
                "false", variant.behaviorKey, variant.defaultValue, behavior, false));
        assertTrue(variant.primaryPlan.hasHotDisable());
        assertTrue(variant.primaryPlan.hasRuntimeConfigUpdate());
        assertEquals("com.dji.autoivi", variant.primaryPlan.runtimeConfigTargetPackage);
        assertEquals("debug.lf.dvr_usb_quota_config_hash", variant.primaryPlan.runtimeConfigHashProp);
    }
}

package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class TopbarResolvedOptionsCacheTest {
    private static final String BOOT_A = "a3c4f3c5-b87a-4958-aa45-1a6245c83f5e";
    private static final String BOOT_B = "b4d5a4d6-c98b-5069-bb56-2b7356d94a6f";

    @Test
    public void restoresPersistedOptionsAfterApplicationProcessRecreation() {
        FakeStorage storage = new FakeStorage();
        List<HookCatalog.Option> declared = declaredF510s();
        List<HookCatalog.Option> resolved = select(declared,
                "metric_power", "metric_energy", "metric_voltage", "metric_date_weekday",
                "hide_time");
        TopbarResolvedOptionsCache.Identity identity = f510sIdentity(BOOT_A, "f510s@current");

        assertTrue(new TopbarResolvedOptionsCache(storage).save(identity, resolved, declared));
        List<HookCatalog.Option> restored =
                new TopbarResolvedOptionsCache(storage).restore(identity, declared);

        assertNotNull(restored);
        assertEquals(values(resolved), values(restored));
    }

    @Test
    public void systemUiPidIsNotPartOfCacheIdentity() {
        FakeStorage storage = new FakeStorage();
        List<HookCatalog.Option> declared = declaredF510s();
        TopbarResolvedOptionsCache cache = new TopbarResolvedOptionsCache(storage);
        TopbarResolvedOptionsCache.Identity identity = f510sIdentity(BOOT_A, "f510s@current");
        assertTrue(cache.save(identity, select(declared,
                "metric_power", "metric_energy", "metric_voltage", "metric_date_weekday"),
                declared));

        assertNotNull(cache.restore(f510sIdentity(BOOT_A, "f510s@current"), declared));
    }

    @Test
    public void invalidatesOnBootVehicleProfileOrScriptChange() {
        FakeStorage storage = new FakeStorage();
        List<HookCatalog.Option> declared = declaredF510s();
        TopbarResolvedOptionsCache cache = new TopbarResolvedOptionsCache(storage);
        TopbarResolvedOptionsCache.Identity identity = f510sIdentity(BOOT_A, "f510s@current");
        assertTrue(cache.save(identity, select(declared,
                "metric_power", "metric_energy", "metric_voltage", "metric_date_weekday"),
                declared));

        assertNull(cache.restore(f510sIdentity(BOOT_B, "f510s@current"), declared));
        assertNull(cache.restore(f510sIdentity(BOOT_A, "f510s@previous"), declared));
        assertNull(cache.restore(new TopbarResolvedOptionsCache.Identity(
                BOOT_A, "HUAQIN", 33, "HUAQIN", "systemui_topbar_f511s_hook",
                "systemui_topbar_f511s_hook@current"), declared));
    }

    @Test
    public void rejectsMalformedDuplicateCrossVehicleAndIncompleteTokens() {
        FakeStorage storage = new FakeStorage();
        List<HookCatalog.Option> declared = declaredF510s();
        TopbarResolvedOptionsCache.Identity identity = f510sIdentity(BOOT_A, "f510s@current");
        TopbarResolvedOptionsCache cache = new TopbarResolvedOptionsCache(storage);
        assertTrue(cache.save(identity, select(declared,
                "metric_power", "metric_energy", "metric_voltage", "metric_date_weekday",
                "hide_time"), declared));

        storage.replaceTokenValue(
                "metric_power,metric_power,metric_energy,metric_voltage,metric_date_weekday");
        assertNull(new TopbarResolvedOptionsCache(storage).restore(identity, declared));
        storage.replaceTokenValue(
                "metric_power,metric_energy,metric_voltage,metric_date_weekday,hide_adas");
        assertNull(new TopbarResolvedOptionsCache(storage).restore(identity, declared));
        storage.replaceTokenValue("metric_power,metric_energy,metric_voltage,hide_time");
        assertNotNull(new TopbarResolvedOptionsCache(storage).restore(identity, declared));
        storage.replaceTokenValue("metric_power,metric_energy,hide_time");
        assertNotNull(new TopbarResolvedOptionsCache(storage).restore(identity, declared));
        storage.replaceTokenValue("not-hex-or-token-data");
        assertNull(new TopbarResolvedOptionsCache(storage).restore(identity, declared));
    }

    @Test
    public void writeFailureKeepsOnlyCurrentProcessMemoryAndClearRemovesBothCopies() {
        FakeStorage storage = new FakeStorage();
        storage.writeSucceeds = false;
        List<HookCatalog.Option> declared = declaredF510s();
        List<HookCatalog.Option> resolved = select(declared,
                "metric_power", "metric_energy", "metric_voltage", "metric_date_weekday");
        TopbarResolvedOptionsCache.Identity identity = f510sIdentity(BOOT_A, "f510s@current");
        TopbarResolvedOptionsCache cache = new TopbarResolvedOptionsCache(storage);

        assertFalse(cache.save(identity, resolved, declared));
        assertNotNull(cache.restore(identity, declared));
        assertNull(new TopbarResolvedOptionsCache(storage).restore(identity, declared));

        storage.writeSucceeds = true;
        assertTrue(cache.save(identity, resolved, declared));
        cache.clear();
        assertNull(cache.restore(identity, declared));
        assertTrue(storage.values.isEmpty());
    }

    private static TopbarResolvedOptionsCache.Identity f510sIdentity(
            String bootId, String runtimeVersion) {
        return new TopbarResolvedOptionsCache.Identity(bootId, "F510S", 28, "f510s",
                "systemui_topbar_f510s_hook", runtimeVersion);
    }

    private static List<HookCatalog.Option> declaredF510s() {
        HookCatalog.Feature feature = HookCatalog.find("systemui_topbar_config_hook");
        VehicleProfileResolver.Profile profile = new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F510S";
            return "";
        }).resolve();
        HookCatalog.Variant variant = feature.resolve(profile);
        return variant.options;
    }

    private static List<HookCatalog.Option> select(
            List<HookCatalog.Option> declared, String... values) {
        java.util.LinkedHashSet<String> selected =
                new java.util.LinkedHashSet<>(java.util.Arrays.asList(values));
        List<HookCatalog.Option> result = new ArrayList<>();
        for (HookCatalog.Option option : declared) {
            if (selected.contains(option.value)) result.add(option);
        }
        return result;
    }

    private static List<String> values(List<HookCatalog.Option> options) {
        List<String> result = new ArrayList<>();
        for (HookCatalog.Option option : options) result.add(option.value);
        return result;
    }

    private static final class FakeStorage implements TopbarResolvedOptionsCache.Storage {
        final Map<String, String> values = new LinkedHashMap<>();
        boolean writeSucceeds = true;

        @Override public String read(String key) {
            String value = values.get(key);
            return value == null ? "" : value;
        }

        @Override public boolean write(Map<String, String> newValues) {
            if (!writeSucceeds) return false;
            values.putAll(newValues);
            return true;
        }

        @Override public void clear(String[] keys) {
            for (String key : keys) values.remove(key);
        }

        void replaceTokenValue(String value) {
            for (String key : new ArrayList<>(values.keySet())) {
                if (key.endsWith("_tokens")) values.put(key, value);
            }
        }
    }
}

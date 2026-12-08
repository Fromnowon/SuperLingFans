package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import android.content.pm.PackageManager;

import org.junit.Test;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

/** 验证 AmapPackageFeatureBehavior 在关闭、断连与残留属性上的状态回读契约。 */
public final class AmapPackageFeatureBehaviorTest {
    private static Function<String, String> props(Map<String, String> values) {
        return command -> {
            String value = values.get(command);
            return value == null ? "" : value;
        };
    }

    @Test
    public void readActualReturnsOffWhenDisabledEvenWithStalePackageProp() {
        AmapPackageFeatureBehavior behavior = new AmapPackageFeatureBehavior((PackageManager) null);
        Map<String, String> values = new HashMap<>();
        values.put("getprop " + AmapPackageFeatureBehavior.ENABLED_PROP, "0");
        values.put("getprop " + AmapPackageFeatureBehavior.PACKAGE_PROP, "com.autonavi.amapautp");
        HookFeatureReadback actual = behavior.readActual(props(values));
        assertTrue(actual.valid);
        assertEquals("off", actual.value);
    }

    @Test
    public void readActualReturnsUnknownWhenEnabledReadFails() {
        AmapPackageFeatureBehavior behavior = new AmapPackageFeatureBehavior((PackageManager) null);
        Map<String, String> values = new HashMap<>();
        values.put("getprop " + AmapPackageFeatureBehavior.ENABLED_PROP, "ADB_NOT_CONNECTED");
        HookFeatureReadback actual = behavior.readActual(props(values));
        assertFalse(actual.valid);
    }

    @Test
    public void readActualReturnsOffWhenEnabledButPackagePropIsEmpty() {
        AmapPackageFeatureBehavior behavior = new AmapPackageFeatureBehavior((PackageManager) null);
        Map<String, String> values = new HashMap<>();
        values.put("getprop " + AmapPackageFeatureBehavior.ENABLED_PROP, "1");
        values.put("getprop " + AmapPackageFeatureBehavior.PACKAGE_PROP, "");
        HookFeatureReadback actual = behavior.readActual(props(values));
        assertTrue(actual.valid);
        assertEquals("off", actual.value);
    }
}

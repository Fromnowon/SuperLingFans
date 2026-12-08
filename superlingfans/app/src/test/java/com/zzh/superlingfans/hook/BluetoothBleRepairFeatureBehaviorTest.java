package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class BluetoothBleRepairFeatureBehaviorTest {
    private final BluetoothBleRepairFeatureBehavior behavior =
            new BluetoothBleRepairFeatureBehavior();

    @Test
    public void acceptsOnlyBooleanToggleValues() {
        assertTrue(behavior.accepts("true"));
        assertTrue(behavior.accepts("false"));
        assertFalse(behavior.accepts("1"));
        assertFalse(behavior.accepts("off"));
        assertFalse(behavior.accepts(null));
    }

    @Test
    public void f510sFingerprintsFailClosed() {
        assertTrue(BluetoothBleRepairFeatureBehavior.hashesMatch(
                BluetoothBleRepairFeatureBehavior.SYSTEM_JNI_SHA256,
                BluetoothBleRepairFeatureBehavior.RAW_JNI_SHA256));
        assertFalse(BluetoothBleRepairFeatureBehavior.hashesMatch(
                "00", BluetoothBleRepairFeatureBehavior.RAW_JNI_SHA256));
        assertFalse(BluetoothBleRepairFeatureBehavior.hashesMatch(
                BluetoothBleRepairFeatureBehavior.SYSTEM_JNI_SHA256, "00"));
        assertFalse(BluetoothBleRepairFeatureBehavior.hashesMatch(null, null));
    }
}

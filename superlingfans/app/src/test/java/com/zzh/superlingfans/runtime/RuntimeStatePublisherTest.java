package com.zzh.superlingfans.runtime;

import org.junit.Test;

import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class RuntimeStatePublisherTest {
    @Test
    public void listenersReceiveImmutableSnapshotsOutsideStateMutation() {
        AtomicBoolean hasDesired = new AtomicBoolean(false);
        RuntimeStatePublisher publisher = new RuntimeStatePublisher(
                "connecting", "{}", "正在连接", hasDesired::get);
        AtomicInteger calls = new AtomicInteger();
        AtomicReference<SuperLingFansRuntime.RuntimeSnapshot> latest = new AtomicReference<>();
        SuperLingFansRuntime.StateListener listener = snapshot -> {
            calls.incrementAndGet();
            latest.set(snapshot);
        };

        publisher.addListener(listener);
        assertEquals(1, calls.get());
        assertEquals("connecting", latest.get().connectionState);
        assertFalse(latest.get().hasDesiredEnabledFeatures);

        hasDesired.set(true);
        publisher.updateState("connected", "车机已连接");
        publisher.setDeviceJson("{\"model\":\"F510S\"}");
        publisher.setRecoveringEnabledFeatures(true);
        publisher.publishRuntimeSnapshot("[]", false);

        assertEquals(2, calls.get());
        assertEquals("connected", latest.get().connectionState);
        assertEquals("车机已连接", latest.get().message);
        assertTrue(latest.get().recoveringEnabledFeatures);
        assertTrue(latest.get().hasDesiredEnabledFeatures);
        assertEquals("{\"model\":\"F510S\"}", publisher.deviceJson());

        publisher.removeListener(listener);
        publisher.notifyListeners();
        assertEquals(2, calls.get());
    }
}

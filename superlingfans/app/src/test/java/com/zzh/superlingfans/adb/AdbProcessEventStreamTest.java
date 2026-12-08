package com.zzh.superlingfans.adb;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;

import org.junit.Test;

public final class AdbProcessEventStreamTest {
    @Test
    public void parseProcStartWithComponent() {
        AdbProcessEventStream.Event event = AdbProcessEventStream.parse(
                "08-13 20:44:10.845 11220 11243 I am_proc_start: "
                        + "[0,1794,10060,com.autonavi.amapauto,activity,"
                        + "com.autonavi.amapauto/com.autonavi.auto.remote.fill.UsbFillActivity]");
        assertNotNull(event);
        assertEquals(AdbProcessEventStream.Tag.PROC_START, event.tag);
        assertEquals(0, event.userId);
        assertEquals(1794, event.pid);
        assertEquals(10060, event.uid);
        assertEquals("com.autonavi.amapauto", event.processName);
        assertEquals("activity", event.reason);
        assertEquals("com.autonavi.amapauto/com.autonavi.auto.remote.fill.UsbFillActivity",
                event.component);
        assertEquals("08-13 20:44:10.845", event.deviceTimestamp);
    }

    @Test
    public void parseProcStartWithoutComponent() {
        AdbProcessEventStream.Event event = AdbProcessEventStream.parse(
                "08-13 20:44:10.845 11220 11243 I am_proc_start: "
                        + "[0,1095,1037,WebViewLoader-armeabi-v7a,,]");
        assertNotNull(event);
        assertEquals(AdbProcessEventStream.Tag.PROC_START, event.tag);
        assertEquals("WebViewLoader-armeabi-v7a", event.processName);
        assertEquals("", event.reason);
        assertEquals("", event.component);
    }

    @Test
    public void parseInstallAuthorizationTargets() {
        AdbProcessEventStream.Event installer = AdbProcessEventStream.parse(
                "08-13 20:44:10.845 11220 11243 I am_proc_start: "
                        + "[0,1794,10060,com.android.packageinstaller,activity,"
                        + "com.android.packageinstaller/.InstallStart]");
        AdbProcessEventStream.Event settings = AdbProcessEventStream.parse(
                "08-13 20:44:10.846 11220 11243 I am_proc_start: "
                        + "[0,1795,1000,com.android.settings,activity,"
                        + "com.android.settings/.PermissionDeniedActivity]");

        assertNotNull(installer);
        assertNotNull(settings);
        assertEquals("com.android.packageinstaller", installer.processName);
        assertEquals("com.android.settings", settings.processName);
    }

    @Test
    public void parseMapTargetAndIgnoreNonTargetIsHandledByCaller() {
        AdbProcessEventStream.Event map = AdbProcessEventStream.parse(
                "08-13 20:44:10.847 11220 11243 I am_proc_start: "
                        + "[0,1796,10060,com.autonavi.amapauto,activity,x]");
        AdbProcessEventStream.Event unrelated = AdbProcessEventStream.parse(
                "08-13 20:44:10.848 11220 11243 I am_proc_start: "
                        + "[0,1797,10060,com.example.other,activity,x]");

        assertNotNull(map);
        assertNotNull(unrelated);
        assertEquals("com.autonavi.amapauto", map.processName);
        assertEquals("com.example.other", unrelated.processName);
    }

    @Test
    public void parseKill() {
        AdbProcessEventStream.Event event = AdbProcessEventStream.parse(
                "08-13 20:43:59.492 11220 14653 I am_kill : "
                        + "[0,32432,com.autonavi.amapauto,0,stop com.autonavi.amapauto]");
        assertNotNull(event);
        assertEquals(AdbProcessEventStream.Tag.KILL, event.tag);
        assertEquals(0, event.userId);
        assertEquals(32432, event.pid);
        assertEquals(-1, event.uid);
        assertEquals("com.autonavi.amapauto", event.processName);
        assertEquals("stop com.autonavi.amapauto", event.reason);
    }

    @Test
    public void parseProcDied() {
        AdbProcessEventStream.Event event = AdbProcessEventStream.parse(
                "08-13 20:44:10.000 11220 14653 I am_proc_died: "
                        + "[0,32432,com.autonavi.amapauto,0,18]");
        assertNotNull(event);
        assertEquals(AdbProcessEventStream.Tag.PROC_DIED, event.tag);
        assertEquals(32432, event.pid);
        assertEquals("com.autonavi.amapauto", event.processName);
    }

    @Test
    public void rejectMalformedLines() {
        assertNull(AdbProcessEventStream.parse(null));
        assertNull(AdbProcessEventStream.parse(""));
        assertNull(AdbProcessEventStream.parse(
                "08-13 20:44:10.845 11220 11243 I other_tag: [0,1794,10060,x]"));
        assertNull(AdbProcessEventStream.parse(
                "08-13 20:44:10.845 11220 11243 I am_proc_start: "
                        + "[0,not-a-pid,10060,com.autonavi.amapauto,activity,x]"));
        assertNull(AdbProcessEventStream.parse(
                "08-13 20:44:10.845 11220 11243 I am_proc_start: "
                        + "[0,1794,10060,,activity,x]"));
    }
}

package com.zzh.superlingfans.runtime;

import org.junit.Test;

import java.io.File;
import java.io.FileOutputStream;
import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class PluginDiagnosticLogStoreTest {
    @Test
    public void switchesBootCycleAndPersistsAcrossInstances() {
        File file = testFile("boot");
        MutableClock clock = new MutableClock(100L);
        PluginDiagnosticLogStore first = store(file, 20, 100_000L, clock);
        first.ensureBoot("boot-a", 40L);
        first.record("wifi", "Wi-Fi 自动恢复", "初始化",
                PluginDiagnosticLogStore.Level.NORMAL, "已就绪", "pid=12", 0);
        first.flushNow();

        PluginDiagnosticLogStore restored = store(file, 20, 100_000L, clock);
        assertEquals(1, restored.snapshot().size());
        assertTrue(restored.toJson("wifi", "normal", true).contains("Wi-Fi 自动恢复"));
        assertTrue(restored.toJson("", "", true).contains("\"bootStartedAt\":40"));

        clock.now = 200L;
        restored.ensureBoot("boot-b");
        assertTrue(restored.snapshot().isEmpty());
        assertTrue(restored.toJson("", "", true).contains("\"bootStartedAt\":200"));
    }

    @Test
    public void mergesSameEventWithinSixtySeconds() {
        File file = testFile("merge");
        MutableClock clock = new MutableClock(1_000L);
        PluginDiagnosticLogStore store = store(file, 20, 100_000L, clock);
        store.ensureBoot("boot-a");
        store.record("pip", "悬浮画中画", "运行检查",
                PluginDiagnosticLogStore.Level.NORMAL, "运行正常", "pid=21", 0);
        clock.now += 59_000L;
        store.record("pip", "悬浮画中画", "运行检查",
                PluginDiagnosticLogStore.Level.NORMAL, "运行正常", "pid=21", 0);
        assertEquals(1, store.snapshot().size());
        assertEquals(2, store.snapshot().get(0).repeatCount);
        clock.now += 60_001L;
        store.record("pip", "悬浮画中画", "运行检查",
                PluginDiagnosticLogStore.Level.NORMAL, "运行正常", "pid=21", 0);
        assertEquals(2, store.snapshot().size());
    }

    @Test
    public void evictsOldestAndMarksTimelineTruncated() {
        File file = testFile("capacity");
        MutableClock clock = new MutableClock(1L);
        PluginDiagnosticLogStore store = store(file, 3, 100_000L, clock);
        store.ensureBoot("boot-a");
        for (int index = 0; index < 4; index++) {
            clock.now++;
            store.record("feature", "插件", "巡检", PluginDiagnosticLogStore.Level.NORMAL,
                    "记录-" + index, "detail-" + index, 0);
        }
        assertEquals(3, store.snapshot().size());
        String json = store.toJson("", "", true);
        assertTrue(json.contains("\"truncated\":true"));
        assertFalse(json.contains("记录-0"));
    }

    @Test
    public void errorPersistsImmediatelyAndCorruptFileDoesNotBreakReload() throws Exception {
        File file = testFile("error");
        MutableClock clock = new MutableClock(5L);
        PluginDiagnosticLogStore store = store(file, 20, 100_000L, clock);
        store.ensureBoot("boot-a");
        store.record("pip", "悬浮画中画", "注入",
                PluginDiagnosticLogStore.Level.ERROR, "校验失败", "missing=ready", 2);
        PluginDiagnosticLogStore restored = store(file, 20, 100_000L, clock);
        assertEquals(1, restored.snapshot().size());
        assertEquals(2, restored.snapshot().get(0).retryAttempt);

        try (FileOutputStream output = new FileOutputStream(file)) {
            output.write(new byte[]{1, 2, 3});
        }
        assertTrue(store(file, 20, 100_000L, clock).snapshot().isEmpty());
    }

    @Test
    public void redactsSensitiveValuesLimitsDetailAndEscapesJson() {
        File file = testFile("redact");
        MutableClock clock = new MutableClock(10L);
        PluginDiagnosticLogStore store = store(file, 20, 100_000L, clock);
        store.ensureBoot("boot-a");
        StringBuilder longDetail = new StringBuilder("token=secret ip=192.168.1.2 mac=aa:bb:cc:dd:ee:ff\n");
        while (longDetail.length() < 4_000) longDetail.append("内容\\\"");
        store.record("wifi", "Wi-Fi", "异常", PluginDiagnosticLogStore.Level.ERROR,
                "SSID=Home password=123456", longDetail.toString(), 0);
        PluginDiagnosticLogStore.Entry entry = store.snapshot().get(0);
        assertFalse(entry.summary.contains("Home"));
        assertFalse(entry.summary.contains("123456"));
        assertFalse(entry.detail.contains("192.168.1.2"));
        assertTrue(entry.detail.getBytes(java.nio.charset.StandardCharsets.UTF_8).length <= 2048);
        assertTrue(store.toJson("", "", true).contains("\\n"));
    }

    @Test
    public void userFacingJsonHidesLegacySuperPluginTerms() {
        File file = testFile("super-plugin-name");
        PluginDiagnosticLogStore store = store(file, 20, 100_000L, new MutableClock(10L));
        store.ensureBoot("boot-a");
        store.record("runtime", "系统", "运行环境", PluginDiagnosticLogStore.Level.NORMAL,
                "lingfans-inject 已就绪", "injectorReady=true", 0);

        String json = store.toJson("", "", true);
        assertTrue(json.contains("lingfans 超级插件已就绪"));
        assertTrue(json.contains("lingfans 超级插件可用=true"));
        assertFalse(json.toLowerCase(java.util.Locale.ROOT).contains("inject"));
    }

    @Test
    public void filtersEntriesAndClearOnlyAffectsCurrentCycle() {
        File file = testFile("filter");
        PluginDiagnosticLogStore store = store(file, 20, 100_000L, new MutableClock(1L));
        store.ensureBoot("boot-a");
        store.record("a", "插件 A", "运行", PluginDiagnosticLogStore.Level.NORMAL,
                "正常", "", 0);
        store.record("b", "插件 B", "运行", PluginDiagnosticLogStore.Level.ERROR,
                "失败", "", 0);
        String filtered = store.toJson("b", "error", true);
        assertTrue(filtered.contains("插件 B"));
        assertFalse(filtered.contains("\"featureName\":\"插件 A\""));
        store.clearCurrentBoot();
        assertTrue(store.snapshot().isEmpty());
        assertTrue(store.toJson("", "", true).contains("\"bootId\":\"boot-a\""));
    }

    @Test
    public void externalEventsAreNotDuplicatedWhenLogcatIsReadAgain() {
        File file = testFile("external");
        PluginDiagnosticLogStore store = store(file, 20, 100_000L, new MutableClock(5_000L));
        store.ensureBoot("boot-a");
        store.recordExternal(1_000L, "wifi", "Wi-Fi", "运行",
                PluginDiagnosticLogStore.Level.NORMAL, "扫描完成", "count=2", "source-1");
        store.recordExternal(1_000L, "wifi", "Wi-Fi", "运行",
                PluginDiagnosticLogStore.Level.NORMAL, "扫描完成", "count=2", "source-1");
        assertEquals(1, store.snapshot().size());
        store.flushNow();
        PluginDiagnosticLogStore restored = store(file, 20, 100_000L,
                new MutableClock(6_000L));
        restored.recordExternal(1_000L, "wifi", "Wi-Fi", "运行",
                PluginDiagnosticLogStore.Level.NORMAL, "扫描完成", "count=2", "source-1");
        assertEquals(1, restored.snapshot().size());
    }

    private static PluginDiagnosticLogStore store(File file, int entries, long bytes,
                                                   MutableClock clock) {
        return new PluginDiagnosticLogStore(file, entries, bytes, clock);
    }

    private static File testFile(String name) {
        return new File("build/test-plugin-diagnostics/" + name + '-' + System.nanoTime() + ".bin");
    }

    private static final class MutableClock implements PluginDiagnosticLogStore.Clock {
        long now;
        MutableClock(long now) { this.now = now; }
        @Override public long currentTimeMillis() { return now; }
    }
}

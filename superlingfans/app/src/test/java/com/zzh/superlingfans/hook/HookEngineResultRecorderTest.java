package com.zzh.superlingfans.hook;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public final class HookEngineResultRecorderTest {
    @Test
    public void exposesOnlyUserSafeDiagnosticReasons() {
        assertEquals("插件运行正常",
                HookEngineResultRecorder.safeFeatureReason("RUNNING", "raw output"));
        assertEquals("等待原车服务启动",
                HookEngineResultRecorder.safeFeatureReason("WAITING_TARGET", "pid=123"));
        assertEquals("插件状态需要关注",
                HookEngineResultRecorder.safeFeatureReason("CUSTOM", " "));
        assertEquals("可重试提示",
                HookEngineResultRecorder.safeFeatureReason("CUSTOM", "可重试提示"));
    }
}

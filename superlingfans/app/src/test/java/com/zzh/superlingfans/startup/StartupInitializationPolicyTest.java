package com.zzh.superlingfans.startup;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public final class StartupInitializationPolicyTest {
    @Test
    public void waitsUntilUiAndVehicleProfileAreReady() {
        assertEquals(StartupInitializationPolicy.State.LOADING,
                StartupInitializationPolicy.decide(true, "connecting", false,
                        false, false, "").state);
        assertEquals(StartupInitializationPolicy.State.READY,
                StartupInitializationPolicy.decide(true, "connected", true,
                        false, false, "").state);
    }

    @Test
    public void keepsLoadingWhenFirstGuardianCycleHasNotFinishedAfterTimeout() {
        StartupInitializationPolicy.Decision decision =
                StartupInitializationPolicy.decide(true, "connected", false,
                        false, true, "");
        assertEquals(StartupInitializationPolicy.State.LOADING, decision.state);
        assertEquals("初始化仍在进行，请稍候", decision.message);
    }

    @Test
    public void reportsUnknownVehicleOnlyAfterCheckFinishes() {
        assertEquals(StartupInitializationPolicy.State.LOADING,
                StartupInitializationPolicy.decide(true, "connected", false,
                        false, false, "").state);
        assertEquals(StartupInitializationPolicy.State.LOADING,
                StartupInitializationPolicy.decide(true, "connected", false,
                        true, false, "").state);
        StartupInitializationPolicy.Decision decision =
                StartupInitializationPolicy.decide(true, "connected", false,
                        true, true, "车机已连接");
        assertEquals(StartupInitializationPolicy.State.FAILED, decision.state);
        assertEquals("未能识别当前车型，请确认车机信息后重新检查", decision.message);
    }

    @Test
    public void reportsConnectionAndPageFailures() {
        assertEquals("车机权限服务暂时未就绪，将自动重试",
                StartupInitializationPolicy.decide(true, "disconnected", false,
                        true, true, "车机权限服务暂时未就绪，将自动重试").message);
        assertEquals("管理页面加载未完成，请重新检查",
                StartupInitializationPolicy.decide(false, "connected", true,
                        true, true, "车机已连接").message);
    }
}

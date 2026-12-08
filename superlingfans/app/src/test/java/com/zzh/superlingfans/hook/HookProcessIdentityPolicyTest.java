package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;

public final class HookProcessIdentityPolicyTest {
    @Test
    public void procStatParserHandlesSpacesAndParenthesesInProcessName() {
        HookProcessIdentity identity = HookProcessIdentity.fromProcStat("boot-a", 123,
                "123 (name with (parentheses)) S 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 4242");

        assertNotNull(identity);
        assertEquals(4242L, identity.startClockTicks);
    }

    @Test
    public void repeatedRecoveryReusesExactlyMatchingInstance() {
        List<HookProcessIdentity> stored = identities(identity("boot-a", 123, 100));

        assertEquals(HookProcessIdentityPolicy.Action.REUSE,
                resolve(true, true, stored, stored, true, false));
        assertEquals(HookProcessIdentityPolicy.Action.REUSE,
                resolve(true, true, stored, stored, true, false));
    }

    @Test
    public void superLingFansProcessRecreationStillReusesVerifiedSystemServer() {
        List<HookProcessIdentity> persisted = identities(identity("boot-a", 88, 900));

        assertEquals(HookProcessIdentityPolicy.Action.REUSE,
                resolve(true, true, persisted, identities(identity("boot-a", 88, 900)),
                        true, false));
    }

    @Test
    public void reusedPidWithDifferentStartClockIsNewInstance() {
        assertEquals(HookProcessIdentityPolicy.Action.INJECT_NEW_INSTANCE,
                resolve(true, true, identities(identity("boot-a", 123, 100)),
                        identities(identity("boot-a", 123, 200)), false, false));
    }

    @Test
    public void changedBootIdIsNewInstanceEvenWhenPidAndClockMatch() {
        assertEquals(HookProcessIdentityPolicy.Action.INJECT_NEW_INSTANCE,
                resolve(true, true, identities(identity("boot-a", 123, 100)),
                        identities(identity("boot-b", 123, 100)), false, false));
    }

    @Test
    public void multiProcessTargetsRequireExactIdentitySet() {
        List<HookProcessIdentity> stored = identities(
                identity("boot-a", 10, 100), identity("boot-a", 11, 110));
        List<HookProcessIdentity> changed = identities(
                identity("boot-a", 10, 100), identity("boot-a", 12, 120));

        assertEquals(HookProcessIdentityPolicy.Action.INJECT_NEW_INSTANCE,
                resolve(true, true, stored, changed, false, false));
        assertEquals(HookProcessIdentityPolicy.Action.INJECT_NEW_INSTANCE,
                resolve(true, true,
                        identities(identity("boot-a", 10, 100), identity("boot-a", 10, 100)),
                        stored, false, false));
    }

    @Test
    public void identityReadOrStoredPayloadFailureBlocksInjection() {
        assertEquals(HookProcessIdentityPolicy.Action.VERIFICATION_FAILED,
                resolve(false, false, null, Collections.emptyList(), false, true));
        assertEquals(HookProcessIdentityPolicy.Action.VERIFICATION_FAILED,
                resolve(true, true, null, identities(identity("boot-a", 1, 1)),
                        false, true));
    }

    @Test
    public void unfinishedInjectionBlocksEveryLaterRecovery() {
        assertEquals(HookProcessIdentityPolicy.Action.VERIFICATION_FAILED,
                HookProcessIdentityPolicy.resolve(true, true,
                        identities(identity("boot-a", 1, 1)),
                        identities(identity("boot-a", 1, 1)), true, true, true));
    }

    @Test
    public void authorizationAllowsOnlyUnmarkedNewTarget() {
        List<HookProcessIdentity> current = identities(identity("boot-a", 21, 200));

        assertEquals(HookProcessIdentityPolicy.Action.INJECT_NEW_INSTANCE,
                resolve(true, false, null, current, false, true));
        assertEquals(HookProcessIdentityPolicy.Action.REAPPLY_REQUIRED,
                resolve(true, false, null, current, false, false));
    }

    @Test
    public void completeRemoteRuntimeReusesEvenWithoutStoredIdentity() {
        // 远端 marker 已按当前目录契约完整生效（共享注入或身份记录缺失）时，
        // 直接复用现有运行时，不再要求重新应用，避免“旧版本仍在运行”误报死循环。
        List<HookProcessIdentity> current = identities(identity("boot-a", 21, 200));

        assertEquals(HookProcessIdentityPolicy.Action.REUSE,
                resolve(true, false, null, current, true, true));
        assertEquals(HookProcessIdentityPolicy.Action.REUSE,
                resolve(true, false, null, current, true, false));
    }

    @Test
    public void disabledUntrackedConfigurationProbeAuthorizesCurrentTarget() {
        assertEquals(true, HookConfiguredFeatureCoordinator.shouldAuthorizeConfigurationProbe(
                false, true, false));
    }

    @Test
    public void configurationProbeDoesNotRelaxTrackedOrEnabledInjectionSafety() {
        assertEquals(false, HookConfiguredFeatureCoordinator.shouldAuthorizeConfigurationProbe(
                true, true, false));
        assertEquals(false, HookConfiguredFeatureCoordinator.shouldAuthorizeConfigurationProbe(
                false, false, false));
        assertEquals(false, HookConfiguredFeatureCoordinator.shouldAuthorizeConfigurationProbe(
                false, true, true));
    }

    @Test
    public void compatibleSharedRuntimeOverridesStoredIdentityMismatch() {
        List<HookProcessIdentity> stored = identities(identity("boot-a", 1001, 11));
        List<HookProcessIdentity> current = identities(identity("boot-a", 1001, 12));
        assertEquals(HookProcessIdentityPolicy.Action.REUSE,
                HookProcessIdentityPolicy.resolve(true, true, stored, current, true,
                        false, false, true));
    }

    @Test
    public void safetyTerminalStatesNeverEnterAutomaticInjectionRetry() {
        assertEquals(false, HookReconciliationPolicy.shouldRetry("REAPPLY_REQUIRED"));
        assertEquals(false, HookReconciliationPolicy.shouldRetry("VERIFICATION_FAILED"));
    }

    private static HookProcessIdentityPolicy.Action resolve(
            boolean readSuccess, boolean storedPresent, List<HookProcessIdentity> stored,
            List<HookProcessIdentity> current, boolean remoteComplete, boolean authorized) {
        return HookProcessIdentityPolicy.resolve(readSuccess, storedPresent, stored, current,
                remoteComplete, authorized, false);
    }

    private static HookProcessIdentity identity(String bootId, int pid, long startClock) {
        return new HookProcessIdentity(bootId, pid, startClock);
    }

    private static List<HookProcessIdentity> identities(HookProcessIdentity... identities) {
        return Arrays.asList(identities);
    }
}

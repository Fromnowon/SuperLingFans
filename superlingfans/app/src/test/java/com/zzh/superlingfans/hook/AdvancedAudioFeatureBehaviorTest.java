package com.zzh.superlingfans.hook;

import com.zzh.superlingfans.audio.F510sAdvancedAudioRestoreState;
import com.zzh.superlingfans.audio.F510sAdvancedAudioSnapshot;

import org.junit.Test;

import java.util.LinkedHashMap;
import java.util.Map;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public final class AdvancedAudioFeatureBehaviorTest {
    @Test
    public void unfinishedInjectionIsAdoptedOnlyAfterProtocolAndBusinessReadbackAgree() {
        assertTrue(HookConfiguredFeatureCoordinator.canAdoptVerifiedAdvancedAudioInjection(
                true, true, true, true));
        assertFalse(HookConfiguredFeatureCoordinator.canAdoptVerifiedAdvancedAudioInjection(
                false, true, true, true));
        assertFalse(HookConfiguredFeatureCoordinator.canAdoptVerifiedAdvancedAudioInjection(
                true, false, true, true));
        assertFalse(HookConfiguredFeatureCoordinator.canAdoptVerifiedAdvancedAudioInjection(
                true, true, false, true));
        assertFalse(HookConfiguredFeatureCoordinator.canAdoptVerifiedAdvancedAudioInjection(
                true, true, true, false));
    }

    @Test public void valueTransitionAuthorizesOnlyFirstEnable() {
        assertTrue(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(false, true));
        assertFalse(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(true, true));
        assertFalse(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(true, false));
        assertFalse(HookFeatureMutationPolicy.shouldAuthorizeValueTransition(false, false));
    }

    @Test public void f510sOnlyAcceptsOffAndAkm3d() {
        F510sAdvancedAudioFeatureBehavior behavior =
                new F510sAdvancedAudioFeatureBehavior(new FakeF510sState());
        assertTrue(behavior.accepts("off"));
        assertTrue(behavior.accepts("akm_3d"));
        assertFalse(behavior.accepts("arkamys"));
        assertFalse(behavior.accepts("dts"));
        assertFalse(behavior.requiresReconciliation("off"));
    }

    @Test public void f511sOffDoesNotRequireBackupOrLongTermGuardian() {
        F511sAdvancedAudioFeatureBehavior behavior = new F511sAdvancedAudioFeatureBehavior();
        assertTrue(behavior.accepts("off"));
        assertTrue(behavior.accepts("dts"));
        assertTrue(behavior.accepts("arkamys"));
        assertEquals("off", behavior.prepareRequest("off").expectedValue);
        assertEquals("off\n", behavior.prepareRequest("off").remoteTexts.get(
                F511sAdvancedAudioFeatureBehavior.CONFIG_PATH));
        PreparedHookRequest request = behavior.prepareRequest("dts");
        assertTrue(java.util.Arrays.asList(request.requiredOutputTokens)
                .contains("ui_hooks="));
        assertFalse(java.util.Arrays.asList(request.requiredOutputTokens)
                .contains("ui_sync=ready"));
        assertFalse(behavior.requiresReconciliation("off"));
        assertFalse(behavior.restoreAvailable());
    }

    @Test public void huaqinAudioAcceptsF520MaSystemSettingsApk() {
        assertTrue(F511sAdvancedAudioFeatureBehavior.isExpectedSystemSettingsApk(
                "package:/system/app/SGMWSystemSetting_F520MA/SGMWSystemSetting_F520MA.apk"));
        assertTrue(F511sAdvancedAudioFeatureBehavior.isExpectedSystemSettingsApk(
                "package:/system/app/SGMWSystemSetting_F511S/SGMWSystemSetting_F511S.apk"));
        assertFalse(F511sAdvancedAudioFeatureBehavior.isExpectedSystemSettingsApk(
                "package:/system/app/Other/Other.apk"));
    }

    @Test public void f511sActualRequiresHardwareAndSystemAgreement() {
        assertEquals("off", F511sAdvancedAudioFeatureBehavior.resolveValue(null, 0, 3, 4));
        assertEquals("unknown", F511sAdvancedAudioFeatureBehavior.resolveValue(null, 1, 3, 3));
        assertEquals("off", F511sAdvancedAudioFeatureBehavior.resolveValue(false, 0, 0, 0));
        assertEquals("dts", F511sAdvancedAudioFeatureBehavior.resolveValue(true, 1, 0, 0));
        assertEquals("arkamys", F511sAdvancedAudioFeatureBehavior.resolveValue(true, 1, 3, 3));
        assertEquals("unknown", F511sAdvancedAudioFeatureBehavior.resolveValue(false, 1, 0, 0));
        assertEquals("unknown", F511sAdvancedAudioFeatureBehavior.resolveValue(true, 0, 0, 0));
        assertEquals("unknown", F511sAdvancedAudioFeatureBehavior.resolveValue(true, 1, 3, 0));
        assertEquals("unknown", F511sAdvancedAudioFeatureBehavior.resolveValue(true, 1, 4, 4));
    }

    @Test public void f510sAkm3dOnlyMatchesVerifiedAkmPosition() {
        F510sAdvancedAudioFeatureBehavior behavior =
                new F510sAdvancedAudioFeatureBehavior(new FakeF510sState());
        assertTrue(behavior.actualMatches("akm_3d", readback(7, 1, 0, 0)));
        assertFalse(behavior.actualMatches("akm_3d", readback(7, 2, 0, 0)));
        assertFalse(behavior.actualMatches("akm_3d", readback(7, 3, 0, 0)));
        assertFalse(behavior.actualMatches("akm_3d", readback(7, 0, 0, 0)));
        assertFalse(behavior.actualMatches("akm_3d", readback(6, 1, 0, 0)));
    }

    @Test public void f510sRestoreRequiresAkmPresenceAndAllFourValues() {
        FakeF510sState state = new FakeF510sState();
        state.saveIfAbsent(new F510sAdvancedAudioSnapshot(4, true, 2, -3, 5));
        F510sAdvancedAudioFeatureBehavior behavior = new F510sAdvancedAudioFeatureBehavior(state);
        assertTrue(behavior.actualMatches("off", readback(4, 2, -3, 5)));
        assertFalse(behavior.actualMatches("off", readback(4, 2, -3, 4)));
        assertFalse(behavior.actualMatches("off", readback(4, false, 2, -3, 5)));
        assertTrue(state.saveIfAbsent(new F510sAdvancedAudioSnapshot(1, true, 1, 0, 0)));
        assertEquals(4, state.snapshot.eq);
        assertTrue(behavior.requiresReconciliation("off"));
    }

    @Test public void f510sMissingAkmKeyUsesOriginalDefaultWithoutInventingPersistence() {
        assertEquals(1, F510sAdvancedAudioFeatureBehavior.parseAkmValue("null"));
        assertFalse(F510sAdvancedAudioFeatureBehavior.hasPersistedAkmValue("null"));
        assertEquals(1, F510sAdvancedAudioFeatureBehavior.parseAkmValue("1"));
        assertTrue(F510sAdvancedAudioFeatureBehavior.hasPersistedAkmValue("1"));

        F510sAdvancedAudioSnapshot snapshot =
                F510sAdvancedAudioFeatureBehavior.safeCurrentSnapshot(
                        readback(0, false, 1, 0, 0));
        assertNotNull(snapshot);
        assertFalse(snapshot.akmPresent);
        assertEquals(1, snapshot.akm);
    }

    @Test public void f510sRecoversRestoreSnapshotFromValidatedDeviceConfig() {
        F510sAdvancedAudioSnapshot snapshot =
                F510sAdvancedAudioFeatureBehavior.parsePersistedRestore(
                        "{\"schema\":1,\"model\":\"F510S\",\"mode\":\"akm_3d\","
                                + "\"restore\":{\"eq\":4,\"akm\":2,\"fader\":-3,"
                                + "\"balance\":5}}");
        assertNotNull(snapshot);
        assertEquals(4, snapshot.eq);
        assertTrue(snapshot.akmPresent);
        assertEquals(2, snapshot.akm);
        assertEquals(-3, snapshot.fader);
        assertEquals(5, snapshot.balance);
    }

    @Test public void f510sParsesSchemaTwoRestoreWithMissingAkmKey() {
        F510sAdvancedAudioSnapshot snapshot =
                F510sAdvancedAudioFeatureBehavior.parsePersistedRestore(
                        "{\"schema\":2,\"model\":\"F510S\",\"mode\":\"akm_3d\","
                                + "\"restore\":{\"eq\":0,\"akmPresent\":false,\"akm\":1,"
                                + "\"fader\":0,\"balance\":0}}");
        assertNotNull(snapshot);
        assertFalse(snapshot.akmPresent);
        assertEquals(1, snapshot.akm);
    }

    @Test public void f510sRejectsInvalidPersistedRestoreSnapshot() {
        assertNull(F510sAdvancedAudioFeatureBehavior.parsePersistedRestore(
                "{\"schema\":1,\"model\":\"HUAQIN\",\"mode\":\"akm_3d\","
                        + "\"restore\":{\"eq\":0,\"akm\":0,\"fader\":0,"
                        + "\"balance\":0}}"));
        assertNull(F510sAdvancedAudioFeatureBehavior.parsePersistedRestore(
                "{\"schema\":1,\"model\":\"F510S\",\"mode\":\"akm_3d\","
                        + "\"restore\":{\"eq\":7,\"akm\":2,\"fader\":0,"
                        + "\"balance\":0}}"));
        assertNull(F510sAdvancedAudioFeatureBehavior.parsePersistedRestore("ADB_ERROR"));
    }

    @Test public void f510sNeverTreatsActiveAkmAsOriginalSnapshot() {
        assertNull(F510sAdvancedAudioFeatureBehavior.safeCurrentSnapshot(
                readback(7, 1, 0, 0)));
        F510sAdvancedAudioSnapshot snapshot =
                F510sAdvancedAudioFeatureBehavior.safeCurrentSnapshot(
                        readback(3, 2, -1, 4));
        assertNotNull(snapshot);
        assertEquals(3, snapshot.eq);
        assertTrue(snapshot.akmPresent);
        assertEquals(2, snapshot.akm);
        assertEquals(-1, snapshot.fader);
        assertEquals(4, snapshot.balance);
    }

    private static HookFeatureReadback readback(int eq, int akm, int fader, int balance) {
        return readback(eq, true, akm, fader, balance);
    }

    private static HookFeatureReadback readback(int eq, boolean akmPresent, int akm,
                                                int fader, int balance) {
        Map<String, String> values = new LinkedHashMap<>();
        values.put("eq", Integer.toString(eq));
        values.put("akmPresent", Boolean.toString(akmPresent));
        values.put("akm", Integer.toString(akm));
        values.put("fader", Integer.toString(fader));
        values.put("balance", Integer.toString(balance));
        String value = eq == 7 && akm == 1 ? "akm_3d" : (eq == 7 ? "unknown" : "off");
        return new HookFeatureReadback(value, "状态", !"unknown".equals(value), values);
    }

    private static final class FakeF510sState implements F510sAdvancedAudioRestoreState {
        F510sAdvancedAudioSnapshot snapshot;
        @Override public boolean hasSnapshot() { return snapshot != null; }
        @Override public F510sAdvancedAudioSnapshot snapshot() { return snapshot; }
        @Override public boolean saveIfAbsent(F510sAdvancedAudioSnapshot value) {
            if (snapshot == null) snapshot = value;
            return true;
        }
        @Override public void clear() { snapshot = null; }
    }

}

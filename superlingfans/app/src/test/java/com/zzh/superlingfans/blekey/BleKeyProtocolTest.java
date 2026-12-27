package com.zzh.superlingfans.blekey;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

public class BleKeyProtocolTest {

    @Test
    public void formatMacAndBleKeyNormalizeInputs() {
        assertEquals("AA:BB:CC:DD:EE:FF", BleKeyProtocol.formatMac("aabb-ccdd-eeff"));
        assertEquals("AA:BB:CC:DD:EE:FF", BleKeyProtocol.formatMac("aa:bb:cc:dd:ee:ff"));
        assertEquals("0012ABCD", BleKeyProtocol.formatCloudKeyId("1223629"));
        assertEquals("0012ABCD", BleKeyProtocol.formatBleKey("0012ABCD"));
        assertEquals("0000ABCD", BleKeyProtocol.formatBleKey("abcd"));
    }

    @Test
    public void proximitySettingsEnforceBoundsAndHysteresis() {
        BleKeyProtocol.ProximitySettings clamped = new BleKeyProtocol.ProximitySettings(true, -70, -68, 2);
        assertEquals(-70, clamped.unlockRssi);
        assertEquals(-82, clamped.lockRssi);
        assertEquals(5, clamped.lockDelaySec);

        BleKeyProtocol.ProximitySettings extremes = new BleKeyProtocol.ProximitySettings(false, -20, -120, 99);
        assertEquals(BleKeyProtocol.MAX_UNLOCK_RSSI, extremes.unlockRssi);
        assertEquals(BleKeyProtocol.MIN_LOCK_RSSI, extremes.lockRssi);
        assertEquals(BleKeyProtocol.MAX_LOCK_DELAY_SEC, extremes.lockDelaySec);
    }

    @Test
    public void buildSetKeyCommandIncludesNormalizedFieldsAndTimestamp() throws Exception {
        BleKeyProtocol.CarKeyCredentials creds = new BleKeyProtocol.CarKeyCredentials(
                "112233445566", BleKeyProtocol.formatCloudKeyId("1223629"),
                "00112233445566778899aabbccddeeff",
                "ffeeddccbbaa99887766554433221100", "LZWADAGA000000001", "示例车型");
        String cmd = BleKeyProtocol.buildSetKeyCommand(creds, 1765600000L);
        JSONObject obj = new JSONObject(cmd);
        assertEquals("set_key", obj.getString("cmd"));
        assertEquals("11:22:33:44:55:66", obj.getString("carMac"));
        assertEquals("0012ABCD", obj.getString("bleKey"));
        assertEquals("00112233445566778899AABBCCDDEEFF", obj.getString("masterKey"));
        assertEquals("FFEEDDCCBBAA99887766554433221100", obj.getString("masterRandom"));
        assertEquals(1765600000L, obj.getLong("unixTime"));
    }

    @Test
    public void parseStatusReadsHardwareSnapshot() {
        String raw = "{\"ok\":true,\"type\":\"status\",\"fwVersion\":\"v0.3.1-s3-ble-only\","
                + "\"deviceName\":\"LingFen-Key-S3\",\"hasKey\":true,\"carName\":\"宝骏示例\","
                + "\"vin\":\"LZW00000000000001\",\"carMac\":\"11:22:33:44:55:66\","
                + "\"isCarConnected\":false,\"isAuthenticated\":false,\"isUnlocked\":false,"
                + "\"lastActionFailed\":false,\"rollingCounter\":42,\"bleTxPowerDbm\":20,"
                + "\"proxEnabled\":true,\"unlockRssi\":-72,\"lockRssi\":-85,\"lockDelaySec\":8,"
                + "\"phoneConnected\":true,\"ownerVerified\":true,\"pairingLocked\":true,"
                + "\"liveRssi\":-66,\"state\":\"NEAR\",\"countdown\":0,\"freeHeap\":215040}";
        BleKeyProtocol.DeviceStatus status = BleKeyProtocol.parseStatus(raw);
        assertNotNull(status);
        assertEquals("LingFen-Key-S3", status.deviceName);
        assertEquals(20, status.bleTxPowerDbm);
        assertTrue(status.hasKey);
        assertTrue(status.phoneConnected);
        assertTrue(status.ownerVerified);
        assertEquals(-66, status.liveRssi);
        assertEquals("NEAR", status.state);
        assertFalse(status.hasLicenseField);
        assertFalse(status.hasHidModeField);
        assertNull(BleKeyProtocol.parseStatus("[LOG] [1.2s] boot"));
    }

    @Test
    public void parseV04StatusAndBuildLicenseAndHidConfig() throws Exception {
        String raw = "{\"ok\":true,\"type\":\"status\",\"fwVersion\":\"v0.4.1-c3-4m\","
                + "\"deviceName\":\"MengZhuKey\",\"chipType\":\"esp32c3\",\"chipMac\":\"aa:bb:cc:dd:ee:ff\","
                + "\"flashMb\":4,\"licensed\":true,\"licenseTier\":\"diy\",\"hidMode\":1,"
                + "\"hasKey\":true,\"unlockRssi\":-65,\"lockRssi\":-77,\"lockDelaySec\":8}";
        BleKeyProtocol.DeviceStatus status = BleKeyProtocol.parseStatus(raw);
        assertNotNull(status);
        assertEquals("esp32c3", status.chipType);
        assertEquals("AA:BB:CC:DD:EE:FF", status.chipMac);
        assertEquals(4, status.flashMb);
        assertTrue(status.hasLicenseField);
        assertTrue(status.licensed);
        assertEquals("diy", status.licenseTier);
        assertTrue(status.hasHidModeField);
        assertEquals(1, status.hidMode);

        JSONObject lic = new JSONObject(BleKeyProtocol.buildSetLicenseCommand("ab12cd34", "DIY"));
        assertEquals("set_license", lic.getString("cmd"));
        assertEquals("AB12CD34", lic.getString("sig"));
        assertEquals("diy", lic.getString("tier"));

        JSONObject cfg = new JSONObject(BleKeyProtocol.buildSetConfigCommand(
                new BleKeyProtocol.ProximitySettings(true, -65, -77, 8, 1)));
        assertEquals("set_config", cfg.getString("cmd"));
        assertEquals(1, cfg.getInt("hidMode"));
    }

    @Test
    public void extractFirstJsonLineSkipsAsyncLogLines() {
        StringBuilder buf = new StringBuilder();
        buf.append("[LOG] [12.3s] 手机蓝牙已连接\r\n");
        buf.append("{\"ok\":true,\"cmd\":\"set_key\",\"msg\":\"Key saved\"}\r\n");
        String line = BleKeyUsbClient.extractFirstJsonLine(buf);
        assertEquals("{\"ok\":true,\"cmd\":\"set_key\",\"msg\":\"Key saved\"}", line);
        BleKeyProtocol.CommandReply reply = BleKeyProtocol.parseCommandReply(line);
        assertNotNull(reply);
        assertTrue(reply.ok);
        assertFalse(reply.message.isEmpty());
    }
}

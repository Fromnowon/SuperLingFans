package com.zzh.superlingfans.blekey;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.zip.GZIPOutputStream;

public class WulingCloudKeyClientTest {

    @Test
    public void bangcleEncryptAndDecryptRoundTripWithCheckcode() throws Exception {
        String plain = "{\"vin\":\"LZW00000000000001\",\"userId\":\"13800138000\"}";
        String cipher = WulingCloudKeyClient.encryptBangcle(plain);
        assertTrue(cipher.startsWith("M"));

        String decrypted = WulingCloudKeyClient.decryptBangcle(cipher);
        JSONObject obj = new JSONObject(decrypted);
        assertEquals("LZW00000000000001", obj.getString("vin"));
        assertEquals(WulingCloudKeyClient.reorderedMd5(plain), obj.getString("checkcode"));
    }

    @Test
    public void decompressGzipRestoresBase64Payload() throws Exception {
        String original = "{\"data\":{\"carInfo\":{\"vin\":\"LZW00000000000001\"}}}";
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try (GZIPOutputStream gos = new GZIPOutputStream(baos)) {
            gos.write(original.getBytes(StandardCharsets.UTF_8));
        }
        String b64 = Base64.getEncoder().encodeToString(baos.toByteArray());
        assertTrue(b64.startsWith("H4sI"));
        assertEquals(original, WulingCloudKeyClient.decompressGzipIfPresent(b64));
    }

    @Test
    public void fetchVehicleBleKeyRunsThreeStagesAndEmitsDetailedProgress() throws Exception {
        String carStatusPlain = "{\"data\":{\"carInfo\":{\"vin\":\"LZW00000000000001\","
                + "\"bindCarUserMobile\":\"13800138000\",\"carName\":\"示例车\"}}}";
        String bleKeyPlain = "{\"data\":{\"bleMac\":\"112233445566\",\"keyId\":\"1223629\","
                + "\"masterKey\":\"00112233445566778899aabbccddeeff\","
                + "\"keyMasterRandom\":\"ffeeddccbbaa99887766554433221100\"}}";

        String carStatusResp = "{\"sd\":\"" + WulingCloudKeyClient.encryptBangcle(carStatusPlain) + "\"}";
        String bleKeyResp = "{\"sd\":\"" + WulingCloudKeyClient.encryptBangcle(bleKeyPlain) + "\"}";

        WulingCloudKeyClient client = new WulingCloudKeyClient((url, headers, body) -> {
            if (url.contains("/ucenter/login")) {
                return new WulingCloudKeyClient.HttpResponse(200,
                        "{\"result\":true,\"systemTimeMillis\":1765600000000,\"data\":{\"access_token\":\"dummy-token\"}}");
            }
            if (url.contains("queryDefaultCarStatus")) {
                assertEquals("dummy-token", headers.get("sgmwaccesstoken"));
                return new WulingCloudKeyClient.HttpResponse(200, carStatusResp);
            }
            if (url.contains("/ble/key/query")) {
                assertEquals("dummy-token", headers.get("sgmwaccesstoken"));
                return new WulingCloudKeyClient.HttpResponse(200, bleKeyResp);
            }
            throw new AssertionError("Unexpected URL: " + url);
        });

        List<String> steps = new ArrayList<>();
        WulingCloudKeyClient.FetchResult res = client.fetchVehicleBleKey(
                "13800138000", "dummy-pass", (step, total, msg) -> steps.add(step + ":" + msg));

        assertTrue(res.ok);
        assertNotNull(res.credentials);
        assertEquals("11:22:33:44:55:66", res.credentials.carMac);
        assertEquals("0012ABCD", res.credentials.bleKey);
        String setKeyJson = BleKeyProtocol.buildSetKeyCommand(res.credentials, 1765600000L);
        assertEquals("0012ABCD", new JSONObject(setKeyJson).getString("bleKey"));
        assertEquals("00112233445566778899AABBCCDDEEFF", res.credentials.masterKey);
        assertEquals("FFEEDDCCBBAA99887766554433221100", res.credentials.masterRandom);
        assertEquals("LZW00000000000001", res.credentials.vin);
        assertEquals("示例车", res.credentials.carName);
        assertEquals(4, steps.size());
        assertTrue(steps.get(0).contains("账号登录中"));
        assertTrue(steps.get(1).contains("账号已连接"));
        assertTrue(steps.get(2).contains("账号正在获取密钥"));
        assertTrue(steps.get(3).contains("账号获取密钥成功"));
    }

    @Test
    public void fetchVehicleBleKeyReportsLoginErrorCleanly() {
        WulingCloudKeyClient client = new WulingCloudKeyClient((url, headers, body) ->
                new WulingCloudKeyClient.HttpResponse(200,
                        "{\"result\":false,\"errorMessage\":\"用户名或密码错误\"}"));

        WulingCloudKeyClient.FetchResult res = client.fetchVehicleBleKey("13800138000", "wrong", null);
        assertFalse(res.ok);
        assertTrue(res.message.contains("用户名或密码错误"));
    }
}

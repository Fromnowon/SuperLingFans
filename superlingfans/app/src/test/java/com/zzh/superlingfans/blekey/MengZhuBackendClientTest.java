package com.zzh.superlingfans.blekey;

import org.junit.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

public class MengZhuBackendClientTest {

    @Test
    public void parsePublicConfigJson_readsCustomCarGuideQrAndLatestFirmwares() throws Exception {
        String json = "{"
                + "\"ok\":true,"
                + "\"updatedAt\":\"2026-12-26T13:30:00Z\","
                + "\"config\":{"
                + "  \"announcement\":{\"enabled\":true,\"title\":\"升级提醒\",\"content\":\"v0.4.1 已发布\"},"
                + "  \"support\":{\"wechatId\":\"mz_kf\",\"supportNote\":\"换板联系客服\"},"
                + "  \"purchase\":{"
                + "    \"priceText\":\"¥19.9\","
                + "    \"productTitle\":\"五菱盟主固件激活码\","
                + "    \"productSubtitle\":\"一码一板\","
                + "    \"xianyuCommand\":\"【闲鱼口令】\","
                + "    \"xianyuMiniProgramQrUrl\":\"/api/v1/assets/qr_test.png\""
                + "  },"
                + "  \"carGuide\":{"
                + "    \"title\":\"自定义标题\","
                + "    \"subtitle\":\"自定义副标题\","
                + "    \"designIdea\":\"自定义设计思路\","
                + "    \"comparison\":\"自定义无ESP32对比\","
                + "    \"usageSteps\":\"自定义四步教程\","
                + "    \"qrTitle\":\"扫码购码\","
                + "    \"qrCaption\":\"后台可随时更新\""
                + "  },"
                + "  \"recommendedHardware\":["
                + "    {\"name\":\"ESP32-C3\",\"tag\":\"性价比\",\"priceHint\":\"¥12\",\"note\":\"4MB\"}"
                + "  ]"
                + "},"
                + "\"latestFirmware\":{"
                + "  \"esp32c3\":{"
                + "    \"merged\":{\"version\":\"v0.4.1-c3\",\"sha256\":\"aaa\",\"fileSize\":1100000,\"changelog\":\"首版\"},"
                + "    \"app\":{\"version\":\"v0.4.1-c3\",\"sha256\":\"bbb\",\"fileSize\":900000,\"changelog\":\"节能优化\"}"
                + "  },"
                + "  \"esp32s3\":{"
                + "    \"merged\":{\"version\":\"v0.4.1-s3\",\"sha256\":\"ccc\",\"fileSize\":1050000,\"changelog\":\"通用4M\"}"
                + "  }"
                + "}"
                + "}";

        MengZhuBackendClient.PublicConfig cfg = MengZhuBackendClient.parsePublicConfigJson(
                json, "https://key.22182214.xyz", true);

        assertTrue(cfg.fromServer);
        assertEquals("2026-12-26T13:30:00Z", cfg.updatedAt);
        assertTrue(cfg.announcementEnabled);
        assertEquals("升级提醒", cfg.announcementTitle);
        assertEquals("mz_kf", cfg.wechatId);
        assertEquals("https://key.22182214.xyz/api/v1/assets/qr_test.png", cfg.xianyuQrUrl);
        assertEquals("自定义标题", cfg.carGuide.title);
        assertEquals("自定义设计思路", cfg.carGuide.designIdea);
        assertEquals("自定义无ESP32对比", cfg.carGuide.comparison);
        assertEquals("自定义四步教程", cfg.carGuide.usageSteps);
        assertEquals("扫码购码", cfg.carGuide.qrTitle);
        assertEquals(1, cfg.recommendedHardware.size());
        assertEquals("ESP32-C3", cfg.recommendedHardware.get(0).name);

        assertNotNull(cfg.latestForChip("ESP32-C3", "app"));
        assertEquals("v0.4.1-c3", cfg.latestForChip("ESP32-C3", "app").version);
        assertNotNull(cfg.latestForChip("ESP32-S3", "merged"));
        assertEquals("v0.4.1-s3", cfg.latestForChip("ESP32-S3", "merged").version);
    }

    @Test
    public void parsePublicConfigJson_fallsBackToBuiltinCarGuideWhenOmitted() throws Exception {
        String minimal = "{\"ok\":true,\"config\":{\"purchase\":{\"priceText\":\"¥29.9\"}}}";
        MengZhuBackendClient.PublicConfig cfg = MengZhuBackendClient.parsePublicConfigJson(
                minimal, "https://key.22182214.xyz", false);

        assertFalse(cfg.fromServer);
        assertEquals("¥29.9", cfg.priceText);
        assertEquals(MengZhuBackendClient.DEFAULT_GUIDE_DESIGN, cfg.carGuide.designIdea);
        assertEquals(MengZhuBackendClient.DEFAULT_GUIDE_COMPARISON, cfg.carGuide.comparison);
        assertEquals(MengZhuBackendClient.DEFAULT_GUIDE_USAGE, cfg.carGuide.usageSteps);
    }

    @Test
    public void decryptFirmwareBundle_verifiesAesGcmAndSha256() throws Exception {
        byte[] plain = "ESP32_FIRMWARE_BINARY_PAYLOAD_SAMPLE_V041".getBytes(StandardCharsets.UTF_8);
        String expectedSha = MengZhuBackendClient.sha256Hex(plain);
        byte[] key = new byte[16];
        byte[] iv = new byte[12];
        for (int i = 0; i < key.length; i++) key[i] = (byte) (i + 1);
        for (int i = 0; i < iv.length; i++) iv[i] = (byte) (0xA0 + i);

        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(key, "AES"), new GCMParameterSpec(128, iv));
        byte[] encrypted = cipher.doFinal(plain);

        MengZhuBackendClient.DecryptedFirmwareBundle bundle = MengZhuBackendClient.decryptFirmwareBundle(
                encrypted,
                MengZhuBackendClient.bytesToHex(key),
                MengZhuBackendClient.bytesToHex(iv),
                expectedSha,
                "v0.4.1-s3",
                "esp32s3",
                "app",
                "0x10000",
                "diy",
                "ABCD1234");

        assertArrayEquals(plain, bundle.plainBytes);
        assertEquals(0x10000, bundle.flashOffset);
        assertEquals("v0.4.1-s3", bundle.version);
        assertEquals("ABCD1234", bundle.licenseSig);

        // Tampered expected sha256 must fail
        try {
            MengZhuBackendClient.decryptFirmwareBundle(
                    encrypted,
                    MengZhuBackendClient.bytesToHex(key),
                    MengZhuBackendClient.bytesToHex(iv),
                    "0000000000000000000000000000000000000000000000000000000000000000",
                    "v0.4.1-s3",
                    "esp32s3",
                    "app",
                    "0x10000",
                    "diy",
                    "ABCD1234");
            fail("Expected IOException on SHA-256 mismatch");
        } catch (IOException expected) {
            assertTrue(expected.getMessage().contains("SHA-256"));
        }
    }

    @Test
    public void chipNormalization_handlesC3AndS3() {
        assertEquals("esp32c3", MengZhuBackendClient.normalizeApiChipType("ESP32-C3"));
        assertEquals("esp32s3", MengZhuBackendClient.normalizeApiChipType("esp32_s3"));
        assertNull(MengZhuBackendClient.normalizeApiChipType("ESP8266"));
        assertEquals("ESP32-C3", MengZhuBackendClient.formatChipDisplay("c3"));
        assertEquals("ESP32-S3", MengZhuBackendClient.formatChipDisplay("esp32s3"));
    }
}

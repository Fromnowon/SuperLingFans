package com.zzh.superlingfans.blekey;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;

import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * 五菱盟主（Wuling Mengzhu）后台 HTTPS 客户端（零第三方依赖，纯原生 HttpURLConnection）。
 *
 * <p>负责：
 * 1. 拉取公开配置（车机端说明文案 carGuide、闲鱼购买固件激活码二维码 URL、价格/口令、最新 C3/S3 固件摘要）并本地缓存离线兜底；
 * 2. 下载并本地缓存闲鱼购买二维码图片；
 * 3. 激活码 + 硬件 MAC 绑定校验（/api/v1/license/verify）；
 * 4. 拉取一次性 AES-128-GCM 加密固件流并在内存中解密与 SHA-256 校验（/api/v1/firmware/stream，绝不落盘明文 .bin）；
 * 5. 上报刷机结果（/api/v1/firmware/report）。</p>
 */
public final class MengZhuBackendClient {
    public static final String DEFAULT_BASE_URL = "https://key.22182214.xyz";
    private static final int CONNECT_TIMEOUT_MS = 12_000;
    private static final int READ_TIMEOUT_MS = 45_000;
    private static final int MAX_IMAGE_BYTES = 5 * 1024 * 1024;
    private static final String PREFS_NAME = "slf_blekey_mengzhu";
    private static final String KEY_CONFIG_JSON = "cached_config_json";
    private static final String KEY_QR_URL = "cached_qr_url";
    private static final String KEY_LICENSE_CODE = "license_code";
    private static final String KEY_LICENSE_MAC = "license_mac";
    private static final String KEY_LICENSE_CHIP = "license_chip";
    private static final String KEY_LICENSE_TIER = "license_tier";
    private static final String KEY_LICENSE_SIG = "license_sig";
    private static final String QR_CACHE_FILE = "blekey_xianyu_qr.img";

    public static final String DEFAULT_GUIDE_TITLE = "菱粉蓝牙钥匙 · 硬件无感解锁方案";
    public static final String DEFAULT_GUIDE_SUBTITLE =
            "用户自购 ESP32-C3 / ESP32-S3 与降压线，配合五菱盟主固件激活码实现离线无感控车";
    public static final String DEFAULT_GUIDE_DESIGN =
            "由车内供电的 ESP32-C3 / ESP32-S3 作为独立蓝牙钥匙中继：一方面通过标准 BLE HID 与车主手机自动回连"
                    + "并持续监测近场 RSSI 信号，另一方面通过官方加密握手直连原车 T-Box；"
                    + "手机靠近即自动开锁，离车信号衰减或断开倒计时后自动闭锁，并于 1 秒后主动断开 T-Box 助车辆进入休眠省电。";
    public static final String DEFAULT_GUIDE_COMPARISON =
            "1. 无需手机后台保活：iOS / 安卓系统级蓝牙 HID 息屏自动回连，不依赖 App 常驻后台；\n"
                    + "2. 纯离线直连 T-Box：地库、地坪等弱网/断网环境照常秒开秒锁，零云端延迟；\n"
                    + "3. 覆盖全平台与防抖闭锁：同时支持安卓与苹果手机，内置靠近抗抖、离车倒计时与补锁兜底；\n"
                    + "4. 开源透明不锁板：不熔断芯片 eFuse，支持车机端或「五菱盟主」手机 App 双向在线刷机与无损升级。";
    public static final String DEFAULT_GUIDE_USAGE =
            "1. 自购硬件：自行购买 ESP32-C3 或 ESP32-S3（4MB 及以上 Flash）开发板，以及带低压断电保护的 OBD 12V 转 5V 降压线；\n"
                    + "2. 购买激活码：手机扫描下方二维码前往闲鱼购买五菱盟主固件激活码（一码一板永久离线授权）；\n"
                    + "3. 在线刷入固件：将开发板接入车机数据 USB 口（也可用手机端「五菱盟主」App 刷入，双向任选），切换至「刷机与控车调试」页输入激活码一键刷入；\n"
                    + "4. 写入密钥与调试：在车机端登录五菱账号一键写入本车密钥、调节感应距离并绑定手机蓝牙，完成后改接带低压保护的降压线即可无感使用。";
    public static final String DEFAULT_QR_TITLE = "手机扫码前往闲鱼购买固件激活码";
    public static final String DEFAULT_QR_CAPTION =
            "二维码、说明文案与最新固件版本均与五菱盟主网页后台实时联动；已购激活码请切换到「刷机与控车调试」页一键刷入。";

    private final String baseUrl;
    private final SecureRandom random = new SecureRandom();

    public MengZhuBackendClient() {
        this(DEFAULT_BASE_URL);
    }

    public MengZhuBackendClient(@NonNull String baseUrl) {
        String trimmed = baseUrl.trim();
        while (trimmed.endsWith("/")) {
            trimmed = trimmed.substring(0, trimmed.length() - 1);
        }
        this.baseUrl = trimmed.isEmpty() ? DEFAULT_BASE_URL : trimmed;
    }

    @NonNull
    public String getBaseUrl() {
        return baseUrl;
    }

    public static final class CarGuideConfig {
        @NonNull public final String title;
        @NonNull public final String subtitle;
        @NonNull public final String designIdea;
        @NonNull public final String comparison;
        @NonNull public final String usageSteps;
        @NonNull public final String qrTitle;
        @NonNull public final String qrCaption;

        public CarGuideConfig(@NonNull String title,
                              @NonNull String subtitle,
                              @NonNull String designIdea,
                              @NonNull String comparison,
                              @NonNull String usageSteps,
                              @NonNull String qrTitle,
                              @NonNull String qrCaption) {
            this.title = title;
            this.subtitle = subtitle;
            this.designIdea = designIdea;
            this.comparison = comparison;
            this.usageSteps = usageSteps;
            this.qrTitle = qrTitle;
            this.qrCaption = qrCaption;
        }

        @NonNull
        public static CarGuideConfig defaults() {
            return new CarGuideConfig(
                    DEFAULT_GUIDE_TITLE,
                    DEFAULT_GUIDE_SUBTITLE,
                    DEFAULT_GUIDE_DESIGN,
                    DEFAULT_GUIDE_COMPARISON,
                    DEFAULT_GUIDE_USAGE,
                    DEFAULT_QR_TITLE,
                    DEFAULT_QR_CAPTION);
        }
    }

    public static final class FirmwareMeta {
        @NonNull public final String version;
        @NonNull public final String sha256;
        public final long fileSize;
        @NonNull public final String changelog;

        public FirmwareMeta(@NonNull String version,
                            @NonNull String sha256,
                            long fileSize,
                            @NonNull String changelog) {
            this.version = version;
            this.sha256 = sha256;
            this.fileSize = fileSize;
            this.changelog = changelog;
        }
    }

    public static final class HardwareItem {
        @NonNull public final String name;
        @NonNull public final String tag;
        @NonNull public final String priceHint;
        @NonNull public final String note;

        public HardwareItem(@NonNull String name,
                            @NonNull String tag,
                            @NonNull String priceHint,
                            @NonNull String note) {
            this.name = name;
            this.tag = tag;
            this.priceHint = priceHint;
            this.note = note;
        }
    }

    public static final class PublicConfig {
        @NonNull public final String updatedAt;
        public final boolean announcementEnabled;
        @NonNull public final String announcementTitle;
        @NonNull public final String announcementContent;
        @NonNull public final String wechatId;
        @NonNull public final String supportNote;
        @NonNull public final String priceText;
        @NonNull public final String productTitle;
        @NonNull public final String productSubtitle;
        @NonNull public final List<String> highlights;
        @NonNull public final String xianyuCommand;
        @NonNull public final String xianyuQrUrl;
        @NonNull public final CarGuideConfig carGuide;
        @NonNull public final List<HardwareItem> recommendedHardware;
        @Nullable public final FirmwareMeta latestC3Merged;
        @Nullable public final FirmwareMeta latestC3App;
        @Nullable public final FirmwareMeta latestS3Merged;
        @Nullable public final FirmwareMeta latestS3App;
        public final boolean fromServer;

        public PublicConfig(@NonNull String updatedAt,
                            boolean announcementEnabled,
                            @NonNull String announcementTitle,
                            @NonNull String announcementContent,
                            @NonNull String wechatId,
                            @NonNull String supportNote,
                            @NonNull String priceText,
                            @NonNull String productTitle,
                            @NonNull String productSubtitle,
                            @NonNull List<String> highlights,
                            @NonNull String xianyuCommand,
                            @NonNull String xianyuQrUrl,
                            @NonNull CarGuideConfig carGuide,
                            @NonNull List<HardwareItem> recommendedHardware,
                            @Nullable FirmwareMeta latestC3Merged,
                            @Nullable FirmwareMeta latestC3App,
                            @Nullable FirmwareMeta latestS3Merged,
                            @Nullable FirmwareMeta latestS3App,
                            boolean fromServer) {
            this.updatedAt = updatedAt;
            this.announcementEnabled = announcementEnabled;
            this.announcementTitle = announcementTitle;
            this.announcementContent = announcementContent;
            this.wechatId = wechatId;
            this.supportNote = supportNote;
            this.priceText = priceText;
            this.productTitle = productTitle;
            this.productSubtitle = productSubtitle;
            this.highlights = highlights;
            this.xianyuCommand = xianyuCommand;
            this.xianyuQrUrl = xianyuQrUrl;
            this.carGuide = carGuide;
            this.recommendedHardware = recommendedHardware;
            this.latestC3Merged = latestC3Merged;
            this.latestC3App = latestC3App;
            this.latestS3Merged = latestS3Merged;
            this.latestS3App = latestS3App;
            this.fromServer = fromServer;
        }

        @NonNull
        public static PublicConfig offlineDefaults() {
            return new PublicConfig(
                    "",
                    false,
                    "",
                    "",
                    "",
                    "硬件损坏需换板解绑或遇到使用问题，请联系微信客服并提供激活码与硬件序列号。",
                    "¥19.9",
                    "五菱盟主 ESP32 蓝牙钥匙固件激活码",
                    "一码一板永久离线授权 · 不锁开发板 eFuse · 支持 ESP32-C3 / ESP32-S3",
                    Collections.emptyList(),
                    "",
                    "",
                    CarGuideConfig.defaults(),
                    Collections.emptyList(),
                    null,
                    null,
                    null,
                    null,
                    false);
        }

        @Nullable
        public FirmwareMeta latestForChip(@NonNull String chipType, @NonNull String mode) {
            String norm = normalizeApiChipType(chipType);
            boolean appMode = "app".equalsIgnoreCase(mode);
            if ("esp32c3".equals(norm)) {
                return appMode ? (latestC3App != null ? latestC3App : latestC3Merged) : latestC3Merged;
            }
            if ("esp32s3".equals(norm)) {
                return appMode ? (latestS3App != null ? latestS3App : latestS3Merged) : latestS3Merged;
            }
            return null;
        }
    }

    public static final class LicenseVerifyResult {
        @NonNull public final String code;
        @NonNull public final String tier;
        @NonNull public final String chipMac;
        @NonNull public final String chipType;
        public final boolean firstBind;
        public final int flashCount;
        @NonNull public final String recommendedMode;
        @NonNull public final String licenseSig;

        public LicenseVerifyResult(@NonNull String code,
                                   @NonNull String tier,
                                   @NonNull String chipMac,
                                   @NonNull String chipType,
                                   boolean firstBind,
                                   int flashCount,
                                   @NonNull String recommendedMode,
                                   @NonNull String licenseSig) {
            this.code = code;
            this.tier = tier;
            this.chipMac = chipMac;
            this.chipType = chipType;
            this.firstBind = firstBind;
            this.flashCount = flashCount;
            this.recommendedMode = recommendedMode;
            this.licenseSig = licenseSig;
        }
    }

    public static final class DecryptedFirmwareBundle {
        @NonNull public final byte[] plainBytes;
        @NonNull public final String version;
        @NonNull public final String chipType;
        @NonNull public final String mode;
        public final int flashOffset;
        @NonNull public final String plainSha256;
        @NonNull public final String licenseTier;
        @NonNull public final String licenseSig;

        public DecryptedFirmwareBundle(@NonNull byte[] plainBytes,
                                       @NonNull String version,
                                       @NonNull String chipType,
                                       @NonNull String mode,
                                       int flashOffset,
                                       @NonNull String plainSha256,
                                       @NonNull String licenseTier,
                                       @NonNull String licenseSig) {
            this.plainBytes = plainBytes;
            this.version = version;
            this.chipType = chipType;
            this.mode = mode;
            this.flashOffset = flashOffset;
            this.plainSha256 = plainSha256;
            this.licenseTier = licenseTier;
            this.licenseSig = licenseSig;
        }
    }

    public static final class CachedLicense {
        @NonNull public final String code;
        @NonNull public final String chipMac;
        @NonNull public final String chipType;
        @NonNull public final String tier;
        @NonNull public final String licenseSig;

        public CachedLicense(@NonNull String code,
                             @NonNull String chipMac,
                             @NonNull String chipType,
                             @NonNull String tier,
                             @NonNull String licenseSig) {
            this.code = code;
            this.chipMac = chipMac;
            this.chipType = chipType;
            this.tier = tier;
            this.licenseSig = licenseSig;
        }

        public boolean hasLicenseSig() {
            return !code.isEmpty() && !licenseSig.isEmpty();
        }
    }

    // ==================== 公开配置与二维码图片 ====================

    @NonNull
    public PublicConfig fetchPublicConfig(@Nullable Context context) throws IOException {
        HttpReply reply = doRequest("GET", baseUrl + "/api/v1/config", null);
        String body = new String(reply.body, StandardCharsets.UTF_8);
        if (reply.code < 200 || reply.code >= 300) {
            throw new IOException(extractError(body, "获取五菱盟主配置失败 (" + reply.code + ")"));
        }
        PublicConfig parsed = parsePublicConfigJson(body, baseUrl, true);
        if (context != null) {
            prefs(context).edit().putString(KEY_CONFIG_JSON, body).apply();
        }
        return parsed;
    }

    @NonNull
    public PublicConfig loadCachedOrDefaultConfig(@NonNull Context context) {
        String raw = prefs(context).getString(KEY_CONFIG_JSON, "");
        if (raw != null && !raw.trim().isEmpty()) {
            try {
                return parsePublicConfigJson(raw, baseUrl, false);
            } catch (Exception ignored) {
            }
        }
        return PublicConfig.offlineDefaults();
    }

    /** 拉取二维码图片字节并缓存到本地 cache 目录（断网时自动读取本地缓存）。 */
    @Nullable
    public byte[] fetchAndCacheQrImage(@NonNull Context context, @NonNull String imageUrl) throws IOException {
        String resolved = resolveUrl(baseUrl, imageUrl);
        if (resolved.isEmpty()) return null;
        HttpReply reply = doRequest("GET", resolved, null);
        if (reply.code < 200 || reply.code >= 300) {
            throw new IOException("下载二维码图片失败 (" + reply.code + ")");
        }
        if (reply.body.length == 0 || reply.body.length > MAX_IMAGE_BYTES) {
            throw new IOException("二维码图片大小异常");
        }
        File cacheFile = new File(context.getCacheDir(), QR_CACHE_FILE);
        try (FileOutputStream fos = new FileOutputStream(cacheFile)) {
            fos.write(reply.body);
        }
        prefs(context).edit().putString(KEY_QR_URL, resolved).apply();
        return reply.body;
    }

    @Nullable
    public byte[] loadCachedQrImage(@NonNull Context context) {
        File cacheFile = new File(context.getCacheDir(), QR_CACHE_FILE);
        if (!cacheFile.isFile() || cacheFile.length() <= 0 || cacheFile.length() > MAX_IMAGE_BYTES) {
            return null;
        }
        try (FileInputStream fis = new FileInputStream(cacheFile)) {
            return readAllBytes(fis, MAX_IMAGE_BYTES);
        } catch (IOException ignored) {
            return null;
        }
    }

    // ==================== 激活码验证、加密固件流与上报 ====================

    @NonNull
    public LicenseVerifyResult verifyLicense(@NonNull String code,
                                             @NonNull String chipMac,
                                             @NonNull String chipType) throws IOException {
        String payload;
        try {
            JSONObject req = new JSONObject();
            req.put("code", code.trim().toUpperCase(Locale.US));
            req.put("chipMac", chipMac.trim().toUpperCase(Locale.US));
            req.put("chipType", chipType.trim());
            payload = req.toString();
        } catch (JSONException e) {
            throw new IOException("构造验证请求失败", e);
        }

        HttpReply reply = doRequest("POST", baseUrl + "/api/v1/license/verify", payload);
        String body = new String(reply.body, StandardCharsets.UTF_8);
        if (reply.code < 200 || reply.code >= 300) {
            throw new IOException(extractError(body, "激活码验证失败 (" + reply.code + ")"));
        }
        try {
            JSONObject obj = new JSONObject(body);
            return new LicenseVerifyResult(
                    obj.optString("code", code.trim().toUpperCase(Locale.US)),
                    obj.optString("tier", "diy"),
                    obj.optString("chipMac", chipMac),
                    obj.optString("chipType", chipType),
                    obj.optBoolean("firstBind", false),
                    obj.optInt("flashCount", 0),
                    obj.optString("recommendedMode", "merged"),
                    obj.optString("licenseSig", ""));
        } catch (JSONException e) {
            throw new IOException("解析激活响应失败", e);
        }
    }

    @NonNull
    public DecryptedFirmwareBundle downloadEncryptedFirmware(@NonNull String code,
                                                             @NonNull String chipMac,
                                                             @NonNull String chipType,
                                                             @NonNull String mode) throws IOException {
        byte[] nonce = new byte[16];
        random.nextBytes(nonce);
        String payload;
        try {
            JSONObject req = new JSONObject();
            req.put("code", code.trim().toUpperCase(Locale.US));
            req.put("chipMac", chipMac.trim().toUpperCase(Locale.US));
            req.put("chipType", chipType.trim());
            req.put("mode", mode);
            req.put("clientNonce", bytesToHex(nonce));
            payload = req.toString();
        } catch (JSONException e) {
            throw new IOException("构造固件请求失败", e);
        }

        HttpReply reply = doRequest("POST", baseUrl + "/api/v1/firmware/stream", payload);
        if (reply.code < 200 || reply.code >= 300) {
            String errBody = new String(reply.body, StandardCharsets.UTF_8);
            throw new IOException(extractError(errBody, "拉取加密固件流失败 (" + reply.code + ")"));
        }
        if (reply.body.length == 0) {
            throw new IOException("服务端返回的固件流为空");
        }
        return decryptFirmwareBundle(
                reply.body,
                reply.header("X-FW-Enc-Key"),
                reply.header("X-FW-Enc-IV"),
                reply.header("X-FW-Plain-SHA256"),
                reply.header("X-FW-Version"),
                reply.header("X-FW-Chip-Type"),
                reply.header("X-FW-Mode").isEmpty() ? mode : reply.header("X-FW-Mode"),
                reply.header("X-FW-Flash-Offset"),
                reply.header("X-License-Tier"),
                reply.header("X-License-Sig"));
    }

    public void reportFlashResult(@NonNull String code,
                                  @NonNull String chipMac,
                                  @NonNull String chipType,
                                  @NonNull String fwVersion,
                                  @NonNull String mode,
                                  boolean success,
                                  @NonNull String errorMsg) {
        try {
            JSONObject req = new JSONObject();
            req.put("code", code.trim());
            req.put("chipMac", chipMac.trim());
            req.put("chipType", chipType.trim());
            req.put("fwVersion", fwVersion.trim());
            req.put("mode", mode.trim());
            req.put("success", success);
            req.put("errorMsg", errorMsg.length() > 400 ? errorMsg.substring(0, 400) : errorMsg);
            doRequest("POST", baseUrl + "/api/v1/firmware/report", req.toString());
        } catch (Exception ignored) {
        }
    }

    // ==================== 本地激活缓存 ====================

    @NonNull
    public static CachedLicense loadCachedLicense(@NonNull Context context) {
        SharedPreferences sp = prefs(context);
        return new CachedLicense(
                nonNull(sp.getString(KEY_LICENSE_CODE, "")),
                nonNull(sp.getString(KEY_LICENSE_MAC, "")),
                nonNull(sp.getString(KEY_LICENSE_CHIP, "")),
                nonNull(sp.getString(KEY_LICENSE_TIER, "diy")),
                nonNull(sp.getString(KEY_LICENSE_SIG, "")));
    }

    public static void saveCachedLicense(@NonNull Context context, @NonNull CachedLicense lic) {
        prefs(context).edit()
                .putString(KEY_LICENSE_CODE, lic.code)
                .putString(KEY_LICENSE_MAC, lic.chipMac)
                .putString(KEY_LICENSE_CHIP, lic.chipType)
                .putString(KEY_LICENSE_TIER, lic.tier)
                .putString(KEY_LICENSE_SIG, lic.licenseSig)
                .apply();
    }

    public static void clearCachedLicense(@NonNull Context context) {
        prefs(context).edit()
                .remove(KEY_LICENSE_CODE)
                .remove(KEY_LICENSE_MAC)
                .remove(KEY_LICENSE_CHIP)
                .remove(KEY_LICENSE_TIER)
                .remove(KEY_LICENSE_SIG)
                .apply();
    }

    // ==================== 纯解析与加解密工具（供单元测试直接覆盖） ====================

    @NonNull
    public static PublicConfig parsePublicConfigJson(@NonNull String rawJson,
                                                     @NonNull String baseUrl,
                                                     boolean fromServer) throws IOException {
        try {
            JSONObject root = new JSONObject(rawJson);
            JSONObject cfg = root.optJSONObject("config");
            if (cfg == null) cfg = new JSONObject();

            JSONObject ann = cfg.optJSONObject("announcement");
            JSONObject sup = cfg.optJSONObject("support");
            JSONObject pur = cfg.optJSONObject("purchase");
            JSONObject guideObj = cfg.optJSONObject("carGuide");

            List<String> highlights = new ArrayList<>();
            if (pur != null) {
                JSONArray hArr = pur.optJSONArray("highlights");
                if (hArr != null) {
                    for (int i = 0; i < hArr.length(); i++) {
                        String s = hArr.optString(i, "").trim();
                        if (!s.isEmpty()) highlights.add(s);
                    }
                }
            }

            List<HardwareItem> hwItems = new ArrayList<>();
            JSONArray hwArr = cfg.optJSONArray("recommendedHardware");
            if (hwArr != null) {
                for (int i = 0; i < hwArr.length(); i++) {
                    JSONObject o = hwArr.optJSONObject(i);
                    if (o == null) continue;
                    String name = o.optString("name", "").trim();
                    if (name.isEmpty()) continue;
                    hwItems.add(new HardwareItem(
                            name,
                            o.optString("tag", "").trim(),
                            o.optString("priceHint", "").trim(),
                            o.optString("note", "").trim()));
                }
            }

            CarGuideConfig guide = new CarGuideConfig(
                    nonEmptyOr(guideObj != null ? guideObj.optString("title", "") : "", DEFAULT_GUIDE_TITLE),
                    nonEmptyOr(guideObj != null ? guideObj.optString("subtitle", "") : "", DEFAULT_GUIDE_SUBTITLE),
                    nonEmptyOr(guideObj != null ? guideObj.optString("designIdea", "") : "", DEFAULT_GUIDE_DESIGN),
                    nonEmptyOr(guideObj != null ? guideObj.optString("comparison", "") : "", DEFAULT_GUIDE_COMPARISON),
                    nonEmptyOr(guideObj != null ? guideObj.optString("usageSteps", "") : "", DEFAULT_GUIDE_USAGE),
                    nonEmptyOr(guideObj != null ? guideObj.optString("qrTitle", "") : "", DEFAULT_QR_TITLE),
                    nonEmptyOr(guideObj != null ? guideObj.optString("qrCaption", "") : "", DEFAULT_QR_CAPTION));

            JSONObject fwRoot = root.optJSONObject("latestFirmware");
            JSONObject c3 = fwRoot != null ? fwRoot.optJSONObject("esp32c3") : null;
            JSONObject s3 = fwRoot != null ? fwRoot.optJSONObject("esp32s3") : null;

            String qrRaw = pur != null ? pur.optString("xianyuMiniProgramQrUrl", "").trim() : "";

            return new PublicConfig(
                    root.optString("updatedAt", ""),
                    ann != null && ann.optBoolean("enabled", false),
                    ann != null ? ann.optString("title", "").trim() : "",
                    ann != null ? ann.optString("content", "").trim() : "",
                    sup != null ? sup.optString("wechatId", "").trim() : "",
                    nonEmptyOr(sup != null ? sup.optString("supportNote", "") : "",
                            "硬件损坏需换板解绑或遇到使用问题，请联系微信客服并提供激活码与硬件序列号。"),
                    nonEmptyOr(pur != null ? pur.optString("priceText", "") : "", "¥19.9"),
                    nonEmptyOr(pur != null ? pur.optString("productTitle", "") : "", "五菱盟主 ESP32 蓝牙钥匙固件激活码"),
                    nonEmptyOr(pur != null ? pur.optString("productSubtitle", "") : "",
                            "一码一板永久离线授权 · 不锁开发板 eFuse · 支持 ESP32-C3 / ESP32-S3"),
                    highlights,
                    pur != null ? pur.optString("xianyuCommand", "").trim() : "",
                    resolveUrl(baseUrl, qrRaw),
                    guide,
                    hwItems,
                    parseFwMeta(c3 != null ? c3.optJSONObject("merged") : null),
                    parseFwMeta(c3 != null ? c3.optJSONObject("app") : null),
                    parseFwMeta(s3 != null ? s3.optJSONObject("merged") : null),
                    parseFwMeta(s3 != null ? s3.optJSONObject("app") : null),
                    fromServer);
        } catch (JSONException e) {
            throw new IOException("解析五菱盟主配置 JSON 失败", e);
        }
    }

    @NonNull
    public static DecryptedFirmwareBundle decryptFirmwareBundle(@NonNull byte[] cipherBytes,
                                                                @NonNull String keyHex,
                                                                @NonNull String ivHex,
                                                                @NonNull String expectedSha256,
                                                                @NonNull String version,
                                                                @NonNull String chipType,
                                                                @NonNull String mode,
                                                                @NonNull String offsetStr,
                                                                @NonNull String licenseTier,
                                                                @NonNull String licenseSig) throws IOException {
        try {
            byte[] key = hexToBytes(keyHex);
            byte[] iv = hexToBytes(ivHex);
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE, new SecretKeySpec(key, "AES"), new GCMParameterSpec(128, iv));
            byte[] plain = cipher.doFinal(cipherBytes);

            String actualSha = sha256Hex(plain);
            String expected = expectedSha256.trim().toLowerCase(Locale.US);
            if (!expected.isEmpty() && !expected.equals(actualSha)) {
                throw new IOException("固件 SHA-256 校验不一致，请重试");
            }
            int offset;
            String trimmedOff = offsetStr.trim();
            if (trimmedOff.isEmpty()) {
                offset = "app".equalsIgnoreCase(mode) ? 0x10000 : 0x0;
            } else {
                offset = Integer.decode(trimmedOff);
            }
            return new DecryptedFirmwareBundle(
                    plain,
                    version.trim(),
                    chipType.trim(),
                    mode.trim(),
                    offset,
                    actualSha,
                    licenseTier.trim().isEmpty() ? "diy" : licenseTier.trim(),
                    licenseSig.trim());
        } catch (IOException e) {
            throw e;
        } catch (Exception e) {
            throw new IOException("固件流 AES-GCM 解密失败：" + e.getMessage(), e);
        }
    }

    @Nullable
    public static String normalizeApiChipType(@Nullable String raw) {
        if (raw == null) return null;
        String lower = raw.trim().toLowerCase(Locale.US).replace("-", "").replace("_", "");
        if ("esp32c3".equals(lower) || "c3".equals(lower)) return "esp32c3";
        if ("esp32s3".equals(lower) || "s3".equals(lower)) return "esp32s3";
        return null;
    }

    @NonNull
    public static String formatChipDisplay(@Nullable String raw) {
        String norm = normalizeApiChipType(raw);
        if ("esp32c3".equals(norm)) return "ESP32-C3";
        if ("esp32s3".equals(norm)) return "ESP32-S3";
        return raw == null ? "未知芯片" : raw.trim();
    }

    @NonNull
    public static String resolveUrl(@NonNull String baseUrl, @Nullable String pathOrUrl) {
        if (pathOrUrl == null) return "";
        String t = pathOrUrl.trim();
        if (t.isEmpty()) return "";
        if (t.startsWith("https://") || t.startsWith("http://")) return t;
        if (t.startsWith("/")) return baseUrl + t;
        return baseUrl + "/" + t;
    }

    @NonNull
    public static String sha256Hex(@NonNull byte[] data) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            return bytesToHex(md.digest(data));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    public static byte[] hexToBytes(@NonNull String hex) {
        String clean = hex.trim();
        if (clean.length() == 0 || clean.length() % 2 != 0) {
            throw new IllegalArgumentException("Invalid hex length");
        }
        byte[] out = new byte[clean.length() / 2];
        for (int i = 0; i < out.length; i++) {
            out[i] = (byte) Integer.parseInt(clean.substring(i * 2, i * 2 + 2), 16);
        }
        return out;
    }

    @NonNull
    public static String bytesToHex(@NonNull byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) {
            sb.append(String.format(Locale.US, "%02x", b & 0xFF));
        }
        return sb.toString();
    }

    @Nullable
    private static FirmwareMeta parseFwMeta(@Nullable JSONObject obj) {
        if (obj == null) return null;
        String ver = obj.optString("version", "").trim();
        if (ver.isEmpty()) return null;
        return new FirmwareMeta(
                ver,
                obj.optString("sha256", "").trim(),
                obj.optLong("fileSize", 0L),
                obj.optString("changelog", "").trim());
    }

    private static SharedPreferences prefs(@NonNull Context context) {
        return context.getApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    }

    private static String nonEmptyOr(@Nullable String value, @NonNull String fallback) {
        if (value == null) return fallback;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? fallback : trimmed;
    }

    private static String nonNull(@Nullable String value) {
        return value == null ? "" : value;
    }

    private static String extractError(@NonNull String body, @NonNull String fallback) {
        try {
            String detail = new JSONObject(body).optString("detail", "").trim();
            return detail.isEmpty() ? fallback : detail;
        } catch (Exception ignored) {
            return fallback;
        }
    }

    private static final class HttpReply {
        final int code;
        @NonNull final byte[] body;
        @NonNull final HttpURLConnection conn;

        HttpReply(int code, @NonNull byte[] body, @NonNull HttpURLConnection conn) {
            this.code = code;
            this.body = body;
            this.conn = conn;
        }

        @NonNull
        String header(@NonNull String name) {
            String v = conn.getHeaderField(name);
            return v == null ? "" : v.trim();
        }
    }

    @NonNull
    private HttpReply doRequest(@NonNull String method,
                                @NonNull String urlStr,
                                @Nullable String jsonBody) throws IOException {
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setRequestMethod(method);
        conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
        conn.setReadTimeout(READ_TIMEOUT_MS);
        conn.setUseCaches(false);
        conn.setRequestProperty("Accept", "*/*");
        if (jsonBody != null) {
            byte[] bytes = jsonBody.getBytes(StandardCharsets.UTF_8);
            conn.setDoOutput(true);
            conn.setRequestProperty("Content-Type", "application/json; charset=UTF-8");
            conn.setFixedLengthStreamingMode(bytes.length);
            try (OutputStream os = conn.getOutputStream()) {
                os.write(bytes);
            }
        }
        int code = conn.getResponseCode();
        InputStream is = (code >= 200 && code < 400) ? conn.getInputStream() : conn.getErrorStream();
        byte[] respBytes = is != null ? readAllBytes(is, 8 * 1024 * 1024) : new byte[0];
        return new HttpReply(code, respBytes, conn);
    }

    @NonNull
    private static byte[] readAllBytes(@NonNull InputStream is, int maxBytes) throws IOException {
        try (InputStream in = is; ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int total = 0;
            int n;
            while ((n = in.read(buf)) > 0) {
                total += n;
                if (total > maxBytes) {
                    throw new IOException("响应体积超过安全上限");
                }
                bos.write(buf, 0, n);
            }
            return bos.toByteArray();
        }
    }
}

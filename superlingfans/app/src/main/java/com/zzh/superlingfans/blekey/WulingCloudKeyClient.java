package com.zzh.superlingfans.blekey;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.zip.GZIPInputStream;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * 五菱/宝骏官方云端蓝牙数字钥匙拉取客户端（纯 JDK 标准库实现，零第三方依赖）。
 *
 * <p>隐私边界：仅在用户主动触发时直连五菱官方 HTTPS 接口，账号密码仅驻留内存瞬时使用，
 * 绝不写入磁盘或日志。</p>
 */
public final class WulingCloudKeyClient {
    private static final String URL_LOGIN = "https://hapi.00bang.cn/llb/oauth/llb/ucenter/login";
    private static final String URL_CAR_STATUS = "https://carc.baojun.net/sgmw/userCarRelation/queryDefaultCarStatus";
    private static final String URL_BLE_KEY = "https://openapi.baojun.net/junApi/sgmw/car/control/ble/key/query";

    private static final String OAUTH_CLIENT_ID = "2019041810222516127";
    private static final String OAUTH_CLIENT_SECRET = "c5ad2a4290faa3df39683865c2e10310";
    private static final String APP_VERSION_CODE = "1920";
    private static final String APP_VERSION_NAME = "V8.2.24";
    private static final String DEVICE_IMEI = "a-895ecd09a317338c";
    private static final String DEVICE_MODEL = "V1938CT";
    private static final String DEVICE_BRAND = "vivo";

    private static final byte[] BANGCLE_AES_KEY = new byte[] {
            (byte) 0xF6, (byte) 0xF4, (byte) 0x72, (byte) 0xF5,
            (byte) 0x95, (byte) 0xB5, (byte) 0x11, (byte) 0xEA,
            (byte) 0x92, (byte) 0x37, (byte) 0x68, (byte) 0x5B,
            (byte) 0x35, (byte) 0xA8, (byte) 0xF8, (byte) 0x66
    };
    private static final byte[] ZERO_IV = new byte[16];
    private static final char[] NONCE_CHARS =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".toCharArray();
    private static final SecureRandom RANDOM = new SecureRandom();
    private static final int CONNECT_TIMEOUT_MS = 12_000;
    private static final int READ_TIMEOUT_MS = 15_000;

    /** 分步进度通知，便于车机界面实时显示排查状态。 */
    public interface ProgressListener {
        void onProgress(int step, int totalSteps, @NonNull String message);
    }

    /** 云端拉取结果。 */
    public static final class FetchResult {
        public final boolean ok;
        @Nullable public final BleKeyProtocol.CarKeyCredentials credentials;
        @NonNull public final String message;
        public final long serverTimeSec;

        private FetchResult(boolean ok,
                            @Nullable BleKeyProtocol.CarKeyCredentials credentials,
                            @NonNull String message,
                            long serverTimeSec) {
            this.ok = ok;
            this.credentials = credentials;
            this.message = message;
            this.serverTimeSec = serverTimeSec;
        }

        @NonNull
        public static FetchResult success(@NonNull BleKeyProtocol.CarKeyCredentials creds,
                                          long serverTimeSec,
                                          @NonNull String message) {
            return new FetchResult(true, creds, message, serverTimeSec);
        }

        @NonNull
        public static FetchResult failure(@NonNull String message) {
            return new FetchResult(false, null, message, 0L);
        }
    }

    /** 便于单测替换底层 HTTP 传输。 */
    interface HttpTransport {
        @NonNull
        HttpResponse post(@NonNull String url,
                          @NonNull Map<String, String> headers,
                          @NonNull String body) throws IOException;
    }

    static final class HttpResponse {
        final int code;
        @NonNull final String body;

        HttpResponse(int code, @NonNull String body) {
            this.code = code;
            this.body = body;
        }
    }

    private final HttpTransport transport;

    public WulingCloudKeyClient() {
        this(WulingCloudKeyClient::defaultPost);
    }

    WulingCloudKeyClient(@NonNull HttpTransport transport) {
        this.transport = transport;
    }

    /**
     * 执行完整 3 步云端流程：1. 登录账号 -> 2. 查询默认绑定车辆 VIN -> 3. 拉取车辆 BLE 数字钥匙。
     */
    @NonNull
    public FetchResult fetchVehicleBleKey(@NonNull String mobile,
                                          @NonNull String password,
                                          @Nullable ProgressListener listener) {
        String cleanMobile = mobile.trim();
        String cleanPassword = password.trim();
        if (cleanMobile.isEmpty() || cleanPassword.isEmpty()) {
            return FetchResult.failure("请输入五菱账号手机号和登录密码");
        }

        try {
            emit(listener, 1, 6, "账号登录中...");
            LoginData login = login(cleanMobile, cleanPassword);
            emit(listener, 2, 6, "账号已连接，正在查询车辆档案...");

            long baseServerMs = login.serverTimeMillis > 0 ? login.serverTimeMillis : System.currentTimeMillis();
            long baseLocalMs = System.currentTimeMillis();

            CarProfile car = queryDefaultCar(login.accessToken, cleanMobile, baseServerMs, baseLocalMs);
            emit(listener, 3, 6, "已识别车辆（" + car.carName + "），账号正在获取密钥...");

            BleKeyProtocol.CarKeyCredentials creds = queryBleKey(
                    login.accessToken, car.vin, car.userId, car.carName, baseServerMs, baseLocalMs);
            long serverTimeSec = (baseServerMs + Math.max(0L, System.currentTimeMillis() - baseLocalMs)) / 1000L;
            emit(listener, 4, 6, "账号获取密钥成功（车型：" + creds.carName + "，MAC：" + creds.carMac + "）");
            return FetchResult.success(creds, serverTimeSec, "账号获取密钥成功");
        } catch (CloudException e) {
            return FetchResult.failure(e.getMessage() == null ? "云端拉取失败" : e.getMessage());
        } catch (IOException e) {
            return FetchResult.failure("网络请求异常：" + e.getMessage());
        } catch (Exception e) {
            return FetchResult.failure("解析或加密异常：" + e.getMessage());
        }
    }

    private LoginData login(@NonNull String mobile, @NonNull String password) throws IOException, CloudException {
        Map<String, String> headers = new LinkedHashMap<>();
        headers.put("Content-Type", "application/x-www-form-urlencoded");
        headers.put("Accept", "application/json");
        headers.put("User-Agent", "okhttp/4.9.0");

        String form = "mobile=" + urlEncode(mobile)
                + "&password=" + urlEncode(password)
                + "&client_id=" + OAUTH_CLIENT_ID
                + "&client_secret=" + OAUTH_CLIENT_SECRET
                + "&response_type=token"
                + "&state=" + randomNonce(8);

        HttpResponse resp = transport.post(URL_LOGIN, headers, form);
        if (resp.code <= 0 || resp.code >= 400) {
            throw new CloudException("登录服务器返回异常 HTTP " + resp.code);
        }
        try {
            JSONObject doc = new JSONObject(resp.body);
            if (!doc.optBoolean("result", false)) {
                String err = doc.optString("errorMessage", "");
                throw new CloudException(err.isEmpty() ? "账号或密码不正确" : "登录失败：" + err);
            }
            JSONObject data = doc.optJSONObject("data");
            String token = data == null ? "" : data.optString("access_token", "");
            if (token.isEmpty() && data != null) {
                token = data.optString("accessToken", "");
            }
            if (token.isEmpty()) {
                throw new CloudException("登录成功但未返回有效 access_token");
            }
            long serverMs = doc.optLong("systemTimeMillis", 0L);
            return new LoginData(token, serverMs);
        } catch (JSONException e) {
            throw new CloudException("登录响应解析失败");
        }
    }

    private CarProfile queryDefaultCar(@NonNull String token,
                                       @NonNull String mobile,
                                       long baseServerMs,
                                       long baseLocalMs) throws IOException, CloudException, GeneralSecurityException {
        long nowMs = currentServerMs(baseServerMs, baseLocalMs);
        String ts = Long.toString(nowMs);
        String nonce = randomNonce(10);
        String canonical = "/sgmw/userCarRelation/queryDefaultCarStatus";
        Map<String, String> headers = buildGatewayHeaders(token, ts, nonce, canonical, true);

        String innerJson = "{\"ostype\":\"and\",\"imei\":\"" + DEVICE_IMEI
                + "\",\"mac\":\"" + DEVICE_IMEI + "\",\"model\":\"" + DEVICE_MODEL
                + "\",\"sdk\":\"29\",\"serviceTime\":\"" + (nowMs + 1)
                + "\",\"mod\":\"" + DEVICE_BRAND + "\"}";
        String body = "{\"sd\":\"" + encryptBangcle(innerJson) + "\"}";

        HttpResponse resp = transport.post(URL_CAR_STATUS, headers, body);
        if (resp.code <= 0 || resp.code >= 400) {
            throw new CloudException("查询车辆网关异常 HTTP " + resp.code);
        }
        String plainJson = unwrapSdPayload(resp.body);
        try {
            JSONObject doc = new JSONObject(plainJson);
            JSONObject data = doc.optJSONObject("data");
            JSONObject carInfo = data == null ? null : data.optJSONObject("carInfo");
            if (carInfo == null) {
                throw new CloudException("账号下未查询到有效绑定的车辆档案");
            }
            String vin = carInfo.optString("vin", "").trim();
            if (vin.isEmpty()) {
                throw new CloudException("账号下未查询到有效绑定的车辆 VIN");
            }
            String userId = firstNonEmpty(
                    carInfo.optString("bindCarUserMobile", ""),
                    carInfo.optString("userId", ""),
                    mobile);
            String carName = firstNonEmpty(
                    carInfo.optString("carName", ""),
                    carInfo.optString("carTypeName", ""),
                    carInfo.optString("carModelName", ""),
                    carInfo.optString("plateNum", ""),
                    "五菱/宝骏车辆");
            return new CarProfile(vin, userId, carName);
        } catch (JSONException e) {
            throw new CloudException("解析车辆档案失败");
        }
    }

    private BleKeyProtocol.CarKeyCredentials queryBleKey(@NonNull String token,
                                                         @NonNull String vin,
                                                         @NonNull String userId,
                                                         @NonNull String carName,
                                                         long baseServerMs,
                                                         long baseLocalMs) throws IOException, CloudException, GeneralSecurityException {
        long nowMs = currentServerMs(baseServerMs, baseLocalMs);
        String ts = Long.toString(nowMs);
        String nonce = randomNonce(10);
        String canonical = "/sgmw/car/control/ble/key/query";
        Map<String, String> headers = buildGatewayHeaders(token, ts, nonce, canonical, false);

        String innerJson = "{\"vin\":\"" + jsonEscape(vin)
                + "\",\"userId\":\"" + jsonEscape(userId)
                + "\",\"ostype\":\"and\",\"imei\":\"" + DEVICE_IMEI
                + "\",\"mac\":\"" + DEVICE_IMEI + "\",\"model\":\"" + DEVICE_MODEL
                + "\",\"sdk\":\"29\",\"serviceTime\":\"" + (nowMs + 1)
                + "\",\"mod\":\"" + DEVICE_BRAND + "\"}";
        String body = "{\"sd\":\"" + encryptBangcle(innerJson) + "\"}";

        HttpResponse resp = transport.post(URL_BLE_KEY, headers, body);
        if (resp.code <= 0 || resp.code >= 400) {
            throw new CloudException("查询蓝牙钥匙网关异常 HTTP " + resp.code);
        }
        String plainJson = unwrapSdPayload(resp.body);
        try {
            JSONObject doc = new JSONObject(plainJson);
            JSONObject data = doc.optJSONObject("data");
            if (data == null) {
                String err = doc.optString("errorMessage", doc.optString("msg", ""));
                throw new CloudException(err.isEmpty()
                        ? "官方未下发有效蓝牙钥匙数据，可能车辆尚未激活原厂数字钥匙"
                        : "获取密钥失败：" + err);
            }
            String mac = BleKeyProtocol.formatMac(firstNonEmpty(
                    data.optString("bleMac", ""),
                    data.optString("macAddress", "")));
            String rawKeyId = data.optString("keyId", "").trim();
            String rawBleKey = data.optString("bleKey", "").trim();
            String bleKey = !rawKeyId.isEmpty()
                    ? BleKeyProtocol.formatCloudKeyId(rawKeyId)
                    : BleKeyProtocol.formatBleKey(rawBleKey);
            String masterKey = data.optString("masterKey", "").trim().toUpperCase(Locale.US);
            String masterRandom = firstNonEmpty(
                    data.optString("keyMasterRandom", ""),
                    data.optString("masterRandom", "")).trim().toUpperCase(Locale.US);

            if (mac.isEmpty() || masterKey.isEmpty() || masterRandom.isEmpty() || bleKey.isEmpty()) {
                throw new CloudException("官方未下发完整蓝牙钥匙字段，可能车辆尚未激活原厂数字钥匙");
            }
            return new BleKeyProtocol.CarKeyCredentials(mac, bleKey, masterKey, masterRandom, vin, carName);
        } catch (JSONException e) {
            throw new CloudException("解析蓝牙钥匙响应失败");
        }
    }

    @NonNull
    static Map<String, String> buildGatewayHeaders(@NonNull String token,
                                                   @NonNull String timestamp,
                                                   @NonNull String nonce,
                                                   @NonNull String canonicalPath,
                                                   boolean includeExtendedDeviceHeaders) {
        Map<String, String> headers = new LinkedHashMap<>();
        headers.put("Content-Type", "application/json; charset=UTF-8");
        headers.put("Accept", "application/json");
        headers.put("User-Agent", "okhttp/4.9.0");
        headers.put("channel", "linglingbang");
        headers.put("platformNo", "Android");
        headers.put("appVersionCode", APP_VERSION_CODE);
        headers.put("appVersion", APP_VERSION_NAME);
        headers.put("version", APP_VERSION_NAME);
        headers.put("imei", DEVICE_IMEI);
        if (includeExtendedDeviceHeaders) {
            headers.put("imsi", "unknown");
        }
        headers.put("deviceModel", DEVICE_MODEL);
        if (includeExtendedDeviceHeaders) {
            headers.put("deviceBrand", DEVICE_BRAND);
            headers.put("deviceType", "Android");
            headers.put("accessChannel", "1");
        }
        headers.put("sgmwaccesstoken", token);
        headers.put("sgmwtimestamp", timestamp);
        headers.put("sgmwnonce", nonce);
        headers.put("sgmwappcode", "sgmw_llb");
        headers.put("sgmwappversion", APP_VERSION_CODE);
        headers.put("sgmwsystem", "android");
        headers.put("sgmwsystemversion", "10");
        headers.put("sgmwplatformno", "android");
        headers.put("safe-level", "1");
        headers.put("sgmwsignature", computeGatewaySignature(canonicalPath, token, nonce, timestamp));
        return headers;
    }

    @NonNull
    public static String computeGatewaySignature(@NonNull String canonicalPath,
                                                 @NonNull String token,
                                                 @NonNull String nonce,
                                                 @NonNull String timestamp) {
        return sha256Hex(canonicalPath + token + nonce + timestamp + APP_VERSION_CODE);
    }

    @NonNull
    public static String reorderedMd5(@NonNull String input) {
        String hex = hashHex("MD5", input);
        return hex.substring(24, 32) + hex.substring(8, 24) + hex.substring(0, 8);
    }

    @NonNull
    public static String sha256Hex(@NonNull String input) {
        return hashHex("SHA-256", input);
    }

    @NonNull
    public static String encryptBangcle(@NonNull String plainJson) throws GeneralSecurityException {
        String checkcode = reorderedMd5(plainJson);
        String fullJson = plainJson.endsWith("}")
                ? plainJson.substring(0, plainJson.length() - 1) + ",\"checkcode\":\"" + checkcode + "\"}"
                : plainJson;
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(BANGCLE_AES_KEY, "AES"), new IvParameterSpec(ZERO_IV));
        byte[] encrypted = cipher.doFinal(fullJson.getBytes(StandardCharsets.UTF_8));
        return "M" + Base64.getEncoder().encodeToString(encrypted);
    }

    @NonNull
    public static String decryptBangcle(@NonNull String rawCipher) throws GeneralSecurityException, IOException {
        String clean = rawCipher.replace("\\/", "/").trim();
        if (clean.startsWith("M")) {
            clean = clean.substring(1);
        }
        byte[] decoded = Base64.getDecoder().decode(clean);
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        cipher.init(Cipher.DECRYPT_MODE, new SecretKeySpec(BANGCLE_AES_KEY, "AES"), new IvParameterSpec(ZERO_IV));
        byte[] plainBytes = cipher.doFinal(decoded);
        String plain = new String(plainBytes, StandardCharsets.UTF_8);
        return decompressGzipIfPresent(plain);
    }

    @NonNull
    static String decompressGzipIfPresent(@NonNull String value) throws IOException {
        if (!value.startsWith("H4sI")) {
            return value;
        }
        byte[] gzBytes = Base64.getDecoder().decode(value);
        try (GZIPInputStream gis = new GZIPInputStream(new ByteArrayInputStream(gzBytes));
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = gis.read(buf)) > 0) {
                out.write(buf, 0, n);
            }
            return out.toString(StandardCharsets.UTF_8.name());
        }
    }

    @NonNull
    private String unwrapSdPayload(@NonNull String rawResp) throws GeneralSecurityException, IOException {
        try {
            JSONObject obj = new JSONObject(rawResp);
            if (obj.has("sd") && !obj.isNull("sd")) {
                return decryptBangcle(obj.getString("sd"));
            }
        } catch (JSONException ignored) {
        }
        return rawResp;
    }

    @NonNull
    private static HttpResponse defaultPost(@NonNull String urlStr,
                                            @NonNull Map<String, String> headers,
                                            @NonNull String body) throws IOException {
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setRequestMethod("POST");
        conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
        conn.setReadTimeout(READ_TIMEOUT_MS);
        conn.setDoOutput(true);
        conn.setUseCaches(false);
        for (Map.Entry<String, String> entry : headers.entrySet()) {
            conn.setRequestProperty(entry.getKey(), entry.getValue());
        }
        byte[] payload = body.getBytes(StandardCharsets.UTF_8);
        try (OutputStream os = conn.getOutputStream()) {
            os.write(payload);
            os.flush();
        }
        int code = conn.getResponseCode();
        InputStream stream = (code >= 200 && code < 400) ? conn.getInputStream() : conn.getErrorStream();
        String respBody = readAll(stream);
        conn.disconnect();
        return new HttpResponse(code, respBody);
    }

    @NonNull
    private static String readAll(@Nullable InputStream in) throws IOException {
        if (in == null) return "";
        try (InputStream stream = in; ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = stream.read(buf)) > 0) {
                out.write(buf, 0, n);
            }
            return out.toString(StandardCharsets.UTF_8.name());
        }
    }

    private static long currentServerMs(long baseServerMs, long baseLocalMs) {
        return baseServerMs + Math.max(0L, System.currentTimeMillis() - baseLocalMs);
    }

    @NonNull
    private static String hashHex(@NonNull String algorithm, @NonNull String input) {
        try {
            MessageDigest md = MessageDigest.getInstance(algorithm);
            byte[] digest = md.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(digest.length * 2);
            for (byte b : digest) {
                sb.append(String.format(Locale.US, "%02x", b & 0xFF));
            }
            return sb.toString();
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }

    @NonNull
    private static String randomNonce(int len) {
        StringBuilder sb = new StringBuilder(len);
        for (int i = 0; i < len; i++) {
            sb.append(NONCE_CHARS[RANDOM.nextInt(NONCE_CHARS.length)]);
        }
        return sb.toString();
    }

    @NonNull
    private static String urlEncode(@NonNull String value) throws IOException {
        return URLEncoder.encode(value, StandardCharsets.UTF_8.name());
    }

    @NonNull
    private static String firstNonEmpty(@Nullable String... values) {
        for (String v : values) {
            if (v != null && !v.trim().isEmpty()) {
                return v.trim();
            }
        }
        return "";
    }

    @NonNull
    private static String jsonEscape(@NonNull String raw) {
        return raw.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    private static void emit(@Nullable ProgressListener listener, int step, int total, @NonNull String message) {
        if (listener != null) {
            listener.onProgress(step, total, message);
        }
    }

    private static final class LoginData {
        final String accessToken;
        final long serverTimeMillis;

        LoginData(String accessToken, long serverTimeMillis) {
            this.accessToken = accessToken;
            this.serverTimeMillis = serverTimeMillis;
        }
    }

    private static final class CarProfile {
        final String vin;
        final String userId;
        final String carName;

        CarProfile(String vin, String userId, String carName) {
            this.vin = vin;
            this.userId = userId;
            this.carName = carName;
        }
    }

    private static final class CloudException extends Exception {
        CloudException(String message) {
            super(message);
        }
    }
}

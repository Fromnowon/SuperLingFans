package com.zzh.superlingfans.adb;

import android.content.Context;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Log;

import androidx.annotation.NonNull;

import java.math.BigInteger;
import java.security.KeyPairGenerator;
import java.security.KeyStore;
import java.security.PrivateKey;
import java.security.cert.Certificate;

import javax.security.auth.x500.X500Principal;

import io.github.muntashirakon.adb.AbsAdbConnectionManager;

/**
 * 独立应用自己的 ADB 身份。密钥只保存在本应用 AndroidKeyStore 中，
 * 不读取外部桌面或安装器的私有存储。
 */
public final class AdbConnectionManager extends AbsAdbConnectionManager {
    private static final String TAG = "SuperLingFansAdb";
    private static final String KEY_ALIAS = "superlingfans_adb_key";
    private static final String ANDROID_KEYSTORE = "AndroidKeyStore";
    private static final Object LOCK = new Object();
    private static volatile AdbConnectionManager instance;

    private PrivateKey privateKey;
    private Certificate certificate;
    private String deviceName;

    @NonNull
    public static AdbConnectionManager getInstance(@NonNull Context context) {
        AdbConnectionManager current = instance;
        if (current == null) {
            synchronized (LOCK) {
                current = instance;
                if (current == null) {
                    try {
                        current = new AdbConnectionManager(context.getApplicationContext());
                        instance = current;
                    } catch (Exception error) {
                        throw new IllegalStateException("初始化独立 ADB 密钥失败", error);
                    }
                }
            }
        }
        return current;
    }

    @NonNull
    public static AdbConnectionManager createDedicated(@NonNull Context context,
                                                       @NonNull String purposeSuffix) {
        synchronized (LOCK) {
            try {
                return new AdbConnectionManager(context.getApplicationContext(), purposeSuffix);
            } catch (Exception error) {
                throw new IllegalStateException("初始化独立专用 ADB 会话失败", error);
            }
        }
    }

    private AdbConnectionManager(@NonNull Context context) throws Exception {
        this(context, "");
    }

    private AdbConnectionManager(@NonNull Context context,
                                 @NonNull String purposeSuffix) throws Exception {
        loadOrGenerateKeys();
        String suffix = purposeSuffix.trim().isEmpty() ? "" : "-" + purposeSuffix.trim();
        deviceName = "superlingfans-" + Math.abs(certificate.getPublicKey().hashCode() % 10000)
                + suffix;
        Log.i(TAG, "独立 ADB 身份已就绪: " + deviceName);
    }

    private void loadOrGenerateKeys() throws Exception {
        KeyStore keyStore = KeyStore.getInstance(ANDROID_KEYSTORE);
        keyStore.load(null);
        if (!keyStore.containsAlias(KEY_ALIAS)) {
            generateKeys();
            keyStore.load(null);
        }
        privateKey = (PrivateKey) keyStore.getKey(KEY_ALIAS, null);
        certificate = keyStore.getCertificate(KEY_ALIAS);
        if (privateKey == null || certificate == null) {
            generateKeys();
            keyStore.load(null);
            privateKey = (PrivateKey) keyStore.getKey(KEY_ALIAS, null);
            certificate = keyStore.getCertificate(KEY_ALIAS);
        }
        if (privateKey == null || certificate == null) {
            throw new IllegalStateException("AndroidKeyStore 未返回 ADB 密钥");
        }
    }

    private void generateKeys() throws Exception {
        KeyPairGenerator generator = KeyPairGenerator.getInstance(
                KeyProperties.KEY_ALGORITHM_RSA, ANDROID_KEYSTORE);
        KeyGenParameterSpec spec = new KeyGenParameterSpec.Builder(
                KEY_ALIAS,
                KeyProperties.PURPOSE_SIGN | KeyProperties.PURPOSE_VERIFY)
                .setDigests(KeyProperties.DIGEST_SHA256, KeyProperties.DIGEST_SHA512)
                .setSignaturePaddings(KeyProperties.SIGNATURE_PADDING_RSA_PKCS1)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_RSA_PKCS1)
                .setKeySize(2048)
                .setCertificateSubject(new X500Principal("CN=superlingfans"))
                .setCertificateSerialNumber(BigInteger.ONE)
                .build();
        generator.initialize(spec);
        generator.generateKeyPair();
    }

    @NonNull
    @Override
    protected PrivateKey getPrivateKey() {
        return privateKey;
    }

    @NonNull
    @Override
    protected Certificate getCertificate() {
        return certificate;
    }

    @NonNull
    @Override
    protected String getDeviceName() {
        return deviceName;
    }
}

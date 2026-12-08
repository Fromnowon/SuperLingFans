package com.zzh.superlingfans.adb;

import androidx.annotation.NonNull;

import java.net.InetSocketAddress;
import java.net.Socket;

/**
 * 读取车机调试服务的当前状态。
 *
 * 普通数据分区应用没有修改安全设置或重启 adbd 的权限，因此这里只做探测；
 * 连接由 AdbShellClient 使用本应用自己的 AndroidKeyStore 密钥完成。
 */
public final class AdbAvailabilityProbe {
    private static final int LOOPBACK_PORT = 5557;
    private static final int SOCKET_CONNECT_TIMEOUT_MS = 400;

    /** 返回 5557 是否正在接受 TCP 连接；这比单独读取持久化属性更接近真实运行态。 */
    public boolean isLoopbackSocketReachable() {
        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress("127.0.0.1", LOOPBACK_PORT),
                    SOCKET_CONNECT_TIMEOUT_MS);
            return true;
        } catch (Exception ignored) {
            return false;
        }
    }

    public boolean isAdbdRunning() {
        return "running".equalsIgnoreCase(getSystemProperty("init.svc.adbd").trim());
    }

    public boolean isRuntimePortConfigured() {
        return isLoopbackPort(getSystemProperty("service.adb.tcp.port"));
    }

    @NonNull
    private static String getSystemProperty(@NonNull String key) {
        try {
            Class<?> properties = Class.forName("android.os.SystemProperties");
            Object value = properties.getMethod("get", String.class, String.class)
                    .invoke(null, key, "");
            return value instanceof String ? (String) value : "";
        } catch (Exception ignored) {
            return "";
        }
    }

    private static boolean isLoopbackPort(@NonNull String port) {
        return String.valueOf(LOOPBACK_PORT).equals(port.trim());
    }
}

package com.zzh.superlingfans.blekey;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.hardware.usb.UsbConstants;
import android.hardware.usb.UsbDevice;
import android.hardware.usb.UsbDeviceConnection;
import android.hardware.usb.UsbEndpoint;
import android.hardware.usb.UsbInterface;
import android.hardware.usb.UsbManager;
import android.os.Build;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * 基于 Android 原生 UsbManager 的轻量 USB CDC-ACM 串口客户端（零外部依赖）。
 *
 * <p>适配 ESP32-S3 原生 USB CDC（VID 0x303A）及标准 CDC-ACM 串口设备，负责权限申请、
 * 115200 8N1 线缆参数初始化、DTR/RTS 激活以及单行 JSON 指令收发。</p>
 */
public final class BleKeyUsbClient {
    public static final int ESPRESSIF_VID = 0x303A;
    public static final int WCH_VID = 0x1A86;
    private static final String ACTION_USB_PERMISSION = "com.zzh.superlingfans.blekey.USB_PERMISSION";
    private static final int CDC_REQ_SET_LINE_CODING = 0x20;
    private static final int CDC_REQ_SET_CONTROL_LINE_STATE = 0x22;
    private static final int BAUD_RATE = 115200;
    private static final int WRITE_TIMEOUT_MS = 1500;
    private static final int DEFAULT_READ_TIMEOUT_MS = 5000;

    public interface ConnectionListener {
        void onPermissionResult(boolean granted, @NonNull String message);
        void onDetached();
    }

    public static final class ConnectResult {
        public final boolean connected;
        public final boolean permissionRequested;
        @NonNull public final String message;
        @NonNull public final String deviceSummary;

        private ConnectResult(boolean connected,
                              boolean permissionRequested,
                              @NonNull String message,
                              @NonNull String deviceSummary) {
            this.connected = connected;
            this.permissionRequested = permissionRequested;
            this.message = message;
            this.deviceSummary = deviceSummary;
        }

        static ConnectResult ok(@NonNull String summary) {
            return new ConnectResult(true, false, "USB 已连接：" + summary, summary);
        }

        static ConnectResult awaitingPermission(@NonNull String summary) {
            return new ConnectResult(false, true, "请在车机弹窗中允许访问 USB 设备：" + summary, summary);
        }

        static ConnectResult fail(@NonNull String message) {
            return new ConnectResult(false, false, message, "");
        }
    }

    private final Context appContext;
    @Nullable private final UsbManager usbManager;
    private final Object ioLock = new Object();

    @Nullable private UsbDevice activeDevice;
    @Nullable private UsbDeviceConnection connection;
    @Nullable private UsbInterface controlInterface;
    @Nullable private UsbInterface dataInterface;
    @Nullable private UsbEndpoint epIn;
    @Nullable private UsbEndpoint epOut;
    @Nullable private ConnectionListener listener;
    private boolean receiverRegistered;

    private final BroadcastReceiver usbReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            String action = intent.getAction();
            if (ACTION_USB_PERMISSION.equals(action)) {
                boolean granted = intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false);
                ConnectionListener cb = listener;
                if (cb != null) {
                    cb.onPermissionResult(granted, granted ? "已获得 USB 访问授权" : "用户拒绝了 USB 访问授权");
                }
            } else if (UsbManager.ACTION_USB_DEVICE_DETACHED.equals(action)) {
                UsbDevice detached = intent.getParcelableExtra(UsbManager.EXTRA_DEVICE);
                boolean matched;
                synchronized (ioLock) {
                    matched = activeDevice != null && (detached == null
                            || activeDevice.getDeviceId() == detached.getDeviceId());
                }
                if (matched) {
                    close();
                    ConnectionListener cb = listener;
                    if (cb != null) {
                        cb.onDetached();
                    }
                }
            }
        }
    };

    public BleKeyUsbClient(@NonNull Context context) {
        this.appContext = context.getApplicationContext();
        this.usbManager = (UsbManager) appContext.getSystemService(Context.USB_SERVICE);
    }

    public void setListener(@Nullable ConnectionListener listener) {
        this.listener = listener;
        if (listener != null && !receiverRegistered) {
            IntentFilter filter = new IntentFilter();
            filter.addAction(ACTION_USB_PERMISSION);
            filter.addAction(UsbManager.ACTION_USB_DEVICE_DETACHED);
            if (Build.VERSION.SDK_INT >= 33) {
                appContext.registerReceiver(usbReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
            } else {
                appContext.registerReceiver(usbReceiver, filter);
            }
            receiverRegistered = true;
        }
    }

    public boolean isConnected() {
        synchronized (ioLock) {
            return connection != null && epIn != null && epOut != null;
        }
    }

    @NonNull
    public String getConnectedDeviceSummary() {
        synchronized (ioLock) {
            return activeDevice == null ? "" : formatDevice(activeDevice);
        }
    }

    public static final class DevicePrepareResult {
        @Nullable public final UsbDevice device;
        public final boolean permissionRequested;
        @NonNull public final String message;
        @NonNull public final String deviceSummary;

        private DevicePrepareResult(@Nullable UsbDevice device,
                                    boolean permissionRequested,
                                    @NonNull String message,
                                    @NonNull String deviceSummary) {
            this.device = device;
            this.permissionRequested = permissionRequested;
            this.message = message;
            this.deviceSummary = deviceSummary;
        }
    }

    @Nullable
    public UsbManager getUsbManager() {
        return usbManager;
    }

    /** 定位并授权 ESP32-C3 / ESP32-S3 USB 设备，供 ROM 刷机与硬件序列号读取使用（会先释放已有串口占用）。 */
    @NonNull
    public DevicePrepareResult prepareRawUsbDevice() {
        if (usbManager == null) {
            return new DevicePrepareResult(null, false, "当前系统不支持 USB Host 服务", "");
        }
        UsbDevice target = findTargetDevice();
        if (target == null) {
            return new DevicePrepareResult(null, false,
                    "未检测到 ESP32-C3 / ESP32-S3 USB 设备，请确认已插在车机数据 USB 口（非纯充电口）", "");
        }
        String summary = UsbSerialPort.describeDevice(target);
        if (!usbManager.hasPermission(target)) {
            Intent permIntent = new Intent(ACTION_USB_PERMISSION);
            permIntent.setPackage(appContext.getPackageName());
            int flags = Build.VERSION.SDK_INT >= 31
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getBroadcast(appContext, 0, permIntent, flags);
            usbManager.requestPermission(target, pi);
            return new DevicePrepareResult(null, true, "请在车机弹窗中允许访问 USB 设备：" + summary, summary);
        }
        close();
        return new DevicePrepareResult(target, false, "已就绪：" + summary, summary);
    }

    /** 扫描并连接已插入的 ESP32-C3 / ESP32-S3（兼容原生 USB CDC / CH343 / CH340 / CP210x）。 */
    @NonNull
    public ConnectResult connect() {
        if (usbManager == null) {
            return ConnectResult.fail("当前系统不支持 USB Host 服务");
        }
        UsbDevice target = findTargetDevice();
        if (target == null) {
            return ConnectResult.fail("未检测到 ESP32-C3 / ESP32-S3 USB 设备，请确认已插在车机数据 USB 口（非纯充电口）");
        }
        String summary = UsbSerialPort.describeDevice(target);
        if (!usbManager.hasPermission(target)) {
            Intent permIntent = new Intent(ACTION_USB_PERMISSION);
            permIntent.setPackage(appContext.getPackageName());
            int flags = Build.VERSION.SDK_INT >= 31
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getBroadcast(appContext, 0, permIntent, flags);
            usbManager.requestPermission(target, pi);
            return ConnectResult.awaitingPermission(summary);
        }

        synchronized (ioLock) {
            closeLocked();
            UsbInterface ctrlIf = null;
            UsbInterface dataIf = null;
            UsbEndpoint bulkIn = null;
            UsbEndpoint bulkOut = null;

            for (int i = 0; i < target.getInterfaceCount(); i++) {
                UsbInterface intf = target.getInterface(i);
                int cls = intf.getInterfaceClass();
                if (cls == UsbConstants.USB_CLASS_COMM && ctrlIf == null) {
                    ctrlIf = intf;
                }
                if (cls == UsbConstants.USB_CLASS_CDC_DATA || dataIf == null) {
                    UsbEndpoint foundIn = null;
                    UsbEndpoint foundOut = null;
                    for (int e = 0; e < intf.getEndpointCount(); e++) {
                        UsbEndpoint ep = intf.getEndpoint(e);
                        if (ep.getType() == UsbConstants.USB_ENDPOINT_XFER_BULK) {
                            if (ep.getDirection() == UsbConstants.USB_DIR_IN) foundIn = ep;
                            else if (ep.getDirection() == UsbConstants.USB_DIR_OUT) foundOut = ep;
                        }
                    }
                    if (foundIn != null && foundOut != null) {
                        dataIf = intf;
                        bulkIn = foundIn;
                        bulkOut = foundOut;
                        if (cls == UsbConstants.USB_CLASS_CDC_DATA) {
                            break;
                        }
                    }
                }
            }

            if (dataIf == null || bulkIn == null || bulkOut == null) {
                return ConnectResult.fail("设备缺少标准 USB CDC 批量传输端点：" + summary);
            }

            UsbDeviceConnection conn = usbManager.openDevice(target);
            if (conn == null) {
                return ConnectResult.fail("无法打开 USB 设备，请重新插拔后重试");
            }
            if (ctrlIf != null && ctrlIf != dataIf) {
                conn.claimInterface(ctrlIf, true);
            }
            if (!conn.claimInterface(dataIf, true)) {
                conn.close();
                return ConnectResult.fail("占用 USB 数据接口失败，可能被其他应用占用");
            }

            int ctrlIndex = ctrlIf != null ? ctrlIf.getId() : dataIf.getId();
            configureCdcLine(conn, ctrlIndex);

            this.activeDevice = target;
            this.connection = conn;
            this.controlInterface = ctrlIf;
            this.dataInterface = dataIf;
            this.epIn = bulkIn;
            this.epOut = bulkOut;
        }

        drainQuietly();
        return ConnectResult.ok(summary);
    }

    /** 发送单行 JSON 指令并等待固件返回单行 JSON 回包（自动过滤异步 [LOG] 输出）。 */
    @NonNull
    public String sendJsonCommand(@NonNull String jsonCommand, int timeoutMs) throws IOException {
        synchronized (ioLock) {
            ensureOpenLocked();
            drainLocked();
            writeLineLocked(jsonCommand);

            long deadline = System.currentTimeMillis() + Math.max(500, timeoutMs);
            StringBuilder acc = new StringBuilder();
            byte[] buf = new byte[512];

            while (System.currentTimeMillis() < deadline) {
                int remaining = (int) Math.max(50L, Math.min(250L, deadline - System.currentTimeMillis()));
                int read = connection.bulkTransfer(epIn, buf, buf.length, remaining);
                if (read > 0) {
                    acc.append(new String(buf, 0, read, StandardCharsets.UTF_8));
                    String matched = extractFirstJsonLine(acc);
                    if (matched != null) {
                        return matched;
                    }
                }
            }
            throw new IOException("等待菱粉钥匙应答超时（" + timeoutMs + "ms）");
        }
    }

    /** 读取 ESP32-S3 SPIFFS 持久化黑匣子日志（===LOGS_BEGIN=== ... ===LOGS_END===）。 */
    @NonNull
    public String fetchBlackboxLogs(int timeoutMs) throws IOException {
        synchronized (ioLock) {
            ensureOpenLocked();
            drainLocked();
            writeLineLocked(BleKeyProtocol.buildGetLogsCommand());

            long deadline = System.currentTimeMillis() + Math.max(1000, timeoutMs);
            StringBuilder raw = new StringBuilder();
            byte[] buf = new byte[512];

            while (System.currentTimeMillis() < deadline) {
                int remaining = (int) Math.max(50L, Math.min(250L, deadline - System.currentTimeMillis()));
                int read = connection.bulkTransfer(epIn, buf, buf.length, remaining);
                if (read > 0) {
                    raw.append(new String(buf, 0, read, StandardCharsets.UTF_8));
                    int endIdx = raw.indexOf("===LOGS_END===");
                    if (endIdx >= 0) {
                        int beginIdx = raw.indexOf("===LOGS_BEGIN===");
                        int start = beginIdx >= 0 ? beginIdx + "===LOGS_BEGIN===".length() : 0;
                        return raw.substring(start, endIdx).trim();
                    }
                }
            }
            String partial = raw.toString().trim();
            if (!partial.isEmpty()) {
                return partial;
            }
            throw new IOException("读取黑匣子日志超时");
        }
    }

    @NonNull
    public BleKeyProtocol.DeviceStatus queryStatus() throws IOException {
        String reply = sendJsonCommand(BleKeyProtocol.buildGetStatusCommand(), DEFAULT_READ_TIMEOUT_MS);
        BleKeyProtocol.DeviceStatus status = BleKeyProtocol.parseStatus(reply);
        if (status == null) {
            throw new IOException("硬件返回状态格式异常：" + reply);
        }
        return status;
    }

    @NonNull
    public BleKeyProtocol.CommandReply executeCommand(@NonNull String jsonCommand) throws IOException {
        String reply = sendJsonCommand(jsonCommand, DEFAULT_READ_TIMEOUT_MS);
        BleKeyProtocol.CommandReply parsed = BleKeyProtocol.parseCommandReply(reply);
        if (parsed == null) {
            throw new IOException("硬件返回格式异常：" + reply);
        }
        return parsed;
    }

    public void close() {
        synchronized (ioLock) {
            closeLocked();
        }
    }

    public void release() {
        close();
        listener = null;
        if (receiverRegistered) {
            try {
                appContext.unregisterReceiver(usbReceiver);
            } catch (Exception ignored) {
            }
            receiverRegistered = false;
        }
    }

    @Nullable
    private UsbDevice findTargetDevice() {
        if (usbManager == null) return null;
        Map<String, UsbDevice> devices = usbManager.getDeviceList();
        if (devices == null || devices.isEmpty()) return null;

        List<UsbDevice> cdcFallbacks = new ArrayList<>();
        for (UsbDevice dev : devices.values()) {
            if (dev.getVendorId() == ESPRESSIF_VID || dev.getVendorId() == WCH_VID) {
                return dev;
            }
            if (UsbSerialPort.isSupportedDevice(dev)) {
                cdcFallbacks.add(dev);
            }
        }
        return cdcFallbacks.isEmpty() ? null : cdcFallbacks.get(0);
    }

    private static boolean hasCdcInterface(@NonNull UsbDevice device) {
        for (int i = 0; i < device.getInterfaceCount(); i++) {
            int cls = device.getInterface(i).getInterfaceClass();
            if (cls == UsbConstants.USB_CLASS_CDC_DATA || cls == UsbConstants.USB_CLASS_COMM) {
                return true;
            }
        }
        return false;
    }

    private static void configureCdcLine(@NonNull UsbDeviceConnection conn, int interfaceIndex) {
        byte[] lineCoding = new byte[] {
                (byte) (BAUD_RATE & 0xFF),
                (byte) ((BAUD_RATE >> 8) & 0xFF),
                (byte) ((BAUD_RATE >> 16) & 0xFF),
                (byte) ((BAUD_RATE >> 24) & 0xFF),
                0x00, // 1 stop bit
                0x00, // no parity
                0x08  // 8 data bits
        };
        conn.controlTransfer(0x21, CDC_REQ_SET_LINE_CODING, 0, interfaceIndex, lineCoding, lineCoding.length, 500);
        // 置位 DTR + RTS，激活 ESP32-S3 原生 USB CDC 串口收发通道
        conn.controlTransfer(0x21, CDC_REQ_SET_CONTROL_LINE_STATE, 0x03, interfaceIndex, null, 0, 500);
    }

    private void ensureOpenLocked() throws IOException {
        if (connection == null || epIn == null || epOut == null) {
            throw new IOException("USB 尚未连接，请先点击连接设备");
        }
    }

    private void writeLineLocked(@NonNull String line) throws IOException {
        byte[] data = (line + "\n").getBytes(StandardCharsets.UTF_8);
        int offset = 0;
        while (offset < data.length) {
            int chunkLen = Math.min(64, data.length - offset);
            byte[] chunk = new byte[chunkLen];
            System.arraycopy(data, offset, chunk, 0, chunkLen);
            int sent = connection.bulkTransfer(epOut, chunk, chunkLen, WRITE_TIMEOUT_MS);
            if (sent <= 0) {
                throw new IOException("USB 发送数据失败，请检查数据线连接");
            }
            offset += sent;
        }
    }

    private void drainQuietly() {
        synchronized (ioLock) {
            if (connection != null && epIn != null) {
                drainLocked();
            }
        }
    }

    private void drainLocked() {
        byte[] trash = new byte[256];
        for (int i = 0; i < 6; i++) {
            int n = connection.bulkTransfer(epIn, trash, trash.length, 25);
            if (n <= 0) break;
        }
    }

    @Nullable
    static String extractFirstJsonLine(@NonNull StringBuilder buffer) {
        int nl;
        while ((nl = buffer.indexOf("\n")) >= 0) {
            String line = buffer.substring(0, nl).replace("\r", "").trim();
            buffer.delete(0, nl + 1);
            if (line.startsWith("{") && line.endsWith("}")) {
                return line;
            }
        }
        return null;
    }

    private void closeLocked() {
        if (connection != null) {
            try {
                if (dataInterface != null) connection.releaseInterface(dataInterface);
                if (controlInterface != null && controlInterface != dataInterface) {
                    connection.releaseInterface(controlInterface);
                }
            } catch (Exception ignored) {
            }
            try {
                connection.close();
            } catch (Exception ignored) {
            }
        }
        connection = null;
        activeDevice = null;
        controlInterface = null;
        dataInterface = null;
        epIn = null;
        epOut = null;
    }

    @NonNull
    private static String formatDevice(@NonNull UsbDevice device) {
        String name = device.getProductName();
        String label = (name != null && !name.trim().isEmpty()) ? name.trim() : "USB CDC 串口";
        return String.format(Locale.US, "%s (%04X:%04X)", label, device.getVendorId(), device.getProductId());
    }
}

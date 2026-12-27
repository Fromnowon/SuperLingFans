package com.zzh.superlingfans.blekey;

import android.hardware.usb.UsbConstants;
import android.hardware.usb.UsbDevice;
import android.hardware.usb.UsbDeviceConnection;
import android.hardware.usb.UsbEndpoint;
import android.hardware.usb.UsbInterface;
import android.hardware.usb.UsbManager;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Arrays;

/**
 * 零第三方依赖的 Android USB 串口驱动。
 * 兼容：
 *  - ESP32-C3 / ESP32-S3 原生 USB Serial/JTAG & CDC-ACM (VID 0x303A)
 *  - WCH CH343 / CH9102 (VID 0x1A86, PID 0x55D3 / 0x55D4 / 0x55D5)
 *  - WCH CH340 / CH341 (VID 0x1A86, PID 0x7523 / 0x5523)
 *  - Silicon Labs CP210x (VID 0x10C4)
 */
public final class UsbSerialPort implements AutoCloseable {
    public static final int VID_ESPRESSIF = 0x303A;
    public static final int PID_USB_JTAG_SERIAL = 0x1001;
    public static final int VID_WCH = 0x1A86;
    public static final int VID_SILABS = 0x10C4;
    public static final int VID_FTDI = 0x0403;

    public enum ChipBridge {
        USB_JTAG_SERIAL, // ESP32-C3/S3 内置 USB Serial/JTAG (0x303A:0x1001)
        CDC_ACM,         // 标准 CDC-ACM / CH343 / CH9102
        CP210X,          // Silicon Labs CP2102/CP2104
        CH340,           // WCH CH340/CH341
        GENERIC_BULK
    }

    private final UsbDevice device;
    private final UsbDeviceConnection connection;
    private final UsbInterface controlInterface;
    private final UsbInterface dataInterface;
    private final UsbEndpoint inEndpoint;
    private final UsbEndpoint outEndpoint;
    private final ChipBridge bridge;

    private final byte[] rxScratch = new byte[4096];
    private byte[] rxBuf = new byte[16384];
    private int rxStart = 0;
    private int rxEnd = 0;

    private boolean curDtr = false;
    private boolean curRts = false;

    public static boolean isSupportedDevice(UsbDevice dev) {
        int vid = dev.getVendorId();
        if (vid == VID_ESPRESSIF || vid == VID_WCH || vid == VID_SILABS || vid == VID_FTDI) {
            return true;
        }
        for (int i = 0; i < dev.getInterfaceCount(); i++) {
            int cls = dev.getInterface(i).getInterfaceClass();
            if (cls == UsbConstants.USB_CLASS_COMM || cls == UsbConstants.USB_CLASS_CDC_DATA) {
                return true;
            }
        }
        return false;
    }

    public static String describeDevice(UsbDevice dev) {
        int vid = dev.getVendorId();
        int pid = dev.getProductId();
        String tag;
        if (vid == VID_ESPRESSIF && pid == PID_USB_JTAG_SERIAL) {
            tag = "ESP32 原生 USB Serial/JTAG";
        } else if (vid == VID_ESPRESSIF) {
            tag = "ESP32 原生 USB CDC";
        } else if (vid == VID_WCH && (pid == 0x55D3 || pid == 0x55D4 || pid == 0x55D5)) {
            tag = "WCH CH343/CH9102";
        } else if (vid == VID_WCH) {
            tag = "WCH CH340/CH341";
        } else if (vid == VID_SILABS) {
            tag = "Silicon Labs CP210x";
        } else if (vid == VID_FTDI) {
            tag = "FTDI UART";
        } else {
            tag = "USB 串口设备";
        }
        return String.format("%s (%04X:%04X)", tag, vid, pid);
    }

    public static UsbSerialPort open(UsbManager manager, UsbDevice device, int baudRate) throws IOException {
        UsbDeviceConnection conn = manager.openDevice(device);
        if (conn == null) {
            throw new IOException("无法打开 USB 设备（未授权或被占用）");
        }

        int vid = device.getVendorId();
        int pid = device.getProductId();
        ChipBridge bridge;
        if (vid == VID_ESPRESSIF && pid == PID_USB_JTAG_SERIAL) {
            bridge = ChipBridge.USB_JTAG_SERIAL;
        } else if (vid == VID_SILABS) {
            bridge = ChipBridge.CP210X;
        } else if (vid == VID_WCH && (pid == 0x7523 || pid == 0x5523)) {
            bridge = ChipBridge.CH340;
        } else {
            bridge = ChipBridge.CDC_ACM;
        }

        UsbInterface ctrlIf = null;
        UsbInterface dataIf = null;
        UsbEndpoint epIn = null;
        UsbEndpoint epOut = null;

        for (int i = 0; i < device.getInterfaceCount(); i++) {
            UsbInterface intf = device.getInterface(i);
            int cls = intf.getInterfaceClass();
            if (cls == UsbConstants.USB_CLASS_COMM && ctrlIf == null) {
                ctrlIf = intf;
            }
            if (cls == UsbConstants.USB_CLASS_CDC_DATA || (dataIf == null && intf.getEndpointCount() >= 2)) {
                UsbEndpoint candIn = null;
                UsbEndpoint candOut = null;
                for (int e = 0; e < intf.getEndpointCount(); e++) {
                    UsbEndpoint ep = intf.getEndpoint(e);
                    if (ep.getType() == UsbConstants.USB_ENDPOINT_XFER_BULK) {
                        if (ep.getDirection() == UsbConstants.USB_DIR_IN) {
                            candIn = ep;
                        } else {
                            candOut = ep;
                        }
                    }
                }
                if (candIn != null && candOut != null) {
                    dataIf = intf;
                    epIn = candIn;
                    epOut = candOut;
                    if (cls == UsbConstants.USB_CLASS_CDC_DATA) {
                        break;
                    }
                }
            }
        }

        if (dataIf == null || epIn == null || epOut == null) {
            conn.close();
            throw new IOException("未找到可用的 USB 批量读写端点");
        }
        if (ctrlIf == null) {
            ctrlIf = dataIf;
        }
        if (!conn.claimInterface(ctrlIf, true)) {
            conn.close();
            throw new IOException("无法占用 USB 控制接口");
        }
        if (dataIf != ctrlIf && !conn.claimInterface(dataIf, true)) {
            conn.releaseInterface(ctrlIf);
            conn.close();
            throw new IOException("无法占用 USB 数据接口");
        }

        UsbSerialPort port = new UsbSerialPort(device, conn, ctrlIf, dataIf, epIn, epOut, bridge);
        port.configure(baudRate);
        return port;
    }

    private UsbSerialPort(UsbDevice device,
                          UsbDeviceConnection connection,
                          UsbInterface controlInterface,
                          UsbInterface dataInterface,
                          UsbEndpoint inEndpoint,
                          UsbEndpoint outEndpoint,
                          ChipBridge bridge) {
        this.device = device;
        this.connection = connection;
        this.controlInterface = controlInterface;
        this.dataInterface = dataInterface;
        this.inEndpoint = inEndpoint;
        this.outEndpoint = outEndpoint;
        this.bridge = bridge;
    }

    public UsbDevice getDevice() {
        return device;
    }

    public ChipBridge getBridge() {
        return bridge;
    }

    public boolean isUsbJtagSerial() {
        return bridge == ChipBridge.USB_JTAG_SERIAL;
    }

    public void configure(int baudRate) {
        switch (bridge) {
            case CP210X:
                connection.controlTransfer(0x41, 0x00, 1, controlInterface.getId(), null, 0, 500);
                byte[] baudLe = new byte[] {
                        (byte) (baudRate & 0xFF),
                        (byte) ((baudRate >> 8) & 0xFF),
                        (byte) ((baudRate >> 16) & 0xFF),
                        (byte) ((baudRate >> 24) & 0xFF)
                };
                connection.controlTransfer(0x41, 0x1E, 0, controlInterface.getId(), baudLe, 4, 500);
                connection.controlTransfer(0x41, 0x03, 0x0800, controlInterface.getId(), null, 0, 500);
                break;
            case CH340:
                connection.controlTransfer(0x40, 0xA1, 0, 0, null, 0, 500);
                setCh340Baud(baudRate);
                break;
            case USB_JTAG_SERIAL:
            case CDC_ACM:
            default:
                byte[] lineCoding = new byte[] {
                        (byte) (baudRate & 0xFF),
                        (byte) ((baudRate >> 8) & 0xFF),
                        (byte) ((baudRate >> 16) & 0xFF),
                        (byte) ((baudRate >> 24) & 0xFF),
                        0x00, // 1 stop bit
                        0x00, // no parity
                        0x08  // 8 data bits
                };
                connection.controlTransfer(0x21, 0x20, 0, controlInterface.getId(), lineCoding, 7, 500);
                break;
        }
        setDtrRts(false, false);
    }

    private void setCh340Baud(int baudRate) {
        int factor;
        int divisor;
        if (baudRate == 921600) {
            divisor = 0x07;
            factor = 0xF3;
        } else if (baudRate == 460800) {
            divisor = 0x03;
            factor = 0xF3;
        } else {
            // 115200
            divisor = 0x03;
            factor = 0xCC;
        }
        int val = (divisor & 0xFF) | 0x80;
        connection.controlTransfer(0x40, 0x9A, 0x1312, (factor << 8) | val, null, 0, 500);
        connection.controlTransfer(0x40, 0x9A, 0x0F2C, 0x0000, null, 0, 500);
    }

    public void setDtr(boolean dtr) {
        setDtrRts(dtr, curRts);
    }

    public void setRts(boolean rts) {
        setDtrRts(curDtr, rts);
    }

    public void setDtrRts(boolean dtr, boolean rts) {
        curDtr = dtr;
        curRts = rts;
        switch (bridge) {
            case CP210X: {
                int mhs = 0x0300 | (dtr ? 0x0001 : 0) | (rts ? 0x0002 : 0);
                connection.controlTransfer(0x41, 0x07, mhs, controlInterface.getId(), null, 0, 300);
                break;
            }
            case CH340: {
                int reg = ~((dtr ? (1 << 5) : 0) | (rts ? (1 << 6) : 0)) & 0xFF;
                connection.controlTransfer(0x40, 0xA4, reg, 0, null, 0, 300);
                break;
            }
            case USB_JTAG_SERIAL:
            case CDC_ACM:
            default: {
                int lineState = (dtr ? 0x01 : 0) | (rts ? 0x02 : 0);
                connection.controlTransfer(0x21, 0x22, lineState, controlInterface.getId(), null, 0, 300);
                break;
            }
        }
    }

    public void write(byte[] data, int timeoutMs) throws IOException {
        int offset = 0;
        while (offset < data.length) {
            int len = Math.min(data.length - offset, 1024);
            byte[] slice = (offset == 0 && len == data.length)
                    ? data
                    : Arrays.copyOfRange(data, offset, offset + len);
            int written = connection.bulkTransfer(outEndpoint, slice, slice.length, timeoutMs);
            if (written < 0) {
                throw new IOException("USB 写入失败 (len=" + slice.length + ")");
            }
            offset += written;
        }
    }

    public int readByte(int timeoutMs) throws IOException {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (true) {
            if (rxStart < rxEnd) {
                return rxBuf[rxStart++] & 0xFF;
            }
            long remain = deadline - System.currentTimeMillis();
            if (remain <= 0) {
                return -1;
            }
            int chunkTimeout = (int) Math.min(remain, 250);
            int n = connection.bulkTransfer(inEndpoint, rxScratch, rxScratch.length, chunkTimeout);
            if (n > 0) {
                if (n > rxBuf.length) {
                    rxBuf = new byte[n];
                }
                System.arraycopy(rxScratch, 0, rxBuf, 0, n);
                rxStart = 0;
                rxEnd = n;
            }
        }
    }

    public int readAvailable(byte[] dst, int timeoutMs) {
        if (rxStart < rxEnd) {
            int count = Math.min(dst.length, rxEnd - rxStart);
            System.arraycopy(rxBuf, rxStart, dst, 0, count);
            rxStart += count;
            return count;
        }
        int n = connection.bulkTransfer(inEndpoint, dst, dst.length, timeoutMs);
        return Math.max(n, 0);
    }

    public String readLine(int timeoutMs) {
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        long deadline = System.currentTimeMillis() + timeoutMs;
        try {
            while (System.currentTimeMillis() < deadline) {
                int remain = (int) Math.max(10, deadline - System.currentTimeMillis());
                int b = readByte(remain);
                if (b < 0) {
                    break;
                }
                if (b == '\r') {
                    continue;
                }
                if (b == '\n') {
                    break;
                }
                bos.write(b);
            }
        } catch (IOException ignored) {
        }
        return bos.toString();
    }

    public void flushInput() {
        rxStart = 0;
        rxEnd = 0;
        byte[] dump = new byte[1024];
        for (int i = 0; i < 16; i++) {
            int n = connection.bulkTransfer(inEndpoint, dump, dump.length, 20);
            if (n <= 0) {
                break;
            }
        }
    }

    @Override
    public void close() {
        try {
            if (dataInterface != controlInterface) {
                connection.releaseInterface(dataInterface);
            }
            connection.releaseInterface(controlInterface);
        } catch (Exception ignored) {
        }
        try {
            connection.close();
        } catch (Exception ignored) {
        }
    }
}

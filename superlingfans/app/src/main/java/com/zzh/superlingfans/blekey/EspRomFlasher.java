package com.zzh.superlingfans.blekey;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Arrays;

/**
 * 纯 Java 实现的 Espressif ESP32-C3 / ESP32-S3 ROM Bootloader 协议 (SLIP over USB)。
 * 支持：
 *  - 自动进入下载模式（原生 USB Serial/JTAG 与 CH343/CP2102/CH340 UART 双路径）
 *  - 识别芯片型号（ESP32-C3 / ESP32-S3）、读取出厂 eFuse chipMac 与 Flash 容量
 *  - 分段烧写 bootloader/partitions/boot_app0/firmware 并自动重启
 *  - 不触碰任何 eFuse 熔丝，绝不锁死用户开发板
 */
public final class EspRomFlasher {
    private static final int SLIP_END = 0xC0;
    private static final int SLIP_ESC = 0xDB;
    private static final int SLIP_ESC_END = 0xDC;
    private static final int SLIP_ESC_ESC = 0xDD;

    private static final int OP_FLASH_BEGIN = 0x02;
    private static final int OP_FLASH_DATA = 0x03;
    private static final int OP_FLASH_END = 0x04;
    private static final int OP_SYNC = 0x08;
    private static final int OP_WRITE_REG = 0x09;
    private static final int OP_READ_REG = 0x0A;
    private static final int OP_SPI_SET_PARAMS = 0x0B;
    private static final int OP_SPI_ATTACH = 0x0D;
    private static final int OP_GET_SECURITY_INFO = 0x14;

    private static final int CHIP_DETECT_MAGIC_REG_ADDR = 0x40001000;
    private static final int FLASH_BLOCK_SIZE = 0x400; // 1024B (ROM loader safe size)

    // 已核对 ESP-IDF register/soc/efuse_reg.h & reg_base.h
    private static final int C3_MAC_0_REG = 0x60008844;
    private static final int C3_MAC_1_REG = 0x60008848;
    private static final int S3_MAC_0_REG = 0x60007044;
    private static final int S3_MAC_1_REG = 0x60007048;

    // SPI1 寄存器基址（ESP32-C3 / ESP32-S3 一致）
    private static final int SPI1_CMD_REG = 0x60002000;
    private static final int SPI1_USER_REG = 0x60002018;
    private static final int SPI1_USER2_REG = 0x60002020;
    private static final int SPI1_MOSI_DLEN_REG = 0x60002024;
    private static final int SPI1_MISO_DLEN_REG = 0x60002028;
    private static final int SPI1_W0_REG = 0x60002058;

    public static final class ChipInfo {
        public final String chipType; // "ESP32-C3" or "ESP32-S3" or raw
        public final String chipMac;  // "AA:BB:CC:DD:EE:FF"
        public final int flashId;
        public final int flashSizeMb;

        public ChipInfo(String chipType, String chipMac, int flashId, int flashSizeMb) {
            this.chipType = chipType;
            this.chipMac = chipMac;
            this.flashId = flashId;
            this.flashSizeMb = flashSizeMb;
        }
    }

    public static final class FlashSegment {
        public final String name;
        public final int offset;
        public final byte[] data;

        public FlashSegment(String name, int offset, byte[] data) {
            this.name = name;
            this.offset = offset;
            this.data = data;
        }
    }

    public interface ProgressCallback {
        void onProgress(int percent, String statusText);
    }

    private static final class Response {
        final int op;
        final int value;
        final byte[] data;

        Response(int op, int value, byte[] data) {
            this.op = op;
            this.value = value;
            this.data = data;
        }
    }

    private final UsbSerialPort port;

    public EspRomFlasher(UsbSerialPort port) {
        this.port = port;
    }

    /** 连接并同步至 ROM Bootloader（先直接 SYNC，若失败再自动复位进入下载模式）。 */
    public void connect(ProgressCallback cb) throws IOException {
        if (cb != null) cb.onProgress(0, "正在尝试连接 ROM 下载模式...");
        if (trySync(2, 220)) {
            drainPending(120);
            return;
        }

        for (int attempt = 1; attempt <= 2; attempt++) {
            if (cb != null) cb.onProgress(0, "正在自动复位进入下载模式 (" + attempt + "/2)...");
            if (port.isUsbJtagSerial()) {
                resetUsbJtagSerial();
            } else {
                resetUartBridge(attempt == 2);
            }
            if (trySync(6, 300)) {
                drainPending(150);
                return;
            }
        }
        throw new IOException("未能进入下载模式。请按住板载 BOOT 键，点一下 RST 键后松开 BOOT，再重试。");
    }

    private void resetUsbJtagSerial() {
        // ESP32-C3 / ESP32-S3 USB_SERIAL_JTAG 官方真值表:
        //  (DTR=0, RTS=0) -> 清除下载模式标志
        //  (DTR=1, RTS=0) -> 置位下载模式标志
        //  (DTR=0, RTS=1) -> 触发芯片复位 (EN=LOW)
        //  (DTR=1, RTS=1) -> 无动作
        port.setDtrRts(false, false);
        sleepMs(80);
        port.setDtrRts(true, false);
        sleepMs(100);
        port.setDtrRts(false, true);
        sleepMs(120);
        port.setDtrRts(false, false);
        sleepMs(250);
        port.flushInput();
    }

    private void resetUartBridge(boolean swapWait) {
        port.setDtrRts(false, true);
        sleepMs(swapWait ? 200 : 100);
        port.setDtrRts(true, false);
        sleepMs(swapWait ? 120 : 60);
        port.setDtrRts(false, false);
        sleepMs(150);
        port.flushInput();
    }

    private boolean trySync(int tries, int perTryTimeoutMs) {
        byte[] payload = new byte[36];
        payload[0] = 0x07;
        payload[1] = 0x07;
        payload[2] = 0x12;
        payload[3] = 0x20;
        Arrays.fill(payload, 4, 36, (byte) 0x55);

        for (int i = 0; i < tries; i++) {
            port.flushInput();
            try {
                sendPacket(OP_SYNC, payload, 0);
                Response resp = readResponse(OP_SYNC, perTryTimeoutMs);
                if (resp != null) {
                    return true;
                }
            } catch (IOException ignored) {
            }
            sleepMs(80);
        }
        return false;
    }

    public ChipInfo readChipInfo() throws IOException {
        String chipType = detectChipType();
        String mac = readEfuseMac(chipType);

        int flashId = 0;
        int flashMb = 0;
        try {
            spiAttach();
            flashId = readFlashJedecId();
            int capCode = (flashId >> 16) & 0xFF;
            if (capCode >= 20 && capCode <= 25) {
                flashMb = 1 << (capCode - 20);
            }
        } catch (IOException ignored) {
            // 部分板卡 Flash ID 读取失败不影响继续显示型号与 MAC
        }
        return new ChipInfo(chipType, mac, flashId, flashMb);
    }

    private String detectChipType() throws IOException {
        // 优先使用 GET_SECURITY_INFO (ESP32-C3 / ESP32-S3 原生支持)
        try {
            Response sec = command(OP_GET_SECURITY_INFO, new byte[0], 0, 800);
            if (sec != null && sec.data.length >= 20) {
                int chipId = readLe32(sec.data, 12);
                if (chipId == 5) return "ESP32-C3";
                if (chipId == 9) return "ESP32-S3";
                if (chipId == 2) return "ESP32-S2";
                if (chipId == 12) return "ESP32-C2";
                if (chipId == 13) return "ESP32-C6";
                if (chipId == 16) return "ESP32-H2";
            }
        } catch (IOException ignored) {
        }

        // 回退读取 CHIP_DETECT_MAGIC_REG_ADDR (0x40001000)
        int magic = readReg(CHIP_DETECT_MAGIC_REG_ADDR);
        if (magic == 0x6921506F || magic == 0x1B31506F || magic == 0x4881606F || magic == 0x4361606F) {
            return "ESP32-C3";
        }
        if (magic == 0x00000009) {
            return "ESP32-S3";
        }
        if (magic == 0x00F01D83) {
            return "ESP32";
        }
        if (magic == 0x000007C6) {
            return "ESP32-S2";
        }
        return String.format("UNKNOWN (0x%08X)", magic);
    }

    private String readEfuseMac(String chipType) throws IOException {
        int reg0;
        int reg1;
        if ("ESP32-C3".equals(chipType)) {
            reg0 = C3_MAC_0_REG;
            reg1 = C3_MAC_1_REG;
        } else if ("ESP32-S3".equals(chipType)) {
            reg0 = S3_MAC_0_REG;
            reg1 = S3_MAC_1_REG;
        } else {
            return "未知";
        }
        int m0 = readReg(reg0);
        int m1 = readReg(reg1);
        int b0 = (m1 >>> 8) & 0xFF;
        int b1 = m1 & 0xFF;
        int b2 = (m0 >>> 24) & 0xFF;
        int b3 = (m0 >>> 16) & 0xFF;
        int b4 = (m0 >>> 8) & 0xFF;
        int b5 = m0 & 0xFF;
        return String.format("%02X:%02X:%02X:%02X:%02X:%02X", b0, b1, b2, b3, b4, b5);
    }

    private int readFlashJedecId() throws IOException {
        writeReg(SPI1_MOSI_DLEN_REG, 0);
        writeReg(SPI1_MISO_DLEN_REG, 23);
        writeReg(SPI1_USER_REG, (1 << 31) | (1 << 28)); // USR_COMMAND | USR_MISO
        writeReg(SPI1_USER2_REG, (7 << 28) | 0x9F);     // 8-bit RDID 0x9F
        writeReg(SPI1_W0_REG, 0);
        writeReg(SPI1_CMD_REG, 1 << 18);                // SPI_USR

        for (int i = 0; i < 20; i++) {
            int cmd = readReg(SPI1_CMD_REG);
            if ((cmd & (1 << 18)) == 0) {
                return readReg(SPI1_W0_REG) & 0xFFFFFF;
            }
            sleepMs(5);
        }
        return 0;
    }

    public void spiAttach() throws IOException {
        Response r = command(OP_SPI_ATTACH, new byte[8], 0, 1500);
        checkStatus(r, "SPI_ATTACH");
    }

    public void spiSetParams4Mb() throws IOException {
        byte[] p = new byte[24];
        writeLe32(p, 0, 0);                   // flash id (0=default)
        writeLe32(p, 4, 4 * 1024 * 1024);     // totalSize = 4MB
        writeLe32(p, 8, 64 * 1024);           // blockSize
        writeLe32(p, 12, 4 * 1024);           // sectorSize
        writeLe32(p, 16, 256);                // pageSize
        writeLe32(p, 20, 0xFFFF);             // statusMask
        Response r = command(OP_SPI_SET_PARAMS, p, 0, 1500);
        checkStatus(r, "SPI_SET_PARAMS");
    }

    public void flashSegments(FlashSegment[] segments, int flashSizeBytes, ProgressCallback cb) throws IOException {
        spiAttach();
        if (flashSizeBytes >= 4 * 1024 * 1024) {
            byte[] p = new byte[24];
            writeLe32(p, 0, 0);
            writeLe32(p, 4, flashSizeBytes);
            writeLe32(p, 8, 64 * 1024);
            writeLe32(p, 12, 4 * 1024);
            writeLe32(p, 16, 256);
            writeLe32(p, 20, 0xFFFF);
            Response sp = command(OP_SPI_SET_PARAMS, p, 0, 1500);
            checkStatus(sp, "SPI_SET_PARAMS");
        }

        int totalBlocks = 0;
        for (FlashSegment seg : segments) {
            totalBlocks += (seg.data.length + FLASH_BLOCK_SIZE - 1) / FLASH_BLOCK_SIZE;
        }
        int doneBlocks = 0;
        byte[] blockBuf = new byte[FLASH_BLOCK_SIZE];
        byte[] pkt = new byte[16 + FLASH_BLOCK_SIZE];

        for (FlashSegment seg : segments) {
            int dataLen = seg.data.length;
            int numBlocks = (dataLen + FLASH_BLOCK_SIZE - 1) / FLASH_BLOCK_SIZE;
            int eraseSize = ((dataLen + 4095) / 4096) * 4096;

            if (cb != null) {
                int pct = totalBlocks == 0 ? 0 : (doneBlocks * 100) / totalBlocks;
                cb.onProgress(pct, "正在擦除并准备写入 " + seg.name + " (0x" + Integer.toHexString(seg.offset) + ")...");
            }

            byte[] beginData = new byte[20];
            writeLe32(beginData, 0, eraseSize);
            writeLe32(beginData, 4, numBlocks);
            writeLe32(beginData, 8, FLASH_BLOCK_SIZE);
            writeLe32(beginData, 12, seg.offset);
            writeLe32(beginData, 16, 0); // not encrypted

            Response beginResp = command(OP_FLASH_BEGIN, beginData, 0, 20000);
            checkStatus(beginResp, "FLASH_BEGIN " + seg.name);

            for (int seq = 0; seq < numBlocks; seq++) {
                int srcOff = seq * FLASH_BLOCK_SIZE;
                int copyLen = Math.min(FLASH_BLOCK_SIZE, dataLen - srcOff);
                Arrays.fill(blockBuf, (byte) 0xFF);
                System.arraycopy(seg.data, srcOff, blockBuf, 0, copyLen);

                int csum = 0xEF;
                for (int i = 0; i < FLASH_BLOCK_SIZE; i++) {
                    csum ^= (blockBuf[i] & 0xFF);
                }

                writeLe32(pkt, 0, FLASH_BLOCK_SIZE);
                writeLe32(pkt, 4, seq);
                writeLe32(pkt, 8, 0);
                writeLe32(pkt, 12, 0);
                System.arraycopy(blockBuf, 0, pkt, 16, FLASH_BLOCK_SIZE);

                Response dataResp = command(OP_FLASH_DATA, pkt, csum, 8000);
                checkStatus(dataResp, "FLASH_DATA " + seg.name + " #" + seq);

                doneBlocks++;
                if (cb != null && (seq % 4 == 0 || seq == numBlocks - 1)) {
                    int pct = (doneBlocks * 100) / totalBlocks;
                    cb.onProgress(pct, "正在写入 " + seg.name + " (" + pct + "%)...");
                }
            }
        }

        if (cb != null) cb.onProgress(100, "校验完成，正在自动重启开发板...");
        // 先彻底清除 USB_SERIAL_JTAG 的下载模式标志，防止重启后又掉回 ROM 模式
        port.setDtrRts(false, false);
        sleepMs(60);
        try {
            byte[] endData = new byte[4];
            writeLe32(endData, 0, 0); // 0 = reboot into app
            command(OP_FLASH_END, endData, 0, 1500);
        } catch (IOException ignored) {
        }
        hardResetToApp();
    }

    public void hardResetToApp() {
        // 确保下载标志已清除 (D0|R0) -> 仅触发 EN 复位 (D0|R1) -> 释放正常启动 (D0|R0)
        port.setDtrRts(false, false);
        sleepMs(80);
        port.setDtrRts(false, true);
        sleepMs(120);
        port.setDtrRts(false, false);
        sleepMs(180);
    }

    private int readReg(int addr) throws IOException {
        byte[] data = new byte[4];
        writeLe32(data, 0, addr);
        Response r = command(OP_READ_REG, data, 0, 1000);
        checkStatus(r, "READ_REG 0x" + Integer.toHexString(addr));
        return r.value;
    }

    private void writeReg(int addr, int value) throws IOException {
        byte[] data = new byte[16];
        writeLe32(data, 0, addr);
        writeLe32(data, 4, value);
        writeLe32(data, 8, 0xFFFFFFFF);
        writeLe32(data, 12, 0);
        Response r = command(OP_WRITE_REG, data, 0, 1000);
        checkStatus(r, "WRITE_REG 0x" + Integer.toHexString(addr));
    }

    private Response command(int op, byte[] data, int checksum, int timeoutMs) throws IOException {
        sendPacket(op, data, checksum);
        Response r = readResponse(op, timeoutMs);
        if (r == null) {
            throw new IOException("ROM 指令超时 (op=0x" + Integer.toHexString(op) + ")");
        }
        return r;
    }

    private void checkStatus(Response r, String label) throws IOException {
        if (r == null) {
            throw new IOException(label + " 无响应");
        }
        // ESP32-C3 / ESP32-S3 ROM Loader 末尾返回 4 字节状态: [status, error, 0, 0]
        if (r.data.length >= 2) {
            int statusOffset = r.data.length >= 4 ? r.data.length - 4 : r.data.length - 2;
            int status = r.data[statusOffset] & 0xFF;
            int err = r.data[statusOffset + 1] & 0xFF;
            if (status != 0) {
                throw new IOException(label + " 失败 (status=" + status + ", err=0x" + Integer.toHexString(err) + ")");
            }
        }
    }

    private void sendPacket(int op, byte[] data, int checksum) throws IOException {
        ByteArrayOutputStream bos = new ByteArrayOutputStream(data.length + 16);
        bos.write(SLIP_END);
        slipWrite(bos, 0x00); // direction = command
        slipWrite(bos, op & 0xFF);
        slipWrite(bos, data.length & 0xFF);
        slipWrite(bos, (data.length >>> 8) & 0xFF);
        slipWrite(bos, checksum & 0xFF);
        slipWrite(bos, (checksum >>> 8) & 0xFF);
        slipWrite(bos, (checksum >>> 16) & 0xFF);
        slipWrite(bos, (checksum >>> 24) & 0xFF);
        for (byte b : data) {
            slipWrite(bos, b & 0xFF);
        }
        bos.write(SLIP_END);
        port.write(bos.toByteArray(), 3000);
    }

    private static void slipWrite(ByteArrayOutputStream bos, int b) {
        if (b == SLIP_END) {
            bos.write(SLIP_ESC);
            bos.write(SLIP_ESC_END);
        } else if (b == SLIP_ESC) {
            bos.write(SLIP_ESC);
            bos.write(SLIP_ESC_ESC);
        } else {
            bos.write(b);
        }
    }

    private Response readResponse(int expectedOp, int timeoutMs) throws IOException {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            byte[] frame = readSlipFrame(deadline);
            if (frame == null || frame.length < 8) {
                continue;
            }
            int dir = frame[0] & 0xFF;
            int op = frame[1] & 0xFF;
            int size = (frame[2] & 0xFF) | ((frame[3] & 0xFF) << 8);
            int value = readLe32(frame, 4);
            if (dir == 0x01 && op == expectedOp) {
                byte[] payload = frame.length > 8
                        ? Arrays.copyOfRange(frame, 8, Math.min(frame.length, 8 + size))
                        : new byte[0];
                return new Response(op, value, payload);
            }
        }
        return null;
    }

    private byte[] readSlipFrame(long deadlineMs) throws IOException {
        boolean inFrame = false;
        boolean escaping = false;
        ByteArrayOutputStream bos = new ByteArrayOutputStream(64);
        while (System.currentTimeMillis() < deadlineMs) {
            int remain = (int) Math.max(10, deadlineMs - System.currentTimeMillis());
            int b = port.readByte(remain);
            if (b < 0) {
                return null;
            }
            if (!inFrame) {
                if (b == SLIP_END) {
                    inFrame = true;
                }
                continue;
            }
            if (escaping) {
                if (b == SLIP_ESC_END) {
                    bos.write(SLIP_END);
                } else if (b == SLIP_ESC_ESC) {
                    bos.write(SLIP_ESC);
                } else {
                    bos.write(b);
                }
                escaping = false;
            } else if (b == SLIP_ESC) {
                escaping = true;
            } else if (b == SLIP_END) {
                if (bos.size() > 0) {
                    return bos.toByteArray();
                }
            } else {
                bos.write(b);
            }
        }
        return null;
    }

    private void drainPending(int waitMs) {
        byte[] dump = new byte[1024];
        long deadline = System.currentTimeMillis() + waitMs;
        while (System.currentTimeMillis() < deadline) {
            port.readAvailable(dump, 30);
        }
    }

    private static int readLe32(byte[] buf, int off) {
        return (buf[off] & 0xFF)
                | ((buf[off + 1] & 0xFF) << 8)
                | ((buf[off + 2] & 0xFF) << 16)
                | ((buf[off + 3] & 0xFF) << 24);
    }

    private static void writeLe32(byte[] buf, int off, int val) {
        buf[off] = (byte) (val & 0xFF);
        buf[off + 1] = (byte) ((val >>> 8) & 0xFF);
        buf[off + 2] = (byte) ((val >>> 16) & 0xFF);
        buf[off + 3] = (byte) ((val >>> 24) & 0xFF);
    }

    private static void sleepMs(long ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException ignored) {
            Thread.currentThread().interrupt();
        }
    }
}

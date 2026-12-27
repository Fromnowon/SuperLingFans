package com.zzh.superlingfans.ui;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Typeface;
import android.hardware.usb.UsbDevice;
import android.hardware.usb.UsbManager;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.Switch;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.blekey.BleKeyProtocol;
import com.zzh.superlingfans.blekey.BleKeyUsbClient;
import com.zzh.superlingfans.blekey.EspRomFlasher;
import com.zzh.superlingfans.blekey.MengZhuBackendClient;
import com.zzh.superlingfans.blekey.UsbSerialPort;
import com.zzh.superlingfans.blekey.WulingCloudKeyClient;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * 「菱粉蓝牙钥匙」纯原生车机面板（双标签页架构）。
 *
 * <p>标签 1（使用说明与激活码购买）：实时联动「五菱盟主」后台配置（设计思路、与无 ESP32 手机无感解锁对比、
 * 使用步骤、推荐硬件、最新 C3/S3 固件版本与闲鱼购买固件激活码二维码，断网自动使用本地缓存与内置兜底文案）。</p>
 *
 * <p>标签 2（刷机与控车调试）：支持 ESP32-C3 / ESP32-S3 激活码绑定、车机 USB 一键在线刷入/无损升级最新固件、
 * 自动写入 Ed25519 离线授权签名，并兼容旧版 v0.3.x 与新版 v0.4.x 的密钥写入、感应调参（含 HID 模式）、
 * 防盗配对管理与黑匣子日志查看。</p>
 */
final class BleKeyPanel {
    private static final int TONE_NEUTRAL = 0;
    private static final int TONE_WORKING = 1;
    private static final int TONE_SUCCESS = 2;
    private static final int TONE_ERROR = 3;

    private static final int TAB_GUIDE = 0;
    private static final int TAB_WORKBENCH = 1;

    private final NativeUiHostController host;
    private final BleKeyUsbClient usbClient;
    private final WulingCloudKeyClient cloudClient;
    private final MengZhuBackendClient backendClient;
    private final ExecutorService ioExecutor = Executors.newSingleThreadExecutor(r -> {
        Thread t = new Thread(r, "slf-ble-key");
        t.setDaemon(true);
        return t;
    });
    private final ExecutorService configExecutor = Executors.newSingleThreadExecutor(r -> {
        Thread t = new Thread(r, "slf-ble-key-cfg");
        t.setDaemon(true);
        return t;
    });

    @Nullable private ScrollView cachedScroll;
    @Nullable private LinearLayout cachedBody;
    private int activeTab = TAB_GUIDE;
    private boolean busy;
    private boolean syncingKey;
    private boolean flashingFw;
    private boolean loadingConfig;
    private boolean configLoadedOnce;
    private boolean destroyed;

    // 五菱盟主后台联动配置与二维码缓存
    @NonNull private MengZhuBackendClient.PublicConfig publicConfig;
    @Nullable private Bitmap qrBitmap;
    private String configSyncNote = "正在同步五菱盟主后台配置...";
    private int configSyncTone = TONE_NEUTRAL;

    // USB 与硬件状态（同时兼容 v0.3.x 与 v0.4.x）
    private String usbNotice = "未连接（请将 ESP32-C3 / ESP32-S3 插到车机数据 USB 口）";
    private int usbNoticeTone = TONE_NEUTRAL;
    @Nullable private BleKeyProtocol.DeviceStatus status;
    private String detectedChipType = "";
    private String detectedChipMac = "";
    private int detectedFlashMb = 0;

    // 激活码与刷机状态
    private String draftActivationCode = "";
    @NonNull private MengZhuBackendClient.CachedLicense cachedLicense;
    private String flashMode = "merged"; // "merged"（首次整片刷入）或 "app"（无损升级保留密钥）
    private int flashProgress = -1;
    private String flashHeadline = "待命：输入闲鱼购买的激活码并插上 ESP32-C3 / S3 即可在线刷入或无损升级固件。";
    private int flashTone = TONE_NEUTRAL;
    private final List<String> flashTimeline = new ArrayList<>();

    // 五菱密钥表单草稿（仅内存保存，密码写入成功后立即清空）
    private String draftMobile = "";
    private String draftPassword = "";
    private boolean configInitialized;
    private boolean draftEnabled = true;
    private int draftUnlockRssi = BleKeyProtocol.DEFAULT_UNLOCK_RSSI;
    private int draftLockRssi = BleKeyProtocol.DEFAULT_LOCK_RSSI;
    private int draftLockDelaySec = BleKeyProtocol.DEFAULT_LOCK_DELAY_SEC;
    private int draftHidMode = BleKeyProtocol.ProximitySettings.HID_MODE_MEDIA;

    // 拉取与写入密钥的分步状态轨迹
    private String syncHeadline = "待命：刷入并授权固件后，输入五菱账号密码一键拉取并写入密钥。";
    private int syncTone = TONE_NEUTRAL;
    private final List<String> syncTimeline = new ArrayList<>();
    private String blackboxLogs = "";

    BleKeyPanel(@NonNull NativeUiHostController host) {
        this.host = host;
        this.usbClient = new BleKeyUsbClient(host.activity);
        this.cloudClient = new WulingCloudKeyClient();
        this.backendClient = new MengZhuBackendClient();
        this.publicConfig = backendClient.loadCachedOrDefaultConfig(host.activity);
        this.cachedLicense = MengZhuBackendClient.loadCachedLicense(host.activity);
        this.draftActivationCode = cachedLicense.code;
        if (!cachedLicense.chipType.isEmpty()) {
            this.detectedChipType = MengZhuBackendClient.formatChipDisplay(cachedLicense.chipType);
        }
        if (!cachedLicense.chipMac.isEmpty()) {
            this.detectedChipMac = cachedLicense.chipMac;
        }
        byte[] cachedQrBytes = backendClient.loadCachedQrImage(host.activity);
        if (cachedQrBytes != null) {
            this.qrBitmap = decodeQrBitmap(cachedQrBytes);
        }

        this.usbClient.setListener(new BleKeyUsbClient.ConnectionListener() {
            @Override
            public void onPermissionResult(boolean granted, @NonNull String message) {
                host.main.post(() -> {
                    if (destroyed) return;
                    if (granted) {
                        usbNotice = "已获得 USB 授权，可点击刷新状态或直接刷入固件";
                        usbNoticeTone = TONE_WORKING;
                        rebuildIfAttached();
                        connectAndRefreshUsb();
                    } else {
                        usbNotice = message;
                        usbNoticeTone = TONE_ERROR;
                        host.toast(message);
                        rebuildIfAttached();
                    }
                });
            }

            @Override
            public void onDetached() {
                host.main.post(() -> {
                    if (destroyed) return;
                    status = null;
                    usbNotice = "USB 设备已拔出";
                    usbNoticeTone = TONE_NEUTRAL;
                    rebuildIfAttached();
                });
            }
        });
    }

    private NativeViews ui() {
        return host.ui;
    }

    /** 挂载到右侧主工作区；复用滚动容器，避免后台 runtime 刷新打断正在输入的表单。 */
    void attachTo(@NonNull LinearLayout workspace) {
        if (cachedScroll == null || cachedBody == null) {
            cachedBody = ui().column();
            ui().pad(cachedBody, 0, 0, 8, 24);
            cachedScroll = ui().scroll(cachedBody);
            cachedScroll.setTag("ble-key-panel-scroll");
            rebuildBody();
        } else if (cachedScroll.getParent() instanceof ViewGroup) {
            ((ViewGroup) cachedScroll.getParent()).removeView(cachedScroll);
        }
        workspace.addView(cachedScroll, new LinearLayout.LayoutParams(0, -1, 1));
        if (!configLoadedOnce) {
            configLoadedOnce = true;
            refreshRemoteConfig(false);
        }
    }

    /** 主题或屏幕尺寸变化时重置视图缓存。 */
    void invalidateTheme() {
        cachedScroll = null;
        cachedBody = null;
    }

    void destroy() {
        destroyed = true;
        draftPassword = "";
        setKeepScreenOn(false);
        usbClient.release();
        ioExecutor.shutdownNow();
        configExecutor.shutdownNow();
    }

    private void rebuildIfAttached() {
        if (destroyed || cachedBody == null) return;
        rebuildBody();
    }

    private void switchTab(int tab) {
        if (activeTab == tab) return;
        activeTab = tab;
        rebuildIfAttached();
        if (cachedScroll != null) {
            cachedScroll.post(() -> {
                if (cachedScroll != null) cachedScroll.scrollTo(0, 0);
            });
        }
    }

    private void rebuildBody() {
        if (cachedBody == null) return;
        NativeViews ui = ui();
        cachedBody.removeAllViews();

        // 顶部标题区 + 同步后台按钮
        LinearLayout heading = ui.row();
        LinearLayout titleBox = ui.column();
        titleBox.addView(ui.label(publicConfig.carGuide.title, 30, ui.text, true));
        ui.space(titleBox, 6);
        titleBox.addView(ui.label(publicConfig.carGuide.subtitle, 17, ui.muted, false));
        heading.addView(titleBox, NativeUiHostController.weight());
        ui.gap(heading, 12);
        NativeViews.ActionButton btnRefreshCfg = ui.button(
                loadingConfig ? "同步中..." : "同步后台配置",
                false, () -> refreshRemoteConfig(true));
        btnRefreshCfg.setEnabled(!loadingConfig);
        heading.addView(btnRefreshCfg);
        cachedBody.addView(heading);
        ui.space(cachedBody, 14);

        // 双标签切换栏（A 模式）
        LinearLayout tabBar = ui.row();
        ui.pad(tabBar, 8, 8, 8, 8);
        tabBar.setBackground(ui.background(ui.surface, 8));
        tabBar.setElevation(ui.px(1));
        tabBar.addView(buildTabButton(ui, "① 使用说明与激活码购买", activeTab == TAB_GUIDE,
                () -> switchTab(TAB_GUIDE)), new LinearLayout.LayoutParams(0, -2, 1));
        ui.gap(tabBar, 10);
        String workbenchTitle = usbClient.isConnected()
                ? "② 刷机与控车调试 · 已连接"
                : "② 刷机与控车调试";
        tabBar.addView(buildTabButton(ui, workbenchTitle, activeTab == TAB_WORKBENCH,
                () -> switchTab(TAB_WORKBENCH)), new LinearLayout.LayoutParams(0, -2, 1));
        cachedBody.addView(tabBar);
        ui.space(cachedBody, 16);

        if (activeTab == TAB_GUIDE) {
            renderGuideTab(ui);
        } else {
            renderWorkbenchTab(ui);
        }
    }

    private View buildTabButton(@NonNull NativeViews ui, @NonNull String label,
                                boolean selected, @NonNull Runnable action) {
        NativeViews.ActionButton btn = ui.button(label, selected, action);
        if (!selected) {
            btn.stage(label, ui.raised, ui.text, false);
        }
        return btn;
    }

    // ==================== 标签 1：使用说明与激活码购买 ====================

    private void renderGuideTab(@NonNull NativeViews ui) {
        // 可选公告横幅
        if (publicConfig.announcementEnabled
                && (!publicConfig.announcementTitle.isEmpty() || !publicConfig.announcementContent.isEmpty())) {
            LinearLayout banner = ui.column();
            ui.pad(banner, 20, 14, 20, 14);
            banner.setBackground(ui.background(ui.selected, 6));
            if (!publicConfig.announcementTitle.isEmpty()) {
                banner.addView(ui.label("公告 · " + publicConfig.announcementTitle, 20, ui.accent, true));
                ui.space(banner, 4);
            }
            if (!publicConfig.announcementContent.isEmpty()) {
                banner.addView(ui.label(publicConfig.announcementContent, 17, ui.text, false));
            }
            cachedBody.addView(banner);
            ui.space(cachedBody, 14);
        }

        // 卡片 1：整体设计思路
        LinearLayout ideaCard = cardContainer(ui);
        ideaCard.addView(ui.label("一、整体设计思路", 23, ui.text, true));
        ui.space(ideaCard, 10);
        ideaCard.addView(ui.label(publicConfig.carGuide.designIdea, 18, ui.body, false));
        cachedBody.addView(ideaCard);
        ui.space(cachedBody, 14);

        // 卡片 2：与不用 ESP32 的手机无感解锁区别
        LinearLayout diffCard = cardContainer(ui);
        diffCard.addView(ui.label("二、对比「不用 ESP32 的手机直接无感解锁」的区别", 23, ui.text, true));
        ui.space(diffCard, 10);
        diffCard.addView(ui.label(publicConfig.carGuide.comparison, 18, ui.body, false));
        cachedBody.addView(diffCard);
        ui.space(cachedBody, 14);

        // 卡片 3：大致使用方法 + 自购硬件清单
        LinearLayout usageCard = cardContainer(ui);
        usageCard.addView(ui.label("三、大致使用方法（车机 / 手机双向刷机）", 23, ui.text, true));
        ui.space(usageCard, 10);
        usageCard.addView(ui.label(publicConfig.carGuide.usageSteps, 18, ui.body, false));

        if (!publicConfig.recommendedHardware.isEmpty()) {
            ui.space(usageCard, 14);
            usageCard.addView(ui.divider());
            ui.space(usageCard, 12);
            usageCard.addView(ui.label("推荐自购硬件参考（用户自行购买）", 19, ui.muted, true));
            ui.space(usageCard, 8);
            for (MengZhuBackendClient.HardwareItem hw : publicConfig.recommendedHardware) {
                LinearLayout hwRow = ui.column();
                ui.pad(hwRow, 14, 10, 14, 10);
                hwRow.setBackground(ui.background(ui.raised, 6));
                String head = hw.name
                        + (hw.tag.isEmpty() ? "" : " · [" + hw.tag + "]")
                        + (hw.priceHint.isEmpty() ? "" : " · " + hw.priceHint);
                hwRow.addView(ui.label(head, 17, ui.text, true));
                if (!hw.note.isEmpty()) {
                    ui.space(hwRow, 4);
                    hwRow.addView(ui.label(hw.note, 15, ui.muted, false));
                }
                usageCard.addView(hwRow);
                ui.space(usageCard, 8);
            }
        }
        cachedBody.addView(usageCard);
        ui.space(cachedBody, 14);

        // 卡片 4：闲鱼购买固件激活码二维码（联动五菱盟主后台）+ 最新固件版本同步
        cachedBody.addView(buildPurchaseQrCard(ui));
    }

    private View buildPurchaseQrCard(@NonNull NativeViews ui) {
        LinearLayout card = cardContainer(ui);
        LinearLayout head = ui.row();
        head.addView(ui.label("四、" + publicConfig.carGuide.qrTitle, 23, ui.text, true),
                NativeUiHostController.weight());
        head.addView(ui.label(publicConfig.priceText, 24, ui.accent, true));
        card.addView(head);
        ui.space(card, 6);
        card.addView(ui.label(configSyncNote, 15, toneColor(ui, configSyncTone), false));
        ui.space(card, 14);

        LinearLayout contentRow = ui.row();
        contentRow.setGravity(Gravity.TOP);

        // 左侧二维码展示框
        LinearLayout qrBox = ui.column();
        qrBox.setGravity(Gravity.CENTER);
        ui.pad(qrBox, 12, 12, 12, 12);
        qrBox.setBackground(ui.background(Color.WHITE, 8));
        int qrSize = ui.px(210);
        if (qrBitmap != null) {
            ImageView iv = new ImageView(host.activity);
            iv.setImageBitmap(qrBitmap);
            iv.setScaleType(ImageView.ScaleType.FIT_CENTER);
            qrBox.addView(iv, new LinearLayout.LayoutParams(qrSize, qrSize));
        } else {
            TextView placeholder = ui.label(
                    publicConfig.xianyuQrUrl.isEmpty()
                            ? "暂未在五菱盟主后台\n上传闲鱼购买二维码\n\n上传后将自动显示"
                            : "二维码加载中或离线\n点击右侧按钮重试",
                    16, NativeViews.color("#596879"), false);
            placeholder.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(qrSize, qrSize);
            qrBox.addView(placeholder, lp);
        }
        contentRow.addView(qrBox, new LinearLayout.LayoutParams(-2, -2));
        ui.gap(contentRow, 22);

        // 右侧说明、最新固件同步摘要与快捷操作
        LinearLayout infoCol = ui.column();
        infoCol.addView(ui.label(publicConfig.productTitle, 21, ui.text, true));
        if (!publicConfig.productSubtitle.isEmpty()) {
            ui.space(infoCol, 4);
            infoCol.addView(ui.label(publicConfig.productSubtitle, 16, ui.muted, false));
        }
        ui.space(infoCol, 8);
        infoCol.addView(ui.label(publicConfig.carGuide.qrCaption, 17, ui.body, false));

        ui.space(infoCol, 12);
        LinearLayout fwBox = ui.column();
        ui.pad(fwBox, 14, 10, 14, 10);
        fwBox.setBackground(ui.background(ui.raised, 6));
        fwBox.addView(ui.label("五菱盟主云端最新固件同步", 17, ui.accent, true));
        ui.space(fwBox, 4);
        fwBox.addView(ui.label(formatCloudFirmwareLine("ESP32-C3", publicConfig.latestC3Merged, publicConfig.latestC3App),
                16, ui.text, false));
        ui.space(fwBox, 2);
        fwBox.addView(ui.label(formatCloudFirmwareLine("ESP32-S3", publicConfig.latestS3Merged, publicConfig.latestS3App),
                16, ui.text, false));
        infoCol.addView(fwBox);

        ui.space(infoCol, 14);
        LinearLayout btnRow = ui.row();
        NativeViews.ActionButton btnGoFlash = ui.button("已购激活码 · 前往刷机与调试 →", true,
                () -> switchTab(TAB_WORKBENCH));
        btnRow.addView(btnGoFlash);
        if (!publicConfig.xianyuCommand.isEmpty()) {
            ui.gap(btnRow, 12);
            NativeViews.ActionButton btnCopyCmd = ui.button("复制闲鱼口令", false,
                    () -> copyText("闲鱼购买口令", publicConfig.xianyuCommand));
            btnRow.addView(btnCopyCmd);
        }
        infoCol.addView(btnRow);

        if (!publicConfig.wechatId.isEmpty() || !publicConfig.supportNote.isEmpty()) {
            ui.space(infoCol, 12);
            String supportLine = (publicConfig.wechatId.isEmpty() ? "" : "售后微信号：" + publicConfig.wechatId + " · ")
                    + publicConfig.supportNote;
            infoCol.addView(ui.label(supportLine, 15, ui.muted, false));
        }

        contentRow.addView(infoCol, NativeUiHostController.weight());
        card.addView(contentRow);
        return card;
    }

    // ==================== 标签 2：刷机与控车调试 ====================

    private void renderWorkbenchTab(@NonNull NativeViews ui) {
        // 卡片 1：USB 连接与硬件实时状态（兼容 C3 / S3 与 v0.3.x / v0.4.x）
        cachedBody.addView(buildUsbStatusCard(ui));
        ui.space(cachedBody, 16);

        // 卡片 2：激活码验证与车机 USB 一键在线刷入/无损升级固件
        cachedBody.addView(buildFirmwareFlashCard(ui));
        ui.space(cachedBody, 16);

        // 卡片 3：五菱云端拉取密钥并写入菱粉钥匙
        cachedBody.addView(buildCloudKeyCard(ui));
        ui.space(cachedBody, 16);

        // 卡片 4：靠近感应调参（含 HID 模式）、手机蓝牙绑定提示与配对管理
        cachedBody.addView(buildProximityAndControlCard(ui));
        ui.space(cachedBody, 16);

        // 卡片 5：黑匣子日志
        cachedBody.addView(buildBlackboxCard(ui));
    }

    private View buildUsbStatusCard(@NonNull NativeViews ui) {
        LinearLayout card = cardContainer(ui);
        LinearLayout head = ui.row();
        head.addView(ui.label("1. USB 连接与硬件状态（ESP32-C3 / S3 通用）", 23, ui.text, true),
                NativeUiHostController.weight());
        String pillText = usbClient.isConnected() ? "● USB 已连接" : "○ 未连接";
        head.addView(ui.label(pillText, 18, usbClient.isConnected() ? ui.success : ui.warning, true));
        card.addView(head);
        ui.space(card, 10);

        card.addView(ui.label(usbNotice, 17, toneColor(ui, usbNoticeTone), false));
        ui.space(card, 14);

        LinearLayout actions = ui.row();
        NativeViews.ActionButton btnConnect = ui.button(
                usbClient.isConnected() ? "刷新硬件状态" : "连接 USB 钥匙",
                true, this::connectAndRefreshUsb);
        btnConnect.setEnabled(!busy);
        actions.addView(btnConnect);

        ui.gap(actions, 10);
        NativeViews.ActionButton btnDetectRom = ui.button("识别空白板型号/MAC", false, this::detectChipViaRom);
        btnDetectRom.setEnabled(!busy);
        actions.addView(btnDetectRom);

        ui.gap(actions, 10);
        NativeViews.ActionButton btnReboot = ui.button("硬件复位重启", false, this::hardResetBoard);
        btnReboot.setEnabled(!busy);
        actions.addView(btnReboot);

        if (usbClient.isConnected()) {
            ui.gap(actions, 10);
            NativeViews.ActionButton btnDisconnect = ui.button("断开 USB", false, () -> {
                usbClient.close();
                status = null;
                usbNotice = "已手动断开 USB 连接";
                usbNoticeTone = TONE_NEUTRAL;
                rebuildIfAttached();
            });
            btnDisconnect.setEnabled(!busy);
            actions.addView(btnDisconnect);
        }
        card.addView(actions);

        if (!detectedChipType.isEmpty() || !detectedChipMac.isEmpty()) {
            ui.space(card, 12);
            String hwSummary = "已识别芯片：" + (detectedChipType.isEmpty() ? "--" : detectedChipType)
                    + (detectedFlashMb > 0 ? " (" + detectedFlashMb + "MB)" : "")
                    + " · 硬件序列号 MAC：" + (detectedChipMac.isEmpty() ? "--" : detectedChipMac);
            card.addView(ui.label(hwSummary, 17, ui.accent, true));
        }

        if (status != null) {
            ui.space(card, 14);
            card.addView(ui.divider());
            ui.space(card, 10);

            String chipDesc = status.chipType.isEmpty()
                    ? (detectedChipType.isEmpty() ? "ESP32" : detectedChipType)
                    : MengZhuBackendClient.formatChipDisplay(status.chipType);
            String authDesc = status.hasLicenseField
                    ? (status.licensed
                            ? (hasLicenseMacMismatch()
                                    ? "板端已有离线授权（非本机激活码签发）"
                                    : "已激活 (" + (status.licenseTier.isEmpty() ? "diy" : status.licenseTier) + ")")
                            : "未写入授权签名")
                    : "旧版 v0.3 兼容模式（无需签名）";
            String hidDesc = status.hasHidModeField
                    ? (status.hidMode == BleKeyProtocol.ProximitySettings.HID_MODE_KEYBOARD_COMPAT ? "兼容键盘模式" : "标准媒体模式")
                    : "默认兼容模式";

            addStatusRow(ui, card, "广播名称 / 固件",
                    status.deviceName + " · " + (status.fwVersion.isEmpty() ? "--" : status.fwVersion)
                            + " · " + chipDesc + (status.flashMb > 0 ? " " + status.flashMb + "MB" : ""));
            addStatusRow(ui, card, "授权状态 / HID 模式", authDesc + " · " + hidDesc);
            addStatusRow(ui, card, "绑定车辆 / VIN",
                    status.hasKey
                            ? (status.carName.isEmpty() ? "已绑定" : status.carName)
                            + (status.vin.isEmpty() ? "" : " · " + status.vin)
                            : "尚未写入密钥");
            addStatusRow(ui, card, "车身蓝牙 MAC / Key",
                    (status.carMac.isEmpty() ? "未配置" : status.carMac)
                            + (status.bleKey.isEmpty() ? "" : " · key=" + status.bleKey));
            addStatusRow(ui, card, "车门锁 / T-Box",
                    (status.isUnlocked ? "已解锁" : "已闭锁")
                            + " · " + (status.isCarConnected ? "T-Box 已连接" : "T-Box 休眠省电")
                            + (status.lastActionFailed ? "（上次闭锁异常）" : ""));
            addStatusRow(ui, card, "手机链路 / RSSI",
                    (status.phoneConnected
                            ? (status.ownerVerified ? "已连接并验证车主手机" : "已连接（待加密验证）")
                            : "未连接")
                            + " · " + status.liveRssi + " dBm · 状态 " + status.state
                            + (status.countdown > 0 ? "（" + status.countdown + "s）" : ""));
            addStatusRow(ui, card, "蓝牙增益 / 防盗锁",
                    "+" + status.bleTxPowerDbm + " dBm · "
                            + (status.pairingLocked ? "唯一绑定已锁死" : "配对窗口已开放")
                            + " · 剩余内存 " + (status.freeHeap / 1024) + " KB");

            // 云端新版本提示
            MengZhuBackendClient.FirmwareMeta cloudLatest = findLatestFirmwareForCurrentChip();
            if (cloudLatest != null && !cloudLatest.version.isEmpty()
                    && !cloudLatest.version.equalsIgnoreCase(status.fwVersion)) {
                ui.space(card, 8);
                card.addView(ui.label(
                        "发现五菱盟主云端新固件：" + cloudLatest.version
                                + (cloudLatest.changelog.isEmpty() ? "" : "（" + cloudLatest.changelog + "）")
                                + "，可在下方选择「无损升级」保留密钥直接更新。",
                        17, ui.accent, true));
            }
        }
        return card;
    }

    private View buildFirmwareFlashCard(@NonNull NativeViews ui) {
        LinearLayout card = cardContainer(ui);
        LinearLayout head = ui.row();
        head.addView(ui.label("2. 激活码验证与在线刷入 / 升级固件", 23, ui.text, true),
                NativeUiHostController.weight());
        boolean macMismatch = hasLicenseMacMismatch();
        String licBadge = macMismatch
                ? "⚠ 当前硬件与缓存激活码不匹配"
                : (cachedLicense.hasLicenseSig() ? "● 本机已记住激活码" : "○ 待输入激活码");
        int licBadgeColor = macMismatch ? ui.warning : (cachedLicense.hasLicenseSig() ? ui.success : ui.muted);
        head.addView(ui.label(licBadge, 17, licBadgeColor, true));
        card.addView(head);
        if (macMismatch) {
            ui.space(card, 8);
            card.addView(ui.label(
                    "本机缓存激活码 " + cachedLicense.code + " 绑定硬件为 " + cachedLicense.chipMac
                            + "，当前接入硬件序列号为 " + detectedChipMac
                            + "，两者不一致！已禁止误写旧板授权签名，请更换为对应激活码。",
                    16, ui.warning, true));
        }
        ui.space(card, 8);
        card.addView(ui.label(
                "插上空白或旧版 ESP32-C3 / ESP32-S3 后，输入闲鱼购买的激活码即可在车机 USB 直接刷入最新固件（手机端「五菱盟主」App 也可刷入，双向通用，绝不锁芯片 eFuse）。",
                16, ui.muted, false));
        ui.space(card, 12);

        // 云端最新固件摘要条
        LinearLayout fwSummaryBox = ui.column();
        ui.pad(fwSummaryBox, 14, 10, 14, 10);
        fwSummaryBox.setBackground(ui.background(ui.raised, 6));
        fwSummaryBox.addView(ui.label(
                "云端同步最新固件 · "
                        + formatCloudFirmwareLine("C3", publicConfig.latestC3Merged, publicConfig.latestC3App)
                        + "  |  "
                        + formatCloudFirmwareLine("S3", publicConfig.latestS3Merged, publicConfig.latestS3App),
                16, ui.body, false));
        card.addView(fwSummaryBox);
        ui.space(card, 12);

        // 激活码输入框（独立整行，避免窄屏挤压）
        card.addView(ui.label("五菱盟主固件激活码（格式 WL-XXXX-XXXX-XXXX）", 17, ui.muted, false));
        ui.space(card, 6);
        EditText codeInput = buildInput(ui, "请输入或粘贴激活码", draftActivationCode,
                InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_CHARACTERS,
                text -> draftActivationCode = text);
        card.addView(codeInput, new LinearLayout.LayoutParams(-1, ui.px(66)));
        ui.space(card, 12);

        // 刷机模式选择（独立整行双等宽按钮，任何分辨率均不裁切）
        card.addView(ui.label("刷机模式", 17, ui.muted, false));
        ui.space(card, 6);
        LinearLayout modeBtns = ui.row();
        NativeViews.ActionButton btnMerged = ui.button("首次整片刷入 (merged)", "merged".equals(flashMode), () -> {
            flashMode = "merged";
            rebuildIfAttached();
        });
        if (!"merged".equals(flashMode)) btnMerged.stage("首次整片刷入 (merged)", ui.raised, ui.text, false);
        btnMerged.setEnabled(!busy);
        modeBtns.addView(btnMerged, new LinearLayout.LayoutParams(0, -2, 1));
        ui.gap(modeBtns, 10);
        NativeViews.ActionButton btnApp = ui.button("无损升级保留密钥 (app)", "app".equals(flashMode), () -> {
            flashMode = "app";
            rebuildIfAttached();
        });
        if (!"app".equals(flashMode)) btnApp.stage("无损升级保留密钥 (app)", ui.raised, ui.text, false);
        btnApp.setEnabled(!busy);
        modeBtns.addView(btnApp, new LinearLayout.LayoutParams(0, -2, 1));
        card.addView(modeBtns);
        ui.space(card, 14);

        // 操作按钮行
        LinearLayout actionRow = ui.row();
        NativeViews.ActionButton btnVerify = ui.button("① 验证并绑定激活码", false, this::runVerifyActivationCode);
        btnVerify.setEnabled(!busy);
        actionRow.addView(btnVerify);
        ui.gap(actionRow, 12);

        NativeViews.ActionButton btnFlash = ui.button(
                flashingFw ? "正在刷入固件..." : "② 一键在线刷入匹配固件",
                true, this::runCloudFlashFirmware);
        btnFlash.progress(flashingFw ? "正在刷入固件..." : "② 一键在线刷入匹配固件", flashingFw, true,
                Math.max(0, flashProgress));
        btnFlash.setEnabled(!busy);
        actionRow.addView(btnFlash);

        if (cachedLicense.hasLicenseSig() && !macMismatch) {
            ui.gap(actionRow, 12);
            NativeViews.ActionButton btnWriteLic = ui.button("补写离线授权", false, this::runRewriteLicenseOnly);
            btnWriteLic.setEnabled(!busy);
            actionRow.addView(btnWriteLic);
        }
        card.addView(actionRow);

        // 刷机进度条与轨迹
        ui.space(card, 14);
        LinearLayout progressBox = ui.column();
        ui.pad(progressBox, 16, 12, 16, 12);
        progressBox.setBackground(ui.background(ui.raised, 6));
        progressBox.addView(ui.label("刷机状态：" + flashHeadline, 18, toneColor(ui, flashTone), true));
        if (flashingFw || flashProgress >= 0) {
            ui.space(progressBox, 8);
            ProgressBar pb = new ProgressBar(host.activity, null, android.R.attr.progressBarStyleHorizontal);
            pb.setMax(100);
            pb.setProgress(Math.max(0, Math.min(100, flashProgress)));
            progressBox.addView(pb, new LinearLayout.LayoutParams(-1, ui.px(16)));
        }
        if (!flashTimeline.isEmpty()) {
            ui.space(progressBox, 8);
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < flashTimeline.size(); i++) {
                if (i > 0) sb.append('\n');
                sb.append(flashTimeline.get(i));
            }
            TextView trace = ui.label(sb.toString(), 15, ui.body, false);
            trace.setTypeface(Typeface.MONOSPACE);
            trace.setTextIsSelectable(true);
            progressBox.addView(trace);
        }
        card.addView(progressBox);
        return card;
    }

    private View buildCloudKeyCard(@NonNull NativeViews ui) {
        LinearLayout card = cardContainer(ui);
        card.addView(ui.label("3. 获取五菱密钥并写入菱粉钥匙", 23, ui.text, true));
        ui.space(card, 8);
        card.addView(ui.label(
                "仅在点击下方按钮时直连五菱官方接口拉取本车蓝牙密钥并写入 USB 钥匙，车机本地绝不保存你的账号和密码。",
                16, ui.muted, false));
        ui.space(card, 14);

        LinearLayout formRow = ui.row();
        LinearLayout mobileCol = ui.column();
        mobileCol.addView(ui.label("五菱 / 菱菱邦账号手机号", 17, ui.muted, false));
        ui.space(mobileCol, 6);
        EditText mobileInput = buildInput(ui, "请输入注册手机号", draftMobile,
                InputType.TYPE_CLASS_PHONE, text -> draftMobile = text);
        mobileCol.addView(mobileInput, new LinearLayout.LayoutParams(-1, ui.px(66)));
        formRow.addView(mobileCol, NativeUiHostController.weight());

        ui.gap(formRow, 16);

        LinearLayout pwdCol = ui.column();
        pwdCol.addView(ui.label("登录密码", 17, ui.muted, false));
        ui.space(pwdCol, 6);
        EditText pwdInput = buildInput(ui, "请输入五菱 App 登录密码", draftPassword,
                InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD,
                text -> draftPassword = text);
        pwdCol.addView(pwdInput, new LinearLayout.LayoutParams(-1, ui.px(66)));
        formRow.addView(pwdCol, NativeUiHostController.weight());

        card.addView(formRow);
        ui.space(card, 14);

        LinearLayout btnRow = ui.row();
        NativeViews.ActionButton btnSync = ui.button(
                syncingKey ? "正在同步并写入..." : "一键获取密钥并写入菱粉钥匙",
                true, this::startCloudSyncAndWrite);
        btnSync.progress(
                syncingKey ? "正在同步并写入..." : "一键获取密钥并写入菱粉钥匙",
                syncingKey, true, 0);
        btnSync.setEnabled(!busy);
        btnRow.addView(btnSync);

        ui.gap(btnRow, 12);
        NativeViews.ActionButton btnManual = ui.button("手动填入密钥", false, this::openManualKeyDialog);
        btnManual.setEnabled(!busy);
        btnRow.addView(btnManual);
        card.addView(btnRow);

        ui.space(card, 14);
        LinearLayout progressBox = ui.column();
        ui.pad(progressBox, 16, 12, 16, 12);
        progressBox.setBackground(ui.background(ui.raised, 6));
        progressBox.addView(ui.label("当前进度：" + syncHeadline, 18, toneColor(ui, syncTone), true));
        if (!syncTimeline.isEmpty()) {
            ui.space(progressBox, 8);
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < syncTimeline.size(); i++) {
                if (i > 0) sb.append('\n');
                sb.append(syncTimeline.get(i));
            }
            TextView trace = ui.label(sb.toString(), 15, ui.body, false);
            trace.setTypeface(Typeface.MONOSPACE);
            trace.setTextIsSelectable(true);
            progressBox.addView(trace);
        }
        card.addView(progressBox);
        return card;
    }

    private View buildProximityAndControlCard(@NonNull NativeViews ui) {
        LinearLayout card = cardContainer(ui);
        card.addView(ui.label("4. 靠近感应调参、HID 模式与配对管理", 23, ui.text, true));
        ui.space(card, 12);

        Switch enableSwitch = ui.vehicleSwitch("启用靠近自动开锁 / 离车自动闭锁", draftEnabled);
        enableSwitch.setOnCheckedChangeListener((buttonView, isChecked) -> draftEnabled = isChecked);
        card.addView(enableSwitch, new LinearLayout.LayoutParams(-1, -2));
        ui.space(card, 10);

        addSliderRow(ui, card, "靠近开锁门限（越靠近数值越大，建议 -62 ~ -68 dBm）",
                BleKeyProtocol.MIN_UNLOCK_RSSI, BleKeyProtocol.MAX_UNLOCK_RSSI, draftUnlockRssi, " dBm",
                val -> {
                    draftUnlockRssi = val;
                    if (draftUnlockRssi - draftLockRssi < BleKeyProtocol.MIN_HYSTERESIS_DB) {
                        draftLockRssi = Math.max(BleKeyProtocol.MIN_LOCK_RSSI, draftUnlockRssi - 12);
                    }
                });

        addSliderRow(ui, card, "离开闭锁门限（与开锁门限自动保持至少 10 dBm 回差）",
                BleKeyProtocol.MIN_LOCK_RSSI, BleKeyProtocol.MAX_LOCK_RSSI, draftLockRssi, " dBm",
                val -> draftLockRssi = val);

        addSliderRow(ui, card, "离车闭锁防抖延时（信号衰减或蓝牙断开后的倒计时）",
                BleKeyProtocol.MIN_LOCK_DELAY_SEC, BleKeyProtocol.MAX_LOCK_DELAY_SEC, draftLockDelaySec, " 秒",
                val -> draftLockDelaySec = val);

        // v0.4.x HID 模式切换（旧版 v0.3.x 固件会自动忽略该字段，完全兼容）
        ui.space(card, 8);
        card.addView(ui.label("蓝牙 HID 伪装模式（新版 v0.4.x 生效，切换后需重启并重新配对）", 17, ui.muted, false));
        ui.space(card, 8);
        LinearLayout hidRow = ui.row();
        boolean isMedia = draftHidMode == BleKeyProtocol.ProximitySettings.HID_MODE_MEDIA;
        NativeViews.ActionButton btnMedia = ui.button("标准媒体模式（不遮挡 iPhone 软键盘）", isMedia, () -> {
            draftHidMode = BleKeyProtocol.ProximitySettings.HID_MODE_MEDIA;
            rebuildIfAttached();
        });
        if (!isMedia) btnMedia.stage("标准媒体模式（不遮挡 iPhone 软键盘）", ui.raised, ui.text, false);
        btnMedia.setEnabled(!busy);
        hidRow.addView(btnMedia, new LinearLayout.LayoutParams(0, -2, 1));
        ui.gap(hidRow, 10);
        NativeViews.ActionButton btnKb = ui.button("兼容键盘模式（增强回连）", !isMedia, () -> {
            draftHidMode = BleKeyProtocol.ProximitySettings.HID_MODE_KEYBOARD_COMPAT;
            rebuildIfAttached();
        });
        if (isMedia) btnKb.stage("兼容键盘模式（增强回连）", ui.raised, ui.text, false);
        btnKb.setEnabled(!busy);
        hidRow.addView(btnKb, new LinearLayout.LayoutParams(0, -2, 1));
        card.addView(hidRow);

        ui.space(card, 14);
        NativeViews.ActionButton btnSaveCfg = ui.button("保存感应参数到菱粉钥匙", true, this::saveProximityConfig);
        btnSaveCfg.setEnabled(!busy);
        card.addView(btnSaveCfg);

        ui.space(card, 18);
        card.addView(ui.divider());
        ui.space(card, 14);

        LinearLayout pairTipBox = ui.column();
        ui.pad(pairTipBox, 16, 12, 16, 12);
        pairTipBox.setBackground(ui.background(ui.raised, 6));
        pairTipBox.addView(ui.label("手机蓝牙绑定与上车使用提示", 19, ui.accent, true));
        ui.space(pairTipBox, 6);
        String bleNameHint = (status != null && !status.deviceName.isEmpty())
                ? "当前设备蓝牙名称为 " + status.deviceName + "（通用命名格式为 MengZhuKey-C3-XX 或 MengZhuKey-S3-XX）"
                : "蓝牙名称格式一般为 MengZhuKey-C3-XX 或 MengZhuKey-S3-XX（若为旧版固件则为 LingFen-Key-S3）";
        pairTipBox.addView(ui.label(
                "请打开手机蓝牙（而非车机蓝牙）搜索并配对 ESP32 设备，" + bleNameHint
                        + "。\n配对成功后，将 ESP32 改接到车上 OBD 供电（建议选择带低压断电保护的 12V 转 5V 降压线），即可离近自动开锁、离远自动锁车。",
                17, ui.body, false));
        card.addView(pairTipBox);

        ui.space(card, 16);
        card.addView(ui.label("手机防盗绑定管理", 19, ui.muted, true));
        ui.space(card, 10);

        LinearLayout bondRow = ui.row();
        NativeViews.ActionButton btnOpenPair = ui.button("开放 60s 新手机配对窗口", false, this::openPairingWindow);
        btnOpenPair.setEnabled(!busy);
        bondRow.addView(btnOpenPair);
        ui.gap(bondRow, 12);
        NativeViews.ActionButton btnClearBonds = ui.button("清空全部已绑定手机", false,
                () -> host.confirm("清空已绑定手机",
                        "清空后原绑定手机将断开并需重新在系统蓝牙中搜索设备名称配对，确定继续？",
                        this::clearAllBonds));
        btnClearBonds.stage("清空全部已绑定手机", ui.dangerFill, Color.WHITE, false);
        btnClearBonds.setEnabled(!busy);
        bondRow.addView(btnClearBonds);
        card.addView(bondRow);

        return card;
    }

    private View buildBlackboxCard(@NonNull NativeViews ui) {
        LinearLayout card = cardContainer(ui);
        LinearLayout head = ui.row();
        head.addView(ui.label("5. 菱粉钥匙黑匣子日志", 23, ui.text, true), NativeUiHostController.weight());
        NativeViews.ActionButton btnRead = ui.button("读取日志", true, this::fetchBlackboxLogs);
        btnRead.setEnabled(!busy);
        head.addView(btnRead);
        ui.gap(head, 10);
        NativeViews.ActionButton btnCopy = ui.button("复制", false, () -> copyText("黑匣子日志", blackboxLogs));
        head.addView(btnCopy);
        ui.gap(head, 10);
        NativeViews.ActionButton btnClear = ui.button("清空", false, this::clearBlackboxLogs);
        btnClear.setEnabled(!busy);
        head.addView(btnClear);
        card.addView(head);
        ui.space(card, 12);

        TextView logView = ui.label(
                blackboxLogs.isEmpty() ? "点击「读取日志」查看 ESP32 的 SPIFFS 持久化运行与蓝牙握手记录。" : blackboxLogs,
                15, ui.body, false);
        logView.setTypeface(Typeface.MONOSPACE);
        logView.setTextIsSelectable(true);
        ui.pad(logView, 14, 12, 14, 12);
        logView.setBackground(ui.background(ui.raised, 6));
        card.addView(logView, new LinearLayout.LayoutParams(-1, -2));
        return card;
    }

    // ==================== 五菱盟主后台配置与二维码同步 ====================

    private void refreshRemoteConfig(boolean userTriggered) {
        if (loadingConfig) return;
        loadingConfig = true;
        configSyncNote = "正在从五菱盟主后台同步说明文案、二维码与最新固件信息...";
        configSyncTone = TONE_WORKING;
        rebuildIfAttached();

        configExecutor.execute(() -> {
            try {
                MengZhuBackendClient.PublicConfig cfg = backendClient.fetchPublicConfig(host.activity);
                Bitmap fetchedQr = null;
                if (!cfg.xianyuQrUrl.isEmpty()) {
                    try {
                        byte[] imgBytes = backendClient.fetchAndCacheQrImage(host.activity, cfg.xianyuQrUrl);
                        if (imgBytes != null) {
                            fetchedQr = decodeQrBitmap(imgBytes);
                        }
                    } catch (Exception ignored) {
                        byte[] fallback = backendClient.loadCachedQrImage(host.activity);
                        if (fallback != null) fetchedQr = decodeQrBitmap(fallback);
                    }
                }
                final Bitmap finalQr = fetchedQr;
                postUi(() -> {
                    loadingConfig = false;
                    publicConfig = cfg;
                    if (finalQr != null) {
                        qrBitmap = finalQr;
                    } else if (cfg.xianyuQrUrl.isEmpty()) {
                        qrBitmap = null;
                    }
                    configSyncNote = "已与五菱盟主后台实时同步"
                            + (cfg.updatedAt.isEmpty() ? "" : " · 更新时间 " + cfg.updatedAt);
                    configSyncTone = TONE_SUCCESS;
                    if (userTriggered) {
                        host.toast("已同步五菱盟主最新配置与固件信息");
                    }
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    loadingConfig = false;
                    configSyncNote = "当前处于离线/缓存模式（无法连接五菱盟主后台：" + e.getMessage() + "）";
                    configSyncTone = TONE_NEUTRAL;
                    if (userTriggered) {
                        host.toast("同步失败，当前展示本地缓存文案");
                    }
                    rebuildIfAttached();
                });
            }
        });
    }

    // ==================== ROM 芯片识别、激活码绑定与车机 USB 在线刷机 ====================

    private void detectChipViaRom() {
        if (busy) return;
        BleKeyUsbClient.DevicePrepareResult prep = usbClient.prepareRawUsbDevice();
        if (prep.device == null) {
            usbNotice = prep.message;
            usbNoticeTone = prep.permissionRequested ? TONE_WORKING : TONE_ERROR;
            host.toast(prep.message);
            rebuildIfAttached();
            return;
        }
        final UsbDevice dev = prep.device;
        final UsbManager mgr = usbClient.getUsbManager();
        if (mgr == null) return;

        busy = true;
        usbNotice = "正在通过 ROM Bootloader 识别芯片型号与出厂序列号...";
        usbNoticeTone = TONE_WORKING;
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            try (UsbSerialPort port = UsbSerialPort.open(mgr, dev, 115200)) {
                EspRomFlasher flasher = new EspRomFlasher(port);
                flasher.connect((pct, text) -> postUi(() -> {
                    usbNotice = text;
                    rebuildIfAttached();
                }));
                EspRomFlasher.ChipInfo info = flasher.readChipInfo();
                flasher.hardResetToApp();

                postUi(() -> {
                    busy = false;
                    detectedChipType = MengZhuBackendClient.formatChipDisplay(info.chipType);
                    detectedChipMac = info.chipMac;
                    if (info.flashSizeMb > 0) detectedFlashMb = info.flashSizeMb;
                    if (hasLicenseMacMismatch()) {
                        usbNotice = "序列号不匹配：当前硬件 " + info.chipMac
                                + " 与本机缓存激活码（" + cachedLicense.code + "，绑定 " + cachedLicense.chipMac + "）不一致！";
                        usbNoticeTone = TONE_ERROR;
                        host.toast("当前硬件与缓存激活码绑定序列号不一致");
                    } else {
                        usbNotice = "识别成功：" + detectedChipType
                                + " · 序列号 " + info.chipMac
                                + (info.flashSizeMb > 0 ? " · Flash " + info.flashSizeMb + "MB" : "");
                        usbNoticeTone = TONE_SUCCESS;
                        host.toast("芯片识别成功：" + detectedChipType);
                    }
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    usbNotice = "ROM 芯片识别失败：" + e.getMessage();
                    usbNoticeTone = TONE_ERROR;
                    host.toast("识别失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void hardResetBoard() {
        if (busy) return;
        BleKeyUsbClient.DevicePrepareResult prep = usbClient.prepareRawUsbDevice();
        if (prep.device == null) {
            host.toast(prep.message);
            return;
        }
        final UsbDevice dev = prep.device;
        final UsbManager mgr = usbClient.getUsbManager();
        if (mgr == null) return;

        busy = true;
        usbNotice = "正在复位重启 ESP32...";
        usbNoticeTone = TONE_WORKING;
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            try (UsbSerialPort port = UsbSerialPort.open(mgr, dev, 115200)) {
                new EspRomFlasher(port).hardResetToApp();
                postUi(() -> {
                    busy = false;
                    status = null;
                    usbNotice = "已发送硬件复位信号，请等待 2 秒后点击「连接 USB 钥匙」刷新状态";
                    usbNoticeTone = TONE_SUCCESS;
                    host.toast("硬件已复位重启");
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    usbNotice = "复位失败：" + e.getMessage();
                    usbNoticeTone = TONE_ERROR;
                    host.toast("复位失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void runVerifyActivationCode() {
        if (busy) return;
        final String code = draftActivationCode.trim().toUpperCase(Locale.US);
        if (code.length() < 8) {
            host.toast("请输入完整的激活码（格式如 WL-XXXX-XXXX-XXXX）");
            return;
        }
        BleKeyUsbClient.DevicePrepareResult prep = usbClient.prepareRawUsbDevice();
        if (prep.device == null) {
            usbNotice = prep.message;
            usbNoticeTone = prep.permissionRequested ? TONE_WORKING : TONE_ERROR;
            pushFlashStep(TONE_ERROR, prep.message);
            host.toast(prep.message);
            rebuildIfAttached();
            return;
        }
        final UsbDevice dev = prep.device;
        final UsbManager mgr = usbClient.getUsbManager();
        if (mgr == null) return;

        busy = true;
        flashTimeline.clear();
        pushFlashStep(TONE_WORKING, "[1/2] 正在读取 ESP32 型号与出厂硬件序列号...");
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            try {
                EspRomFlasher.ChipInfo info;
                try (UsbSerialPort port = UsbSerialPort.open(mgr, dev, 115200)) {
                    EspRomFlasher flasher = new EspRomFlasher(port);
                    flasher.connect((pct, text) -> postUi(() -> {
                        flashHeadline = text;
                        rebuildIfAttached();
                    }));
                    info = flasher.readChipInfo();
                    flasher.hardResetToApp();
                }

                String apiChip = MengZhuBackendClient.normalizeApiChipType(info.chipType);
                if (apiChip == null) {
                    throw new IllegalStateException("暂仅支持 ESP32-C3 与 ESP32-S3，当前检测到：" + info.chipType);
                }

                postUi(() -> {
                    detectedChipType = MengZhuBackendClient.formatChipDisplay(apiChip);
                    detectedChipMac = info.chipMac;
                    if (info.flashSizeMb > 0) detectedFlashMb = info.flashSizeMb;
                    pushFlashStep(TONE_WORKING, "[2/2] 已识别 " + detectedChipType + " (" + info.chipMac + ")，正在联网验证激活码...");
                    rebuildIfAttached();
                });

                MengZhuBackendClient.LicenseVerifyResult verified =
                        backendClient.verifyLicense(code, info.chipMac, apiChip);
                MengZhuBackendClient.CachedLicense lic = new MengZhuBackendClient.CachedLicense(
                        verified.code, verified.chipMac, verified.chipType, verified.tier, verified.licenseSig);
                MengZhuBackendClient.saveCachedLicense(host.activity, lic);

                postUi(() -> {
                    busy = false;
                    cachedLicense = lic;
                    draftActivationCode = verified.code;
                    if (!verified.recommendedMode.isEmpty()) {
                        flashMode = verified.recommendedMode;
                    }
                    String msg = verified.firstBind
                            ? "激活码已首次绑定本板 (" + verified.chipMac + ")，现在可点击「一键在线刷入匹配固件」！"
                            : "激活验证通过（历史已绑定本板，累计刷机 " + verified.flashCount + " 次，推荐模式 " + flashMode + "）。";
                    pushFlashStep(TONE_SUCCESS, msg);
                    host.toast("激活码验证通过！");
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    pushFlashStep(TONE_ERROR, "激活验证失败：" + e.getMessage());
                    host.toast("激活失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void runCloudFlashFirmware() {
        if (busy) return;
        final String code = draftActivationCode.trim().toUpperCase(Locale.US);
        if (code.length() < 8) {
            host.toast("请先输入完整的激活码（格式如 WL-XXXX-XXXX-XXXX）");
            return;
        }
        BleKeyUsbClient.DevicePrepareResult prep = usbClient.prepareRawUsbDevice();
        if (prep.device == null) {
            usbNotice = prep.message;
            usbNoticeTone = prep.permissionRequested ? TONE_WORKING : TONE_ERROR;
            pushFlashStep(TONE_ERROR, prep.message);
            host.toast(prep.message);
            rebuildIfAttached();
            return;
        }
        final UsbDevice dev = prep.device;
        final UsbManager mgr = usbClient.getUsbManager();
        if (mgr == null) return;

        final String selectedMode = flashMode;
        busy = true;
        flashingFw = true;
        flashProgress = 0;
        flashTimeline.clear();
        setKeepScreenOn(true);
        pushFlashStep(TONE_WORKING, "[1/5] 正在进入 ROM 下载模式并校验芯片型号...");
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            String fwVersion = "";
            String apiChip = "";
            String chipMac = "";
            try {
                MengZhuBackendClient.DecryptedFirmwareBundle bundle;
                try (UsbSerialPort port = UsbSerialPort.open(mgr, dev, 115200)) {
                    EspRomFlasher flasher = new EspRomFlasher(port);
                    flasher.connect((pct, text) -> postUi(() -> {
                        flashProgress = pct;
                        flashHeadline = text;
                        rebuildIfAttached();
                    }));
                    EspRomFlasher.ChipInfo ci = flasher.readChipInfo();
                    String normalizedChip = MengZhuBackendClient.normalizeApiChipType(ci.chipType);
                    if (normalizedChip == null) {
                        flasher.hardResetToApp();
                        throw new IllegalStateException("暂仅支持 ESP32-C3 与 ESP32-S3，检测到：" + ci.chipType);
                    }
                    apiChip = normalizedChip;
                    chipMac = ci.chipMac;
                    final String dispChip = MengZhuBackendClient.formatChipDisplay(normalizedChip);
                    final int fMb = ci.flashSizeMb;

                    postUi(() -> {
                        detectedChipType = dispChip;
                        detectedChipMac = ci.chipMac;
                        if (fMb > 0) detectedFlashMb = fMb;
                        pushFlashStep(TONE_WORKING, "[2/5] 校验激活码并从五菱盟主云端拉取 " + dispChip + " (" + selectedMode + ") 加密固件...");
                        rebuildIfAttached();
                    });

                    // 先确保激活码已完成绑定（首次新码直接一键刷机也能一步完成！）
                    MengZhuBackendClient.LicenseVerifyResult verified =
                            backendClient.verifyLicense(code, ci.chipMac, normalizedChip);
                    bundle = backendClient.downloadEncryptedFirmware(
                            verified.code, ci.chipMac, normalizedChip, selectedMode);
                    fwVersion = bundle.version;

                    final String verCopy = fwVersion;
                    postUi(() -> {
                        pushFlashStep(TONE_WORKING, "[3/5] 固件 " + verCopy + " 内存解密与 SHA-256 校验通过，开始写入 Flash...");
                        rebuildIfAttached();
                    });

                    int flashSizeBytes = (fMb >= 4 ? fMb : 4) * 1024 * 1024;
                    String segName = "merged".equals(bundle.mode)
                            ? ("整包固件 (" + bundle.version + ")")
                            : ("升级固件 (" + bundle.version + ")");
                    try {
                        flasher.flashSegments(
                                new EspRomFlasher.FlashSegment[]{
                                        new EspRomFlasher.FlashSegment(segName, bundle.flashOffset, bundle.plainBytes)
                                },
                                flashSizeBytes,
                                (pct, text) -> postUi(() -> {
                                    flashProgress = pct;
                                    flashHeadline = text;
                                    rebuildIfAttached();
                                }));
                    } finally {
                        Arrays.fill(bundle.plainBytes, (byte) 0);
                    }
                }

                MengZhuBackendClient.CachedLicense updatedLic = new MengZhuBackendClient.CachedLicense(
                        code, chipMac, apiChip, bundle.licenseTier, bundle.licenseSig);
                MengZhuBackendClient.saveCachedLicense(host.activity, updatedLic);

                postUi(() -> {
                    cachedLicense = updatedLic;
                    flashProgress = 95;
                    pushFlashStep(TONE_WORKING, "[4/5] 固件烧写完成，等待 ESP32 重启并自动写入 Ed25519 离线授权签名...");
                    rebuildIfAttached();
                });

                try {
                    Thread.sleep(2200L);
                } catch (InterruptedException ignored) {
                }

                BleKeyProtocol.DeviceStatus afterStatus = writeLicenseWithRetries(bundle.licenseSig, bundle.licenseTier);
                backendClient.reportFlashResult(code, chipMac, apiChip, fwVersion, selectedMode, true, "");

                final String finalVer = fwVersion;
                final BleKeyProtocol.DeviceStatus finalStatus = afterStatus;
                postUi(() -> {
                    busy = false;
                    flashingFw = false;
                    flashProgress = 100;
                    setKeepScreenOn(false);
                    if (finalStatus != null) {
                        applyDeviceStatus(finalStatus);
                        usbNotice = "刷机完成 · 已连接 " + usbClient.getConnectedDeviceSummary();
                        usbNoticeTone = TONE_SUCCESS;
                        pushFlashStep(TONE_SUCCESS,
                                "[5/5] 固件 " + finalVer + " 刷入并自动完成离线授权！接下来可在下方写入五菱车辆密钥。");
                        host.toast("固件 " + finalVer + " 刷入并授权成功！");
                    } else {
                        pushFlashStep(TONE_SUCCESS,
                                "[5/5] 固件 " + finalVer + " 已刷入成功！若车机重新枚举 USB 需再次授权，请点击「补写离线授权」。");
                        host.toast("固件已刷入，请确认 USB 权限后补写授权");
                    }
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                if (!chipMac.isEmpty() && !apiChip.isEmpty()) {
                    backendClient.reportFlashResult(code, chipMac, apiChip, fwVersion, selectedMode,
                            false, e.getMessage() == null ? "flash_error" : e.getMessage());
                }
                postUi(() -> {
                    busy = false;
                    flashingFw = false;
                    flashProgress = -1;
                    setKeepScreenOn(false);
                    pushFlashStep(TONE_ERROR, "在线刷机失败：" + e.getMessage());
                    host.toast("刷机失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void runRewriteLicenseOnly() {
        if (busy) return;
        if (!cachedLicense.hasLicenseSig()) {
            host.toast("本地尚无授权签名，请先验证激活码");
            return;
        }
        if (hasLicenseMacMismatch()) {
            String msg = "当前硬件序列号 " + detectedChipMac + " 与本机缓存激活码（"
                    + cachedLicense.code + "，绑定 " + cachedLicense.chipMac + "）不一致，已阻止误写！";
            pushFlashStep(TONE_ERROR, msg);
            host.toast("序列号不一致，已阻止补写授权");
            rebuildIfAttached();
            return;
        }
        busy = true;
        pushFlashStep(TONE_WORKING, "正在向 ESP32 写入本地缓存的 Ed25519 离线授权签名...");
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            BleKeyProtocol.DeviceStatus st = writeLicenseWithRetries(cachedLicense.licenseSig, cachedLicense.tier);
            postUi(() -> {
                busy = false;
                if (st != null) {
                    applyDeviceStatus(st);
                    pushFlashStep(TONE_SUCCESS, "离线授权签名写入成功！");
                    host.toast("离线授权写入成功！");
                } else {
                    pushFlashStep(TONE_ERROR, "补写授权失败：请先确认已连接 USB 钥匙并已允许 USB 权限。");
                    host.toast("补写授权失败");
                }
                rebuildIfAttached();
            });
        });
    }

    @Nullable
    private BleKeyProtocol.DeviceStatus writeLicenseWithRetries(@NonNull String sigHex, @NonNull String tier) {
        if (sigHex.trim().isEmpty()) return null;
        String cmd = BleKeyProtocol.buildSetLicenseCommand(sigHex, tier);
        for (int attempt = 1; attempt <= 6; attempt++) {
            final int curAttempt = attempt;
            postUi(() -> {
                flashHeadline = "正在自动写入离线 Ed25519 授权签名 (" + curAttempt + "/6)...";
                rebuildIfAttached();
            });
            try {
                if (!usbClient.isConnected()) {
                    BleKeyUsbClient.ConnectResult res = usbClient.connect();
                    if (!res.connected) {
                        Thread.sleep(1000L);
                        continue;
                    }
                }
                BleKeyProtocol.CommandReply reply = usbClient.executeCommand(cmd);
                if (reply.ok) {
                    Thread.sleep(300L);
                    return usbClient.queryStatus();
                }
            } catch (Exception ignored) {
                usbClient.close();
            }
            try {
                Thread.sleep(1000L);
            } catch (InterruptedException ignored) {
                break;
            }
        }
        return null;
    }

    // ==================== 原有 USB 状态、五菱密钥、调参、控车与日志 ====================

    private void connectAndRefreshUsb() {
        if (busy) return;
        busy = true;
        usbNotice = "正在扫描并连接车机 USB 口上的 ESP32 蓝牙钥匙...";
        usbNoticeTone = TONE_WORKING;
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            try {
                if (!usbClient.isConnected()) {
                    BleKeyUsbClient.ConnectResult res = usbClient.connect();
                    if (!res.connected) {
                        postUi(() -> {
                            busy = false;
                            usbNotice = res.message;
                            usbNoticeTone = res.permissionRequested ? TONE_WORKING : TONE_ERROR;
                            rebuildIfAttached();
                        });
                        return;
                    }
                }
                BleKeyProtocol.DeviceStatus st = usbClient.queryStatus();
                postUi(() -> {
                    busy = false;
                    applyDeviceStatus(st);
                    usbNotice = "已连接 " + usbClient.getConnectedDeviceSummary() + " · 通信正常";
                    usbNoticeTone = TONE_SUCCESS;
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    usbNotice = "读取运行状态失败：" + e.getMessage() + "（若是空白开发板请直接点「识别空白板型号/MAC」或输入激活码刷机）";
                    usbNoticeTone = TONE_ERROR;
                    rebuildIfAttached();
                });
            }
        });
    }

    private void startCloudSyncAndWrite() {
        if (busy) return;
        final String mobile = draftMobile.trim();
        final String password = draftPassword.trim();
        if (mobile.isEmpty() || password.isEmpty()) {
            host.toast("请先输入五菱账号手机号和登录密码");
            return;
        }

        busy = true;
        syncingKey = true;
        syncTimeline.clear();
        pushSyncStep(TONE_WORKING, "[1/6] 账号登录中...");
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            WulingCloudKeyClient.FetchResult fetch = cloudClient.fetchVehicleBleKey(
                    mobile, password,
                    (step, total, message) -> postUi(() -> {
                        pushSyncStep(TONE_WORKING, "[" + step + "/" + total + "] " + message);
                        rebuildIfAttached();
                    }));

            if (!fetch.ok || fetch.credentials == null) {
                postUi(() -> {
                    busy = false;
                    syncingKey = false;
                    pushSyncStep(TONE_ERROR, "拉取失败：" + fetch.message);
                    host.toast(fetch.message);
                    rebuildIfAttached();
                });
                return;
            }

            postUi(() -> {
                pushSyncStep(TONE_WORKING, "[5/6] 密钥正在写入菱粉钥匙...");
                rebuildIfAttached();
            });

            try {
                if (!usbClient.isConnected()) {
                    BleKeyUsbClient.ConnectResult connRes = usbClient.connect();
                    if (!connRes.connected) {
                        postUi(() -> {
                            busy = false;
                            syncingKey = false;
                            usbNotice = connRes.message;
                            usbNoticeTone = connRes.permissionRequested ? TONE_WORKING : TONE_ERROR;
                            pushSyncStep(TONE_ERROR, "密钥已从云端获取，但 USB 写入中止：" + connRes.message);
                            host.toast(connRes.message);
                            rebuildIfAttached();
                        });
                        return;
                    }
                }

                long unixSec = fetch.serverTimeSec > 1700000000L
                        ? fetch.serverTimeSec
                        : (System.currentTimeMillis() / 1000L);
                String cmd = BleKeyProtocol.buildSetKeyCommand(fetch.credentials, unixSec);
                BleKeyProtocol.CommandReply reply = usbClient.executeCommand(cmd);
                if (!reply.ok) {
                    throw new IllegalStateException(reply.message.isEmpty() ? "固件拒绝写入密钥" : reply.message);
                }

                BleKeyProtocol.DeviceStatus updated = usbClient.queryStatus();
                postUi(() -> {
                    busy = false;
                    syncingKey = false;
                    draftPassword = "";
                    applyDeviceStatus(updated);
                    usbNotice = "已连接 " + usbClient.getConnectedDeviceSummary() + " · 密钥已生效";
                    usbNoticeTone = TONE_SUCCESS;
                    pushSyncStep(TONE_SUCCESS, "[6/6] 密钥写入成功！已同步车机时间并刷新硬件状态");
                    host.toast("密钥写入成功！");
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    syncingKey = false;
                    pushSyncStep(TONE_ERROR, "密钥写入菱粉钥匙失败：" + e.getMessage());
                    host.toast("写入失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void openManualKeyDialog() {
        NativeViews ui = ui();
        LinearLayout body = host.dialog("手动填入车辆蓝牙密钥");
        body.addView(ui.label("适合已有蓝牙密钥的高级用户，离线直接通过 USB 写入 ESP32 蓝牙钥匙。", 18, ui.muted, false));
        ui.space(body, 14);

        final String[] vals = new String[] {
                status != null ? status.carMac : "",
                "",
                "",
                "",
                status != null ? status.vin : "",
                status != null ? status.carName : ""
        };
        String[] labels = {"车身蓝牙 MAC（如 AA:BB:CC:DD:EE:FF）", "bleKey（8位十六进制，如 0012ABCD）",
                "masterKey（32位十六进制）", "masterRandom（32位十六进制）", "车辆 VIN（选填）", "车型名称（选填）"};
        for (int i = 0; i < labels.length; i++) {
            final int idx = i;
            body.addView(ui.label(labels[i], 18, ui.muted, false));
            ui.space(body, 6);
            EditText input = buildInput(ui, labels[i], vals[i], InputType.TYPE_CLASS_TEXT, s -> vals[idx] = s);
            body.addView(input, new LinearLayout.LayoutParams(-1, ui.px(66)));
            ui.space(body, 10);
        }

        LinearLayout footer = host.dialogFooter();
        if (footer != null) {
            footer.addView(ui.button("写入菱粉钥匙", true, () -> {
                BleKeyProtocol.CarKeyCredentials creds = new BleKeyProtocol.CarKeyCredentials(
                        BleKeyProtocol.formatMac(vals[0]),
                        BleKeyProtocol.formatBleKey(vals[1]),
                        vals[2].trim(),
                        vals[3].trim(),
                        vals[4].trim(),
                        vals[5].trim());
                if (!creds.isValid()) {
                    host.toast("MAC、bleKey、masterKey、masterRandom 为必填项");
                    return;
                }
                host.closeDialog();
                writeManualCredentials(creds);
            }));
        }
    }

    private void writeManualCredentials(@NonNull BleKeyProtocol.CarKeyCredentials creds) {
        if (busy) return;
        busy = true;
        syncTimeline.clear();
        pushSyncStep(TONE_WORKING, "密钥正在写入菱粉钥匙（手动模式）...");
        rebuildIfAttached();

        ioExecutor.execute(() -> {
            try {
                ensureUsbConnectedOnWorker();
                BleKeyProtocol.CommandReply reply = usbClient.executeCommand(
                        BleKeyProtocol.buildSetKeyCommand(creds, System.currentTimeMillis() / 1000L));
                if (!reply.ok) {
                    throw new IllegalStateException(reply.message.isEmpty() ? "写入失败" : reply.message);
                }
                BleKeyProtocol.DeviceStatus updated = usbClient.queryStatus();
                postUi(() -> {
                    busy = false;
                    applyDeviceStatus(updated);
                    pushSyncStep(TONE_SUCCESS, "密钥写入成功！（手动模式）");
                    host.toast("密钥写入成功！");
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    pushSyncStep(TONE_ERROR, "手动写入失败：" + e.getMessage());
                    host.toast("写入失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void saveProximityConfig() {
        BleKeyProtocol.ProximitySettings settings = new BleKeyProtocol.ProximitySettings(
                draftEnabled, draftUnlockRssi, draftLockRssi, draftLockDelaySec, draftHidMode);
        draftUnlockRssi = settings.unlockRssi;
        draftLockRssi = settings.lockRssi;
        draftLockDelaySec = settings.lockDelaySec;
        draftHidMode = settings.hidMode;
        runSimpleUsbCommand(BleKeyProtocol.buildSetConfigCommand(settings),
                "感应参数已保存（开 " + settings.unlockRssi + " / 关 "
                        + settings.lockRssi + " dBm · " + settings.lockDelaySec + "s）");
    }

    private void openPairingWindow() {
        runSimpleUsbCommand(BleKeyProtocol.buildOpenPairingCommand(60),
                "已开放 60 秒新手机配对窗口，请在手机蓝牙中搜索设备名称配对");
    }

    private void clearAllBonds() {
        runSimpleUsbCommand(BleKeyProtocol.buildClearBondsCommand(),
                "已清空全部手机绑定并开启 60 秒配对窗口");
    }

    private void fetchBlackboxLogs() {
        if (busy) return;
        busy = true;
        rebuildIfAttached();
        ioExecutor.execute(() -> {
            try {
                ensureUsbConnectedOnWorker();
                String logs = usbClient.fetchBlackboxLogs(4000);
                postUi(() -> {
                    busy = false;
                    blackboxLogs = logs.isEmpty() ? "（暂无黑匣子日志记录）" : logs;
                    host.toast("已读取最新黑匣子日志");
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    host.toast("读取日志失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void clearBlackboxLogs() {
        if (busy) return;
        busy = true;
        rebuildIfAttached();
        ioExecutor.execute(() -> {
            try {
                ensureUsbConnectedOnWorker();
                BleKeyProtocol.CommandReply reply = usbClient.executeCommand(BleKeyProtocol.buildClearLogsCommand());
                postUi(() -> {
                    busy = false;
                    if (reply.ok) {
                        blackboxLogs = "";
                        host.toast("黑匣子日志已清空");
                    } else {
                        host.toast("清空失败：" + reply.message);
                    }
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    host.toast("清空日志失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void runSimpleUsbCommand(@NonNull String cmd, @NonNull String successToast) {
        if (busy) return;
        busy = true;
        rebuildIfAttached();
        ioExecutor.execute(() -> {
            try {
                ensureUsbConnectedOnWorker();
                BleKeyProtocol.CommandReply reply = usbClient.executeCommand(cmd);
                if (!reply.ok) {
                    throw new IllegalStateException(reply.message.isEmpty() ? "硬件执行失败" : reply.message);
                }
                BleKeyProtocol.DeviceStatus updated = usbClient.queryStatus();
                postUi(() -> {
                    busy = false;
                    applyDeviceStatus(updated);
                    host.toast(successToast);
                    rebuildIfAttached();
                });
            } catch (Exception e) {
                postUi(() -> {
                    busy = false;
                    host.toast("操作失败：" + e.getMessage());
                    rebuildIfAttached();
                });
            }
        });
    }

    private void ensureUsbConnectedOnWorker() throws Exception {
        if (usbClient.isConnected()) return;
        BleKeyUsbClient.ConnectResult res = usbClient.connect();
        if (!res.connected) {
            throw new IllegalStateException(res.message);
        }
    }

    private boolean hasLicenseMacMismatch() {
        return cachedLicense.hasLicenseSig()
                && !cachedLicense.chipMac.trim().isEmpty()
                && !detectedChipMac.trim().isEmpty()
                && !cachedLicense.chipMac.trim().equalsIgnoreCase(detectedChipMac.trim());
    }

    private void applyDeviceStatus(@NonNull BleKeyProtocol.DeviceStatus st) {
        this.status = st;
        if (!st.chipType.isEmpty()) {
            this.detectedChipType = MengZhuBackendClient.formatChipDisplay(st.chipType);
        }
        if (!st.chipMac.isEmpty()) {
            this.detectedChipMac = st.chipMac;
        }
        if (st.flashMb > 0) {
            this.detectedFlashMb = st.flashMb;
        }
        if (hasLicenseMacMismatch()) {
            this.usbNotice = "序列号不匹配：当前硬件 " + st.chipMac
                    + " 与本机缓存激活码（" + cachedLicense.code + "，绑定 " + cachedLicense.chipMac + "）不一致！";
            this.usbNoticeTone = TONE_ERROR;
        }
        if (!configInitialized || !busy) {
            this.draftEnabled = st.proxEnabled;
            this.draftUnlockRssi = st.unlockRssi;
            this.draftLockRssi = st.lockRssi;
            this.draftLockDelaySec = st.lockDelaySec;
            if (st.hasHidModeField) {
                this.draftHidMode = st.hidMode;
            }
            this.configInitialized = true;
        }
    }

    @Nullable
    private MengZhuBackendClient.FirmwareMeta findLatestFirmwareForCurrentChip() {
        String chip = status != null && !status.chipType.isEmpty() ? status.chipType : detectedChipType;
        if (chip.isEmpty()) return null;
        return publicConfig.latestForChip(chip, "app");
    }

    private static String formatCloudFirmwareLine(@NonNull String label,
                                                  @Nullable MengZhuBackendClient.FirmwareMeta merged,
                                                  @Nullable MengZhuBackendClient.FirmwareMeta app) {
        String ver = app != null ? app.version : (merged != null ? merged.version : "暂未发布");
        String note = app != null && !app.changelog.isEmpty()
                ? app.changelog
                : (merged != null ? merged.changelog : "");
        return label + "：" + ver + (note.isEmpty() ? "" : "（" + note + "）");
    }

    @Nullable
    private static Bitmap decodeQrBitmap(@NonNull byte[] bytes) {
        try {
            return BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
        } catch (Exception ignored) {
            return null;
        }
    }

    private void pushFlashStep(int tone, @NonNull String text) {
        this.flashTone = tone;
        this.flashHeadline = text;
        String time = new SimpleDateFormat("HH:mm:ss", Locale.US).format(new Date());
        this.flashTimeline.add("[" + time + "] " + text);
        while (this.flashTimeline.size() > 12) {
            this.flashTimeline.remove(0);
        }
    }

    private void pushSyncStep(int tone, @NonNull String text) {
        this.syncTone = tone;
        this.syncHeadline = text;
        String time = new SimpleDateFormat("HH:mm:ss", Locale.US).format(new Date());
        this.syncTimeline.add("[" + time + "] " + text);
        while (this.syncTimeline.size() > 12) {
            this.syncTimeline.remove(0);
        }
    }

    private void setKeepScreenOn(boolean keepOn) {
        postUi(() -> {
            if (host.activity.getWindow() == null) return;
            if (keepOn) {
                host.activity.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } else {
                host.activity.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }
        });
    }

    private LinearLayout cardContainer(@NonNull NativeViews ui) {
        LinearLayout card = ui.column();
        ui.pad(card, 24, 20, 24, 20);
        card.setBackground(ui.background(ui.surface, 6));
        card.setElevation(ui.px(1));
        return card;
    }

    private void addStatusRow(@NonNull NativeViews ui, @NonNull LinearLayout parent,
                              @NonNull String label, @NonNull String value) {
        LinearLayout row = ui.row();
        ui.pad(row, 0, 6, 0, 6);
        TextView k = ui.label(label, 17, ui.muted, false);
        row.addView(k, new LinearLayout.LayoutParams(ui.px(195), -2));
        TextView v = ui.label(value, 17, ui.text, true);
        v.setTextIsSelectable(true);
        row.addView(v, NativeUiHostController.weight());
        parent.addView(row);
    }

    private EditText buildInput(@NonNull NativeViews ui, @NonNull String hint, @NonNull String value,
                                int inputType, @NonNull java.util.function.Consumer<String> onChange) {
        EditText edit = new EditText(host.activity);
        edit.setHint(hint);
        edit.setHintTextColor(ui.muted);
        edit.setTextColor(ui.text);
        edit.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 19);
        edit.setInputType(inputType);
        edit.setSingleLine(true);
        edit.setBackground(ui.background(ui.raised, 6));
        ui.pad(edit, 16, 10, 16, 10);
        edit.setText(value);
        edit.setSelection(value.length());
        edit.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {}
            @Override public void afterTextChanged(Editable s) {
                onChange.accept(s == null ? "" : s.toString());
            }
        });
        return edit;
    }

    private void addSliderRow(@NonNull NativeViews ui, @NonNull LinearLayout parent,
                              @NonNull String title, int min, int max, int current,
                              @NonNull String unit, @NonNull java.util.function.IntConsumer onChanged) {
        LinearLayout header = ui.row();
        header.addView(ui.label(title, 17, ui.muted, false), NativeUiHostController.weight());
        TextView valLabel = ui.label(current + unit, 19, ui.accent, true);
        header.addView(valLabel);
        parent.addView(header);
        ui.space(parent, 4);

        SeekBar bar = new SeekBar(host.activity);
        bar.setMax(max - min);
        bar.setProgress(Math.max(0, Math.min(max - min, current - min)));
        bar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override
            public void onProgressChanged(SeekBar seekBar, int progress, boolean fromUser) {
                int v = min + progress;
                valLabel.setText(v + unit);
                if (fromUser) {
                    onChanged.accept(v);
                }
            }
            @Override public void onStartTrackingTouch(SeekBar seekBar) {}
            @Override public void onStopTrackingTouch(SeekBar seekBar) {}
        });
        parent.addView(bar, new LinearLayout.LayoutParams(-1, ui.px(54)));
        ui.space(parent, 8);
    }

    private int toneColor(@NonNull NativeViews ui, int tone) {
        switch (tone) {
            case TONE_WORKING: return ui.accent;
            case TONE_SUCCESS: return ui.success;
            case TONE_ERROR:   return ui.danger;
            default:           return ui.muted;
        }
    }

    private void copyText(@NonNull String label, @NonNull String value) {
        if (value.isEmpty()) {
            host.toast("暂无可复制的内容");
            return;
        }
        ClipboardManager cm = (ClipboardManager) host.activity.getSystemService(Context.CLIPBOARD_SERVICE);
        if (cm != null) {
            cm.setPrimaryClip(ClipData.newPlainText(label, value));
            host.toast("已复制到剪贴板");
        }
    }

    private void postUi(@NonNull Runnable r) {
        host.main.post(() -> {
            if (!destroyed) r.run();
        });
    }
}

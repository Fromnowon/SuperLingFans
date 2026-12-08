package com.zzh.superlingfans.hook;

import android.os.Build;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;

import java.util.Locale;

/** 解析车机档案。Android 13 与历史 F511S 代码统一对应华勤车机；Android 9 才细分车型。 */
public final class VehicleProfileResolver {
    private static final String ANDROID_13_HUAQIN_MODEL = "HUAQIN";

    interface ShellCommandExecutor {
        @NonNull
        String execute(@NonNull String command);
    }

    public static final class Profile {
        public final String model;
        public final String modelCode;
        public final String project;
        public final String modelLabel;
        public final String source;
        public final String serial;
        public final String display;
        public final String systemVersionCode;
        public final int sdkInt;
        public final boolean known;

        private Profile(@NonNull String model,
                         @NonNull String modelCode,
                         @NonNull String project,
                         @NonNull String source,
                         @NonNull String serial,
                         @NonNull String display,
                         @NonNull String systemVersionCode,
                         int sdkInt) {
            this.model = model;
            this.modelCode = modelCode;
            this.project = project;
            this.modelLabel = labelFor(model);
            this.source = source;
            this.serial = serial;
            this.display = display;
            this.systemVersionCode = systemVersionCode;
            this.sdkInt = sdkInt;
            this.known = HookCatalog.isKnownModel(model);
        }

        @NonNull
        static Profile releaseContract(@NonNull String model, @NonNull String display,
                                       @NonNull String systemVersionCode, int sdkInt) {
            return releaseContract(model, "", "", display, systemVersionCode, sdkInt);
        }

        @NonNull
        static Profile releaseContract(@NonNull String model, @NonNull String modelCode,
                                       @NonNull String display,
                                       @NonNull String systemVersionCode, int sdkInt) {
            return releaseContract(model, modelCode, "", display, systemVersionCode, sdkInt);
        }

        @NonNull
        static Profile releaseContract(@NonNull String model, @NonNull String modelCode,
                                       @NonNull String project, @NonNull String display,
                                       @NonNull String systemVersionCode, int sdkInt) {
            return new Profile(model, modelCode, project, "release", "", display,
                    systemVersionCode, sdkInt);
        }

        @NonNull
        public String supportReason() {
            return known ? "" : "未识别车机，已停止车机专用功能";
        }

        @NonNull
        public String toJson() {
            return "{\"model\":\"" + json(model)
                    + "\",\"modelCode\":\"" + json(modelCode)
                    + "\",\"project\":\"" + json(project)
                    + "\",\"modelLabel\":\"" + json(modelLabel)
                    + "\",\"source\":\"" + json(source)
                    + "\",\"serial\":\"" + json(serial)
                    + "\",\"display\":\"" + json(display)
                    + "\",\"systemVersionCode\":\"" + json(systemVersionCode)
                    + "\",\"sdk\":" + sdkInt
                    + ",\"known\":" + known + "}";
        }

        @NonNull
        private static String json(@NonNull String value) {
            return value.replace("\\", "\\\\").replace("\"", "\\\"")
                    .replace("\n", "\\n").replace("\r", "\\r");
        }
    }

    private final ShellCommandExecutor shellCommandExecutor;
    private volatile Profile cached = unknownProfile();
    private volatile String manualModel = "";

    public VehicleProfileResolver(@NonNull AdbShellClient adbClient) {
        this(adbClient::execute);
    }

    VehicleProfileResolver(@NonNull ShellCommandExecutor shellCommandExecutor) {
        this.shellCommandExecutor = shellCommandExecutor;
    }

    @NonNull
    public Profile resolve() {
        int sdk = readSdkInt();
        if (sdk == Build.VERSION_CODES.TIRAMISU) {
            return remember(ANDROID_13_HUAQIN_MODEL, "sdk:android13_huaqin", sdk);
        }

        String manual = manualModel();
        if (HookCatalog.isKnownModel(manual)) {
            return remember(manual, "manual", sdk);
        }

        String settingsModel = normalize(read("settings get global tice_car_model"));
        if (HookCatalog.isKnownModel(settingsModel)) {
            return remember(settingsModel, "settings:tice_car_model", sdk);
        }

        String jenkinsDevice = read("getprop ro.vendor.jenkins_target_device");
        String jenkinsModel = normalize(jenkinsDevice);
        if (HookCatalog.isKnownModel(jenkinsModel)) {
            return remember(jenkinsModel, "property:ro.vendor.jenkins_target_device", sdk,
                    jenkinsDevice);
        }

        String serial = firstNonEmpty(
                read("getprop ro.boot.serialno"),
                read("getprop ro.serialno"));
        String serialModel = modelFromSerial(serial);
        if (HookCatalog.isKnownModel(serialModel)) {
            return remember(serialModel, "serial", sdk);
        }

        String productModel = normalize(read("getprop ro.product.model"));
        if (HookCatalog.isKnownModel(productModel)) {
            return remember(productModel, "property:ro.product.model", sdk);
        }

        return remember(HookCatalog.UNKNOWN_MODEL, "unknown", sdk);
    }

    @NonNull
    public Profile current() {
        return cached;
    }

    /** 手动车型覆盖；空串表示恢复自动识别。 */
    public void setManualModel(@Nullable String model) {
        manualModel = normalize(model);
    }

    @NonNull
    public String manualModel() {
        return manualModel;
    }

    private Profile remember(@NonNull String model, @NonNull String source, int sdk) {
        return remember(model, source, sdk, "");
    }

    private Profile remember(@NonNull String model, @NonNull String source, int sdk,
                             @NonNull String knownJenkinsDevice) {
        String serial = firstNonEmpty(
                read("getprop ro.boot.serialno"),
                read("getprop ro.serialno"));
        String display = read("getprop ro.build.display.id");
        String systemVersionCode = parseSystemVersionCode(display);
        if (systemVersionCode.isEmpty()) {
            String mpuVersion = read("getprop persist.vendor.sgmw.mpu.version");
            if (mpuVersion.length() >= 3) {
                systemVersionCode = mpuVersion.substring(mpuVersion.length() - 3);
            }
        }
        String modelCode = normalizeModelCode(firstNonEmpty(
                read("getprop persist.vendor.sgmw.vehicle.model"),
                read("getprop persist.vendor.exconfig.sensorsdata.carseries")));
        if (modelCode.isEmpty() && !"sdk:android13_huaqin".equals(source)) {
            modelCode = normalizeModelCode(read("settings get global tice_car_model"));
        }
        String rawProject = !knownJenkinsDevice.isEmpty()
                ? knownJenkinsDevice
                : ("BINGO_SERIES".equals(model) ? read("getprop ro.vendor.jenkins_target_device") : "");
        String project = rawProject.trim().toUpperCase(Locale.ROOT);
        cached = new Profile(model, modelCode, project, source, serial, display, systemVersionCode, sdk);
        return cached;
    }

    private int readSdkInt() {
        return parseInt(read("getprop ro.build.version.sdk"), Build.VERSION.SDK_INT);
    }

    @NonNull
    private String read(@NonNull String command) {
        String output = shellCommandExecutor.execute(command);
        if (output == null || output.startsWith("ADB_")) {
            return "";
        }
        int newline = output.indexOf('\n');
        return (newline >= 0 ? output.substring(0, newline) : output).trim();
    }

    @NonNull
    private static String normalize(@NonNull String raw) {
        String value = raw.trim();
        if (value.isEmpty() || "null".equalsIgnoreCase(value)
                || "unknown".equalsIgnoreCase(value) || "0".equals(value)) {
            return "";
        }
        String upper = value.toUpperCase(Locale.ROOT);
        if (upper.startsWith("E260MCE") || upper.startsWith("E260M")
                || upper.startsWith("EQ260_MCE") || upper.startsWith("BINGO")
                || upper.startsWith("缤果") || "BINGO_SERIES".equals(upper)) {
            return "BINGO_SERIES";
        }
        if (upper.startsWith("E260S")) return "E260S";
        if (upper.startsWith("F511S") || "HUAQIN".equals(upper)) {
            return ANDROID_13_HUAQIN_MODEL;
        }
        if (upper.startsWith("F510C") || "510C".equals(upper)
                || upper.startsWith("510C")) return "F510C";
        if (upper.startsWith("F510S") || "510S".equals(upper)
                || upper.startsWith("510S")) return "F510S";
        if (upper.startsWith("F410S") || "410S".equals(upper)
                || upper.startsWith("410S")) return "F410S";
        if (upper.startsWith("EQ100L")) return "EQ100L";
        if (upper.startsWith("EQ100") || upper.startsWith("Q100")) return "EQ100";
        return value;
    }

    @NonNull
    private static String normalizeModelCode(@NonNull String raw) {
        String upper = raw.trim().toUpperCase(Locale.ROOT);
        if (upper.startsWith("F520M")) return "F520M0";
        if (upper.startsWith("F610S")) return "F610S";
        if (upper.startsWith("F511S")) return "F511S";
        return upper;
    }

    @NonNull
    private static String modelFromSerial(@NonNull String serial) {
        String upper = serial.trim().toUpperCase(Locale.ROOT);
        if (upper.startsWith("AEFMF664")) return "F510S";
        if (upper.startsWith("AEFWF664DS")) return "F510C";
        return "";
    }

    @NonNull
    private static String firstNonEmpty(@NonNull String first, @NonNull String second) {
        return first.trim().isEmpty() ? second.trim() : first.trim();
    }

    private static int parseInt(@NonNull String value, int fallback) {
        try {
            return Integer.parseInt(value.trim());
        } catch (Exception ignored) {
            return fallback;
        }
    }

    @NonNull
    private static String parseSystemVersionCode(@NonNull String display) {
        String value = display.trim();
        if (value.isEmpty()) {
            return "";
        }
        if (value.startsWith("V") || value.startsWith("v")) {
            value = value.substring(1);
        }
        String[] parts = value.split("\\.");
        if (parts.length < 3) {
            return "";
        }
        String code = parts[1] + parts[2];
        while (code.length() > 1 && code.startsWith("0")) {
            code = code.substring(1);
        }
        for (int index = 0; index < code.length(); index++) {
            if (!Character.isDigit(code.charAt(index))) {
                return "";
            }
        }
        return code;
    }

    @NonNull
    private static Profile unknownProfile() {
        return new Profile(HookCatalog.UNKNOWN_MODEL, "", "", "unknown", "", "", "",
                Build.VERSION.SDK_INT);
    }

    @NonNull
    private static String labelFor(@NonNull String model) {
        switch (model) {
            case "F510C": return "星光系列";
            case "F510S": return "星光 S 24 款";
            case "HUAQIN": return "华勤车机";
            case "EQ100":
            case "EQ100L": return "云朵系列";
            case "BINGO_SERIES": return "缤果系列";
            default: return model;
        }
    }
}

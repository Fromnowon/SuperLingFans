package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookSystemUiPlans.*;
import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Option;
import com.zzh.superlingfans.hook.HookCatalog.Variant;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

/** Resolves System UI plans for the selected vehicle. */
final class HookSystemUiVariants {
    static final String FULLSCREEN_GESTURE_DEFAULT =
            "{\"schemaVersion\":2,\"sensitivity\":\"standard\","
                    + "\"feedback\":{\"trailEnabled\":false,\"toastEnabled\":true},"
                    + "\"gestures\":{"
                    + "\"2_up\":{\"type\":\"none\"},\"2_down\":{\"type\":\"none\"},"
                    + "\"2_left\":{\"type\":\"none\"},\"2_right\":{\"type\":\"none\"},"
                    + "\"3_up\":{\"type\":\"none\"},\"3_down\":{\"type\":\"none\"},"
                    + "\"3_left\":{\"type\":\"none\"},\"3_right\":{\"type\":\"none\"},"
                    + "\"4_up\":{\"type\":\"none\"},\"4_down\":{\"type\":\"none\"},"
                    + "\"4_left\":{\"type\":\"none\"},\"4_right\":{\"type\":\"none\"},"
                    + "\"5_up\":{\"type\":\"none\"},\"5_down\":{\"type\":\"none\"},"
                    + "\"5_left\":{\"type\":\"none\"},\"5_right\":{\"type\":\"none\"}}}";

    private HookSystemUiVariants() {
    }

    @Nullable
    static Variant resolveChargePopup(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(CHARGE_POPUP_F520M0);
        }
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return new Variant(CHARGE_POPUP_HUAQIN);
        }
        return isModel(profile, "F510S") && profile.systemVersionCode.startsWith("2")
                ? new Variant(CHARGE_POPUP_F510S) : null;
    }

    @Nullable
    static Variant resolveTrafficSignal(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(TRAFFIC_SIGNAL_F520M);
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(TRAFFIC_SIGNAL_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveIdleLoad(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F510S")) return new Variant(IDLE_LOAD_F510S);
        if (isModel(profile, "F410S")) return new Variant(IDLE_LOAD_F410S);
        return isModel(profile, "E260S") ? new Variant(IDLE_LOAD_E260S) : null;
    }

    @Nullable
    static Variant resolveThirdPartyMusic(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(THIRD_PARTY_MUSIC_F520M0);
        }
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(THIRD_PARTY_MUSIC_F410S);
        }
        if (isModel(profile, "F510S")) return new Variant(THIRD_PARTY_MUSIC_F510S);
        if (isModel(profile, "BINGO_SERIES")) return new Variant(THIRD_PARTY_MUSIC_BINGO);
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(THIRD_PARTY_MUSIC_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveHomeButtonRework(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F510C")) return new Variant(HOME_REWORK_F510C);
        if (isModel(profile, "EQ100")) return new Variant(HOME_REWORK_EQ100);
        return isModel(profile, "EQ100L") ? new Variant(HOME_REWORK_EQ100L) : null;
    }

    @Nullable
    static Variant resolveTopbarConfig(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F510C") && profile.sdkInt == 28) {
            return topbarVariant(TOPBAR_F510C, TopbarConfig.PROFILE_F510C,
                    "topbar_config_f510c", "选择顶栏显示的三项数据，日期星期独立控制");
        }
        if (isModel(profile, "F510S") && profile.sdkInt == 28) {
            return topbarVariant(TOPBAR_F510S, TopbarConfig.PROFILE_F510S,
                    "topbar_config_f510s", "选择常驻数据、详情自动关闭时间和顶栏元素");
        }
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return topbarVariant(TOPBAR_F410S, TopbarConfig.PROFILE_F410S,
                    "topbar_config_f410s", "选择常驻数据、详情自动关闭时间和顶栏元素");
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return topbarVariant(TOPBAR_EQ100, TopbarConfig.PROFILE_EQ100,
                    "topbar_config_eq100", "选择常驻数据、详情自动关闭时间和顶栏元素");
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return topbarVariant(TOPBAR_EQ100L, TopbarConfig.PROFILE_EQ100L,
                    "topbar_config_eq100l", "选择常驻数据、详情自动关闭时间和顶栏元素");
        }
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return topbarVariant(TOPBAR_HUAQIN, TopbarConfig.PROFILE_HUAQIN,
                    "topbar_config_huaqin", "选择常驻数据、详情自动关闭时间和顶栏元素");
        }
        return null;
    }

    @NonNull
    private static Variant topbarVariant(@NonNull HookCatalog.HookPlan plan,
                                         @NonNull String profile,
                                         @NonNull String behaviorKey,
                                         @NonNull String description) {
        String defaultValue = TopbarConfig.defaultFor(profile).toJson();
        return new Variant(plan, "topbar_config_dialog", behaviorKey, description,
                defaultValue, defaultValue, topbarOptions(profile));
    }

    @NonNull
    private static List<Option> topbarOptions(@NonNull String profile) {
        List<Option> result = new ArrayList<>();
        String[] labels = {"实时功率", "剩余电量", "本次能耗", "百公里能耗",
                "动态续航", "小电瓶电压", "本次行驶里程"};
        for (int index = 0; index < TopbarConfig.METRICS.size(); index++) {
            result.add(option(TopbarConfig.METRICS.get(index), labels[index], "常驻数据"));
        }
        if (!TopbarConfig.PROFILE_F510C.equals(profile)
                && !TopbarConfig.PROFILE_EQ100.equals(profile)
                && !TopbarConfig.PROFILE_EQ100L.equals(profile)) {
            result.add(option("metric_date_weekday", "日期星期", "顶栏元素"));
            for (String token : TopbarConfig.allowedHiddenElements(profile)) {
                result.add(option(token, topbarElementLabel(token), "顶栏元素"));
            }
        }
        return Collections.unmodifiableList(result);
    }

    @NonNull
    private static String topbarElementLabel(@NonNull String token) {
        switch (token) {
            case "hide_time": return "时间";
            case "hide_traffic": return "移动网络";
            case "hide_wifi": return "Wi-Fi";
            case "hide_bluetooth": return "蓝牙";
            case "hide_message": return "消息";
            case "hide_dvr": return "行车记录仪";
            case "hide_usb": return "USB";
            case "hide_microphone": return "麦克风";
            case "hide_location": return "定位";
            case "hide_wireless_charging": return "无线充电";
            case "hide_upload": return "上传";
            case "hide_adas": return "辅助驾驶";
            case "hide_voice": return "语音";
            default: throw new IllegalArgumentException("未知顶栏元素: " + token);
        }
    }

    @Nullable
    static Variant resolveFullscreenGesture(@NonNull VehicleProfileResolver.Profile profile) {
        List<Option> options = Arrays.asList(
                option("sensitivity_high", "高", "灵敏度"),
                option("sensitivity_standard", "标准", "灵敏度"),
                option("sensitivity_low", "低", "灵敏度"));
        if (profile.sdkInt == 28 && isModel(profile, "F510S")) {
            return gestureVariant(FULLSCREEN_GESTURE_F510S, options);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F410S")) {
            return gestureVariant(FULLSCREEN_GESTURE_F410S, options);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F510C")) {
            return gestureVariant(FULLSCREEN_GESTURE_F510C, options);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return gestureVariant(FULLSCREEN_GESTURE_EQ100, options);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return gestureVariant(FULLSCREEN_GESTURE_EQ100L, options);
        }
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(FULLSCREEN_GESTURE_F520M0,
                    "gesture_config_dialog", "fullscreen_gesture_config",
                    "为多指滑动设置常用操作", "off", FULLSCREEN_GESTURE_DEFAULT,
                    options);
        }
        if (profile.sdkInt == 33 && usesHuaqinHookFamily(profile)) {
            return new Variant(FULLSCREEN_GESTURE_HUAQIN,
                    "gesture_config_dialog", "fullscreen_gesture_config",
                    "为多指滑动设置常用操作", "off", FULLSCREEN_GESTURE_DEFAULT,
                    options, FULLSCREEN_GESTURE_HUAQIN_ACTION);
        }
        return null;
    }

    @NonNull
    private static Variant gestureVariant(@NonNull HookCatalog.HookPlan plan,
                                          @NonNull List<Option> options) {
        return new Variant(plan, "gesture_config_dialog", "fullscreen_gesture_config",
                "为多指滑动设置常用操作", "off", FULLSCREEN_GESTURE_DEFAULT, options);
    }

    @Nullable
    static Variant resolveSidebarConfig(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile)) {
            return new Variant(SIDEBAR_F520M0, "ordered_items_dialog", "sidebar_config",
                    "调整 F520M0 底栏的顺序、图标和点击功能", "off",
                    f520m0SidebarDefaultConfig(), Collections.emptyList());
        }
        if (profile.sdkInt == 28 && isModel(profile, "F410S")) {
            return new Variant(SIDEBAR_F410S,
                    "ordered_items_dialog", "sidebar_config_f410s",
                    "调整原车侧栏的顺序、图标和点击功能",
                    "off", F410sSidebarFeatureBehavior.DEFAULT_CONFIG, Arrays.asList(
                    option("item:dock_vehicle", "车辆设置", "主菜单"),
                    option("item:dock_navigation", "导航", "主菜单"),
                    option("item:dock_avm", "360 全景", "主菜单"),
                    option("item:dock_music", "音乐", "主菜单"),
                    option("item:dock_phone", "电话", "主菜单"),
                    option("item:dock_applist", "应用列表", "主菜单"),
                    option("item:vehicle:camp_mode", "露营模式", "车辆快捷键")));
        }
        if (profile.sdkInt == 28 && isModel(profile, "F510S")) {
            return new Variant(SIDEBAR_F510S,
                    "ordered_items_dialog", "sidebar_config_f510s",
                    "调整原车侧栏的顺序、图标和点击功能",
                    "off", F510sSidebarFeatureBehavior.DEFAULT_CONFIG, Arrays.asList(
                    option("item:dock_vehicle", "车辆设置", "主菜单"),
                    option("item:dock_navigation", "导航", "主菜单"),
                    option("item:dock_avm", "360 全景", "主菜单"),
                    option("item:dock_music", "音乐", "主菜单"),
                    option("item:dock_phone", "电话", "主菜单"),
                    option("item:dock_applist", "应用列表", "主菜单"),
                    option("item:vehicle:camp_mode", "露营模式", "车辆快捷键")));
        }
        if (profile.sdkInt == 28 && isModel(profile, "F510C")) {
            return new Variant(SIDEBAR_F510C,
                    "ordered_items_dialog", "sidebar_config_f510c",
                    "调整原车侧栏的顺序、图标和点击功能",
                    "off", F510cSidebarFeatureBehavior.DEFAULT_CONFIG, Arrays.asList(
                    option("item:dock_search", "搜索", "主菜单"),
                    option("item:dock_phone", "电话 / 360 全景", "主菜单"),
                    option("item:dock_avm", "360 全景", "主菜单"),
                    option("item:dock_navigation", "导航", "主菜单"),
                    option("item:dock_music", "音乐", "主菜单"),
                    option("item:dock_control", "车辆快捷面板", "主菜单"),
                    option("item:dock_site", "系统设置", "主菜单"),
                    option("item:dock_split", "分屏", "主菜单")));
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return new Variant(SIDEBAR_EQ100,
                    "ordered_items_dialog", "sidebar_config_f510c",
                    "调整原车侧栏的顺序、图标和点击功能",
                    "off", F510cSidebarFeatureBehavior.DEFAULT_CONFIG, Arrays.asList(
                    option("item:dock_search", "搜索", "主菜单"),
                    option("item:dock_phone", "电话 / 360 全景", "主菜单"),
                    option("item:dock_avm", "360 全景", "主菜单"),
                    option("item:dock_navigation", "导航", "主菜单"),
                    option("item:dock_music", "音乐", "主菜单"),
                    option("item:dock_control", "车辆快捷面板", "主菜单"),
                    option("item:dock_site", "系统设置", "主菜单"),
                    option("item:dock_split", "分屏", "主菜单")));
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(SIDEBAR_EQ100L,
                    "ordered_items_dialog", "sidebar_config_f510c",
                    "调整原车侧栏的顺序、图标和点击功能",
                    "off", F510cSidebarFeatureBehavior.DEFAULT_CONFIG, Arrays.asList(
                    option("item:dock_search", "搜索", "主菜单"),
                    option("item:dock_phone", "电话 / 360 全景", "主菜单"),
                    option("item:dock_avm", "360 全景", "主菜单"),
                    option("item:dock_navigation", "导航", "主菜单"),
                    option("item:dock_music", "音乐", "主菜单"),
                    option("item:dock_control", "车辆快捷面板", "主菜单"),
                    option("item:dock_site", "系统设置", "主菜单"),
                    option("item:dock_split", "分屏", "主菜单")));
        }
        if (!(profile.sdkInt == 33 && usesHuaqinHookFamily(profile))) return null;
        return new Variant(SIDEBAR_HUAQIN,
                "ordered_items_dialog", "sidebar_config",
                "调整原车侧栏的顺序、图标和点击功能",
                "off", SidebarFeatureBehavior.DEFAULT_CONFIG, Arrays.asList(
                option("item:navigation_user_center", "用户中心", "顶部固定"),
                option("item:navigation_carset", "车辆设置", "主菜单"),
                option("item:navigation_navi", "导航", "主菜单"),
                option("item:navigation_360", "360 全景", "主菜单"),
                option("item:navigation_media", "媒体", "主菜单"),
                option("item:navigation_phone", "电话", "主菜单"),
                option("item:navigation_app_list", "应用列表", "主菜单"),
                option("item:navigation_linkapp", "手机互联", "主菜单"),
                option("item:navigation_exhibition", "扩展入口", "主菜单"),
                option("item:navigation_home", "主页", "底部固定"),
                option("item:vehicle:fog_lamp", "雾灯开关", "车辆快捷键"),
                option("item:vehicle:trunk", "后备箱开关", "车辆快捷键"),
                option("item:vehicle:camp_mode", "露营模式", "车辆快捷键")),
                SIDEBAR_LAUNCHER_VEHICLE_ACTION_HUAQIN);
    }

    private static String f520m0SidebarDefaultConfig() {
        try {
            JSONArray items = new JSONArray();
            String[][] values = {
                    {"navigation_user_center", "top", "false"},
                    {"navigation_carset", "main", "true"},
                    {"navigation_navi", "main", "true"},
                    {"navigation_360", "main", "true"},
                    {"navigation_media", "main", "true"},
                    {"navigation_phone", "main", "true"},
                    {"navigation_app_list", "main", "true"},
                    {"navigation_linkapp", "main", "false"},
                    {"navigation_exhibition", "main", "false"},
                    {"navigation_home", "bottom", "false"},
            };
            for (String[] value : values) {
                JSONObject item = new JSONObject();
                item.put("id", value[0]);
                item.put("zone", value[1]);
                item.put("visible", Boolean.parseBoolean(value[2]));
                item.put("icon", "original");
                item.put("action", "original");
                items.put(item);
            }
            JSONObject root = new JSONObject();
            root.put("version", 1);
            root.put("items", items);
            return root.toString();
        } catch (Exception ignored) {
            return SidebarFeatureBehavior.DEFAULT_CONFIG;
        }
    }

    @Nullable
    static Variant resolveLeftSidebar(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(LEFT_SIDEBAR_F410S);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return new Variant(LEFT_SIDEBAR_EQ100);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(LEFT_SIDEBAR_EQ100L);
        }
        if (isModel(profile, "F510S")) return new Variant(LEFT_SIDEBAR_F510S);
        return isModel(profile, "BINGO_SERIES") ? new Variant(LEFT_SIDEBAR_BINGO) : null;
    }

    @Nullable
    static Variant resolveNavbarWhite(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return navbarVariant(NAVBAR_WHITE_F520M0, "跟随昼夜模式切换底栏明暗");
        }
        if (isModel(profile, HookCatalog.HUAQIN_MODEL) && profile.sdkInt == 33) {
            return navbarVariant(NAVBAR_WHITE_HUAQIN, "跟随昼夜模式切换底栏明暗");
        }
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return navbarVariant(NAVBAR_WHITE_F410S,
                    "跟随昼夜模式切换底栏明暗，按钮始终清晰可见");
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return navbarVariant(NAVBAR_WHITE_EQ100,
                    "跟随昼夜模式切换底栏明暗，按钮始终清晰可见");
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return navbarVariant(NAVBAR_WHITE_EQ100L,
                    "跟随昼夜模式切换底栏明暗，按钮始终清晰可见");
        }
        if (isModel(profile, "F510S")) {
            return navbarVariant(NAVBAR_WHITE_F510S,
                    "跟随昼夜模式切换底栏明暗，按钮始终清晰可见");
        }
        return isModel(profile, "BINGO_SERIES")
                ? navbarVariant(NAVBAR_WHITE_BINGO,
                "跟随昼夜模式切换底栏明暗，按钮始终清晰可见") : null;
    }

    @NonNull
    private static Variant navbarVariant(@NonNull HookCatalog.HookPlan plan,
                                         @NonNull String description) {
        return new Variant(plan, "toggle", "standard_toggle", description,
                "false", (String) null, (List<Option>) null);
    }
}

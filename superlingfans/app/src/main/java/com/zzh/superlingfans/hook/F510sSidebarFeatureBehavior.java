package com.zzh.superlingfans.hook;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.text.TextUtils;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.text.Collator;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/** 星光 S 24 款 F510S 原车侧栏的结构化配置、应用目录和远端回读。 */
public final class F510sSidebarFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH = SidebarFeatureBehavior.CONFIG_PATH;
    private static final String ENABLED_PROP = "debug.lf.systemui_sidebar_enabled";
    private static final String HASH_PROP = "debug.lf.systemui_sidebar_config_hash";
    private static final String ITEM_COUNT_PROP = "debug.lf.systemui_sidebar_item_count";
    private static final String VISIBLE_COUNT_PROP = "debug.lf.systemui_sidebar_visible_count";
    private static final String CUSTOM_COUNT_PROP = "debug.lf.systemui_sidebar_custom_count";
    private static final String SDK_PROP = "ro.build.version.sdk";
    private static final String PACKAGE_PATTERN = "[A-Za-z0-9_]+(?:\\.[A-Za-z0-9_]+)+";

    private static final List<Builtin> BUILTINS = buildBuiltins();
    private static final Map<String, Builtin> BUILTIN_BY_ID = buildBuiltinMap();
    public static final String DEFAULT_CONFIG = buildDefaultConfig();

    private final PackageManager packageManager;

    public F510sSidebarFeatureBehavior(@NonNull Context context) {
        packageManager = context.getApplicationContext().getPackageManager();
    }

    @Override public boolean accepts(@Nullable String value) {
        if ("off".equals(value)) return true;
        SidebarConfig config = SidebarConfig.parse(value);
        return config != null && areAppReferencesAvailable(config);
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop " + SDK_PROP));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return "28".equals(sdk) ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        SidebarConfig config = SidebarConfig.parse(value);
        if (config == null || !areAppReferencesAvailable(config)) {
            throw new IllegalArgumentException("侧栏设置包含当前不可用的应用");
        }
        String canonical = config.toJson();
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, canonical + "\n");
        return new PreparedHookRequest(texts, canonical);
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        if (!"1".equals(enabled)) {
            return new HookFeatureReadback("off", "已关闭", true, Collections.emptyMap());
        }
        SidebarConfig config = SidebarConfig.parse(firstLine(
                transport.shell("sed -n '1p' " + CONFIG_PATH)));
        if (config == null || !areAppReferencesAvailable(config)) {
            return new HookFeatureReadback("unknown", "无法读取侧栏设置", false,
                    Collections.emptyMap());
        }
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("runtimeConfigHash", firstLine(transport.shell("getprop " + HASH_PROP)));
        attributes.put("itemCount", firstLine(transport.shell("getprop " + ITEM_COUNT_PROP)));
        attributes.put("visibleCount", firstLine(
                transport.shell("getprop " + VISIBLE_COUNT_PROP)));
        attributes.put("customCount", firstLine(
                transport.shell("getprop " + CUSTOM_COUNT_PROP)));
        return new HookFeatureReadback(config.toJson(), config.summary(), true, attributes);
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        SidebarConfig expected = SidebarConfig.parse(value);
        SidebarConfig readback = SidebarConfig.parse(actual.value);
        return actual.valid && expected != null && expected.equals(readback)
                && HookPlanExecutor.configHash(expected.toJson()).equals(
                actual.attributes.get("runtimeConfigHash"))
                && String.valueOf(expected.items.size()).equals(
                actual.attributes.get("itemCount"))
                && String.valueOf(expected.visibleCount()).equals(
                actual.attributes.get("visibleCount"))
                && String.valueOf(expected.customCount()).equals(
                actual.attributes.get("customCount"));
    }

    @Override public boolean storedConfigurationMatches(
            @NonNull String value, @NonNull HookFeatureReadback actual) {
        SidebarConfig expected = SidebarConfig.parse(value);
        SidebarConfig readback = SidebarConfig.parse(actual.value);
        return actual.valid && expected != null && expected.equals(readback);
    }

    @Override public boolean restoreAvailable() {
        return false;
    }

    @Override public void commitSuccess(@NonNull String value) {
    }

    @Nullable @Override public List<HookCatalog.Option> resolveOptions(
            @NonNull List<HookCatalog.Option> declaredOptions,
            @NonNull HookRuntimeTransport transport) {
        Intent launcher = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> activities = packageManager.queryIntentActivities(launcher, 0);
        Map<String, HookCatalog.Option> unique = new LinkedHashMap<>();
        for (ResolveInfo resolveInfo : activities) {
            if (resolveInfo.activityInfo == null
                    || resolveInfo.activityInfo.applicationInfo == null) continue;
            ApplicationInfo applicationInfo = resolveInfo.activityInfo.applicationInfo;
            String packageName = applicationInfo.packageName;
            if (!isThirdPartyApplication(applicationInfo)
                    || packageManager.getLaunchIntentForPackage(packageName) == null) continue;
            unique.put(packageName, new HookCatalog.Option(
                    "app:" + packageName, safeLabel(resolveInfo, applicationInfo), "可用应用"));
        }
        List<HookCatalog.Option> apps = new ArrayList<>(unique.values());
        Collator collator = Collator.getInstance(Locale.CHINA);
        apps.sort((left, right) -> collator.compare(left.label, right.label));
        List<HookCatalog.Option> options = new ArrayList<>(declaredOptions);
        options.addAll(apps);
        return Collections.unmodifiableList(options);
    }

    private boolean areAppReferencesAvailable(@NonNull SidebarConfig config) {
        Set<String> checked = new LinkedHashSet<>();
        for (SidebarItem item : config.items) {
            if (!referenceAvailable(item.icon, checked)
                    || !referenceAvailable(item.action, checked)) return false;
        }
        return true;
    }

    private boolean referenceAvailable(@NonNull String reference,
                                       @NonNull Set<String> checked) {
        if (!reference.startsWith("app:")) return true;
        String packageName = reference.substring("app:".length());
        if (checked.contains(packageName)) return true;
        if (!isValidAppPackageName(packageName)) return false;
        try {
            ApplicationInfo applicationInfo = packageManager.getApplicationInfo(packageName, 0);
            if (!isThirdPartyApplication(applicationInfo)
                    || packageManager.getLaunchIntentForPackage(packageName) == null) return false;
            checked.add(packageName);
            return true;
        } catch (PackageManager.NameNotFoundException ignored) {
            return false;
        }
    }

    private static boolean isThirdPartyApplication(@NonNull ApplicationInfo applicationInfo) {
        int systemFlags = ApplicationInfo.FLAG_SYSTEM | ApplicationInfo.FLAG_UPDATED_SYSTEM_APP;
        return (applicationInfo.flags & systemFlags) == 0;
    }

    static boolean isValidAppPackageName(@NonNull String packageName) {
        return packageName.matches(PACKAGE_PATTERN);
    }

    @NonNull private String safeLabel(@NonNull ResolveInfo resolveInfo,
                                      @NonNull ApplicationInfo applicationInfo) {
        CharSequence label = resolveInfo.loadLabel(packageManager);
        if (TextUtils.isEmpty(label)) label = applicationInfo.loadLabel(packageManager);
        return TextUtils.isEmpty(label) ? applicationInfo.packageName : label.toString().trim();
    }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }

    @NonNull private static List<Builtin> buildBuiltins() {
        List<Builtin> values = new ArrayList<>();
        values.add(new Builtin("dock_vehicle", true));
        values.add(new Builtin("dock_navigation", true));
        values.add(new Builtin("dock_avm", false));
        values.add(new Builtin("dock_music", true));
        values.add(new Builtin("dock_phone", true));
        values.add(new Builtin("dock_applist", true));
        return Collections.unmodifiableList(values);
    }

    @NonNull private static Map<String, Builtin> buildBuiltinMap() {
        Map<String, Builtin> values = new LinkedHashMap<>();
        for (Builtin builtin : BUILTINS) values.put(builtin.id, builtin);
        return Collections.unmodifiableMap(values);
    }

    @NonNull private static String buildDefaultConfig() {
        List<SidebarItem> items = new ArrayList<>();
        for (Builtin builtin : BUILTINS) {
            items.add(new SidebarItem(builtin.id, builtin.visible, "original", "original"));
        }
        items.add(new SidebarItem("vehicle:camp_mode", true,
                "vehicle:camp_mode", "vehicle:camp_mode"));
        return new SidebarConfig(items).toJson();
    }

    private static final class Builtin {
        @NonNull final String id;
        final boolean visible;

        Builtin(@NonNull String id, boolean visible) {
            this.id = id;
            this.visible = visible;
        }
    }

    private static final String VEHICLE_CAMP_MODE = "vehicle:camp_mode";

    static final class SidebarItem {
        @NonNull final String id;
        final boolean visible;
        @NonNull final String icon;
        @NonNull final String action;

        SidebarItem(@NonNull String id, boolean visible,
                    @NonNull String icon, @NonNull String action) {
            this.id = id;
            this.visible = visible;
            this.icon = icon;
            this.action = action;
        }

        @NonNull JSONObject toJsonObject() throws JSONException {
            JSONObject value = new JSONObject();
            value.put("id", id);
            value.put("zone", "main");
            value.put("visible", visible);
            value.put("icon", icon);
            value.put("action", action);
            return value;
        }

        @Override public boolean equals(@Nullable Object other) {
            if (this == other) return true;
            if (!(other instanceof SidebarItem)) return false;
            SidebarItem item = (SidebarItem) other;
            return visible == item.visible && id.equals(item.id)
                    && icon.equals(item.icon) && action.equals(item.action);
        }

        @Override public int hashCode() {
            int result = id.hashCode();
            result = 31 * result + (visible ? 1 : 0);
            result = 31 * result + icon.hashCode();
            return 31 * result + action.hashCode();
        }
    }

    static final class SidebarConfig {
        private static final int MAX_CUSTOM_ITEMS = 4;
        @NonNull final List<SidebarItem> items;

        SidebarConfig(@NonNull List<SidebarItem> items) {
            this.items = Collections.unmodifiableList(new ArrayList<>(items));
        }

        @Nullable static SidebarConfig parse(@Nullable String value) {
            if (value == null || value.isEmpty() || "off".equals(value)) return null;
            try {
                JSONObject root = new JSONObject(value);
                JSONArray rawItems = root.optJSONArray("items");
                if (root.length() != 2 || root.optInt("version", -1) != 1
                        || rawItems == null) return null;
                Set<String> seen = new LinkedHashSet<>();
                Set<String> builtins = new LinkedHashSet<>();
                List<SidebarItem> items = new ArrayList<>();
                int customCount = 0;
                for (int index = 0; index < rawItems.length(); index++) {
                    JSONObject raw = rawItems.optJSONObject(index);
                    if (raw == null || raw.length() != 5
                            || !raw.has("id") || !raw.has("zone")
                            || !raw.has("visible") || !raw.has("icon")
                            || !raw.has("action") || !(raw.opt("visible") instanceof Boolean)) {
                        return null;
                    }
                    String id = raw.optString("id", "");
                    if (id.isEmpty() || !seen.add(id)) return null;
                    Builtin builtin = BUILTIN_BY_ID.get(id);
                    SidebarItem item = builtin == null
                            ? parseVehicleShortcut(raw, id) : parseBuiltin(raw, builtin);
                    if (item == null && builtin == null) item = parseCustom(raw, id);
                    if (item == null) return null;
                    if (builtin == null) {
                        if (!VEHICLE_CAMP_MODE.equals(id)) {
                            customCount++;
                            if (customCount > MAX_CUSTOM_ITEMS) return null;
                        }
                    } else {
                        builtins.add(id);
                    }
                    items.add(item);
                }
                return builtins.size() == BUILTINS.size() ? new SidebarConfig(items) : null;
            } catch (JSONException ignored) {
                return null;
            }
        }

        @Nullable private static SidebarItem parseBuiltin(
                @NonNull JSONObject raw, @NonNull Builtin builtin) {
            String zone = raw.optString("zone", "");
            String icon = raw.optString("icon", "");
            String action = raw.optString("action", "");
            if (!"main".equals(zone)
                    || !("original".equals(icon) || isAppReference(icon))
                    || !("original".equals(action) || "none".equals(action)
                    || isAppReference(action))) return null;
            return new SidebarItem(builtin.id, raw.optBoolean("visible"), icon, action);
        }

        @Nullable private static SidebarItem parseCustom(
                @NonNull JSONObject raw, @NonNull String id) {
            if (!id.startsWith("custom:")) return null;
            String packageName = id.substring("custom:".length());
            String zone = raw.optString("zone", "");
            String icon = raw.optString("icon", "");
            String action = raw.optString("action", "");
            if (!packageName.matches(PACKAGE_PATTERN) || !"main".equals(zone)
                    || !isAppReference(icon)
                    || !("none".equals(action) || isAppReference(action))) return null;
            return new SidebarItem("custom:" + packageName,
                    raw.optBoolean("visible"), icon, action);
        }

        @Nullable private static SidebarItem parseVehicleShortcut(
                @NonNull JSONObject raw, @NonNull String id) {
            if (!VEHICLE_CAMP_MODE.equals(id)
                    || raw.length() != 5
                    || !"main".equals(raw.optString("zone", ""))
                    || !(raw.opt("visible") instanceof Boolean)
                    || !VEHICLE_CAMP_MODE.equals(raw.optString("icon", ""))
                    || !VEHICLE_CAMP_MODE.equals(raw.optString("action", ""))) {
                return null;
            }
            return new SidebarItem(VEHICLE_CAMP_MODE, raw.optBoolean("visible"),
                    VEHICLE_CAMP_MODE, VEHICLE_CAMP_MODE);
        }

        private static boolean isAppReference(@NonNull String value) {
            return value.startsWith("app:")
                    && value.substring("app:".length()).matches(PACKAGE_PATTERN);
        }

        @NonNull String toJson() {
            JSONObject root = new JSONObject();
            JSONArray values = new JSONArray();
            try {
                root.put("version", 1);
                for (SidebarItem item : items) values.put(item.toJsonObject());
                root.put("items", values);
                return root.toString();
            } catch (JSONException impossible) {
                throw new IllegalStateException("无法生成侧栏设置", impossible);
            }
        }

        int visibleCount() {
            int count = 0;
            for (SidebarItem item : items) if (item.visible) count++;
            return count;
        }

        int customCount() {
            int count = 0;
            for (SidebarItem item : items) if (item.id.startsWith("custom:")) count++;
            return count;
        }

        @NonNull String summary() {
            return "显示 " + visibleCount() + " 项 · 新增 " + customCount() + " 项";
        }

        @Override public boolean equals(@Nullable Object other) {
            return this == other || other instanceof SidebarConfig
                    && items.equals(((SidebarConfig) other).items);
        }

        @Override public int hashCode() {
            return items.hashCode();
        }
    }
}

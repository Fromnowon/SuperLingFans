package com.zzh.superlingfans.hook;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.text.TextUtils;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.text.Collator;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/** 星号键定义的可启动应用目录、配置持久化和运行时回读。 */
public final class StarKeyAppFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH =
            "/data/local/tmp/lf_superlingfans_star_key_target_package";
    static final String DESKTOP_PACKAGE = "com.zzh.launcher50s.alpha";
    private static final String ENABLED_PROP = "debug.lf.home_button_hook_enabled";
    private static final String PACKAGE_PATTERN = "[A-Za-z0-9_]+(?:\\.[A-Za-z0-9_]+)+";

    private final PackageManager packageManager;

    public StarKeyAppFeatureBehavior(@NonNull Context context) {
        packageManager = context.getApplicationContext().getPackageManager();
    }

    @Override public boolean accepts(@Nullable String value) {
        return "off".equals(value) || isSelectablePackage(value);
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop ro.build.version.sdk"));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return "28".equals(sdk) || "33".equals(sdk)
                ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        if (!isSelectablePackage(value)) {
            throw new IllegalArgumentException("请选择当前可启动的应用");
        }
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, value + "\n");
        return new PreparedHookRequest(texts, value);
    }

    @Override public boolean shouldYieldToDesktop(
            @NonNull HookRuntimeTransport transport) {
        Intent home = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME);
        ResolveInfo defaultHome = packageManager.resolveActivity(
                home, PackageManager.MATCH_DEFAULT_ONLY);
        if (defaultHome != null && defaultHome.activityInfo != null
                && DESKTOP_PACKAGE.equals(defaultHome.activityInfo.packageName)) {
            return true;
        }
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        return "1".equals(enabled) && isDesktopTarget(firstLine(
                transport.shell("getprop debug.lf.home_button_hook_target")));
    }

    static boolean isDesktopTarget(@Nullable String target) {
        if (target == null) return false;
        String value = target.trim();
        if (value.isEmpty()) return false;
        return DESKTOP_PACKAGE.equals(value) || value.startsWith(DESKTOP_PACKAGE + "/");
    }

    boolean isStoredTargetDesktop(@NonNull HookRuntimeTransport transport) {
        String packageName = firstLine(transport.shell("sed -n '1p' " + CONFIG_PATH));
        return DESKTOP_PACKAGE.equals(packageName);
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String enabled = firstLine(transport.shell("getprop " + ENABLED_PROP));
        if (!"1".equals(enabled)) {
            return new HookFeatureReadback("off", "未定义", true, Collections.emptyMap());
        }
        String packageName = firstLine(transport.shell("sed -n '1p' " + CONFIG_PATH));
        if (!isSelectablePackage(packageName)) {
            return new HookFeatureReadback("unknown", "无法读取已选应用", false,
                    Collections.emptyMap());
        }
        return new HookFeatureReadback(packageName, applicationLabel(packageName), true,
                Collections.emptyMap());
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        return actual.valid && value.equals(actual.value);
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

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
            if (!isSelectablePackage(packageName)) continue;
            unique.put(packageName, new HookCatalog.Option(packageName,
                    safeLabel(resolveInfo, applicationInfo), "可启动应用"));
        }
        List<HookCatalog.Option> options = new ArrayList<>(declaredOptions);
        List<HookCatalog.Option> apps = new ArrayList<>(unique.values());
        Collator collator = Collator.getInstance(Locale.CHINA);
        apps.sort((left, right) -> collator.compare(left.label, right.label));
        options.addAll(apps);
        return Collections.unmodifiableList(options);
    }

    boolean isSelectablePackage(@Nullable String packageName) {
        if (TextUtils.isEmpty(packageName) || !packageName.matches(PACKAGE_PATTERN)) return false;
        try {
            packageManager.getApplicationInfo(packageName, 0);
            return packageManager.getLaunchIntentForPackage(packageName) != null;
        } catch (PackageManager.NameNotFoundException ignored) {
            return false;
        }
    }

    @NonNull private String applicationLabel(@NonNull String packageName) {
        try {
            ApplicationInfo applicationInfo = packageManager.getApplicationInfo(packageName, 0);
            CharSequence label = applicationInfo.loadLabel(packageManager);
            return TextUtils.isEmpty(label) ? packageName : label.toString().trim();
        } catch (PackageManager.NameNotFoundException ignored) {
            return packageName;
        }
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
}

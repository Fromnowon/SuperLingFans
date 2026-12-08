package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** 顶栏 V2 配置行为；统一处理三种运行 profile，协议只接受 off 或单行 JSON。 */
public final class TopbarFeatureBehavior implements HookFeatureBehavior {
    public static final String CONFIG_PATH = "/data/local/tmp/lf_superlingfans_topbar_config";
    private static final String CONFIG_PROP = "debug.lf.systemui_topbar_config";
    private static final String CONFIG_HASH_PROP = "debug.lf.systemui_topbar_config_hash";
    private static final String PROFILE_PROP = "debug.lf.systemui_topbar_profile";
    private static final String ELEMENTS_PROP = "debug.lf.systemui_topbar_elements";
    private static final String SDK_PROP = "ro.build.version.sdk";

    static final List<String> F510S_TOKENS = Collections.unmodifiableList(tokens(
            TopbarConfig.METRICS, TopbarConfig.allowedHiddenElements(TopbarConfig.PROFILE_F510S)));
    static final List<String> F410S_TOKENS = Collections.unmodifiableList(tokens(
            TopbarConfig.METRICS, TopbarConfig.allowedHiddenElements(TopbarConfig.PROFILE_F410S)));
    static final List<String> F510C_TOKENS = Collections.unmodifiableList(tokens(
            TopbarConfig.METRICS, TopbarConfig.allowedHiddenElements(TopbarConfig.PROFILE_F510C)));
    static final List<String> HUAQIN_TOKENS = Collections.unmodifiableList(tokens(
            TopbarConfig.METRICS, TopbarConfig.allowedHiddenElements(TopbarConfig.PROFILE_HUAQIN)));
    @NonNull private final String profile;

    TopbarFeatureBehavior(@NonNull String profile) {
        TopbarConfig.allowedHiddenElements(profile);
        this.profile = profile;
    }

    private static List<String> tokens(@NonNull List<String> metrics, @NonNull Set<String> hidden) {
        ArrayList<String> values = new ArrayList<>(metrics);
        if (!hidden.equals(TopbarConfig.allowedHiddenElements(TopbarConfig.PROFILE_F510C))) {
            values.add("metric_date_weekday");
        }
        values.addAll(hidden);
        return values;
    }

    @Override public boolean accepts(@Nullable String value) {
        if (value == null) return false;
        String normalized = value.trim();
        if ("off".equals(normalized)) return true;
        if (normalized.isEmpty() || "none".equals(normalized)) return false;
        return TopbarConfig.tryParse(normalized, profile) != null;
    }

    @NonNull @Override public String normalize(@NonNull String value) {
        if ("off".equals(value.trim())) return "off";
        return TopbarConfig.parse(value, profile).toJson();
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value.trim());
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop " + SDK_PROP));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String expectedSdk = TopbarConfig.PROFILE_HUAQIN.equals(profile) ? "33" : "28";
        return expectedSdk.equals(sdk) ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(@NonNull String value,
            @NonNull HookRuntimeTransport transport) {
        String normalized = "off".equals(value.trim()) ? "off"
                : TopbarConfig.parse(value, profile).toJson();
        Map<String, String> texts = new LinkedHashMap<>();
        texts.put(CONFIG_PATH, normalized + "\n");
        return new PreparedHookRequest(texts, normalized);
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        String raw = firstLine(transport.shell("cat " + CONFIG_PATH));
        String hash = firstLine(transport.shell("getprop " + CONFIG_HASH_PROP));
        String mask = firstLine(transport.shell("getprop " + CONFIG_PROP));
        String actualProfile = firstLine(transport.shell("getprop " + PROFILE_PROP));
        return validateReadback(raw, hash, mask, actualProfile, profile);
    }

    @NonNull
    static HookFeatureReadback validateReadback(
            @NonNull String raw, @NonNull String hash, @NonNull String mask,
            @NonNull String actualProfile, @NonNull String profile) {
        if ("off".equals(raw)) {
            String expectedHash = HookPlanExecutor.configHash("off");
            if (!expectedHash.equalsIgnoreCase(hash) || !"0".equals(mask)
                    || !profile.equals(actualProfile)) {
                return HookFeatureReadback.unknown("无法读取当前顶栏设置");
            }
            return new HookFeatureReadback("off", "已关闭", true,
                    attributes(profile, expectedHash, "off"));
        }
        TopbarConfig config = TopbarConfig.tryParse(raw, profile);
        if (config == null || !config.hash().equalsIgnoreCase(hash)
                || !config.mask(profile).equalsIgnoreCase(mask)
                || !profile.equals(actualProfile)) {
            return HookFeatureReadback.unknown("无法读取当前顶栏设置");
        }
        return new HookFeatureReadback(config.toJson(),
                "已选择 " + config.residentMetrics().size() + " 项", true,
                attributes(profile, config.hash(), config.toJson()));
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        if (!actual.valid) return false;
        if ("off".equals(value.trim())) {
            return "off".equals(actual.value)
                    && HookPlanExecutor.configHash("off").equalsIgnoreCase(
                    actual.attributes.get("hash"));
        }
        String profile = actual.attributes.get("profile");
        TopbarConfig expected = TopbarConfig.tryParse(value, profile == null ? "" : profile);
        TopbarConfig observed = TopbarConfig.tryParse(actual.value, profile == null ? "" : profile);
        return expected != null && observed != null && expected.toJson().equals(observed.toJson())
                && expected.hash().equalsIgnoreCase(actual.attributes.get("hash"));
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @Nullable @Override public List<HookCatalog.Option> resolveOptions(
            @NonNull List<HookCatalog.Option> declaredOptions,
            @NonNull HookRuntimeTransport transport) {
        String rawMask = firstLine(transport.shell("getprop " + ELEMENTS_PROP));
        return resolveOptionsFromMask(declaredOptions, profile, rawMask);
    }

    @Nullable static List<HookCatalog.Option> resolveOptionsFromMask(
            @NonNull List<HookCatalog.Option> declaredOptions,
            @NonNull String profile, @NonNull String rawMask) {
        List<String> allowed = tokensForProfile(profile);
        if (allowed.isEmpty()) return null;
        long mask;
        try { mask = Long.parseLong(rawMask, 16); }
        catch (Exception ignored) { return null; }
        int alwaysAvailableCount = alwaysAvailableCount(allowed);
        int elementCount = allowed.size() - alwaysAvailableCount;
        if (mask < 0 || (mask >>> elementCount) != 0) return null;
        Set<String> available = discoveredTokensFromMask(mask, allowed);
        ArrayList<HookCatalog.Option> resolved = new ArrayList<>();
        for (HookCatalog.Option option : declaredOptions) if (available.contains(option.value)) {
            resolved.add(option);
        }
        return Collections.unmodifiableList(resolved);
    }

    @NonNull static List<String> tokensForProfile(@NonNull String profile) {
        if (TopbarConfig.PROFILE_F510C.equals(profile)
                || TopbarConfig.PROFILE_EQ100.equals(profile)
                || TopbarConfig.PROFILE_EQ100L.equals(profile)) return F510C_TOKENS;
        if (TopbarConfig.PROFILE_F510S.equals(profile)) return F510S_TOKENS;
        if (TopbarConfig.PROFILE_F410S.equals(profile)) return F410S_TOKENS;
        if (TopbarConfig.PROFILE_HUAQIN.equals(profile)) return HUAQIN_TOKENS;
        return Collections.emptyList();
    }

    @NonNull private static Map<String, String> attributes(@NonNull String profile,
                                                            @NonNull String hash,
                                                            @NonNull String value) {
        Map<String, String> attributes = new LinkedHashMap<>();
        attributes.put("profile", profile);
        attributes.put("hash", hash);
        if (!"off".equals(value)) {
            TopbarConfig config = TopbarConfig.tryParse(value, profile);
            if (config != null) {
                attributes.put("selectedCount", Integer.toString(config.residentMetrics().size()));
                attributes.put("mask", config.mask(profile));
            }
        }
        return attributes;
    }

    @NonNull static Set<String> discoveredTokensFromMask(long mask, @NonNull List<String> allowed) {
        LinkedHashSet<String> result = new LinkedHashSet<>();
        int alwaysAvailableCount = alwaysAvailableCount(allowed);
        for (int index = 0; index < Math.min(alwaysAvailableCount, allowed.size()); index++) {
            result.add(allowed.get(index));
        }
        for (int index = alwaysAvailableCount; index < allowed.size(); index++) {
            if ((mask & (1L << (index - alwaysAvailableCount))) != 0) {
                result.add(allowed.get(index));
            }
        }
        return Collections.unmodifiableSet(result);
    }

    private static int alwaysAvailableCount(@NonNull List<String> allowed) {
        return allowed.contains("metric_date_weekday") ? 8 : 7;
    }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }
}

package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Builds the deterministic native execution contract used by the release tool. */
final class HookCatalogContractEncoder {
    private static final String PREVIEW_ANY = "PREVIEW_ANY";

    private HookCatalogContractEncoder() {
    }

    @NonNull
    static String encode(@NonNull List<HookCatalog.Feature> features) {
        List<VehicleProfileResolver.Profile> profiles = Arrays.asList(
                releaseProfile("F510S", "V4.02.63", "263", 28),
                releaseProfile("F510C", "V4.1.39", "139", 28),
                releaseProfile("F410S", PREVIEW_ANY, PREVIEW_ANY, 28),
                releaseProfile("E260S", PREVIEW_ANY, PREVIEW_ANY, 28),
                releaseProfile("BINGO_SERIES", PREVIEW_ANY, PREVIEW_ANY, 28),
                releaseProfile("EQ100", PREVIEW_ANY, PREVIEW_ANY, 28),
                releaseProfile("EQ100L", PREVIEW_ANY, PREVIEW_ANY, 28),
                releaseProfile("LITE_GENERIC", PREVIEW_ANY, PREVIEW_ANY, 28),
                releaseProfile(HookCatalog.HUAQIN_MODEL, "TKQ1.231110.001 test-keys",
                        "UNAVAILABLE", 33),
                releaseProfile(HookCatalog.HUAQIN_MODEL, "F520M0",
                        "TQ3A.230805.001.S1", "230805001", 33));
        Map<String, String> signatures = new LinkedHashMap<>();
        Map<String, String> contracts = new LinkedHashMap<>();
        for (VehicleProfileResolver.Profile profile : profiles) {
            for (HookCatalog.Feature feature : features) {
                HookCatalog.Variant variant = feature.resolve(profile);
                if (variant == null) continue;
                String key = feature.id + "\n" + HookCatalog.variantId(profile);
                String signature = contractSignature(variant);
                String previous = signatures.putIfAbsent(key, signature);
                if (previous != null && !previous.equals(signature)) {
                    throw new IllegalStateException("云 Variant 执行契约不唯一: " + key);
                }
                if (previous == null) {
                    contracts.put(key, contractJson(feature, variant, profile));
                }
            }
        }
        StringBuilder output = new StringBuilder("{\"schemaVersion\":1,\"contracts\":[");
        int index = 0;
        for (String contract : contracts.values()) {
            if (index++ > 0) output.append(',');
            output.append(contract);
        }
        return output.append("]}").toString();
    }

    @NonNull
    private static VehicleProfileResolver.Profile releaseProfile(String model, String display,
                                                                  String versionCode, int sdk) {
        return releaseProfile(model, "", display, versionCode, sdk);
    }

    @NonNull
    private static VehicleProfileResolver.Profile releaseProfile(String model, String modelCode,
                                                                  String display,
                                                                  String versionCode, int sdk) {
        // 契约编码只描述“这个变体存在”；真正的 E260MCE 门控在运行时 Profile 上。
        String project = "BINGO_SERIES".equals(model) ? "E260MCE" : "";
        return VehicleProfileResolver.Profile.releaseContract(
                model, modelCode, project, display, versionCode, sdk);
    }

    @NonNull
    private static String contractSignature(@NonNull HookCatalog.Variant variant) {
        StringBuilder value = new StringBuilder();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            value.append(plan.planId).append('|').append(plan.runtimeContractId).append('|')
                    .append(plan.scriptId).append('|').append(plan.optional).append('\n');
        }
        return value.toString();
    }

    @NonNull
    private static String contractJson(@NonNull HookCatalog.Feature feature,
                                       @NonNull HookCatalog.Variant variant,
                                       @NonNull VehicleProfileResolver.Profile profile) {
        StringBuilder value = new StringBuilder("{\"featureId\":\"")
                .append(escape(feature.id)).append("\",\"variantId\":\"")
                .append(escape(HookCatalog.variantId(profile)))
                .append("\",\"highRisk\":").append(isHighRisk(variant))
                .append(",\"compatibility\":{")
                .append("\"models\":[\"").append(escape(profile.model))
                .append("\"],\"sdkInts\":[").append(profile.sdkInt)
                .append("],\"displayIds\":[\"").append(escape(profile.display))
                .append("\"],\"systemVersionCodes\":[\"")
                .append(escape(profile.systemVersionCode)).append("\"]},\"plans\":[");
        int index = 0;
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (index++ > 0) value.append(',');
            value.append("{\"planId\":\"").append(escape(plan.planId))
                    .append("\",\"runtimeContractId\":\"")
                    .append(escape(plan.runtimeContractId))
                    .append("\",\"optional\":").append(plan.optional)
                    .append(",\"scriptId\":\"").append(escape(plan.scriptId)).append("\"}");
        }
        return value.append("]}").toString();
    }

    private static boolean isHighRisk(@NonNull HookCatalog.Variant variant) {
        if (variant.allPlans().size() > 1) return true;
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            for (String process : plan.targetProcesses) {
                String normalized = process.toLowerCase(java.util.Locale.ROOT);
                if ("system_server".equals(normalized) || normalized.contains("systemui")) {
                    return true;
                }
            }
        }
        return false;
    }

    @NonNull
    private static String escape(@NonNull String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}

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

/** 根据目录生成一次性只读健康快照命令，不执行任何写入。 */
public final class HookHealthSnapshotCollector {
    static final String BEGIN = "LF_HEALTH_V1_BEGIN";
    static final String PROPERTIES_BEGIN = "LF_HP_BEGIN";
    static final String PROPERTIES_END = "LF_HP_END";
    static final String END = "LF_HEALTH_V1_END";

    public static final class PlanSpec {
        @NonNull public final String featureId;
        @NonNull public final String key;
        @NonNull public final HookCatalog.HookPlan plan;
        @NonNull public final String expectedProtocolVersion;
        @Nullable public final String expectedConfigHash;
        @Nullable public final Set<String> expectedIdentityTokens;
        public final boolean expectEnabledValue;

        private PlanSpec(@NonNull String featureId, @NonNull String key,
                         @NonNull HookCatalog.HookPlan plan,
                         @NonNull String expectedProtocolVersion,
                         @Nullable String expectedConfigHash,
                         @Nullable Set<String> expectedIdentityTokens,
                         boolean expectEnabledValue) {
            this.featureId = featureId;
            this.key = key;
            this.plan = plan;
            this.expectedProtocolVersion = expectedProtocolVersion;
            this.expectedConfigHash = expectedConfigHash;
            this.expectedIdentityTokens = expectedIdentityTokens == null ? null
                    : Collections.unmodifiableSet(new LinkedHashSet<>(expectedIdentityTokens));
            this.expectEnabledValue = expectEnabledValue;
        }
    }

    public static final class Request {
        @NonNull public final String command;
        @NonNull public final List<PlanSpec> plans;
        @NonNull public final List<String> processes;
        @NonNull public final Set<String> requiredKeys;
        @NonNull public final Map<String, List<String>> propertyKeys;

        private Request(@NonNull String command, @NonNull List<PlanSpec> plans,
                        @NonNull List<String> processes, @NonNull Set<String> requiredKeys,
                        @NonNull Map<String, List<String>> propertyKeys) {
            this.command = command;
            this.plans = Collections.unmodifiableList(plans);
            this.processes = Collections.unmodifiableList(processes);
            this.requiredKeys = Collections.unmodifiableSet(requiredKeys);
            this.propertyKeys = Collections.unmodifiableMap(propertyKeys);
        }
    }

    @NonNull
    public Request create(@NonNull VehicleProfileResolver.Profile profile,
                          @NonNull Set<String> enabledFeatureIds,
                          @NonNull Map<String, String> expectedConfigHashes,
                          @NonNull Map<String, String> expectedProtocolVersions,
                          @Nullable Map<String, Set<String>> expectedIdentities) {
        List<PlanSpec> plans = new ArrayList<>();
        LinkedHashSet<String> processes = new LinkedHashSet<>();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!enabledFeatureIds.contains(feature.id)) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) continue;
            int planIndex = 0;
            for (HookCatalog.HookPlan plan : variant.allPlans()) {
                String key = "plan." + plans.size();
                String identityKey = feature.id + ":" + planIndex;
                String expectedProtocol = expectedProtocolVersions.get(identityKey);
                if (expectedProtocol == null) {
                    planIndex++;
                    continue;
                }
                plans.add(new PlanSpec(feature.id, key, plan, expectedProtocol,
                        expectedConfigHashes.get(identityKey), expectedIdentities == null
                        ? null : expectedIdentities.get(identityKey),
                        true));
                Collections.addAll(processes, plan.targetProcesses);
                planIndex++;
            }
        }

        LinkedHashSet<String> required = new LinkedHashSet<>();
        LinkedHashMap<String, List<String>> propertyKeys = new LinkedHashMap<>();
        StringBuilder command = new StringBuilder("printf '").append(BEGIN)
                .append("\\nboot='; cat /proc/sys/kernel/random/boot_id 2>/dev/null");
        required.add("boot");
        appendProperty(command, required, "injector.ready", "",
                "test -x /data/local/tmp/lingfans-inject && printf 1 || printf 0");

        command.append("; i=0; for n in");
        int processIndex = 0;
        for (String process : processes) {
            command.append(' ').append(shellWord(process));
            String prefix = "process." + processIndex++;
            required.add(prefix + ".name");
            required.add(prefix + ".pids");
            required.add(prefix + ".identities");
        }
        command.append("; do ps=$(pidof \"$n\" 2>/dev/null); ")
                .append("printf 'process.%s.name=%s\\nprocess.%s.pids=%s\\nprocess.%s.identities=' ")
                .append("\"$i\" \"$n\" \"$i\" \"$ps\" \"$i\"; ")
                .append("for p in $ps; do s=$(cat /proc/$p/stat 2>/dev/null); ")
                .append("if [ -n \"$s\" ]; then t=${s##*) }; set -- $t; printf '%s:%s,' ")
                .append("\"$p\" \"${20}\"; else printf '%s:,' \"$p\"; fi; done; printf '\\n'; i=$((i+1)); done");
        for (PlanSpec spec : plans) {
            registerProp(command, required, propertyKeys, spec.key + ".state", spec.plan.stateProp);
            registerProp(command, required, propertyKeys, spec.key + ".pid", spec.plan.pidProp);
            registerProp(command, required, propertyKeys, spec.key + ".version", spec.plan.versionProp);
            registerProp(command, required, propertyKeys, spec.key + ".mode", spec.plan.modeProp);
            registerProp(command, required, propertyKeys, spec.key + ".profile", spec.plan.profileProp);
            if (spec.expectEnabledValue) {
                registerProp(command, required, propertyKeys,
                        spec.key + ".enabled", spec.plan.enabledProp);
            }
            registerProp(command, required, propertyKeys, spec.key + ".hash", spec.plan.runtimeConfigHashProp);
            if ("home_button_hook".equals(spec.featureId)) {
                registerProp(command, required, propertyKeys,
                        spec.key + ".desktop_version", "debug.lf.systemui_home_xg510c_version");
            }
        }
        command.append("; printf '").append(PROPERTIES_BEGIN)
                .append("\\n'; getprop; printf '").append(PROPERTIES_END)
                .append("\\n").append(END).append("\\n'");
        return new Request(command.toString(), plans, new ArrayList<>(processes), required,
                propertyKeys);
    }

    private static void registerProp(StringBuilder command, Set<String> required,
                                     Map<String, List<String>> propertyKeys,
                                     String key, @Nullable String prop) {
        if (prop == null || prop.isEmpty()) {
            return;
        }
        required.add(key);
        List<String> keys = propertyKeys.get(prop);
        if (keys == null) {
            keys = new ArrayList<>();
            propertyKeys.put(prop, keys);
        }
        keys.add(key);
    }

    private static void appendProperty(StringBuilder command, Set<String> required,
                                       String key, String ignored, String body) {
        command.append("; printf '").append(key).append("='").append("; ")
                .append(body).append("; printf '\\n'");
        required.add(key);
    }

    private static String shellWord(String value) {
        if (!value.matches("[A-Za-z0-9._:/-]+")) {
            throw new IllegalArgumentException("非法 shell 标识: " + value);
        }
        return value;
    }

    private static String shellLiteral(String value) {
        return value.replace("'", "'\\''");
    }
}

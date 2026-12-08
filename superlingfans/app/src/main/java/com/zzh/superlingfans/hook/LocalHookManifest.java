package com.zzh.superlingfans.hook;

import android.content.Context;

import androidx.annotation.NonNull;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** APK 内置插件目录；只接受本地 assets，不接受网络清单或下载地址。 */
public final class LocalHookManifest {
    private static final String ASSET = "frida/local_hooks.json";
    private static final String ANY = "*";
    private static final String PREVIEW_ANY = "PREVIEW_ANY";

    @NonNull public final long releaseSequence;
    @NonNull public final String buildId;
    @NonNull private final Map<String, Script> scripts;
    @NonNull private final Map<String, Contract> contracts;

    private LocalHookManifest(long releaseSequence, @NonNull String buildId,
                              @NonNull Map<String, Script> scripts,
                              @NonNull Map<String, Contract> contracts) {
        this.releaseSequence = releaseSequence;
        this.buildId = buildId;
        this.scripts = scripts;
        this.contracts = contracts;
    }

    @NonNull
    public static LocalHookManifest load(@NonNull Context context) throws Exception {
        return parse(readBounded(context.getAssets().open(ASSET)));
    }

    @NonNull
    static LocalHookManifest parse(@NonNull byte[] payload) throws Exception {
        JSONObject root = new JSONObject(new String(payload, StandardCharsets.UTF_8));
        int schema = root.getInt("schemaVersion");
        if (schema != 1) throw new SecurityException("不支持的本地插件目录版本 " + schema);
        long sequence = root.getLong("releaseSequence");
        if (sequence != 1) throw new SecurityException("本地插件目录序号无效");
        String buildId = requiredString(root, "buildId", 128);
        JSONArray scriptValues = root.getJSONArray("scripts");
        Map<String, Script> scripts = new LinkedHashMap<>();
        for (int i = 0; i < scriptValues.length(); i++) {
            Script script = Script.parse(scriptValues.getJSONObject(i));
            if (scripts.put(script.scriptId, script) != null) {
                throw new SecurityException("本地插件目录脚本重复 " + script.scriptId);
            }
        }
        JSONArray contractValues = root.getJSONArray("contracts");
        Map<String, Contract> contracts = new HashMap<>();
        for (int i = 0; i < contractValues.length(); i++) {
            Contract contract = Contract.parse(contractValues.getJSONObject(i), scripts);
            String key = contract.featureId + "@" + contract.variantId;
            if (contracts.put(key, contract) != null) {
                throw new SecurityException("本地插件目录契约重复 " + key);
            }
        }
        return new LocalHookManifest(sequence, buildId,
                Collections.unmodifiableMap(scripts), Collections.unmodifiableMap(contracts));
    }

    int scriptCount() {
        return scripts.size();
    }

    int contractCount() {
        return contracts.size();
    }

    @NonNull
    public Script requireScript(@NonNull String scriptId) {
        Script script = scripts.get(scriptId);
        if (script == null) throw new SecurityException("APK 缺少本地插件脚本 " + scriptId);
        return script;
    }

    public Contract findContract(@NonNull String featureId, @NonNull String variantId) {
        return contracts.get(featureId + "@" + variantId);
    }

    public static final class Script {
        @NonNull public final String scriptId;
        @NonNull public final String assetPath;
        @NonNull public final String runtimeVersion;
        public final long bytes;
        @NonNull public final String sha256;
        @NonNull public final Set<String> planBindings;

        private Script(@NonNull String scriptId, @NonNull String assetPath,
                       @NonNull String runtimeVersion, long bytes, @NonNull String sha256,
                       @NonNull Set<String> planBindings) {
            this.scriptId = scriptId;
            this.assetPath = assetPath;
            this.runtimeVersion = runtimeVersion;
            this.bytes = bytes;
            this.sha256 = sha256;
            this.planBindings = planBindings;
        }

        @NonNull
        private static Script parse(@NonNull JSONObject value) throws Exception {
            String scriptId = requiredString(value, "scriptId", 160);
            String assetPath = requiredString(value, "assetPath", 240);
            if (!assetPath.startsWith("frida/") || assetPath.contains("..")
                    || !assetPath.endsWith(".js")) {
                throw new SecurityException("本地脚本路径无效 " + assetPath);
            }
            String runtimeVersion = requiredString(value, "runtimeVersion", 240);
            long bytes = value.getLong("bytes");
            String sha256 = requiredString(value, "sha256", 64);
            if (bytes <= 0 || bytes > 8 * 1024 * 1024 || !sha256.matches("[0-9a-f]{64}")) {
                throw new SecurityException("本地脚本摘要或大小无效 " + scriptId);
            }
            JSONArray bindingValues = value.getJSONArray("planBindings");
            Set<String> bindings = new HashSet<>();
            for (int i = 0; i < bindingValues.length(); i++) {
                String binding = bindingValues.getString(i);
                int separator = binding.indexOf('|');
                if (separator <= 0 || separator == binding.length() - 1) {
                    throw new SecurityException("本地脚本计划绑定无效 " + scriptId);
                }
                bindings.add(binding);
            }
            return new Script(scriptId, assetPath, runtimeVersion, bytes, sha256,
                    Collections.unmodifiableSet(bindings));
        }
    }

    public static final class Contract {
        @NonNull public final String featureId;
        @NonNull public final String variantId;
        public final boolean highRisk;
        @NonNull public final Compatibility compatibility;
        @NonNull public final List<Plan> plans;

        private Contract(@NonNull String featureId, @NonNull String variantId, boolean highRisk,
                         @NonNull Compatibility compatibility, @NonNull List<Plan> plans) {
            this.featureId = featureId;
            this.variantId = variantId;
            this.highRisk = highRisk;
            this.compatibility = compatibility;
            this.plans = plans;
        }

        @NonNull
        private static Contract parse(@NonNull JSONObject value,
                                      @NonNull Map<String, Script> scripts) throws Exception {
            String featureId = requiredString(value, "featureId", 160);
            String variantId = requiredString(value, "variantId", 160);
            boolean highRisk = value.optBoolean("highRisk", false);
            Compatibility compatibility = Compatibility.parse(value.getJSONObject("compatibility"));
            JSONArray planValues = value.getJSONArray("plans");
            List<Plan> plans = new ArrayList<>();
            Set<String> planIds = new HashSet<>();
            for (int i = 0; i < planValues.length(); i++) {
                JSONObject planValue = planValues.getJSONObject(i);
                String planId = requiredString(planValue, "planId", 200);
                if (!planIds.add(planId)) {
                    throw new SecurityException("本地插件计划重复 " + planId);
                }
                String runtimeContractId = requiredString(planValue, "runtimeContractId", 240);
                boolean optional = planValue.optBoolean("optional", false);
                String scriptId = requiredString(planValue, "scriptId", 160);
                Script script = scripts.get(scriptId);
                if (script == null) throw new SecurityException("本地插件缺少脚本 " + scriptId);
                String binding = planId + "|" + runtimeContractId;
                if (!script.planBindings.contains(binding)) {
                    throw new SecurityException("本地插件脚本未绑定计划 " + binding);
                }
                plans.add(new Plan(planId, runtimeContractId, optional, script));
            }
            return new Contract(featureId, variantId, highRisk, compatibility,
                    Collections.unmodifiableList(plans));
        }

        public boolean matches(@NonNull VehicleProfileResolver.Profile profile) {
            return compatibility.matches(profile.model, profile.sdkInt, profile.display,
                    profile.systemVersionCode);
        }
    }

    public static final class Plan {
        @NonNull public final String planId;
        @NonNull public final String runtimeContractId;
        public final boolean optional;
        @NonNull public final Script script;

        private Plan(@NonNull String planId, @NonNull String runtimeContractId,
                     boolean optional, @NonNull Script script) {
            this.planId = planId;
            this.runtimeContractId = runtimeContractId;
            this.optional = optional;
            this.script = script;
        }
    }

    public static final class Compatibility {
        @NonNull public final Set<String> models;
        @NonNull public final Set<Integer> sdkInts;
        @NonNull public final Set<String> displayIds;
        @NonNull public final Set<String> systemVersionCodes;

        private Compatibility(@NonNull Set<String> models, @NonNull Set<Integer> sdkInts,
                              @NonNull Set<String> displayIds,
                              @NonNull Set<String> systemVersionCodes) {
            this.models = models;
            this.sdkInts = sdkInts;
            this.displayIds = displayIds;
            this.systemVersionCodes = systemVersionCodes;
        }

        @NonNull
        private static Compatibility parse(@NonNull JSONObject value) throws Exception {
            return new Compatibility(stringSet(value.getJSONArray("models")),
                    intSet(value.getJSONArray("sdkInts")),
                    compatibilityStringSet(value.getJSONArray("displayIds")),
                    compatibilityStringSet(value.getJSONArray("systemVersionCodes")));
        }

        public boolean matches(@NonNull String model, int sdkInt, @NonNull String displayId,
                               @NonNull String systemVersionCode) {
            if (!models.contains(model) || !sdkInts.contains(sdkInt)) return false;
            if (displayIds.contains(ANY) && systemVersionCodes.contains(ANY)) return true;
            return displayIds.contains(displayId) && systemVersionCodes.contains(systemVersionCode);
        }
    }

    @NonNull
    private static String requiredString(@NonNull JSONObject value, @NonNull String key,
                                         int maxLength) throws Exception {
        String result = value.getString(key);
        if (result.isEmpty() || result.length() > maxLength) {
            throw new SecurityException("本地插件目录字段无效 " + key);
        }
        return result;
    }

    @NonNull
    private static Set<String> stringSet(@NonNull JSONArray values) throws Exception {
        Set<String> result = new HashSet<>();
        for (int i = 0; i < values.length(); i++) result.add(values.getString(i));
        return Collections.unmodifiableSet(result);
    }

    private static Set<String> compatibilityStringSet(@NonNull JSONArray values)
            throws Exception {
        Set<String> result = new HashSet<>();
        for (int i = 0; i < values.length(); i++) {
            String value = values.getString(i);
            result.add(PREVIEW_ANY.equals(value) ? ANY : value);
        }
        return Collections.unmodifiableSet(result);
    }

    @NonNull
    private static Set<Integer> intSet(@NonNull JSONArray values) throws Exception {
        Set<Integer> result = new HashSet<>();
        for (int i = 0; i < values.length(); i++) result.add(values.getInt(i));
        return Collections.unmodifiableSet(result);
    }

    @NonNull
    private static byte[] readBounded(@NonNull InputStream input) throws IOException {
        try (InputStream source = input; ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[8192];
            int count;
            while ((count = source.read(buffer)) != -1) {
                if (output.size() + count > 8 * 1024 * 1024) {
                    throw new IOException("本地插件目录过大");
                }
                output.write(buffer, 0, count);
            }
            return output.toByteArray();
        }
    }

    @NonNull
    public static String sha256(@NonNull byte[] bytes) throws Exception {
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(bytes);
        StringBuilder result = new StringBuilder(digest.length * 2);
        for (byte value : digest) result.append(String.format("%02x", value & 0xff));
        return result.toString();
    }
}

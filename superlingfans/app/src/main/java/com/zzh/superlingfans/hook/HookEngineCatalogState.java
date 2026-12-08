package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Thread-safe in-memory catalog state and resolved option registry. */
final class HookEngineCatalogState {
    private final Object lock = new Object();
    private final Map<String, HookCatalog.FeatureStatus> states = new LinkedHashMap<>();
    private final Map<String, List<HookCatalog.Option>> resolvedOptions = new LinkedHashMap<>();
    private final Map<String, String> resolvedOptionSources = new LinkedHashMap<>();
    private final Map<String, String> optionsResolveStates = new LinkedHashMap<>();
    private final Map<String, String> optionsResolveMessages = new LinkedHashMap<>();

    void initialize(@NonNull HookCatalog.Feature feature,
                    @NonNull HookCatalog.FeatureStatus status,
                    boolean requiresOptionResolution) {
        synchronized (lock) {
            states.put(feature.id, status);
            if (requiresOptionResolution) {
                optionsResolveStates.put(feature.id, "unresolved");
                optionsResolveMessages.put(feature.id, "");
            }
        }
    }

    @NonNull
    String toJson(@NonNull VehicleProfileResolver.Profile profile) {
        synchronized (lock) {
            return HookCatalog.toJson(new LinkedHashMap<>(states), profile,
                    new LinkedHashMap<>(resolvedOptions),
                    new LinkedHashMap<>(optionsResolveStates),
                    new LinkedHashMap<>(optionsResolveMessages));
        }
    }

    @Nullable
    HookCatalog.FeatureStatus status(@NonNull String featureId) {
        synchronized (lock) {
            HookCatalog.FeatureStatus status = states.get(featureId);
            if (status == null) return null;
            return new HookCatalog.FeatureStatus(status.state, status.message,
                    status.desiredEnabled, status.selectedValue, status.actualValue,
                    status.applying, status.restoreAvailable, status.actualLabel,
                    status.stateLabel);
        }
    }

    void putStatus(@NonNull String featureId,
                   @NonNull HookCatalog.FeatureStatus status) {
        synchronized (lock) {
            states.put(featureId, status);
        }
    }

    @NonNull
    Map<String, HookCatalog.FeatureStatus> stateSnapshot() {
        synchronized (lock) {
            return new LinkedHashMap<>(states);
        }
    }

    boolean beginOptionResolution(@NonNull String featureId) {
        synchronized (lock) {
            if ("loading".equals(optionsResolveStates.get(featureId))) return false;
            optionsResolveStates.put(featureId, "loading");
            optionsResolveMessages.put(featureId, "");
            return true;
        }
    }

    void markOptionResolution(@NonNull String featureId,
                              @NonNull String state,
                              @NonNull String message) {
        synchronized (lock) {
            optionsResolveStates.put(featureId, state);
            optionsResolveMessages.put(featureId, message);
        }
    }

    @Nullable
    String resolvedSource(@NonNull String featureId) {
        synchronized (lock) {
            if (!resolvedOptions.containsKey(featureId)) return null;
            String source = resolvedOptionSources.get(featureId);
            return source == null ? "memory" : source;
        }
    }

    void putResolvedOptions(@NonNull String featureId,
                            @NonNull List<HookCatalog.Option> options,
                            @Nullable String source) {
        synchronized (lock) {
            resolvedOptions.put(featureId,
                    Collections.unmodifiableList(new ArrayList<>(options)));
            if (source != null) resolvedOptionSources.put(featureId, source);
            optionsResolveStates.put(featureId, "ready");
            optionsResolveMessages.put(featureId, "");
        }
    }

    boolean hasResolvedOptions(@NonNull String featureId) {
        synchronized (lock) {
            return resolvedOptions.containsKey(featureId);
        }
    }

    void removeResolvedOptions(@NonNull String featureId) {
        synchronized (lock) {
            resolvedOptions.remove(featureId);
        }
    }

    void clearResolvedOptions(@NonNull String featureId, boolean clearSource,
                              @NonNull String state, @NonNull String message) {
        synchronized (lock) {
            resolvedOptions.remove(featureId);
            if (clearSource) resolvedOptionSources.remove(featureId);
            optionsResolveStates.put(featureId, state);
            optionsResolveMessages.put(featureId, message);
        }
    }
}

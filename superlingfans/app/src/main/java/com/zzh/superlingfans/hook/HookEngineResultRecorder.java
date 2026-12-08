package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;

import org.json.JSONObject;

/** Owns catalog state writes, operation results, diagnostics, and safety snapshots. */
final class HookEngineResultRecorder {
    private final HookEngineCatalogState catalogState;
    private final HookFeatureStateResolver featureStateResolver;
    private final SafetyModeCoordinator safetyModeCoordinator;
    private final HookEngineDiagnostics diagnostics;
    private final HookEnginePreferenceStore preferenceStore;

    HookEngineResultRecorder(
            @NonNull HookEngineCatalogState catalogState,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull SafetyModeCoordinator safetyModeCoordinator,
            @NonNull HookEngineDiagnostics diagnostics,
            @NonNull HookEnginePreferenceStore preferenceStore) {
        this.catalogState = catalogState;
        this.featureStateResolver = featureStateResolver;
        this.safetyModeCoordinator = safetyModeCoordinator;
        this.diagnostics = diagnostics;
        this.preferenceStore = preferenceStore;
    }

    void remember(@NonNull HookCatalog.Feature feature,
                  @NonNull String state,
                  @NonNull String message,
                  boolean desiredEnabled) {
        HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
        HookFeatureReadback actual = featureStateResolver.currentActual(feature);
        HookCatalog.FeatureStatus status = new HookCatalog.FeatureStatus(state, message,
                desiredEnabled, featureStateResolver.desiredValue(feature), actual.value,
                "APPLYING".equals(state), behavior.restoreAvailable(), actual.label,
                HookFeatureStateResolver.stateLabel(state, message));
        remember(status, feature);
    }

    void rememberConfigured(@NonNull HookCatalog.Feature feature,
                            @NonNull String state,
                            @NonNull String message,
                            @NonNull String selected,
                            @NonNull HookFeatureReadback actual,
                            boolean applying) {
        HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
        remember(new HookCatalog.FeatureStatus(state, message,
                featureStateResolver.desiredEnabled(feature, selected), selected, actual.value,
                applying, behavior.restoreAvailable(), actual.label,
                HookFeatureStateResolver.stateLabel(state, message)), feature);
    }

    void remember(@NonNull HookCatalog.FeatureStatus status,
                  @NonNull HookCatalog.Feature feature) {
        if (safetyModeCoordinator.isActive() && !status.desiredEnabled) {
            status = new HookCatalog.FeatureStatus(
                    status.state, "安全模式中已暂停，解除后自动恢复",
                    status.desiredEnabled, status.selectedValue, status.actualValue,
                    status.applying, status.restoreAvailable,
                    status.actualLabel, status.stateLabel);
        }
        catalogState.putStatus(feature.id, status);
    }

    @NonNull
    HookEngine.OperationResult result(@NonNull HookCatalog.Feature feature,
                                      boolean success,
                                      @NonNull String state,
                                      @NonNull String message,
                                      boolean desiredEnabled) {
        remember(feature, state, message, desiredEnabled);
        diagnostic(feature, HookEngineDiagnostics.stageForState(state),
                HookEngineDiagnostics.levelForState(state),
                safeFeatureReason(state, message), "state=" + state + "; message=" + message,
                0);
        return success ? HookEngine.OperationResult.ok(state, message)
                : HookEngine.OperationResult.fail(state, message);
    }

    void diagnostic(@NonNull HookCatalog.Feature feature,
                    @NonNull String stage,
                    @NonNull PluginDiagnosticLogStore.Level level,
                    @NonNull String summary,
                    @Nullable String detail,
                    int retryAttempt) {
        diagnostics.record(feature, stage, level, summary, detail, retryAttempt);
    }

    @NonNull
    String captureSafetySnapshotJson() {
        JSONObject root = new JSONObject();
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            boolean hasEnabled = preferenceStore.hasEnabledValue(feature.id);
            boolean hasValue = preferenceStore.hasDesiredValue(feature.id);
            if (!hasEnabled && !hasValue) continue;
            JSONObject entry = new JSONObject();
            try {
                if (hasEnabled) entry.put("enabled", preferenceStore.isEnabled(feature.id));
                if (hasValue) {
                    String value = preferenceStore.desiredValueOrNull(feature.id);
                    entry.put("value", value == null ? "" : value);
                }
                root.put(feature.id, entry);
            } catch (Exception ignored) {
                // JSONObject accepts these primitive fields; malformed external data is absent.
            }
        }
        return root.toString();
    }

    @NonNull
    static String safeFeatureReason(@NonNull String state, @Nullable String message) {
        return HookEngineDiagnostics.safeFeatureReason(state, message);
    }
}

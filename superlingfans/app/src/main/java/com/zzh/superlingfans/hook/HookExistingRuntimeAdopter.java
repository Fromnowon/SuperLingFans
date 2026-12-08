package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.runtime.PluginDiagnosticLogStore;

import java.util.Collections;
import java.util.List;

/** 仅在当前计划的运行身份和完整协议均匹配时接管已存在的中立运行时。 */
final class HookExistingRuntimeAdopter {
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookPlanInspector planInspector;
    private final HookInjectionCoordinator.DiagnosticSink diagnosticSink;

    HookExistingRuntimeAdopter(
            @NonNull HookProcessIdentityRegistry identityRegistry,
            @NonNull HookPlanInspector planInspector,
            @NonNull HookInjectionCoordinator.DiagnosticSink diagnosticSink) {
        this.identityRegistry = identityRegistry;
        this.planInspector = planInspector;
        this.diagnosticSink = diagnosticSink;
    }

    @NonNull
    HookPlanInspection adoptIfVerified(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.HookPlan plan,
            @NonNull HookPlanInspection inspection) {
        if (!plan.adoptableRuntime || inspection.hasLiveRuntimeMismatch()
                || !inspection.remoteProtocolComplete || inspection.targetPids.isEmpty()) {
            return inspection;
        }
        List<Integer> identityPids = plan.injectAllRunningTargets
                ? inspection.targetPids : Collections.singletonList(inspection.remotePid);
        HookProcessIdentityRegistry.ReadResult current = identityRegistry.read(identityPids);
        if (!current.success || !identityRegistry.save(feature.id, plan, current.identities)) {
            return inspection;
        }
        diagnosticSink.record(feature, "运行确认", PluginDiagnosticLogStore.Level.NORMAL,
                "已接管现有中立系统权限", "pid=" + inspection.remotePid, 0);
        return planInspector.inspect(feature, plan);
    }
}

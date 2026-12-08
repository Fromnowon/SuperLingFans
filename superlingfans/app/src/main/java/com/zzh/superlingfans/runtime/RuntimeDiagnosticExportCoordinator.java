package com.zzh.superlingfans.runtime;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.hook.HookCatalog;
import com.zzh.superlingfans.hook.HookEngine;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** 本地诊断导出；只采集本机状态并写入应用导出目录。 */
public final class RuntimeDiagnosticExportCoordinator {
    public interface Callback {
        void onComplete(@Nullable Result result, @NonNull String message);
    }

    public static final class Result {
        @NonNull public final String exportId;
        public final long byteSize;
        public final int failedSections;
        @NonNull public final List<String> failedSectionNames;
        @NonNull public final String localPath;

        Result(@NonNull String exportId, @NonNull String localPath,
               long byteSize, int failedSections,
               @NonNull List<String> failedSectionNames) {
            this.exportId = exportId;
            this.localPath = localPath;
            this.byteSize = byteSize;
            this.failedSections = failedSections;
            this.failedSectionNames = failedSectionNames;
        }
    }

    private static final String TAG = "SuperLingFansDiagnostics";
    private final Context appContext;
    private final AdbShellClient adbClient;
    private final SuperLingFansRuntimeReadModel readModel;
    private final HookEngine hookEngine;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final ExecutorService executor = Executors.newSingleThreadExecutor(runnable -> {
        Thread thread = new Thread(runnable, "superlingfans-diagnostic-export");
        thread.setDaemon(true);
        return thread;
    });

    RuntimeDiagnosticExportCoordinator(@NonNull Context appContext,
                                       @NonNull AdbShellClient adbClient,
                                       @NonNull SuperLingFansRuntimeReadModel readModel,
                                       @NonNull HookEngine hookEngine) {
        this.appContext = appContext;
        this.adbClient = adbClient;
        this.readModel = readModel;
        this.hookEngine = hookEngine;
    }

    public void export(@NonNull String symptom, @NonNull String note, @NonNull Callback callback) {
        executor.execute(() -> {
            try {
                Result result = run(symptom, note);
                complete(callback, result, "诊断日志已导出到本地：" + result.localPath);
            } catch (Exception error) {
                Log.w(TAG, "导出诊断日志失败", error);
                complete(callback, null, "导出失败：" + compact(error.getMessage()));
            }
        });
    }

    @NonNull
    private Result run(@NonNull String symptom, @NonNull String note) throws Exception {
        DiagnosticBundleCollector collector = new DiagnosticBundleCollector(adbClient);
        DiagnosticBundleCollector.Result bundle = collector.collect(sources(), symptom, note);
        String localPath = persist(bundle);
        return new Result(bundle.exportId, localPath, bundle.byteSize,
                bundle.failedSections, bundle.failedSectionNames);
    }

    @NonNull
    private DiagnosticBundleCollector.Sources sources() {
        return new DiagnosticBundleCollector.Sources() {
            @Override public String stateJson() { return readModel.stateJson(); }
            @Override public String featureCatalogJson() { return readModel.featureCatalogJson(); }
            @Override public String diagnosticsJson() { return hookEngine.getDiagnosticsJson(); }
            @Override public java.util.Set<String> diagnosticTags() {
                return hookEngine.getActiveDiagnosticTags();
            }
            @Override public String vehicleProfileLabel() { return hookEngine.profile().modelLabel; }
            @Override public String variantId() { return HookCatalog.variantId(hookEngine.profile()); }
        };
    }

    @NonNull
    private String persist(@NonNull DiagnosticBundleCollector.Result bundle) throws Exception {
        File directory = new File(appContext.getFilesDir(), "diagnostic-exports");
        if (!directory.isDirectory() && !directory.mkdirs()) {
            throw new IllegalStateException("无法创建诊断日志目录");
        }
        File target = new File(directory, bundle.exportId + ".json");
        Files.write(target.toPath(), bundle.json.getBytes(StandardCharsets.UTF_8));
        File[] existing = directory.listFiles();
        if (existing != null && existing.length > 3) {
            Arrays.sort(existing, (left, right) -> Long.compare(left.lastModified(), right.lastModified()));
            for (int index = 0; index < existing.length - 3; index++) {
                if (!existing[index].equals(target) && !existing[index].delete()) break;
            }
        }
        return target.getAbsolutePath();
    }

    private void complete(@NonNull Callback callback, @Nullable Result result,
                          @NonNull String message) {
        mainHandler.post(() -> callback.onComplete(result, message));
    }

    @NonNull
    private static String compact(@Nullable String value) {
        return value == null || value.trim().isEmpty() ? "未知错误" : value.trim();
    }
}

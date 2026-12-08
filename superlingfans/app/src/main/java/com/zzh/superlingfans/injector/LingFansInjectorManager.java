package com.zzh.superlingfans.injector;

import android.content.Context;
import android.os.Build;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;

import java.io.File;
import java.util.Locale;

/** lingfans-inject 唯一的检测、安装和更新入口。 */
public final class LingFansInjectorManager {
    public interface StateListener {
        void onStateChanged(@NonNull InjectorSnapshot snapshot);
    }

    public static final String EXECUTABLE_PATH = "/data/local/tmp/lingfans-inject";
    private static final String TAG = "SuperLingFansInjector";
    private static final String STAGED_EXECUTABLE_PATH = EXECUTABLE_PATH + ".new";
    public static final String EXECUTABLE_PATH_32 = "/data/local/tmp/lingfans-inject32";
    private static final String STAGED_EXECUTABLE_PATH_32 = EXECUTABLE_PATH_32 + ".new";
    private static final String RECEIPT_PATH = EXECUTABLE_PATH + ".release.json";
    private static final String STAGED_RECEIPT_PATH = RECEIPT_PATH + ".new";
    private static final String BACKUP_EXECUTABLE_PATH = EXECUTABLE_PATH + ".backup";
    private static final String BACKUP_RECEIPT_PATH = RECEIPT_PATH + ".backup";
    private static final String FILE_MARKER = "LF_LINGFANS_INJECT_FILE:";
    private static final String COMMIT_MARKER = "LF_LINGFANS_INJECT_COMMIT_OK";

    static final class Inspection {
        final boolean exists;
        final long size;
        @NonNull final String sha256;
        final boolean executable;
        @NonNull final String versionOutput;

        Inspection(boolean exists, long size, @NonNull String sha256,
                   boolean executable, @NonNull String versionOutput) {
            this.exists = exists;
            this.size = size;
            this.sha256 = sha256;
            this.executable = executable;
            this.versionOutput = versionOutput;
        }

        boolean matches(@NonNull InjectorReleaseManifest manifest) {
            return exists && executable && size == manifest.executableSize
                    && manifest.executableSha256.equals(sha256)
                    && versionOutput.contains(manifest.version);
        }

        boolean sameExecutableAs(@NonNull Inspection expected) {
            return exists && executable == expected.executable && size == expected.size
                    && sha256.equals(expected.sha256)
                    && versionOutput.equals(expected.versionOutput);
        }
    }

    static final class InstallationRecord {
        @NonNull final Inspection executable;
        @Nullable final InjectorReleaseManifest receiptManifest;

        InstallationRecord(@NonNull Inspection executable,
                           @Nullable InjectorReleaseManifest receiptManifest) {
            this.executable = executable;
            this.receiptManifest = receiptManifest;
        }

        boolean matches(@NonNull Inspection actualExecutable,
                        @Nullable InjectorReleaseManifest actualReceipt) {
            return actualExecutable.sameExecutableAs(executable)
                    && sameRelease(receiptManifest, actualReceipt);
        }

        static boolean sameRelease(@Nullable InjectorReleaseManifest expected,
                                   @Nullable InjectorReleaseManifest actual) {
            if (expected == null || actual == null) return expected == actual;
            return expected.releaseSequence == actual.releaseSequence
                    && expected.minimumShellApi == actual.minimumShellApi
                    && expected.compressedSize == actual.compressedSize
                    && expected.executableSize == actual.executableSize
                    && expected.publishedAt.equals(actual.publishedAt)
                    && expected.version.equals(actual.version)
                    && expected.abi.equals(actual.abi)
                    && expected.assetPath.equals(actual.assetPath)
                    && expected.compressedSha256.equals(actual.compressedSha256)
                    && expected.executableSha256.equals(actual.executableSha256);
        }
    }

    private final AdbShellClient adbClient;
    private final InjectorReleaseRepository releases;
    private final InjectorArtifactDownloader downloader;
    private final Object operationLock = new Object();
    @NonNull private volatile InjectorSnapshot snapshot = InjectorSnapshot.waitingConnection();
    @Nullable private volatile InstallationRecord verifiedInstallation;
    private volatile boolean armv7Ready;
    @Nullable private volatile StateListener listener;

    public LingFansInjectorManager(@NonNull Context context,
                                   @NonNull AdbShellClient adbClient) {
        this.adbClient = adbClient;
        releases = new InjectorReleaseRepository(context.getApplicationContext());
        downloader = new InjectorArtifactDownloader(context.getApplicationContext());
    }

    public void setStateListener(@Nullable StateListener listener) {
        this.listener = listener;
    }

    @NonNull
    public InjectorSnapshot snapshot() {
        return snapshot;
    }

    public boolean isReady() {
        return snapshot.isExecutableReady();
    }

    @NonNull
    public String verifiedExecutablePath() {
        return isReady() ? EXECUTABLE_PATH : "";
    }

    @NonNull
    public String verifiedExecutablePath(int targetPid) {
        if (isReady() && armv7Ready && is32BitProcess(targetPid)) {
            return EXECUTABLE_PATH_32;
        }
        return verifiedExecutablePath();
    }

    public void onConnectionUnavailable() {
        synchronized (operationLock) {
            verifiedInstallation = null;
            armv7Ready = false;
            publish(InjectorSnapshot.waitingConnection());
        }
    }

    public void refresh() {
        synchronized (operationLock) {
            if (!adbClient.isConnected()) {
                onConnectionUnavailable();
                return;
            }
            publish(new InjectorSnapshot(InjectorSnapshot.State.CHECKING, "", "", 0,
                    "正在检查 lingfans 超级插件", InjectorSnapshot.Action.NONE));
            try {
                // 先接纳设备侧本地凭据，应用重装后离线也能复验已安装版本。
                readInstalledManifest();
                InjectorReleaseRepository.ResolvedRelease current = releases.resolve();
                ensureCompatible(current.manifest);
                armv7Ready = inspectArmv7State();
                publish(inspectCurrentState(current));
            } catch (Exception error) {
                Log.w(TAG, "运行组件状态检查失败", error);
                verifiedInstallation = null;
                publish(new InjectorSnapshot(InjectorSnapshot.State.FAILED, "", "", 0,
                        "暂时无法确认 lingfans 超级插件，请稍后重试", InjectorSnapshot.Action.RETRY));
            }
        }
    }

    public void installOrRepair() {
        synchronized (operationLock) {
            InjectorSnapshot before = snapshot;
            InstallationRecord original = before.hasVerifiedInstallation()
                    ? verifiedInstallation : null;
            boolean backupPrepared = false;
            boolean replacementStarted = false;
            if (!adbClient.isConnected()) {
                onConnectionUnavailable();
                return;
            }
            File localExecutable = null;
            try {
                InjectorReleaseRepository.ResolvedRelease current = releases.resolve();
                ensureCompatible(current.manifest);
                if (before.hasVerifiedInstallation()) {
                    if (original == null || !currentInstallationMatches(original)) {
                        throw new IllegalStateException("当前运行组件状态已经变化");
                    }
                    backupCurrentInstallation(original);
                    backupPrepared = true;
                }
                publish(new InjectorSnapshot(InjectorSnapshot.State.DOWNLOADING, "",
                        current.manifest.version, 0,
                        "正在准备本地运行组件", InjectorSnapshot.Action.NONE));
                localExecutable = downloader.extract(current.manifest,
                        (progress, message) -> publish(new InjectorSnapshot(
                                progress < 55 ? InjectorSnapshot.State.DOWNLOADING
                                        : InjectorSnapshot.State.VERIFYING,
                                "", current.manifest.version, progress, message,
                                InjectorSnapshot.Action.NONE)));
                publish(new InjectorSnapshot(InjectorSnapshot.State.INSTALLING, "",
                        current.manifest.version, 76,
                        "正在安装 lingfans 超级插件", InjectorSnapshot.Action.NONE));
                File pushedFile = localExecutable;
                adbClient.pushLargeFile(pushedFile, STAGED_EXECUTABLE_PATH,
                        (written, total) -> {
                            int progress = total <= 0 ? 76
                                    : 76 + (int) Math.min(18L, written * 18L / total);
                            publish(new InjectorSnapshot(InjectorSnapshot.State.INSTALLING,
                                    "", current.manifest.version, progress,
                                    "正在安装 lingfans 超级插件", InjectorSnapshot.Action.NONE));
                        });
                String chmod = adbClient.execute("chmod 0755 " + STAGED_EXECUTABLE_PATH
                        + " && echo " + COMMIT_MARKER);
                if (!chmod.contains(COMMIT_MARKER)) {
                    throw new IllegalStateException("运行组件权限设置失败");
                }

                publish(new InjectorSnapshot(InjectorSnapshot.State.VERIFYING, "",
                        current.manifest.version, 95,
                        "正在确认 lingfans 超级插件", InjectorSnapshot.Action.NONE));
                if (!inspect(STAGED_EXECUTABLE_PATH).matches(current.manifest)) {
                    throw new SecurityException("运行组件设备侧校验失败");
                }
                adbClient.pushUtf8Text(current.envelopeJson, STAGED_RECEIPT_PATH);
                replacementStarted = true;
                String committed = adbClient.execute("chmod 0644 " + STAGED_RECEIPT_PATH
                        + " && mv -f " + STAGED_EXECUTABLE_PATH + " " + EXECUTABLE_PATH
                        + " && mv -f " + STAGED_RECEIPT_PATH + " " + RECEIPT_PATH
                        + " && echo " + COMMIT_MARKER);
                Inspection installedExecutable = inspect(EXECUTABLE_PATH);
                InjectorReleaseManifest installedReceipt = readManifest(RECEIPT_PATH, false);
                if (!committed.contains(COMMIT_MARKER)
                        || !installedExecutable.matches(current.manifest)
                        || !InstallationRecord.sameRelease(
                        current.manifest, installedReceipt)) {
                    throw new SecurityException("运行组件最终校验失败");
                }
                verifiedInstallation = new InstallationRecord(
                        installedExecutable, installedReceipt);
                cleanupBackupFiles();
                installArmv7IfAvailable();
                publish(new InjectorSnapshot(InjectorSnapshot.State.READY,
                        current.manifest.version, current.manifest.version, 100,
                        "本地运行组件可以使用", InjectorSnapshot.Action.REFRESH));
            } catch (Exception error) {
                Log.w(TAG, "运行组件安装失败", error);
                cleanupStagedFiles();
                if (original != null) {
                    boolean restored = backupPrepared && replacementStarted
                            ? restoreCurrentInstallation(original)
                            : currentInstallationMatches(original);
                    if (restored) {
                        verifiedInstallation = original;
                        cleanupBackupFiles();
                        publish(new InjectorSnapshot(before.state, before.installedVersion,
                                before.availableVersion, 0,
                                "操作未完成，现有版本仍可使用", InjectorSnapshot.Action.RETRY));
                    } else {
                        verifiedInstallation = null;
                        publish(new InjectorSnapshot(InjectorSnapshot.State.FAILED, "",
                                before.availableVersion, 0,
                                "旧版本恢复未确认，请重新检测", InjectorSnapshot.Action.REFRESH));
                    }
                } else {
                    verifiedInstallation = null;
                    if (replacementStarted) cleanupUncommittedInstallation();
                    cleanupBackupFiles();
                    publish(new InjectorSnapshot(InjectorSnapshot.State.FAILED, "",
                            before.availableVersion, 0,
                            "安装未完成，请重试", InjectorSnapshot.Action.RETRY));
                }
            } finally {
                if (localExecutable != null && localExecutable.exists()
                        && !localExecutable.delete()) {
                    Log.w(TAG, "无法清理运行组件本地暂存文件");
                }
            }
        }
    }

    @NonNull
    private InjectorSnapshot inspectCurrentState(
            @NonNull InjectorReleaseRepository.ResolvedRelease current) throws Exception {
        verifiedInstallation = null;
        InjectorReleaseManifest installedManifest = readInstalledManifest();
        Inspection canonical = inspect(EXECUTABLE_PATH);
        if (installedManifest == null && canonical.matches(current.manifest)) {
            adbClient.pushUtf8Text(current.envelopeJson, STAGED_RECEIPT_PATH);
            String committed = adbClient.execute("chmod 0644 " + STAGED_RECEIPT_PATH
                    + " && mv -f " + STAGED_RECEIPT_PATH + " " + RECEIPT_PATH
                    + " && echo " + COMMIT_MARKER);
            if (!committed.contains(COMMIT_MARKER)) {
                throw new IllegalStateException("本地运行组件凭据更新失败");
            }
            installedManifest = current.manifest;
        }
        if (installedManifest != null && canonical.matches(installedManifest)) {
            verifiedInstallation = new InstallationRecord(canonical, installedManifest);
            if (current.manifest.releaseSequence > installedManifest.releaseSequence
                    || !InstallationRecord.sameRelease(
                    installedManifest, current.manifest)) {
                return new InjectorSnapshot(InjectorSnapshot.State.UPDATE_AVAILABLE,
                        installedManifest.version, current.manifest.version, 0,
                        "需要更新到 APK 内置运行组件", InjectorSnapshot.Action.UPDATE);
            }
            return new InjectorSnapshot(InjectorSnapshot.State.READY,
                    installedManifest.version, current.manifest.version, 100,
                    "lingfans 超级插件可以使用", InjectorSnapshot.Action.REFRESH);
        }
        if (canonical.exists) {
            return new InjectorSnapshot(InjectorSnapshot.State.CORRUPT, "",
                    current.manifest.version, 0,
                    "lingfans 超级插件文件异常，需要重新安装", InjectorSnapshot.Action.RETRY);
        }
        return new InjectorSnapshot(InjectorSnapshot.State.NOT_INSTALLED, "",
                current.manifest.version, 0,
                "尚未安装 lingfans 超级插件", InjectorSnapshot.Action.INSTALL);
    }

    @Nullable
    private InjectorReleaseManifest readInstalledManifest() {
        return readManifest(RECEIPT_PATH, true);
    }

    @Nullable
    private InjectorReleaseManifest readManifest(@NonNull String path,
                                                 boolean rememberInstalled) {
        try {
            String envelope = adbClient.execute("if [ -f " + path
                    + " ]; then cat " + path + "; fi").trim();
            if (envelope.isEmpty()) return null;
            return (rememberInstalled ? releases.rememberInstalled(envelope)
                    : releases.verify(envelope)).manifest;
        } catch (Exception error) {
            Log.w(TAG, "运行组件凭据无效: " + path, error);
            return null;
        }
    }

    @NonNull
    private Inspection inspect(@NonNull String path) {
        String command = "if [ -f " + path + " ]; then size=$(wc -c < " + path
                + " | tr -d '[:space:]'); hash=$(sha256sum " + path
                + " | cut -d' ' -f1); if [ -x " + path
                + " ]; then executable=1; else executable=0; fi; version=$("
                + path + " --version 2>/dev/null | head -n 1); printf '" + FILE_MARKER
                + "%s|%s|%s|%s' \"$size\" \"$hash\" \"$executable\" \"$version\"; fi";
        String output = adbClient.execute(command);
        int marker = output.indexOf(FILE_MARKER);
        if (marker < 0) return new Inspection(false, 0L, "", false, "");
        String[] fields = output.substring(marker + FILE_MARKER.length()).split("\\|", 4);
        if (fields.length != 4) return new Inspection(true, 0L, "", false, "");
        try {
            return new Inspection(true, Long.parseLong(fields[0].trim()),
                    fields[1].trim().toLowerCase(Locale.ROOT),
                    "1".equals(fields[2].trim()), fields[3].trim());
        } catch (NumberFormatException error) {
            return new Inspection(true, 0L, "", false, "");
        }
    }

    private void cleanupStagedFiles() {
        adbClient.execute("rm -f " + STAGED_EXECUTABLE_PATH + " "
                + STAGED_RECEIPT_PATH + " " + STAGED_EXECUTABLE_PATH_32
                + "; echo " + COMMIT_MARKER);
    }

    private void backupCurrentInstallation(@NonNull InstallationRecord expected) {
        String receiptCopy = expected.receiptManifest == null ? ""
                : " && cp " + RECEIPT_PATH + " " + BACKUP_RECEIPT_PATH
                + " && chmod 0644 " + BACKUP_RECEIPT_PATH;
        String backedUp = adbClient.execute("rm -f " + BACKUP_EXECUTABLE_PATH + " "
                + BACKUP_RECEIPT_PATH + " && cp " + EXECUTABLE_PATH + " "
                + BACKUP_EXECUTABLE_PATH + " && chmod 0755 " + BACKUP_EXECUTABLE_PATH
                + receiptCopy + " && echo " + COMMIT_MARKER);
        if (!backedUp.contains(COMMIT_MARKER)
                || !expected.matches(inspect(BACKUP_EXECUTABLE_PATH),
                readManifest(BACKUP_RECEIPT_PATH, false))) {
            cleanupBackupFiles();
            throw new IllegalStateException("无法保护当前运行组件");
        }
    }

    private boolean restoreCurrentInstallation(@NonNull InstallationRecord expected) {
        String receiptRestore = expected.receiptManifest == null
                ? " && rm -f " + RECEIPT_PATH
                : " && [ -f " + BACKUP_RECEIPT_PATH + " ] && cp "
                + BACKUP_RECEIPT_PATH + " " + STAGED_RECEIPT_PATH
                + " && chmod 0644 " + STAGED_RECEIPT_PATH
                + " && mv -f " + STAGED_RECEIPT_PATH + " " + RECEIPT_PATH;
        // 通过临时文件 + 原子 mv 替换可执行文件，避免在途进程占用二进制时原地 cp 触发 ETXTBSY。
        String restored = adbClient.execute("if [ -f " + BACKUP_EXECUTABLE_PATH
                + " ]; then cp " + BACKUP_EXECUTABLE_PATH + " " + STAGED_EXECUTABLE_PATH
                + " && chmod 0755 " + STAGED_EXECUTABLE_PATH
                + " && mv -f " + STAGED_EXECUTABLE_PATH + " " + EXECUTABLE_PATH
                + receiptRestore
                + " && echo " + COMMIT_MARKER + "; fi");
        boolean success = restored.contains(COMMIT_MARKER)
                && currentInstallationMatches(expected);
        if (!success) {
            cleanupStagedFiles();
            Log.e(TAG, "运行组件旧版本恢复失败");
        }
        return success;
    }

    private boolean currentInstallationMatches(@NonNull InstallationRecord expected) {
        return expected.matches(inspect(EXECUTABLE_PATH),
                readManifest(RECEIPT_PATH, false));
    }

    private void cleanupUncommittedInstallation() {
        adbClient.execute("rm -f " + EXECUTABLE_PATH + " " + RECEIPT_PATH
                + "; echo " + COMMIT_MARKER);
    }

    private void cleanupBackupFiles() {
        adbClient.execute("rm -f " + BACKUP_EXECUTABLE_PATH + " "
                + BACKUP_RECEIPT_PATH + "; echo " + COMMIT_MARKER);
    }

    private boolean inspectArmv7State() {
        InjectorReleaseRepository.ResolvedRelease release = releases.resolveArmv7();
        if (release == null) return false;
        try {
            ensureCompatible(release.manifest);
            return inspect(EXECUTABLE_PATH_32).matches(release.manifest);
        } catch (Exception error) {
            Log.w(TAG, "32 位运行组件状态检查失败", error);
            return false;
        }
    }

    private void installArmv7IfAvailable() {
        InjectorReleaseRepository.ResolvedRelease release = releases.resolveArmv7();
        if (release == null) {
            armv7Ready = false;
            return;
        }
        File localExecutable = null;
        try {
            ensureCompatible(release.manifest);
            if (inspect(EXECUTABLE_PATH_32).matches(release.manifest)) {
                armv7Ready = true;
                return;
            }
            localExecutable = downloader.extract(release.manifest, null);
            adbClient.pushLargeFile(localExecutable, STAGED_EXECUTABLE_PATH_32, null);
            String chmod = adbClient.execute("chmod 0755 " + STAGED_EXECUTABLE_PATH_32
                    + " && echo " + COMMIT_MARKER);
            if (!chmod.contains(COMMIT_MARKER)
                    || !inspect(STAGED_EXECUTABLE_PATH_32).matches(release.manifest)) {
                throw new SecurityException("32 位运行组件设备侧校验失败");
            }
            String committed = adbClient.execute("mv -f " + STAGED_EXECUTABLE_PATH_32
                    + " " + EXECUTABLE_PATH_32 + " && echo " + COMMIT_MARKER);
            if (!committed.contains(COMMIT_MARKER)
                    || !inspect(EXECUTABLE_PATH_32).matches(release.manifest)) {
                throw new SecurityException("32 位运行组件最终校验失败");
            }
            armv7Ready = true;
        } catch (Exception error) {
            armv7Ready = false;
            Log.w(TAG, "32 位运行组件安装失败", error);
        } finally {
            if (localExecutable != null && localExecutable.exists()
                    && !localExecutable.delete()) {
                Log.w(TAG, "无法清理 32 位运行组件本地暂存文件");
            }
        }
    }

    private boolean is32BitProcess(int targetPid) {
        if (targetPid <= 0) return false;
        String executable = adbClient.execute("readlink /proc/" + targetPid + "/exe 2>/dev/null");
        return executable.contains("app_process32") || executable.contains("/linker\n");
    }

    private static void ensureCompatible(@NonNull InjectorReleaseManifest manifest) {
        if (Build.VERSION.SDK_INT < manifest.minimumShellApi) {
            throw new IllegalStateException("当前系统不支持此运行组件");
        }
        boolean matchesAbi = false;
        for (String abi : Build.SUPPORTED_ABIS) {
            matchesAbi |= abi.equals(manifest.abi);
        }
        if (!matchesAbi) throw new IllegalStateException("当前设备架构不支持此运行组件");
    }

    private void publish(@NonNull InjectorSnapshot next) {
        snapshot = next;
        StateListener current = listener;
        if (current != null) current.onStateChanged(next);
    }
}

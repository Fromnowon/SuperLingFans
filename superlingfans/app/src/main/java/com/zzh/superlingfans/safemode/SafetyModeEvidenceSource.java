package com.zzh.superlingfans.safemode;

import androidx.annotation.NonNull;

import java.util.List;

/** 崩溃证据只读来源，便于在测试中注入固定输出。 */
public interface SafetyModeEvidenceSource {
    /** 当前开机原因；不可读时返回空字符串。 */
    @NonNull
    String currentBootReason();

    /** 上一启动周期窗口内的持久化崩溃证据（dropbox / tombstone）。 */
    @NonNull
    List<SafetyModePolicy.Evidence> previousBootEvidence(long fromMillis, long toMillis);

    /** 当前启动周期的 crash buffer 证据；不可读时返回空列表。 */
    @NonNull
    List<SafetyModePolicy.Evidence> currentCrashBufferEvidence();
}

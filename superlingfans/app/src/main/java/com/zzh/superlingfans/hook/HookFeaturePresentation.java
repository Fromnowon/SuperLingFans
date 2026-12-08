package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.Collections;
import java.util.List;

/** 面向用户的插件详情文案，与运行配置保持隔离。 */
public final class HookFeaturePresentation {
    @NonNull public final String intro;
    @NonNull public final List<String> highlights;
    @NonNull public final String bestFor;
    @NonNull public final String notice;

    HookFeaturePresentation(@NonNull String intro,
                            @NonNull List<String> highlights,
                            @NonNull String bestFor,
                            @NonNull String notice) {
        this.intro = intro;
        this.highlights = Collections.unmodifiableList(highlights);
        this.bestFor = bestFor;
        this.notice = notice;
    }
}

package com.zzh.superlingfans.disclaimer;

import android.content.Context;
import android.os.UserManager;
import android.util.Log;

import androidx.annotation.NonNull;

/** 所有后台入口共用的原生免责声明门禁。 */
public final class DisclaimerGate {
    private static final String TAG = "SuperLingFansConsent";
    private DisclaimerGate() {}

    public static boolean isAllowed(@NonNull Context context, @NonNull String source) {
        UserManager userManager = (UserManager) context.getSystemService(Context.USER_SERVICE);
        if (userManager == null || !userManager.isUserUnlocked()) {
            Log.i(TAG, "用户尚未解锁，拒绝读取免责声明存储 source=" + source);
            return false;
        }
        boolean allowed = new DisclaimerStore(context).isCurrentVersionAccepted();
        if (!allowed) Log.i(TAG, "免责声明未确认，拒绝后台入口 source=" + source);
        return allowed;
    }
}

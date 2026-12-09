package com.zzh.superlingfans.startup;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.UserManager;
import android.util.Log;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.safemode.SafetyModeStore;
import com.zzh.superlingfans.disclaimer.DisclaimerGate;


/** 只筛选系统生命周期动作；Direct Boot 路径只启动前台存活守护。 */
public final class SuperLingFansBootReceiver extends BroadcastReceiver {
    private static final String TAG = "SuperLingFansBoot";

    @Override
    public void onReceive(@NonNull Context context, Intent intent) {
        String action = intent == null ? null : intent.getAction();
        if (action == null || action.isEmpty()) {
            return;
        }
        boolean userUnlocked = isUserUnlocked(context);
        SuperLingFansStartupPolicy.Dispatch dispatch = SuperLingFansStartupPolicy.resolve(
                action, userUnlocked);
        Context appContext = context.getApplicationContext();
        if (dispatch == SuperLingFansStartupPolicy.Dispatch.WAIT_FOR_USER_UNLOCK) {
            Log.i(TAG, "启动动作等待用户解锁: " + action);
            SuperLingFansLivenessScheduler.registerRecoveryChains(appContext, action);
            return;
        }
        if (!DisclaimerGate.isAllowed(appContext, "boot:" + action)) return;
        switch (dispatch) {
            case WAIT_FOR_USER_UNLOCK:
                return;
            case RECORD_EXPECTED_SHUTDOWN:
                Log.i(TAG, "记录预期关机流程: " + action);
                new SuperLingFansLivenessStore(appContext).markExpectedShutdown(action);
                new SafetyModeStore(appContext).markExpectedShutdown();
                return;
            case START_GUARDIAN:
                SuperLingFansLivenessStore store = new SuperLingFansLivenessStore(appContext);
                if (!SuperLingFansBootGatePolicy.isManualOverrideReason(action)
                        && store.isBootGateAborted(BootSessionIdentifier.current(appContext))) {
                    Log.i(TAG, "本次开机已被用户强制关闭，忽略启动动作: " + action);
                    SuperLingFansLivenessScheduler.cancelRecoveryChains(appContext);
                    return;
                }
                Log.i(TAG, "启动守护巡检: " + action);
                store.clearExpectedShutdown(action);
                SuperLingFansLivenessScheduler.registerRecoveryChains(appContext, action);
                if (!SuperLingFansGuardianService.start(appContext, action)) {
                    SuperLingFansLivenessScheduler.scheduleRecoveryAlarm(appContext,
                            "启动广播未能启动服务");
                }
                return;
            case IGNORE:
            default:
                return;
        }
    }

    private static boolean isUserUnlocked(@NonNull Context context) {
        UserManager userManager = (UserManager) context.getSystemService(Context.USER_SERVICE);
        return userManager == null || userManager.isUserUnlocked();
    }
}

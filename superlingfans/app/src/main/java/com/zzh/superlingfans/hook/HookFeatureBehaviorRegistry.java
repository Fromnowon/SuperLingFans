package com.zzh.superlingfans.hook;

import android.content.Context;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.audio.F510sAdvancedAudioRestoreStore;

import java.util.LinkedHashMap;
import java.util.Map;

/** behaviorKey 必须显式登记，未知行为会在启动时立即失败。 */
public final class HookFeatureBehaviorRegistry {
    private final Map<String, HookFeatureBehavior> behaviors = new LinkedHashMap<>();

    public HookFeatureBehaviorRegistry(@NonNull Context context) {
        F510sAdvancedAudioRestoreStore f510sStore = new F510sAdvancedAudioRestoreStore(context);
        behaviors.put("standard_toggle", new StandardToggleBehavior());
        behaviors.put("variant", new PendingAdvancedAudioBehavior(f510sStore));
        behaviors.put("advanced_audio_f510s", new F510sAdvancedAudioFeatureBehavior(f510sStore));
        behaviors.put("advanced_audio_f511s", new F511sAdvancedAudioFeatureBehavior());
        behaviors.put("topbar_config_f510c",
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_F510C));
        behaviors.put("topbar_config_eq100",
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_EQ100));
        behaviors.put("topbar_config_eq100l",
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_EQ100L));
        behaviors.put("topbar_config_f510s",
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_F510S));
        behaviors.put("topbar_config_f410s",
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_F410S));
        behaviors.put("topbar_config_huaqin",
                new TopbarFeatureBehavior(TopbarConfig.PROFILE_HUAQIN));
        behaviors.put("fullscreen_gesture_config",
                new FullscreenGestureFeatureBehavior(context.getApplicationContext()));
        behaviors.put("sidebar_config",
                new SidebarFeatureBehavior(context.getApplicationContext()));
        behaviors.put("sidebar_config_f510c",
                new F510cSidebarFeatureBehavior(context.getApplicationContext()));
        behaviors.put("sidebar_config_f510s",
                new F510sSidebarFeatureBehavior(context.getApplicationContext()));
        behaviors.put("sidebar_config_f410s",
                new F410sSidebarFeatureBehavior(context.getApplicationContext()));
        behaviors.put("star_key_app",
                new StarKeyAppFeatureBehavior(context.getApplicationContext()));
        behaviors.put("amap_package",
                new AmapPackageFeatureBehavior(context.getApplicationContext()));
        behaviors.put("sgmw_navi_optimization_config",
                new SgmwNaviOptimizationFeatureBehavior());
        behaviors.put("wifi_auto_recovery_interval", new WifiAutoRecoveryFeatureBehavior());
        behaviors.put("dvr_usb_quota_config", new DvrUsbQuotaFeatureBehavior());
        behaviors.put("sr_zoom_blink_scale", new SrZoomBlinkScaleBehavior());
        behaviors.put("bluetooth_ble_repair", new BluetoothBleRepairFeatureBehavior());
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            if (!"variant".equals(feature.behaviorKey)) get(feature.behaviorKey);
        }
    }

    @NonNull public HookFeatureBehavior get(@NonNull String key) {
        HookFeatureBehavior behavior = behaviors.get(key);
        if (behavior == null) throw new IllegalStateException("未登记的 Hook 行为: " + key);
        return behavior;
    }
}

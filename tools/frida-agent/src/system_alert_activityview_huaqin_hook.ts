import Java from "frida-java-bridge";
import "./system_alert_activityview_host_a13.js";
import { configureOverlayDebugControl } from "./system_alert_activityview_overlay.js";
import { configureBrightnessCalibration } from "./system_alert_activityview_brightness.js";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "HUAQIN";
const HOST_PACKAGE = "com.zzh.superlingfans";
const PROP_STATE = "debug.lf.floating_av_state";
const PROP_PID = "debug.lf.floating_av_pid";
const PROP_VERSION = "debug.lf.floating_av_version";
const PROP_PROFILE = "debug.lf.floating_av_profile";

configureOverlayDebugControl({
  action: "com.zzh.superlingfans.action.DEBUG_FLOATING_ACTIVITYVIEW",
  enabledProperty: "debug.lf.floating_av_debug",
  targetDisplayProperty: "debug.lf.floating_av_targets",
});
configureBrightnessCalibration(true);

Java.perform(() => {
  const application = Java.use("android.app.ActivityThread").currentApplication();
  const packageName = application === null ? "" : String(application.getPackageName());
  if (packageName !== HOST_PACKAGE) {
    console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_HUAQIN] wrong_process package=${packageName}`);
    return;
  }
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_STATE, "installed");
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_PROFILE, HOOK_PROFILE);
  } catch (error) {
    console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_HUAQIN] marker_write_deferred error=${error}`);
  }
  console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_HUAQIN] installed version=${HOOK_VERSION}`);
});

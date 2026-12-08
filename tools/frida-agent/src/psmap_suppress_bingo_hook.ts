import Java from "frida-java-bridge";

const TAG = "LF_PSMAP_SUPPRESS_BINGO";
const VOICE_FLAG = "debug.lf.voice_navi_bingo_suppress_psmap";
const VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROP_ENABLED = "debug.lf.psmap_suppress_enabled";
const PROP_STATE = "debug.lf.psmap_suppress_state";
const PROP_PID = "debug.lf.psmap_suppress_pid";
const PROP_VERSION = "debug.lf.psmap_suppress_version";
const PROP_MODE = "debug.lf.psmap_suppress_mode";

function log(message: string): void {
  console.log(TAG + " " + message);
  try {
    (Java.use("android.util.Log") as any).i(TAG, message);
  } catch (e) {
    // console only
  }
}

function prop(name: string, fallback: string): string {
  try {
    return String((Java.use("android.os.SystemProperties") as any).get(name, fallback));
  } catch (e) {
    return fallback;
  }
}

function enabled(): boolean {
  return prop(PROP_ENABLED, "1") !== "0" && prop(VOICE_FLAG, "0") === "1";
}

function mark(): void {
  try {
    const SystemProperties: any = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_ENABLED, "1");
    SystemProperties.set(PROP_STATE, "installed");
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, VERSION);
    SystemProperties.set(PROP_MODE, "bingo");
  } catch (e) {
    log("mark_failed: " + e);
  }
}

Java.perform(() => {
  log("begin pid=" + Process.id + " version=" + VERSION);
  mark();
  try {
    const Splash: any = Java.use("com.desaysv.psmap.ui.activity.SplashActivity");
    const onResume = Splash.onResume.overload();
    onResume.implementation = function (): void {
      const result = onResume.call(this);
      if (enabled()) {
        log("suppress_onResume moveTaskToBack");
        try {
          this.moveTaskToBack(true);
        } catch (e) {
          log("moveTaskToBack_failed: " + e);
        }
      }
      return result;
    };
    const onCreate = Splash.onCreate.overload("android.os.Bundle");
    onCreate.implementation = function (bundle: any): void {
      const result = onCreate.call(this, bundle);
      if (enabled()) {
        log("suppress_onCreate moveTaskToBack");
        try {
          this.moveTaskToBack(true);
        } catch (e) {
          log("moveTaskToBack_failed: " + e);
        }
      }
      return result;
    };
    log("hooked SplashActivity onCreate/onResume");
  } catch (e) {
    log("hook_failed: " + e);
  }
  log("hooks_installed version=" + VERSION + " mode=bingo");
});

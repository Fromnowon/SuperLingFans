import Java from "frida-java-bridge";

const TAG = "LF_PSMAP_SUPPRESS_BINGO";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__lf_psmap_suppress_bingo_installed__";
const PROP_ENABLED = "debug.lf.psmap_suppress_enabled";
const PROP_STATE = "debug.lf.psmap_suppress_state";
const PROP_PID = "debug.lf.psmap_suppress_pid";
const PROP_VERSION = "debug.lf.psmap_suppress_version";
const PROP_MODE = "debug.lf.psmap_suppress_mode";
const VOICE_ENABLED_PROP = "debug.lf.voice_navi_bingo_enabled";
const VOICE_SUPPRESS_UNTIL_PROP = "debug.lf.voice_navi_bingo_suppress_until";
const MAX_SUPPRESS_WINDOW_MS = 30000;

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
  if (prop(PROP_ENABLED, "1") === "0") return false;
  if (prop(VOICE_ENABLED_PROP, "1") === "0") return false;
  const untilMs = Number(prop(VOICE_SUPPRESS_UNTIL_PROP, "0"));
  if (!Number.isFinite(untilMs) || untilMs <= 0) return false;
  const remaining = untilMs - Date.now();
  return remaining > 0 && remaining <= MAX_SUPPRESS_WINDOW_MS;
}

function mark(): void {
  try {
    const SystemProperties: any = Java.use("android.os.SystemProperties");
    if (prop(PROP_ENABLED, "") === "") {
      SystemProperties.set(PROP_ENABLED, "1");
    }
    SystemProperties.set(PROP_STATE, "installed");
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, "bingo");
  } catch (e) {
    log("mark_failed: " + e);
  }
}

Java.perform(() => {
  log("java_available android=" + Java.androidVersion
    + " pid=" + Process.id + " version=" + HOOK_VERSION);
  if ((globalThis as any)[INSTALL_MARK] === true) {
    mark();
    log("hooks_installed version=" + HOOK_VERSION + " mode=bingo reused=true");
    return;
  }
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
    log("fatal error=hook_failed: " + e);
    throw e;
  }
  (globalThis as any)[INSTALL_MARK] = true;
  mark();
  log("hooks_installed version=" + HOOK_VERSION + " mode=bingo");
});

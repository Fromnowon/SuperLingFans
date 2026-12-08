import Java from "frida-java-bridge";

const TAG = "[LINGFANS_HVAC_POPUP_BINGO_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "bingo";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_HVAC_POPUP_BINGO_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.hvac_popup_hook_state";
const PROP_PID = "debug.lf.hvac_popup_hook_pid";
const PROP_VERSION = "debug.lf.hvac_popup_hook_version";
const PROP_MODE = "debug.lf.hvac_popup_hook_mode";
const PROP_STATE_INSTALLED = "installed";
const PATEO_ACTIVITY_LIFECYCLE = "com.pateo.sgmw.hvac.ui.ActivityLifecycleManager";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === PROP_STATE_INSTALLED
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_MODE, "")) === HOOK_MODE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markHookInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function installPateoActivityLifecycleHook(): boolean {
  try {
    const ActivityLifecycleManager = Java.use(PATEO_ACTIVITY_LIFECYCLE);
    const resumeMainActivity = ActivityLifecycleManager.resumeMainActivity.overload("int");
    resumeMainActivity.implementation = function (sourceState: number): void {
      if (sourceState === 1) {
        log(`blocked_pateo_resumeMainActivity sourceState=${sourceState}`);
        return;
      }
      return resumeMainActivity.call(this, sourceState);
    };
    log(`hook_installed class=${PATEO_ACTIVITY_LIFECYCLE} method=resumeMainActivity(int)`);
    return true;
  } catch (error) {
    log(`pateo_activity_lifecycle_hook_unavailable error=${error}`);
    return false;
  }
}

Java.perform(() => {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    log(`java_available android=${Java.androidVersion}`);
    if (isHookMarkedInstalled(SystemProperties)) {
      markHookInstalled(SystemProperties);
      log("hooks_already_installed");
      return;
    }
    if (!installPateoActivityLifecycleHook()) {
      log("hooks_install_failed no_supported_pateo_hvac_classes");
      throw new Error("No supported PATEO HVAC popup hook class found");
    }
    markHookInstalled(SystemProperties);
    log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

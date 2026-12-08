import Java from "frida-java-bridge";

const TAG = "[LINGFANS_HOME_BUTTON_HUAQIN_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_HOME_BUTTON_HUAQIN_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.home_button_hook_state";
const PROP_PID = "debug.lf.home_button_hook_pid";
const PROP_VERSION = "debug.lf.home_button_hook_version";
const PROP_MODE = "debug.lf.home_button_hook_mode";
const PROP_ENABLED = "debug.lf.home_button_hook_enabled";
const PROP_TARGET = "debug.lf.home_button_hook_target";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "huaqin";
const PHONE_WINDOW_MANAGER = "com.android.server.policy.PhoneWindowManager";
const TARGET_PACKAGE_PREFIX = "com.zzh.launcher50s";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) return true;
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
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function isHookEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function getSystemContext(instance: any): any | null {
  try {
    const field = instance.mContext;
    if (field !== undefined && field !== null) {
      return field.value !== undefined ? field.value : field;
    }
  } catch (error) {
    log(`context_field_read_failed error=${error}`);
  }
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const currentThread = ActivityThread.currentActivityThread();
    return currentThread === null || currentThread === undefined
      ? null : currentThread.getSystemContext();
  } catch (error) {
    log(`system_context_failed error=${error}`);
    return null;
  }
}

function readTargetComponent(SystemProperties: any): any | null {
  try {
    const rawTarget = String(SystemProperties.get(PROP_TARGET, "")).trim();
    if (rawTarget.length === 0) {
      log("star_key_target_missing_or_invalid");
      return null;
    }
    const ComponentName = Java.use("android.content.ComponentName");
    const component = ComponentName.unflattenFromString(rawTarget);
    if (component === null || component === undefined) {
      log(`star_key_target_invalid value=${rawTarget}`);
      return null;
    }
    const packageName = String(component.getPackageName());
    if (!packageName.startsWith(TARGET_PACKAGE_PREFIX)) {
      log(`star_key_target_rejected package=${packageName}`);
      return null;
    }
    return component;
  } catch (error) {
    log(`star_key_target_read_failed error=${error}`);
    return null;
  }
}

function launchTargetActivity(context: any, SystemProperties: any): boolean {
  const component = readTargetComponent(SystemProperties);
  if (component === null) return false;
  try {
    const Intent = Java.use("android.content.Intent");
    const intent = Intent.$new();
    intent.setComponent(component);
    intent.addFlags(0x10000000);
    context.startActivity(intent);
    log(`star_key_launch_succeeded component=${component.flattenToShortString()}`);
    return true;
  } catch (error) {
    log(`star_key_launch_failed component=${component.flattenToShortString()} error=${error}`);
    return false;
  }
}

function installStarKeyHook(SystemProperties: any): boolean {
  let PhoneWindowManager: any;
  try {
    PhoneWindowManager = Java.use(PHONE_WINDOW_MANAGER);
  } catch (error) {
    log(`phone_window_manager_unavailable error=${error}`);
    return false;
  }
  let installed = false;
  const overloadSignatures: string[][] = [[], ["boolean", "boolean"], ["int"],
    ["int", "boolean", "boolean"]];
  overloadSignatures.forEach((signature) => {
    try {
      const method = PhoneWindowManager.launchHomeFromHotKey.overload(...signature);
      method.implementation = function (...args: unknown[]) {
        if (!isHookEnabled(SystemProperties)) return method.call(this, ...args);
        const context = getSystemContext(this);
        if (context === null || context === undefined) {
          log(`star_key_context_missing signature=${signature.join(",")}`);
          return method.call(this, ...args);
        }
        if (launchTargetActivity(context, SystemProperties)) {
          log(`star_key_original_action_blocked signature=${signature.join(",")}`);
          return null;
        }
        return method.call(this, ...args);
      };
      installed = true;
      log(`hook_installed method=launchHomeFromHotKey signature=${signature.join(",")}`);
    } catch (error) {
      log(`hook_signature_missing method=launchHomeFromHotKey signature=${signature.join(",")} error=${error}`);
    }
  });
  return installed;
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${Java.androidVersion}`);
  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }
  if (!installStarKeyHook(SystemProperties)) {
    throw new Error("No supported launchHomeFromHotKey overload found");
  }
  markHookInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
}

Java.perform(() => {
  try {
    installHooks();
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

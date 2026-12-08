import Java from "frida-java-bridge";

const TAG = "[LINGFANS_HOME_BUTTON_F510S_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_HOME_BUTTON_F510S_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.home_button_hook_state";
const PROP_PID = "debug.lf.home_button_hook_pid";
const PROP_VERSION = "debug.lf.home_button_hook_version";
const PROP_MODE = "debug.lf.home_button_hook_mode";
const PROP_ENABLED = "debug.lf.home_button_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "f510s";
const PHONE_WINDOW_MANAGER = "com.android.server.policy.PhoneWindowManager";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_star_key_target_package";
const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    const state = String(SystemProperties.get(PROP_STATE, ""));
    const pid = String(SystemProperties.get(PROP_PID, ""));
    const version = String(SystemProperties.get(PROP_VERSION, ""));
    const mode = String(SystemProperties.get(PROP_MODE, ""));
    return state === PROP_STATE_INSTALLED
      && pid === String(Process.id)
      && version === HOOK_VERSION
      && mode === HOOK_MODE;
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

function readContextField(instance: any): any | null {
  try {
    const field = instance.mContext;
    if (field !== undefined && field !== null) {
      return field.value !== undefined ? field.value : field;
    }
  } catch (error) {
    log(`context_field_read_failed error=${error}`);
  }
  return null;
}

function getSystemContext(instance: any): any | null {
  const fieldContext = readContextField(instance);
  if (fieldContext !== null && fieldContext !== undefined) {
    return fieldContext;
  }
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const currentThread = ActivityThread.currentActivityThread();
    if (currentThread !== null && currentThread !== undefined) {
      return currentThread.getSystemContext();
    }
  } catch (error) {
    log(`system_context_failed error=${error}`);
  }
  return null;
}

function readSelectedPackage(): string | null {
  let reader: any = null;
  try {
    const BufferedReader = Java.use("java.io.BufferedReader");
    const FileReader = Java.use("java.io.FileReader");
    reader = BufferedReader.$new(FileReader.$new(CONFIG_PATH));
    const line = reader.readLine();
    const packageName = line === null ? "" : String(line).trim();
    if (!PACKAGE_PATTERN.test(packageName)) {
      log("star_key_target_missing_or_invalid");
      return null;
    }
    return packageName;
  } catch (error) {
    log(`star_key_target_read_failed error=${error}`);
    return null;
  } finally {
    if (reader !== null) {
      try {
        reader.close();
      } catch (error) {
        log(`star_key_target_close_failed error=${error}`);
      }
    }
  }
}

function launchSelectedApplication(context: any): boolean {
  const packageName = readSelectedPackage();
  if (packageName === null) return false;
  try {
    const packageManager = context.getPackageManager();
    const intent = packageManager.getLaunchIntentForPackage(packageName);
    if (intent === null || intent === undefined) {
      log(`star_key_target_unavailable package=${packageName}`);
      return false;
    }
    intent.addFlags(0x10000000);
    context.startActivity(intent);
    log(`star_key_launch_succeeded package=${packageName}`);
    return true;
  } catch (error) {
    log(`star_key_launch_failed package=${packageName} error=${error}`);
    return false;
  }
}

function installHomeHotKeyHook(SystemProperties: any): boolean {
  let PhoneWindowManager: any;
  try {
    PhoneWindowManager = Java.use(PHONE_WINDOW_MANAGER);
  } catch (error) {
    log(`phone_window_manager_unavailable error=${error}`);
    return false;
  }

  let installed = false;
  const overloadSignatures: string[][] = [
    [],
    ["boolean", "boolean"],
    ["int"],
    ["int", "boolean", "boolean"]
  ];

  overloadSignatures.forEach((signature) => {
    try {
      const method = PhoneWindowManager.launchHomeFromHotKey.overload(...signature);
      method.implementation = function (...args: unknown[]) {
        if (!isHookEnabled(SystemProperties)) {
          return method.call(this, ...args);
        }
        const context = getSystemContext(this);
        if (context === null || context === undefined) {
          log(`allow_no_context signature=${signature.join(",")}`);
          return method.call(this, ...args);
        }
        if (launchSelectedApplication(context)) {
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
  if (!installHomeHotKeyHook(SystemProperties)) {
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

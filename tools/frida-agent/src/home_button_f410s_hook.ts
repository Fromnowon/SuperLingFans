import Java from "frida-java-bridge";

const TAG = "[LINGFANS_HOME_BUTTON_F410S_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_HOME_BUTTON_F410S_HOOK_INSTALLED_VERSION__";
const GLOBAL_CALLBACK_FLAG = "__LINGFANS_HOME_BUTTON_F410S_PROPERTY_CALLBACK__";
const PROP_STATE = "debug.lf.home_button_hook_state";
const PROP_PID = "debug.lf.home_button_hook_pid";
const PROP_VERSION = "debug.lf.home_button_hook_version";
const PROP_MODE = "debug.lf.home_button_hook_mode";
const PROP_PROFILE = "debug.lf.home_button_hook_profile";
const PROP_ENABLED = "debug.lf.home_button_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "f410s";
const HOOK_PROFILE = "F410S";
const KEY_POLICY_IMPL = "com.android.server.policy.KeyPolicyImpl";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_star_key_target_package";
const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;
const STAR_KEY_CODE = 356;
const ACTION_DOWN = 0;
const ACTION_UP = 1;
const STEERING_SETTING = "STEERING_WHEEL_DEFINE";
const STEERING_BACKUP_SETTING =
  "lf_superlingfans_home_button_f410s_steering_wheel_define_backup";
const STEERING_OWNER_SETTING =
  "lf_superlingfans_home_button_f410s_steering_wheel_define_owner";
const MISSING_SETTING = "__MISSING__";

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
      && String(SystemProperties.get(PROP_MODE, "")) === HOOK_MODE
      && String(SystemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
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
    SystemProperties.set(PROP_PROFILE, HOOK_PROFILE);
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
  if (instance === null || instance === undefined) return null;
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
  if (fieldContext !== null && fieldContext !== undefined) return fieldContext;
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

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  const SettingsGlobal = Java.use("android.provider.Settings$Global");
  log(`java_available android=${Java.androidVersion}`);
  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  const context = getSystemContext(null);
  if (context === null || context === undefined) {
    throw new Error("system_context_unavailable");
  }
  const resolver = context.getContentResolver();
  const runtime = { enabled: false, handledDown: false };
  let lastEnabledValue: boolean | null = null;

  function clearSteeringOwnership(): void {
    SettingsGlobal.putString(resolver, STEERING_OWNER_SETTING, null);
    SettingsGlobal.putString(resolver, STEERING_BACKUP_SETTING, null);
  }

  function enableSteeringGuard(): boolean {
    try {
      const owner = SettingsGlobal.getString(resolver, STEERING_OWNER_SETTING);
      if (String(owner) !== "1") {
        const current = SettingsGlobal.getString(resolver, STEERING_SETTING);
        const backup = current === null ? MISSING_SETTING : String(current);
        if (!SettingsGlobal.putString(resolver, STEERING_BACKUP_SETTING, backup)
          || !SettingsGlobal.putString(resolver, STEERING_OWNER_SETTING, "1")) {
          log("steering_guard_snapshot_failed");
          clearSteeringOwnership();
          return false;
        }
        log(`steering_guard_snapshot value=${backup}`);
      } else if (SettingsGlobal.getString(resolver, STEERING_BACKUP_SETTING) === null) {
        log("steering_guard_backup_missing");
        return false;
      }
      if (!SettingsGlobal.putString(resolver, STEERING_SETTING, "1")) {
        log("steering_guard_write_failed");
        return false;
      }
      log("steering_guard_enabled value=1");
      return true;
    } catch (error) {
      log(`steering_guard_enable_failed error=${error}`);
      return false;
    }
  }

  function restoreSteeringGuard(): boolean {
    try {
      const owner = SettingsGlobal.getString(resolver, STEERING_OWNER_SETTING);
      if (String(owner) !== "1") return true;
      const current = SettingsGlobal.getString(resolver, STEERING_SETTING);
      const backup = SettingsGlobal.getString(resolver, STEERING_BACKUP_SETTING);
      if (String(current) === "1") {
        if (backup === null) {
          log("steering_guard_restore_failed reason=backup_missing");
          return false;
        }
        const restored = String(backup) === MISSING_SETTING
          ? SettingsGlobal.putString(resolver, STEERING_SETTING, null)
          : SettingsGlobal.putString(resolver, STEERING_SETTING, String(backup));
        if (!restored) {
          log("steering_guard_restore_failed reason=write_failed");
          return false;
        }
        log(`steering_guard_restored value=${String(backup)}`);
      } else {
        log(`steering_guard_restore_skipped current=${String(current)}`);
      }
      clearSteeringOwnership();
      return true;
    } catch (error) {
      log(`steering_guard_restore_failed error=${error}`);
      return false;
    }
  }

  function reconcileEnabledState(): void {
    const enabled = isHookEnabled(SystemProperties);
    if (enabled === lastEnabledValue) return;
    if (enabled) {
      runtime.enabled = enableSteeringGuard();
      lastEnabledValue = runtime.enabled ? true : null;
      log(`runtime_enabled value=${runtime.enabled}`);
      return;
    }
    runtime.enabled = false;
    lastEnabledValue = restoreSteeringGuard() ? false : null;
    log("runtime_enabled value=false");
  }

  let KeyPolicyImpl: any;
  try {
    KeyPolicyImpl = Java.use(KEY_POLICY_IMPL);
  } catch (error) {
    throw new Error(`hook_target_unavailable class=${KEY_POLICY_IMPL} error=${error}`);
  }
  const processKeyEvent = KeyPolicyImpl.processKeyEvent.overload("android.view.KeyEvent");
  processKeyEvent.implementation = function (event: any): boolean {
    reconcileEnabledState();
    if (event === null || event === undefined) {
      return Boolean(processKeyEvent.call(this, event));
    }
    const keyCode = Number(event.getKeyCode());
    const action = Number(event.getAction());
    if (keyCode === STAR_KEY_CODE && action === ACTION_UP && runtime.handledDown) {
      runtime.handledDown = false;
      log("star_key_up_consumed keyCode=356");
      return true;
    }
    if (!runtime.enabled || keyCode !== STAR_KEY_CODE) {
      return Boolean(processKeyEvent.call(this, event));
    }
    if (action === ACTION_DOWN && runtime.handledDown) return true;
    if (action !== ACTION_DOWN || Number(event.getRepeatCount()) !== 0) {
      return Boolean(processKeyEvent.call(this, event));
    }
    const eventContext = getSystemContext(this);
    if (eventContext === null || eventContext === undefined
      || !launchSelectedApplication(eventContext)) {
      return Boolean(processKeyEvent.call(this, event));
    }
    runtime.handledDown = true;
    log("star_key_down_consumed keyCode=356");
    return true;
  };
  log("hook_installed method=KeyPolicyImpl.processKeyEvent signature=android.view.KeyEvent");

  const Callback = Java.registerClass({
    name: `com.lingfans.homebutton.F410sPropertyCallback${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        try {
          reconcileEnabledState();
        } catch (error) {
          log(`enabled_callback_failed error=${error}`);
        }
      },
    },
  });
  const callback = Java.retain(Callback.$new());
  (globalThis as Record<string, unknown>)[GLOBAL_CALLBACK_FLAG] = callback;
  SystemProperties.addChangeCallback(callback);
  reconcileEnabledState();
  markHookInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`);
}

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      installHooks();
    } catch (error) {
      log(`fatal error=${error}`);
      throw error;
    }
  });
}

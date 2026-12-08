import Java from "frida-java-bridge";

const TAG = "[LINGFANS_POWEROFF_F520M_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_POWEROFF_F520M_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.poweroff_block_hook_state";
const PROP_PID = "debug.lf.poweroff_block_hook_pid";
const PROP_VERSION = "debug.lf.poweroff_block_hook_version";
const PROP_MODE = "debug.lf.poweroff_block_hook_mode";
const PROP_ENABLED = "debug.lf.poweroff_block_hook_enabled";
const PROP_F520M_STATE = "debug.lf.poweroff_block_f520m_hook_state";
const PROP_F520M_PID = "debug.lf.poweroff_block_f520m_hook_pid";
const PROP_F520M_VERSION = "debug.lf.poweroff_block_f520m_hook_version";
const PROP_F520M_MODE = "debug.lf.poweroff_block_f520m_hook_mode";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "f520m";
const SYSTEM_DIALOG_MANAGER = "com.sgmw.statusbar.dialog.SystemDialogManager";
const SYSTEM_CLOCK = "android.os.SystemClock";
const RECORD_METHOD = "recordSuccessfulIntercept";
const RECORD_AUTHORITIES = [
  "com.zzh.launcher50s.alpha.poweroff-intercept-record",
];
const POWER_OFF_WARNING_PROPERTY_ID = 557842731;
const BOOT_FILTER_TIME_MS = 60_000;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansPowerOff", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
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

function writeProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
    if (String(SystemProperties.get(name, "")) === value) {
      return;
    }
  } catch (error) {
    log(`hook_mark_write_failed name=${name} error=${error}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${value}`
    ]);
    const process = Runtime.getRuntime().exec(command);
    process.waitFor();
    if (String(SystemProperties.get(name, "")) === value) {
      return;
    }
  } catch (error) {
    log(`property_root_fallback_failed name=${name} error=${error}`);
  }
  // Preserve the shared root-channel fallback for compatible builds.
  console.log(`LF_LF_PROP:${name}=${value}`);
}

function markHookInstalled(SystemProperties: any): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  writeProp(SystemProperties, PROP_STATE, PROP_STATE_INSTALLED);
  writeProp(SystemProperties, PROP_PID, String(Process.id));
  writeProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeProp(SystemProperties, PROP_MODE, HOOK_MODE);
  writeProp(SystemProperties, PROP_F520M_STATE, PROP_STATE_INSTALLED);
  writeProp(SystemProperties, PROP_F520M_PID, String(Process.id));
  writeProp(SystemProperties, PROP_F520M_VERSION, HOOK_VERSION);
  writeProp(SystemProperties, PROP_F520M_MODE, HOOK_MODE);
}

function isHookEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function recordSuccessfulIntercept(): void {
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const Uri = Java.use("android.net.Uri");
    const application = ActivityThread.currentApplication();
    if (application === null) {
      log("intercept_record_failed reason=application_unavailable");
      return;
    }
    const resolver = application.getContentResolver();
    for (const authority of RECORD_AUTHORITIES) {
      try {
        const result = resolver.call(Uri.parse(`content://${authority}`), RECORD_METHOD, null, null);
        if (result !== null && result.getBoolean("ok", false)) {
          log(`intercept_recorded at=${String(result.getLong("recordedAtMs", 0))}`);
          return;
        }
        log(`intercept_record_failed authority=${authority} reason=provider_rejected`);
      } catch (error) {
        log(`intercept_record_failed authority=${authority} error=${error}`);
      }
    }
  } catch (error) {
    log(`intercept_record_failed reason=client_error error=${error}`);
  }
}

function isWarningValue(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  if (typeof value === "number") {
    return value === 1;
  }
  return String(value) === "1";
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  const SystemClock = Java.use(SYSTEM_CLOCK);
  const SystemDialogManager = Java.use(SYSTEM_DIALOG_MANAGER);
  const installElapsedMs = Number(SystemClock.elapsedRealtime());

  log(`java_available android=${Java.androidVersion}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  const setPowerOffTimeout = SystemDialogManager.setPowerOffTimeout.overload();
  const onChangeEvent = SystemDialogManager.onChangeEvent.overload("int", "java.lang.Object");
  onChangeEvent.implementation = function (propertyId: number, value: unknown): void {
    if (propertyId !== POWER_OFF_WARNING_PROPERTY_ID || !isWarningValue(value)) {
      return onChangeEvent.call(this, propertyId, value);
    }
    const elapsedSinceInstall = Number(SystemClock.elapsedRealtime()) - installElapsedMs;
    if (elapsedSinceInstall < BOOT_FILTER_TIME_MS) {
      log(`allow_boot_filter propertyId=${propertyId} elapsedMs=${elapsedSinceInstall}`);
      return onChangeEvent.call(this, propertyId, value);
    }
    if (!isHookEnabled(SystemProperties)) {
      log(`allow_disabled propertyId=${propertyId}`);
      return onChangeEvent.call(this, propertyId, value);
    }
    try {
      setPowerOffTimeout.call(this);
      recordSuccessfulIntercept();
      log("auto_cancel_sent method=setPowerOffTimeout");
    } catch (error) {
      log(`auto_cancel_failed error=${error}`);
    }
    log(`blocked_poweroff_warning propertyId=${propertyId}`);
    return;
  };

  const createDialog = SystemDialogManager.createPowerOffTimeoutDialog.overload("int");
  createDialog.implementation = function (dialogType: number): void {
    if (!isHookEnabled(SystemProperties)) {
      return createDialog.call(this, dialogType);
    }
    log(`blocked_poweroff_dialog type=${dialogType}`);
    return;
  };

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

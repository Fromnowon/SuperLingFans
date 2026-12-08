import Java from "frida-java-bridge";

const TAG = "[LINGFANS_POWEROFF_E260S_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_POWEROFF_E260S_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.poweroff_block_hook_state";
const PROP_PID = "debug.lf.poweroff_block_hook_pid";
const PROP_VERSION = "debug.lf.poweroff_block_hook_version";
const PROP_MODE = "debug.lf.poweroff_block_hook_mode";
const PROP_ENABLED = "debug.lf.poweroff_block_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "e260s";
const BATTERY_REMINDER_MANAGER = "com.pateo.sgmw.vehiclesetting.ui.reminder.BatteryReminderManager";
const SYSTEM_CLOCK = "android.os.SystemClock";
const RECORD_METHOD = "recordSuccessfulIntercept";
const RECORD_AUTHORITIES = [
  "com.zzh.launcher50s.alpha.poweroff-intercept-record",
];
const BOOT_FILTER_TIME_MS = 60_000;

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

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  const SystemClock = Java.use(SYSTEM_CLOCK);
  const BatteryReminderManager = Java.use(BATTERY_REMINDER_MANAGER);
  const installElapsedMs = Number(SystemClock.elapsedRealtime());

  log(`java_available android=${Java.androidVersion}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  const handleCancelPowerOffWarning = BatteryReminderManager.handleCanclePowOffWarning.overload();
  const onWarningChanged = BatteryReminderManager.onTmtPowOffWarnChanged.overload("int");
  onWarningChanged.implementation = function (level: number): void {
    if (level !== 1) {
      return onWarningChanged.call(this, level);
    }
    const elapsedSinceInstall = Number(SystemClock.elapsedRealtime()) - installElapsedMs;
    if (elapsedSinceInstall < BOOT_FILTER_TIME_MS) {
      log(`allow_boot_filter level=${level} elapsedMs=${elapsedSinceInstall}`);
      return onWarningChanged.call(this, level);
    }
    if (!isHookEnabled(SystemProperties)) {
      log(`allow_disabled level=${level}`);
      return onWarningChanged.call(this, level);
    }
    try {
      handleCancelPowerOffWarning.call(this);
      recordSuccessfulIntercept();
      log("auto_cancel_sent method=handleCanclePowOffWarning");
    } catch (error) {
      log(`auto_cancel_failed error=${error}`);
    }
    log(`blocked_poweroff_warning level=${level}`);
    return;
  };

  const showWarningWindow = BatteryReminderManager.showTmtPowOffWarningWindow.overloads
    .find((overload: any) => overload.argumentTypes.length === 0
      || (overload.argumentTypes.length === 1
        && overload.argumentTypes[0].className === "java.lang.Boolean"));
  if (showWarningWindow === undefined) {
    throw new Error("showTmtPowOffWarningWindow overload not found");
  }
  showWarningWindow.implementation = function (...args: unknown[]): void {
    if (!isHookEnabled(SystemProperties)) {
      return showWarningWindow.apply(this, args);
    }
    log("blocked_poweroff_dialog");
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

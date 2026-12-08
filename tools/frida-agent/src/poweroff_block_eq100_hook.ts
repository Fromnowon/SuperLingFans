import Java from "frida-java-bridge";

const TAG = "[LINGFANS_POWEROFF_EQ100_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_POWEROFF_EQ100_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.poweroff_block_hook_state";
const PROP_PID = "debug.lf.poweroff_block_hook_pid";
const PROP_VERSION = "debug.lf.poweroff_block_hook_version";
const PROP_MODE = "debug.lf.poweroff_block_hook_mode";
const PROP_ENABLED = "debug.lf.poweroff_block_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "eq100";
// 云朵系列下电提醒弹窗位于 SGMWSystemUIPlugin，由插件 ClassLoader 加载。
const GLOBAL_SIGNAL_MANAGER = "com.android.systemui.plugin.global.GlobalSignalManager";
const CAR_PROPERTY_VALUE = "android.car.hardware.CarPropertyValue";
const RECORD_METHOD = "recordSuccessfulIntercept";
const RECORD_AUTHORITIES = [
  "com.zzh.launcher50s.alpha.poweroff-intercept-record",
];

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

/** 找到已完成 init 的插件 GlobalSignalManager；插件未就绪时抛错交给桌面侧重试。 */
function locateGlobalSignalManager(): any {
  const loaders = Java.enumerateClassLoadersSync();
  for (let index = 0; index < loaders.length; index += 1) {
    let clazz: any;
    try {
      clazz = Java.ClassFactory.get(loaders[index]).use(GLOBAL_SIGNAL_MANAGER);
    } catch {
      continue;
    }
    try {
      const manager = clazz.getInstance();
      if (manager !== null && manager.mCarServiceManager.value !== null) {
        log(`plugin_loader index=${index}`);
        return clazz;
      }
    } catch (error) {
      log(`plugin_loader_check_failed index=${index} error=${error}`);
    }
  }
  throw new Error("global_signal_manager_not_ready");
}

function isWarningValue(carPropertyValue: any): boolean {
  try {
    const value = carPropertyValue === null ? null : carPropertyValue.getValue();
    return value !== null && String(value) === "1";
  } catch (error) {
    log(`warning_value_read_failed error=${error}`);
    return false;
  }
}

function cancelPowerOff(manager: any, source: string): boolean {
  try {
    manager.cancelPowerOffTimeout();
    log(`auto_cancel_sent source=${source} method=cancelPowerOffTimeout`);
    return true;
  } catch (error) {
    log(`auto_cancel_failed source=${source} error=${error}`);
    return false;
  }
}

/** 注入前已弹出的提醒：发送原厂取消请求并关闭当前弹窗。 */
function handleVisibleDialog(GlobalSignalManager: any, SystemProperties: any): void {
  if (!isHookEnabled(SystemProperties)) {
    return;
  }
  const manager = GlobalSignalManager.getInstance();
  const dialog = manager.mPowerOffTimeoutDialog.value;
  if (dialog === null) {
    return;
  }
  if (cancelPowerOff(manager, "visible_dialog")) {
    recordSuccessfulIntercept();
  }
  Java.scheduleOnMainThread(() => {
    try {
      dialog.dismiss();
      log("visible_dialog_dismissed");
    } catch (error) {
      log(`visible_dialog_dismiss_failed error=${error}`);
    }
  });
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");

  log(`java_available android=${Java.androidVersion}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  const GlobalSignalManager = locateGlobalSignalManager();
  const handlePowerOffTimeout = GlobalSignalManager.handlePowerOffTimeout.overload(CAR_PROPERTY_VALUE);
  handlePowerOffTimeout.implementation = function (carPropertyValue: any): void {
    // 非提醒值保持原逻辑。
    if (!isWarningValue(carPropertyValue)) {
      return handlePowerOffTimeout.call(this, carPropertyValue);
    }
    if (!isHookEnabled(SystemProperties)) {
      log(`allow_disabled ignore=${String(this.mIgnorePowerOffTimeout.value)}`);
      return handlePowerOffTimeout.call(this, carPropertyValue);
    }
    // 原厂在 ACC OFF 时把 mIgnorePowerOffTimeout 置为 true 并放弃处理，而“整车长时间未锁车
    // 自动下电”恰好发生在这个状态下；启用拦截时必须穿透这道门，否则永远走不到取消逻辑。
    if (!cancelPowerOff(this, "warning_event")) {
      // 取消请求未发出时保留原厂弹窗，让用户仍可手动取消下电。
      return handlePowerOffTimeout.call(this, carPropertyValue);
    }
    recordSuccessfulIntercept();
    log(`blocked_poweroff_warning ignore=${String(this.mIgnorePowerOffTimeout.value)}`);
  };

  markHookInstalled(SystemProperties);
  handleVisibleDialog(GlobalSignalManager, SystemProperties);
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

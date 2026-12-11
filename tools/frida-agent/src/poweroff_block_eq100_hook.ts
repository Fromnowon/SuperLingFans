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
// EQ100 下电超时警告属性 ID（GlobalSignalManager.mPowerOffTimeoutProp）。
const POWER_OFF_TIMEOUT_PROPERTY_ID = 557863473;
const RECORD_METHOD = "recordSuccessfulIntercept";
const RECORD_AUTHORITIES = [
  "com.zzh.launcher50s.alpha.poweroff-intercept-record",
];

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    const Log = Java.use("android.util.Log");
    Log.i("LINGFANS_POWEROFF_EQ100", message);
  } catch {
    // Java 不可用或 Log 类未加载时忽略，仍保留 console.log。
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
  // 下电超时属性实际承载倒计时秒数或布尔值，各版本不一：
  // value 为 1/true 表示开始倒计时；值为 0 表示正常，需放行。
  // 无法识别的值交回原厂流程。
  try {
    const value = carPropertyValue === null ? null : carPropertyValue.getValue();
    if (value == null) return false;
    if (typeof value === "boolean") return value;
    if (typeof value.booleanValue === "function") return Boolean(value.booleanValue());
    const raw = typeof value.intValue === "function" ? value.intValue() : String(value).trim();
    if (raw === "true" || raw === "false") return raw === "true";
    const intValue = Number(raw);
    if (!Number.isFinite(intValue)) return false;
    // 0 = 无下电超时；非 0（含 1）视为出现下电提醒。
    return intValue !== 0;
  } catch (error) {
    log(`warning_value_read_failed error=${error}`);
    return false;
  }
}

function readIgnorePowerOffTimeout(manager: any): string {
  try { return String(manager.mIgnorePowerOffTimeout.value); } catch { return "unknown"; }
}

function isPowerOffTimeoutEvent(carPropertyValue: any): boolean {
  try {
    return carPropertyValue !== null
      && Number(carPropertyValue.getPropertyId()) === POWER_OFF_TIMEOUT_PROPERTY_ID;
  } catch (error) {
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
  // EQ100 的 GlobalSignalManager 有专门的 handlePowerOffTimeout(CarPropertyValue)，
  // 由 onChangeEvent 按 propId 分发进来。直接 hook 这个精确入口，比 hook 统一分发器
  // onChangeEvent 更可靠：既不误伤其它车辆属性，也能在弹窗创建前拦下。
  const handlePowerOffTimeout = GlobalSignalManager.handlePowerOffTimeout
    .overload(CAR_PROPERTY_VALUE);
  handlePowerOffTimeout.implementation = function (carPropertyValue: any): void {
    if (!isPowerOffTimeoutEvent(carPropertyValue) || !isWarningValue(carPropertyValue)) {
      return handlePowerOffTimeout.call(this, carPropertyValue);
    }
    if (!isHookEnabled(SystemProperties)) {
      log("allow_disabled_handle");
      return handlePowerOffTimeout.call(this, carPropertyValue);
    }
    // 关键：不调用原方法，原厂就不会创建下电倒计时弹窗；
    // 同时主动发一次取消请求，确保整车侧的下电计时被撤销。
    cancelPowerOff(this, "handle_timeout");
    recordSuccessfulIntercept();
    log(`blocked_handle_poweroff ignore=${readIgnorePowerOffTimeout(this)}`);
  };

  // 兜底：若某些车机版本绕过 handlePowerOffTimeout 直接走 onChangeEvent 分发，
  // 这里同样拦下，避免漏网。
  const onChangeEvent = GlobalSignalManager.onChangeEvent.overload(CAR_PROPERTY_VALUE);
  onChangeEvent.implementation = function (carPropertyValue: any): void {
    if (!isPowerOffTimeoutEvent(carPropertyValue) || !isWarningValue(carPropertyValue)
        || !isHookEnabled(SystemProperties)) {
      return onChangeEvent.call(this, carPropertyValue);
    }
    cancelPowerOff(this, "warning_event");
    recordSuccessfulIntercept();
    log(`blocked_change_event ignore=${readIgnorePowerOffTimeout(this)}`);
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

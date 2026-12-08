import Java from "frida-java-bridge";

const TAG = "[LINGFANS_HVAC_POPUP_F520M_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f520m";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_HVAC_POPUP_A13_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.hvac_popup_hook_state";
const PROP_PID = "debug.lf.hvac_popup_hook_pid";
const PROP_VERSION = "debug.lf.hvac_popup_hook_version";
const PROP_MODE = "debug.lf.hvac_popup_hook_mode";
const PROP_F520M_STATE = "debug.lf.hvac_popup_f520m_hook_state";
const PROP_F520M_PID = "debug.lf.hvac_popup_f520m_hook_pid";
const PROP_F520M_VERSION = "debug.lf.hvac_popup_f520m_hook_version";
const PROP_F520M_MODE = "debug.lf.hvac_popup_f520m_hook_mode";
const PROP_STATE_INSTALLED = "installed";
const CAR_CONTEXT_MESSAGE = "com.car.sgmw.hvac.api.ContextMessage";
const CAR_HVAC_SERVICE_IMPL = "com.car.sgmw.hvac.service.HvacServiceImpl";
const CAR_PROPERTY_VALUE = "android.car.hardware.CarPropertyValue";
const HVAC_HARD_BUTTON_PROPERTY_ID = 557842760;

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

function writeHookProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`hook_mark_write_failed name=${name} error=${error}`);
  }
  try {
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`hook_mark_read_failed name=${name} error=${error}`);
  }
  log(`LF_LF_PROP:${name}=${value}`);
}

function markHookInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  writeHookProp(SystemProperties, PROP_STATE, PROP_STATE_INSTALLED);
  writeHookProp(SystemProperties, PROP_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_MODE, HOOK_MODE);
  writeHookProp(SystemProperties, PROP_F520M_STATE, PROP_STATE_INSTALLED);
  writeHookProp(SystemProperties, PROP_F520M_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_F520M_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_F520M_MODE, HOOK_MODE);
}

function installCarContextMessageHook(): boolean {
  try {
    const ContextMessage = Java.use(CAR_CONTEXT_MESSAGE);
    const startApp = ContextMessage.startApp.overload();
    startApp.implementation = function (): void {
      log("blocked_car_ContextMessage_startApp");
      return;
    };
    log(`hook_installed class=${CAR_CONTEXT_MESSAGE} method=startApp()`);
    return true;
  } catch (error) {
    log(`car_context_message_hook_unavailable error=${error}`);
    return false;
  }
}

function installCarHvacServiceHook(): boolean {
  try {
    const HvacServiceImpl = Java.use(CAR_HVAC_SERVICE_IMPL);
    const onChangeEvent = HvacServiceImpl.onChangeEvent.overload("int", CAR_PROPERTY_VALUE);
    onChangeEvent.implementation = function (propertyId: number, value: unknown): void {
      if (propertyId === HVAC_HARD_BUTTON_PROPERTY_ID) {
        log(`blocked_car_HvacServiceImpl_onChangeEvent propertyId=${propertyId}`);
        return;
      }
      return onChangeEvent.call(this, propertyId, value);
    };
    log(`hook_installed class=${CAR_HVAC_SERVICE_IMPL} method=onChangeEvent(int, CarPropertyValue)`);
    return true;
  } catch (error) {
    log(`car_hvac_service_hook_unavailable error=${error}`);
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
    const contextInstalled = installCarContextMessageHook();
    const serviceInstalled = installCarHvacServiceHook();
    if (!contextInstalled && !serviceInstalled) {
      log("hooks_install_failed no_supported_huaqin_hvac_classes");
      throw new Error("No supported Android 13 HVAC popup hook class found");
    }
    markHookInstalled(SystemProperties);
    log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

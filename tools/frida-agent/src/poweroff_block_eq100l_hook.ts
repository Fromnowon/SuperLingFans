import Java from "frida-java-bridge";

const TAG = "[LINGFANS_POWEROFF_EQ100L_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_POWEROFF_EQ100L_HOOK_INSTALLED_VERSION__";
const GLOBAL_LOOP_FLAG = "__LINGFANS_POWEROFF_EQ100L_HOOK_LOOP__";
const PROP_STATE = "debug.lf.poweroff_block_hook_state";
const PROP_PID = "debug.lf.poweroff_block_hook_pid";
const PROP_VERSION = "debug.lf.poweroff_block_hook_version";
const PROP_MODE = "debug.lf.poweroff_block_hook_mode";
const PROP_ENABLED = "debug.lf.poweroff_block_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "eq100l";
const PROPERTY_MANAGER = "com.sgmw.lingos.vehiclesetting.manager.PropertyManager";
const CAR_PROPERTY_MANAGER = "android.car.hardware.property.CarPropertyManager";
const JAVA_SYSTEM = "java.lang.System";
const CANCEL_PROPERTY_ID = 557863473;
const CANCEL_PROPERTY_AREA = 0;
const CANCEL_PROPERTY_VALUE = 1;
const SEND_INTERVAL_MS = 20_000;
const DISABLED_LOG_INTERVAL_MS = 60_000;

let sending = false;
let lastDisabledLogAtMs = 0;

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

function isHookEnabled(SystemProperties: any, JavaSystem: any): boolean {
  try {
    const enabled = String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
    if (!enabled) {
      const nowMs = Number(JavaSystem.currentTimeMillis());
      if (nowMs - lastDisabledLogAtMs >= DISABLED_LOG_INTERVAL_MS) {
        lastDisabledLogAtMs = nowMs;
        log("auto_cancel_skip_disabled");
      }
    }
    return enabled;
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function readPrivateField(instance: any, fieldName: string): any | null {
  try {
    const field = instance.getClass().getDeclaredField(fieldName);
    field.setAccessible(true);
    return field.get(instance);
  } catch (error) {
    log(`private_field_read_failed field=${fieldName} error=${error}`);
    return null;
  }
}

function resolveCarPropertyManager(): any | null {
  const PropertyManager = Java.use(PROPERTY_MANAGER);
  const CarPropertyManager = Java.use(CAR_PROPERTY_MANAGER);
  const manager = PropertyManager.getInstance();
  if (manager === null) {
    log("property_manager_missing");
    return null;
  }

  let rawManager = readPrivateField(manager, "mCarPropertyManager");
  if (rawManager === null) {
    try {
      manager.initCarPropertyManager();
      log("property_manager_init_requested");
    } catch (error) {
      log(`property_manager_init_failed error=${error}`);
    }
    rawManager = readPrivateField(manager, "mCarPropertyManager");
  }

  if (rawManager === null) {
    log("car_property_manager_missing");
    return null;
  }
  return Java.cast(rawManager, CarPropertyManager);
}

function sendCancelRequest(SystemProperties: any, JavaSystem: any): void {
  if (sending) {
    log("auto_cancel_skip_busy");
    return;
  }
  if (!isHookEnabled(SystemProperties, JavaSystem)) {
    return;
  }
  sending = true;
  try {
    const carPropertyManager = resolveCarPropertyManager();
    if (carPropertyManager === null) {
      return;
    }
    carPropertyManager.setIntProperty
      .overload("int", "int", "int")
      .call(carPropertyManager, CANCEL_PROPERTY_ID, CANCEL_PROPERTY_AREA, CANCEL_PROPERTY_VALUE);
    log(`auto_cancel_sent propertyId=${CANCEL_PROPERTY_ID} value=${CANCEL_PROPERTY_VALUE}`);
  } catch (error) {
    log(`auto_cancel_failed error=${error}`);
  } finally {
    sending = false;
  }
}

function runAutoCancelAttempt(): void {
  Java.perform(() => {
    const SystemProperties = Java.use("android.os.SystemProperties");
    const JavaSystem = Java.use(JAVA_SYSTEM);
    sendCancelRequest(SystemProperties, JavaSystem);
  });
}

function ensureAutoCancelLoop(SystemProperties: any, JavaSystem: any): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_LOOP_FLAG] !== undefined) {
    log("auto_cancel_loop_already_running");
    return;
  }
  sendCancelRequest(SystemProperties, JavaSystem);
  globals[GLOBAL_LOOP_FLAG] = setInterval(runAutoCancelAttempt, SEND_INTERVAL_MS);
  log(`auto_cancel_loop_started intervalMs=${SEND_INTERVAL_MS}`);
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  const JavaSystem = Java.use(JAVA_SYSTEM);

  log(`java_available android=${Java.androidVersion}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    ensureAutoCancelLoop(SystemProperties, JavaSystem);
    log("hooks_already_installed");
    return;
  }

  markHookInstalled(SystemProperties);
  ensureAutoCancelLoop(SystemProperties, JavaSystem);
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

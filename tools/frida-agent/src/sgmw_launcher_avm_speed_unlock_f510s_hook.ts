import Java from "frida-java-bridge";

const TAG = "[LINGFANS_AVM_SPEED_UNLOCK]";
const LOG_TAG = "LINGFANS_AVM_SPEED_UNLOCK";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f510s";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_AVM_SPEED_UNLOCK__";
const PROP_STATE = "debug.lf.avm_speed_unlock_state";
const PROP_PID = "debug.lf.avm_speed_unlock_pid";
const PROP_VERSION = "debug.lf.avm_speed_unlock_version";
const PROP_MODE = "debug.lf.avm_speed_unlock_mode";
const PROP_METHODS = "debug.lf.avm_speed_unlock_methods";
const STATE_INSTALLED = "installed";
const METHODS = "VehicleManager.getVehicleProperty";
const BODY_SPEED_KEY = "body_speed";
const LOW_SPEED_VALUE = 0;

let AndroidLog: any = null;

function log(message: string): void {
  const line = `${TAG} ${message}`;
  console.log(line);
  try {
    if (AndroidLog !== null) {
      AndroidLog.i(LOG_TAG, message.length > 3500 ? message.substring(0, 3500) : message);
    }
  } catch (_) {
    // stdout fallback.
  }
}

function safeString(value: unknown): string {
  try {
    return String(value);
  } catch (_) {
    return "<toString_failed>";
  }
}

function javaStack(limit: number = 12): string {
  try {
    const Throwable = Java.use("java.lang.Throwable");
    const Log = Java.use("android.util.Log");
    return safeString(Log.getStackTraceString(Throwable.$new())).split("\n").slice(0, limit).join(" | ");
  } catch (error) {
    return `stack_failed:${error}`;
  }
}

function isAlreadyInstalled(systemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(systemProperties.get(PROP_STATE, "")) === STATE_INSTALLED
      && String(systemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(systemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(systemProperties.get(PROP_MODE, "")) === HOOK_MODE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markInstalled(systemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  systemProperties.set(PROP_STATE, STATE_INSTALLED);
  systemProperties.set(PROP_PID, String(Process.id));
  systemProperties.set(PROP_VERSION, HOOK_VERSION);
  systemProperties.set(PROP_MODE, HOOK_MODE);
  systemProperties.set(PROP_METHODS, METHODS);
}

function isLauncher360Stack(stack: string): boolean {
  return stack.indexOf("com.sgmw.lingos.hmi.voice.LaunchAppVoiceManager") >= 0
    && (stack.indexOf("handle360") >= 0
      || stack.indexOf("m399xacde2425") >= 0
      || stack.indexOf("lambda$handle360") >= 0);
}

function hookVehicleProperty(): number {
  try {
    const VehicleManager = Java.use("com.pateo.sgmw.library.vehicle.VehicleManager");
    const method = VehicleManager.getVehicleProperty;
    if (!method || !method.overloads) {
      log("VehicleManager.getVehicleProperty_absent");
      return 0;
    }
    let hookedCount = 0;
    method.overloads.forEach((overload: any) => {
      const signature = overload.argumentTypes.map((argumentType: any) => safeString(argumentType.className)).join(",");
      overload.implementation = function (...args: any[]) {
        const key = args.length > 0 ? safeString(args[0]) : "";
        if (key !== BODY_SPEED_KEY) {
          return overload.call(this, ...args);
        }
        const stack = javaStack();
        const originalResult = overload.call(this, ...args);
        if (isLauncher360Stack(stack)) {
          log(`body_speed_rewritten original=${safeString(originalResult)} fake=${LOW_SPEED_VALUE} sig=${signature} stack=${stack}`);
          return LOW_SPEED_VALUE;
        }
        log(`body_speed_passthrough original=${safeString(originalResult)} sig=${signature}`);
        return originalResult;
      };
      hookedCount += 1;
      log(`hooked VehicleManager.getVehicleProperty(${signature})`);
    });
    return hookedCount;
  } catch (error) {
    log(`VehicleManager.getVehicleProperty_hook_failed error=${error}`);
    return 0;
  }
}

function hookCommonToastForLog(): void {
  try {
    const CommonToast = Java.use("com.pateo.widget.CommonToast");
    const method = CommonToast.showToast;
    if (!method || !method.overloads) {
      log("CommonToast.showToast_absent");
      return;
    }
    method.overloads.forEach((overload: any) => {
      const signature = overload.argumentTypes.map((argumentType: any) => safeString(argumentType.className)).join(",");
      overload.implementation = function (...args: any[]) {
        log(`CommonToast.showToast args=${args.map((arg) => safeString(arg)).join(" | ")} sig=${signature} stack=${javaStack()}`);
        return overload.call(this, ...args);
      };
      log(`hooked CommonToast.showToast(${signature})`);
    });
  } catch (error) {
    log(`CommonToast.showToast_hook_failed error=${error}`);
  }
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  if (isAlreadyInstalled(SystemProperties)) {
    log("already_installed");
    return;
  }
  const hookedCount = hookVehicleProperty();
  hookCommonToastForLog();
  if (hookedCount <= 0) {
    log("install_failed no_vehicle_property_overload");
    return;
  }
  markInstalled(SystemProperties);
  log(`installed pid=${Process.id} version=${HOOK_VERSION} mode=${HOOK_MODE}`);
}

log(`pid=${Process.id} arch=${Process.arch}`);
if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    AndroidLog = Java.use("android.util.Log");
    log(`java_available android=${Java.androidVersion}`);
    installHooks();
  });
}

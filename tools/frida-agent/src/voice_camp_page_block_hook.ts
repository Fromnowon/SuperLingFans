import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_CAMP_PAGE_BLOCK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_VOICE_CAMP_PAGE_BLOCK_VERSION__";
const PROP_STATE = "debug.lf.voice_camp_hook_state";
const PROP_PID = "debug.lf.voice_camp_hook_pid";
const PROP_VERSION = "debug.lf.voice_camp_hook_version";
const PROP_BLOCK = "debug.lf.voice_camp_block";
const PROP_VERBOSE = "debug.lf.voice_camp_verbose";
const PROP_STATE_INSTALLED = "installed";
const PROP_LAST_BLOCK = "debug.lf.voice_camp_last_block";
const PROP_LAST_MATCH = "debug.lf.voice_camp_last_match";

let AndroidLog: any = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    if (AndroidLog !== null) {
      AndroidLog.i("LINGFANS_VOICE_CAMP_PAGE_BLOCK", message);
    }
  } catch (_error) {
    // console output remains the fallback for early install logs.
  }
}

function safeString(value: unknown): string {
  try {
    if (value === null || value === undefined) {
      return "null";
    }
    return String(value);
  } catch (error) {
    return `string_error:${error}`;
  }
}

function readSystemProperty(SystemProperties: any, key: string, fallback: string): string {
  try {
    return String(SystemProperties.get(key, fallback));
  } catch (error) {
    log(`property_read_failed key=${key} error=${error}`);
    return fallback;
  }
}

function writeSystemProperty(SystemProperties: any, key: string, value: string): void {
  try {
    SystemProperties.set(key, value);
  } catch (error) {
    log(`property_write_failed key=${key} value=${value} error=${error}`);
  }
}

function isBlockEnabled(SystemProperties: any): boolean {
  return readSystemProperty(SystemProperties, PROP_BLOCK, "1") !== "0";
}

function isVerboseEnabled(SystemProperties: any): boolean {
  return readSystemProperty(SystemProperties, PROP_VERBOSE, "0") === "1";
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === PROP_STATE_INSTALLED
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION;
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
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function normalizeControlText(value: unknown): string {
  return safeString(value).trim().toLowerCase();
}

function isCampModeType(type: unknown): boolean {
  return safeString(type).trim() === "露营模式";
}

function isCampOpenRequest(ref: unknown): boolean {
  const normalizedRef = normalizeControlText(ref);
  if (normalizedRef.length === 0 || normalizedRef === "null") {
    return true;
  }
  return normalizedRef === "on"
    || normalizedRef === "open"
    || normalizedRef === "start"
    || normalizedRef === "enable"
    || normalizedRef === "enabled"
    || normalizedRef === "true"
    || normalizedRef === "1"
    || normalizedRef === "打开"
    || normalizedRef === "开启"
    || normalizedRef === "启动";
}

function hookVrCarControlManager(SystemProperties: any): void {
  try {
    const VrCarControlManager = Java.use("com.sgmw.voice_engine.vradapter.VrCarControlManager");
    const setNormalControl = VrCarControlManager.setNormalControl.overload(
      "java.lang.String",
      "java.lang.String",
      "java.lang.String",
    );
    setNormalControl.implementation = function (type: any, ref: any, extra: any): void {
      const typeText = safeString(type);
      const refText = safeString(ref);
      const extraText = safeString(extra);
      if (isCampModeType(type) && isCampOpenRequest(ref)) {
        writeSystemProperty(SystemProperties, PROP_LAST_MATCH, `${Process.id}:${Date.now()}`);
        if (isBlockEnabled(SystemProperties)) {
          log(`blocked_camp_setNormalControl type=${typeText} ref=${refText} extra=${extraText}`);
          writeSystemProperty(SystemProperties, PROP_LAST_BLOCK, `${Process.id}:${Date.now()}`);
          return;
        }
        log(`matched_camp_setNormalControl_block_disabled type=${typeText} ref=${refText} extra=${extraText}`);
      } else if (isVerboseEnabled(SystemProperties) && isCampModeType(type)) {
        log(`pass_camp_setNormalControl type=${typeText} ref=${refText} extra=${extraText}`);
      }
      return setNormalControl.call(this, type, ref, extra);
    };
    log("hooked VrCarControlManager.setNormalControl");
  } catch (error) {
    log(`hook_vr_car_control_manager_failed error=${error}`);
  }
}

Java.perform(() => {
  try {
    AndroidLog = Java.use("android.util.Log");
    log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
    const SystemProperties = Java.use("android.os.SystemProperties");
    if (isHookMarkedInstalled(SystemProperties)) {
      log("hooks_already_installed");
      return;
    }
    markHookInstalled(SystemProperties);
    hookVrCarControlManager(SystemProperties);
    log(`hooks_installed version=${HOOK_VERSION} block=${isBlockEnabled(SystemProperties)} verbose=${isVerboseEnabled(SystemProperties)}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

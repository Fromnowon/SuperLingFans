import Java from "frida-java-bridge";

const TAG = "[LINGFANS_WIFI_SAVED_NETWORK_VALIDATION]";
const DIAGNOSTIC_TAG = "LF_WIFI_VALIDATION";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "trinket_tkq1_231110_001";
const TARGET_BOARD = "trinket";
const TARGET_FINGERPRINT = "qti/trinket/trinket:13/TKQ1.231110.001/1032:user/test-keys";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_WIFI_SAVED_NETWORK_VALIDATION_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.wifi_validation_state";
const PROP_PID = "debug.lf.wifi_validation_pid";
const PROP_VERSION = "debug.lf.wifi_validation_version";
const PROP_PROFILE = "debug.lf.wifi_validation_profile";
const PROP_ENABLED = "debug.lf.wifi_auto_recovery_enabled";
const PROP_ELIGIBLE_NETWORK_IDS_PREFIX = "debug.lf.wifi_auto_recovery_ids";
const PROP_LAST_NETWORK_ID = "debug.lf.wifi_validation_last_id";
const PROP_LAST_ORIGINAL_RESULT = "debug.lf.wifi_validation_last_original";
const PROP_LAST_RESULT = "debug.lf.wifi_validation_last_result";
const ELIGIBLE_NETWORK_ID_PROP_COUNT = 4;
const TRANSPORT_WIFI = 1;
const NETWORK_VALIDATION_RESULT_VALID = 1;
let AndroidLog: any = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  if (AndroidLog !== null) {
    try {
      const safe = message.replace(/(password|psk|bssid|mac)=([^\s,}]*)/gi, "$1=[redacted]");
      AndroidLog.i(DIAGNOSTIC_TAG, safe);
    } catch {}
  }
}

function setProperty(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`property_write_failed name=${name} error=${error}`);
  }
}

function isEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function sameArgumentTypes(overload: any, expectedTypes: string[]): boolean {
  if (overload.argumentTypes.length !== expectedTypes.length) {
    return false;
  }
  for (let index = 0; index < expectedTypes.length; index += 1) {
    const type = overload.argumentTypes[index];
    const actual = String(type.className ?? type.name ?? type);
    if (actual !== expectedTypes[index]) {
      return false;
    }
  }
  return true;
}

function requireOverload(instance: any, methodName: string, expectedTypes: string[]): any {
  try {
    const overload = instance[methodName].overloads.find((candidate: any) =>
      sameArgumentTypes(candidate, expectedTypes));
    if (overload === undefined) {
      throw new Error(`missing signature ${methodName}(${expectedTypes.join(",")})`);
    }
    return overload;
  } catch (error) {
    throw new Error(`signature_check_failed ${methodName}(${expectedTypes.join(",")}) error=${error}`);
  }
}

function requireTargetBuild(): void {
  const Build = Java.use("android.os.Build");
  const board = String(Build.BOARD.value);
  const fingerprint = String(Build.FINGERPRINT.value);
  if (board !== TARGET_BOARD || fingerprint !== TARGET_FINGERPRINT) {
    throw new Error(`target_mismatch board=${board} fingerprint=${fingerprint}`);
  }
  const major = Number(String(Java.androidVersion).split(".")[0]);
  if (major !== 13) {
    throw new Error(`android_version_mismatch actual=${Java.androidVersion}`);
  }
}

function markInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  setProperty(SystemProperties, PROP_STATE, "installed");
  setProperty(SystemProperties, PROP_PID, String(Process.id));
  setProperty(SystemProperties, PROP_VERSION, HOOK_VERSION);
  setProperty(SystemProperties, PROP_PROFILE, HOOK_PROFILE);
}

function isMarkedInstalled(SystemProperties: any): boolean {
  if ((globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === "installed"
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function getFieldValue(instance: any, fieldName: string): any | null {
  try {
    const field = instance[fieldName];
    if (field === null || field === undefined) {
      return null;
    }
    return field.value !== undefined ? field.value : field;
  } catch (error) {
    log(`field_read_failed field=${fieldName} error=${error}`);
    return null;
  }
}

function readNetworkId(WifiInfo: any, getNetworkId: any, transportInfo: any): number {
  try {
    const wifiInfo = Java.cast(transportInfo, WifiInfo);
    const networkId = Number(getNetworkId.call(wifiInfo));
    return Number.isInteger(networkId) && networkId >= 0 ? networkId : -1;
  } catch (error) {
    log(`wifi_info_read_failed error=${error}`);
    return -1;
  }
}

function isEligibleNetworkId(SystemProperties: any, networkId: number): boolean {
  if (networkId < 0) {
    return false;
  }
  const encodedNetworkId = networkId.toString(36);
  try {
    if (String(SystemProperties.get(`${PROP_ELIGIBLE_NETWORK_IDS_PREFIX}_state`, "")) !== "ready") {
      return false;
    }
    for (let index = 0; index < ELIGIBLE_NETWORK_ID_PROP_COUNT; index += 1) {
      const encodedIds = String(SystemProperties.get(`${PROP_ELIGIBLE_NETWORK_IDS_PREFIX}${index}`, ""));
      if (encodedIds.split(",").includes(encodedNetworkId)) {
        return true;
      }
    }
  } catch (error) {
    log(`eligible_network_id_read_failed error=${error}`);
  }
  return false;
}

function shouldForceValidated(SystemProperties: any,
                              networkMonitor: any,
                              NetworkCapabilities: any,
                              hasTransport: any,
                              getTransportInfo: any,
                              WifiInfo: any,
                              getNetworkId: any): number {
  if (!isEnabled(SystemProperties)) {
    log("feature_off skipped=validation");
    return -1;
  }
  const networkCapabilities = getFieldValue(networkMonitor, "mNetworkCapabilities");
  if (networkCapabilities === null) {
    return -1;
  }
  try {
    if (!Boolean(hasTransport.call(networkCapabilities, TRANSPORT_WIFI))) {
      return -1;
    }
    const transportInfo = getTransportInfo.call(networkCapabilities);
    if (transportInfo === null) {
      return -1;
    }
    const networkId = readNetworkId(WifiInfo, getNetworkId, transportInfo);
    const eligible = isEligibleNetworkId(SystemProperties, networkId);
    log(`validation_candidate networkId=${networkId} eligible=${eligible}`);
    return eligible ? networkId : -1;
  } catch (error) {
    log(`network_eligibility_check_failed error=${error}`);
    return -1;
  }
}

function overwriteValidationResult(SystemProperties: any, result: any, networkId: number): void {
  try {
    const originalResult = Number(getFieldValue(result, "result"));
    if (originalResult === NETWORK_VALIDATION_RESULT_VALID) {
      return;
    }
    const field = result.result;
    if (field === null || field === undefined || field.value === undefined) {
      throw new Error("result_field_unavailable");
    }
    field.value = NETWORK_VALIDATION_RESULT_VALID;
    setProperty(SystemProperties, PROP_LAST_NETWORK_ID, String(networkId));
    setProperty(SystemProperties, PROP_LAST_ORIGINAL_RESULT, String(originalResult));
    setProperty(SystemProperties, PROP_LAST_RESULT, String(NETWORK_VALIDATION_RESULT_VALID));
    log(`validation_forced networkId=${networkId} originalResult=${originalResult}`);
  } catch (error) {
    log(`validation_force_failed networkId=${networkId} error=${error}`);
  }
}

Java.perform(() => {
  let SystemProperties: any = null;
  try {
    SystemProperties = Java.use("android.os.SystemProperties");
    AndroidLog = Java.use("android.util.Log");
    log(`java_available android=${Java.androidVersion}`);
    requireTargetBuild();
    const alreadyInstalled = isMarkedInstalled(SystemProperties);

    const NetworkMonitor = Java.use("com.android.server.connectivity.NetworkMonitor");
    const NetworkTestResultParcelable = Java.use("android.net.NetworkTestResultParcelable");
    const NetworkCapabilities = Java.use("android.net.NetworkCapabilities");
    const WifiInfo = Java.use("android.net.wifi.WifiInfo");
    const notifyNetworkTested = requireOverload(NetworkMonitor, "notifyNetworkTested",
      ["android.net.NetworkTestResultParcelable"]);
    const hasTransport = requireOverload(NetworkCapabilities, "hasTransport", ["int"]);
    const getTransportInfo = requireOverload(NetworkCapabilities, "getTransportInfo", []);
    const getNetworkId = requireOverload(WifiInfo, "getNetworkId", []);
    if (NetworkTestResultParcelable === null) {
      throw new Error("network_test_result_parcelable_missing");
    }

    if (!alreadyInstalled) {
      notifyNetworkTested.implementation = function (result: any): void {
        const originalResult = Number(getFieldValue(result, "result"));
        const networkId = shouldForceValidated(SystemProperties, this, NetworkCapabilities,
          hasTransport, getTransportInfo, WifiInfo, getNetworkId);
        if (networkId >= 0) {
          overwriteValidationResult(SystemProperties, result, networkId);
        }
        log(`validation_result networkId=${networkId} originalResult=${originalResult} finalResult=${Number(getFieldValue(result, "result"))}`);
        return notifyNetworkTested.call(this, result);
      };
    }

    markInstalled(SystemProperties);
    if (alreadyInstalled) {
      log(`hooks_already_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION}`);
    }
    log(`hooks_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION} pid=${Process.id}`);
  } catch (error) {
    if (SystemProperties !== null) {
      setProperty(SystemProperties, PROP_STATE, "rejected");
      setProperty(SystemProperties, PROP_PID, String(Process.id));
      setProperty(SystemProperties, PROP_VERSION, HOOK_VERSION);
      setProperty(SystemProperties, PROP_PROFILE, "rejected");
    }
    log(`fatal error=${error}`);
    throw error;
  }
});

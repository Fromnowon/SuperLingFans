import Java from "frida-java-bridge";

const TAG = "[LINGFANS_WIFI_SCAN_BLOCK_AMAP]";
const LOG_TAG = "LINGFANS_WIFI_SCAN_BLOCK";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "F510S";

const MANUAL_SCAN_PACKAGES = new Set([
  "com.zzh.launcher50s.alpha",
  "com.sgmw.lingos.setting",
]);

const PROP_STATE = "debug.lf.wifi_latency_fix_amap_state";
const PROP_PID = "debug.lf.wifi_latency_fix_amap_pid";
const PROP_VERSION = "debug.lf.wifi_latency_fix_amap_version";
const PROP_PROFILE = "debug.lf.wifi_latency_fix_amap_profile";
const PROP_ENABLED = "debug.lf.wifi_latency_fix_enabled";

let blockedCount = 0;
let forwardedCount = 0;
let periodicBlockedCount = 0;
let SystemProperties: any = null;
let connectionState = 0;
let stateRevision = 0;
let hooksReady = false;

function isEnabled(): boolean {
  if (SystemProperties === null) {
    return false;
  }
  try {
    const value = String(SystemProperties.get(PROP_ENABLED, ""));
    return hooksReady && value === "1";
  } catch (error) {
    return false;
  }
}

const logWrite = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),
  "int",
  ["int", "pointer", "pointer"]
);

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    logWrite(4, Memory.allocUtf8String(LOG_TAG), Memory.allocUtf8String(message));
  } catch {
  }
}

function setProperty(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`property_write_failed name=${name} error=${error}`);
  }
}

function markInstalled(SystemProperties: any): void {
  setProperty(SystemProperties, PROP_STATE, "installed");
  setProperty(SystemProperties, PROP_PID, String(Process.id));
  setProperty(SystemProperties, PROP_VERSION, HOOK_VERSION);
  setProperty(SystemProperties, PROP_PROFILE, HOOK_PROFILE);
}

function install(): void {
  const WifiServiceImpl = Java.use(
    "com.android.server.wifi.WifiServiceImpl"
  );
  const WifiConnectivityManager = Java.use(
    "com.android.server.wifi.WifiConnectivityManager"
  );
  const Binder = Java.use("android.os.Binder");
  const AppGlobals = Java.use("android.app.AppGlobals");

  const scan = WifiServiceImpl.startScan.overload("java.lang.String");
  const singleScan = WifiConnectivityManager.startSingleScan.overload(
    "boolean", "android.os.WorkSource");
  const stateChanged = WifiConnectivityManager.handleConnectionStateChanged.overload("int");
  if (scan.returnType.className !== "boolean"
      || singleScan.returnType.className !== "void"
      || stateChanged.returnType.className !== "void") {
    throw new Error("target_mismatch scan_signatures");
  }
  const installed: any[] = [];
  try {
    stateChanged.implementation = function (state: number): void {
      // The native disconnect handler can scan synchronously: update before forwarding.
      connectionState = Number(state);
      stateRevision += 1;
      try {
        return stateChanged.call(this, state);
      } catch (error) {
        connectionState = 0;
        throw error;
      }
    };
    installed.push(stateChanged);
    singleScan.implementation = function (fullBand: boolean, workSource: any): void {
      let connected = false;
      try {
        connected = Number(this.mWifiState.value) === 1;
      } catch {
        // An unknown native state must never suppress recovery scans.
      }
      if (isEnabled() && connected) {
        periodicBlockedCount += 1;
        return;
      }
      forwardedCount += 1;
      return singleScan.call(this, fullBand, workSource);
    };
    installed.push(singleScan);
    scan.implementation = function (packageName: any): boolean {
      if (isEnabled() && connectionState === 1) {
        let block = false;
        try {
          const name = String(packageName);
          const packages = AppGlobals.getPackageManager().getPackagesForUid(Binder.getCallingUid());
          if (packages !== null) {
            let belongsToCaller = false;
            for (let index = 0; index < packages.length; index += 1) {
              if (String(packages[index]) === name) belongsToCaller = true;
            }
            block = !belongsToCaller || !MANUAL_SCAN_PACKAGES.has(name);
          }
        } catch {
          // Let Android validate the request when caller resolution is unavailable.
        }
        if (block) {
          blockedCount += 1;
          return false;
        }
      }
      forwardedCount += 1;
      return scan.call(this, packageName);
    };
    installed.push(scan);
    // Snapshot once; subsequent state transitions arrive through the native callback.
    let instances = 0;
    let initialState = 0;
    const initialRevision = stateRevision;
    Java.choose("com.android.server.wifi.WifiConnectivityManager", {
      onMatch(instance: any) {
        instances += 1;
        try { initialState = Number(instance.mWifiState.value); } catch { initialState = 0; }
      },
      onComplete() {
        if (stateRevision === initialRevision) {
          connectionState = instances === 1 ? initialState : 0;
        }
      },
    });
    hooksReady = true;
    log("connection_aware_scan_gate_installed");
  } catch (error) {
    hooksReady = false;
    for (const method of installed.reverse()) {
      method.implementation = null;
    }
    throw error;
  }
}

log(`pid=${Process.id} arch=${Process.arch} version=${HOOK_VERSION}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    log(`profile=${HOOK_PROFILE}`);
    try {
      SystemProperties = Java.use("android.os.SystemProperties");
    } catch (error) {
      log(`system_properties_unavailable error=${error}`);
    }
    try {
      install();
      if (SystemProperties !== null) {
        markInstalled(SystemProperties);
      }
      log(
        `hooks_installed class=com.android.server.wifi.WifiServiceImpl`
        + ` version=${HOOK_VERSION} profile=${HOOK_PROFILE}`
      );
      log(
        `hooks_installed class=com.android.server.wifi.WifiConnectivityManager`
        + ` version=${HOOK_VERSION} profile=${HOOK_PROFILE}`
      );
    } catch (error) {
      log(`hook_install_failed error=${error}`);
    }
  });
}

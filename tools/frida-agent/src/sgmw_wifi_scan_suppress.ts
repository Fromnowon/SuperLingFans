import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SGMW_WIFI_SCAN_SUPPRESS]";
const LOG_TAG = "LINGFANS_WIFI_SCAN_SUPPRESS";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "F510S";

const PROP_STATE = "debug.lf.wifi_latency_fix_sgmw_state";
const PROP_PID = "debug.lf.wifi_latency_fix_sgmw_pid";
const PROP_VERSION = "debug.lf.wifi_latency_fix_sgmw_version";
const PROP_PROFILE = "debug.lf.wifi_latency_fix_sgmw_profile";
const PROP_ENABLED = "debug.lf.wifi_latency_fix_enabled";

const REPOSITORY_CLASS = "com.pateo.sgmw.settingrepository.impl.WifiSystemRepositoryImpl";
const VIEW_MODEL_CLASS = "com.sgmw.lingos.systemsetting.wifi.vm.WifiViewModel";

let suppressedCount = 0;
let forwardedCount = 0;
let manualScanActive = false;
let manualScanRevision = 0;
let hooksReady = false;
let SystemProperties: any = null;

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
    // 直注 stdout 仍保留输出。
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
  const repository = Java.use(REPOSITORY_CLASS);
  const viewModel = Java.use(VIEW_MODEL_CLASS);
  const AppHolder = Java.use("com.sgmw.lingos.base.common.AppHolder");
  const ConnectivityManager = Java.use("android.net.ConnectivityManager");
  const scan = repository.scanWifiList.overload();
  const start = viewModel.startScan.overload("boolean");
  const stop = viewModel.stopScan.overload();
  if (scan.returnType.className !== "boolean"
      || start.returnType.className !== "void" || stop.returnType.className !== "void") {
    throw new Error("target_mismatch scan_signatures");
  }
  const installed: any[] = [];
  try {
    start.implementation = function (showTips: boolean): void {
      const previous = manualScanActive;
      manualScanActive = true;
      manualScanRevision += 1;
      try {
        return start.call(this, showTips);
      } catch (error) {
        manualScanActive = previous;
        throw error;
      }
    };
    installed.push(start);
    stop.implementation = function (): void {
      manualScanActive = false;
      manualScanRevision += 1;
      return stop.call(this);
    };
    installed.push(stop);
    scan.implementation = function (): boolean {
      let connected = false;
      if (isEnabled() && !manualScanActive) {
        try {
          const context = AppHolder.getInstance().getApplicationContext();
          const connectivity = Java.cast(context.getSystemService("connectivity"), ConnectivityManager);
          const network = connectivity.getNetworkInfo(1);
          connected = network !== null && network.isConnected();
        } catch {
          // Stale WifiInfo fields cannot prove a connection; unknown means pass through.
        }
      }
      if (connected) {
        suppressedCount += 1;
        return false;
      }
      forwardedCount += 1;
      return scan.call(this);
    };
    installed.push(scan);
    // Injection can happen while the original Wi-Fi page is already visible.
    const initialRevision = manualScanRevision;
    Java.choose("com.sgmw.lingos.systemsetting.wifi.fragment.WifiConnectionFragment", {
      onMatch(fragment: any) {
        if (manualScanRevision === initialRevision
            && fragment.isResumed() && !fragment.isHidden() && fragment.isVisible()) {
          manualScanActive = true;
        }
      },
      onComplete() {},
    });
    hooksReady = true;
    log("connection_aware_sgmw_scan_gate_installed");
  } catch (error) {
    hooksReady = false;
    for (const method of installed.reverse()) method.implementation = null;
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
      if (SystemProperties !== null) markInstalled(SystemProperties);
      log(`hooks_installed class=${REPOSITORY_CLASS} version=${HOOK_VERSION} profile=${HOOK_PROFILE}`);
    } catch (error) {
      log(`hook_install_failed error=${error}`);
    }
  });
}

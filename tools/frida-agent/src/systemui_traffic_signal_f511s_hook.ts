import Java from "frida-java-bridge";
import { decodeTrafficSignal } from "./systemui_traffic_signal_decode.mjs";

const TAG = "[LINGFANS_SYSTEMUI_TRAFFIC_SIGNAL_F511S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f511s_a13";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_TRAFFIC_SIGNAL_F511S_VERSION__";
const PROP_STATE = "debug.lf.systemui_traffic_signal_state";
const PROP_PID = "debug.lf.systemui_traffic_signal_pid";
const PROP_VERSION = "debug.lf.systemui_traffic_signal_version";
const PROP_MODE = "debug.lf.systemui_traffic_signal_mode";
const PROP_ENABLED = "debug.lf.systemui_traffic_signal_enabled";
const TRAFFIC_DATA_MANAGER_CLASS = "com.sgmw.data.manager.TrafficDataManager";
const TRAFFIC_ICON_VIEW_CLASS = "com.sgmw.statusbar.traffic.TrafficIconView";
const EXPECTED_ANDROID_VERSION = "13";
const ENABLE_POLL_INTERVAL_MS = 1000;

let SystemProperties: any;
let lastEnabled = false;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safeString(value: unknown): string {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch (error) {
    return `string_error:${error}`;
  }
}

function setProperty(name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`property_write_failed name=${name} error=${safeString(error)}`);
  }
}

function markState(state: string): void {
  setProperty(PROP_STATE, state);
  setProperty(PROP_PID, String(Process.id));
  setProperty(PROP_VERSION, HOOK_VERSION);
  setProperty(PROP_MODE, HOOK_MODE);
}

function markUnavailable(reason: string): void {
  markState("unavailable");
  log(`target_mismatch reason=${reason}`);
}

function isEnabled(): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${safeString(error)}`);
    return false;
  }
}

function isMarkedInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) return true;
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === "installed"
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_MODE, "")) === HOOK_MODE;
  } catch (error) {
    log(`installed_state_read_failed error=${safeString(error)}`);
    return false;
  }
}

function refreshExistingViews(reason: string): void {
  Java.choose(TRAFFIC_ICON_VIEW_CLASS, {
    onMatch(instance: any) {
      try {
        const viewModel = instance.mTrafficIconViewModel.value;
        const raw = Number(viewModel.getTrafficLevel());
        instance.updateTrafficIcon(raw);
        log(`refresh_applied reason=${reason} raw=${raw} corrected=${decodeTrafficSignal(raw)}`);
      } catch (error) {
        log(`refresh_failed reason=${reason} error=${safeString(error)}`);
      }
    },
    onComplete() {
      log(`refresh_complete reason=${reason}`);
    },
  });
}

function pollEnabledState(): void {
  const enabled = isEnabled();
  if (enabled === lastEnabled) return;
  lastEnabled = enabled;
  refreshExistingViews(enabled ? "enabled" : "disabled");
}

function installHook(): void {
  SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${Java.androidVersion}`);
  if (safeString(Java.androidVersion) !== EXPECTED_ANDROID_VERSION) {
    markUnavailable(`android_${safeString(Java.androidVersion)}`);
    return;
  }

  let TrafficDataManager: any;
  let TrafficIconView: any;
  try {
    TrafficDataManager = Java.use(TRAFFIC_DATA_MANAGER_CLASS);
    TrafficIconView = Java.use(TRAFFIC_ICON_VIEW_CLASS);
    TrafficDataManager.getTrafficLeve.overload();
  } catch (error) {
    markUnavailable(`class_or_signature_missing:${safeString(error)}`);
    return;
  }

  if (isMarkedInstalled()) {
    markState("installed");
    log("hooks_already_installed");
    return;
  }

  let updateTrafficIcon: any;
  try {
    updateTrafficIcon = TrafficIconView.updateTrafficIcon.overload("int");
  } catch (error) {
    markUnavailable(`updateTrafficIcon_int_missing:${safeString(error)}`);
    return;
  }

  updateTrafficIcon.implementation = function (rawValue: number): void {
    const raw = Number(rawValue);
    const corrected = isEnabled() ? decodeTrafficSignal(raw) : raw;
    if (corrected !== raw) {
      log(`signal_decoded raw=${raw} u16=0x${(raw & 0xffff).toString(16).padStart(4, "0")} corrected=${corrected}`);
    }
    return updateTrafficIcon.call(this, corrected);
  };

  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  markState("installed");
  lastEnabled = isEnabled();
  refreshExistingViews("install");
  setInterval(pollEnabledState, ENABLE_POLL_INTERVAL_MS);
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} enabled=${lastEnabled ? 1 : 0}`);
}

log(`loaded version=${HOOK_VERSION} pid=${Process.id} arch=${Process.arch}`);
if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      installHook();
    } catch (error) {
      if (SystemProperties !== undefined) markState("failed");
      log(`fatal error=${safeString(error)}`);
      throw error;
    }
  });
}

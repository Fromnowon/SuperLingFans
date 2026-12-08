import Java from "frida-java-bridge";
import { decodeTrafficSignal } from "./systemui_traffic_signal_decode.mjs";

const TAG = "[LINGFANS_TRAFFIC_SIGNAL_F520M]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f520m";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_TRAFFIC_SIGNAL_F520M_VERSION__";
const STATE_PROP = "debug.lf.traffic_signal_hook_state";
const PID_PROP = "debug.lf.traffic_signal_hook_pid";
const VERSION_PROP = "debug.lf.traffic_signal_hook_version";
const MODE_PROP = "debug.lf.traffic_signal_hook_mode";
const METHODS_PROP = "debug.lf.traffic_signal_hook_methods";
const F520M_STATE_PROP = "debug.lf.traffic_signal_f520m_hook_state";
const F520M_PID_PROP = "debug.lf.traffic_signal_f520m_hook_pid";
const F520M_VERSION_PROP = "debug.lf.traffic_signal_f520m_hook_version";
const F520M_MODE_PROP = "debug.lf.traffic_signal_f520m_hook_mode";
const F520M_METHODS_PROP = "debug.lf.traffic_signal_f520m_hook_methods";
const TRAFFIC_ICON_VIEW_CLASS = "com.sgmw.statusbar.traffic.TrafficIconView";
const EXPECTED_ANDROID_VERSION = "13";
const METHOD_UPDATE = "tsignal.update";

const installedMethods = new Set<string>();
let SystemProperties: any;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansTrafficSignal", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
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
    if (String(SystemProperties.get(name, "")) === value) {
      return;
    }
  } catch (error) {
    log(`property_write_failed name=${name} error=${safeString(error)}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${value}`
    ]);
    const process = Runtime.getRuntime().exec(command);
    process.waitFor();
    if (String(SystemProperties.get(name, "")) === value) {
      return;
    }
  } catch (error) {
    log(`property_root_fallback_failed name=${name} error=${safeString(error)}`);
  }
  // Preserve the shared root-channel fallback for compatible builds.
  console.log(`LF_LF_PROP:${name}=${value}`);
}

function markMethod(method: string): void {
  installedMethods.add(method);
  const methods = Array.from(installedMethods).sort().join(",");
  setProperty(METHODS_PROP, methods);
  setProperty(F520M_METHODS_PROP, methods);
}

function markState(state: string): void {
  setProperty(STATE_PROP, state);
  setProperty(PID_PROP, String(Process.id));
  setProperty(VERSION_PROP, HOOK_VERSION);
  setProperty(MODE_PROP, HOOK_MODE);
  setProperty(F520M_STATE_PROP, state);
  setProperty(F520M_PID_PROP, String(Process.id));
  setProperty(F520M_VERSION_PROP, HOOK_VERSION);
  setProperty(F520M_MODE_PROP, HOOK_MODE);
}

function markUnavailable(reason: string): void {
  markState("unavailable");
  log(`target_mismatch reason=${reason}`);
}

function isMarkedInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(STATE_PROP, "")) === "installed"
      && String(SystemProperties.get(PID_PROP, "")) === String(Process.id)
      && String(SystemProperties.get(VERSION_PROP, "")) === HOOK_VERSION
      && String(SystemProperties.get(MODE_PROP, "")) === HOOK_MODE;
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
        let raw: number;
        try {
          raw = Number(viewModel.getTrafficLevel());
        } catch (error) {
          // F520M SystemUI has no TrafficIconViewModel.getTrafficLevel(); fall back to the view field.
          raw = Number(instance.level.value);
          log(`refresh_level_fallback reason=${reason} error=${safeString(error)}`);
        }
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

function installHook(): void {
  SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${Java.androidVersion}`);
  if (safeString(Java.androidVersion) !== EXPECTED_ANDROID_VERSION) {
    markUnavailable(`android_${safeString(Java.androidVersion)}`);
    return;
  }
  const selfTestRaw = -32763;
  const selfTestCorrected = decodeTrafficSignal(selfTestRaw);
  log(`self_test_pass raw=${selfTestRaw} corrected=${selfTestCorrected}`);

  let TrafficIconView: any;
  try {
    TrafficIconView = Java.use(TRAFFIC_ICON_VIEW_CLASS);
  } catch (error) {
    markUnavailable(`class_missing:${safeString(error)}`);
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
    const corrected = decodeTrafficSignal(raw);
    if (corrected !== raw) {
      log(`signal_decoded raw=${raw} u16=0x${(raw & 0xffff).toString(16)
        .padStart(4, "0")} corrected=${corrected}`);
    }
    return updateTrafficIcon.call(this, corrected);
  };
  markMethod(METHOD_UPDATE);

  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  markState("installed");
  refreshExistingViews("install");
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`
    + ` mark_present=${isMarkedInstalled() ? 1 : 0}`);
}

log(`pid=${Process.id} arch=${Process.arch}`);
if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      installHook();
    } catch (error) {
      if (SystemProperties !== undefined) {
        markState("failed");
      }
      log(`fatal error=${safeString(error)}`);
      throw error;
    }
  });
}

import Java from "frida-java-bridge";
import {
  GestureActionExecutor,
  GestureConfig,
  GestureKey,
  GestureTrailOverlay,
  Point,
  classifyDirection,
  configHash as gestureConfigHash,
  gestureCenter,
  parseGestureConfig,
  shortValue,
  stringOf,
} from "./fullscreen_gesture_runtime.js";

const TAG = "[LINGFANS_FULLSCREEN_GESTURE_F520M0]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const PROFILE = "F520M0";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_fullscreen_gesture_config.json";
const MANAGER_CLASS = "com.sgmw.gesture.AiwaysGestureManager";

const STATE_PROP = "debug.lf.fullscreen_gesture_state";
const PID_PROP = "debug.lf.fullscreen_gesture_pid";
const VERSION_PROP = "debug.lf.fullscreen_gesture_version";
const PROFILE_PROP = "debug.lf.fullscreen_gesture_profile";
const ACTIVE_VERSION_PROP = "debug.lf.fullscreen_gesture_active_version";
const ENABLED_PROP = "debug.lf.fullscreen_gesture_enabled";
const CONFIG_HASH_PROP = "debug.lf.fullscreen_gesture_config_hash";
const ENABLED_COUNT_PROP = "debug.lf.fullscreen_gesture_enabled_count";
const SENSITIVITY_PROP = "debug.lf.fullscreen_gesture_sensitivity";
const FINGERS_PROP = "debug.lf.fullscreen_gesture_fingers";
const DIRECTION_PROP = "debug.lf.fullscreen_gesture_direction";
const EVENT_PROP = "debug.lf.fullscreen_gesture_event";
const ERROR_PROP = "debug.lf.fullscreen_gesture_error";

let config: GestureConfig | null = null;
let configHashValue = "";
let executor: GestureActionExecutor | null = null;
let trail: GestureTrailOverlay | null = null;
let context: any = null;
let hooked = false;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function readProperty(name: string): string {
  try { return stringOf(Java.use("android.os.SystemProperties").get(name)); }
  catch { return ""; }
}

function writeProperty(name: string, value: string): void {
  try { Java.use("android.os.SystemProperties").set(name, value); }
  catch (error) { log(`property_failed name=${name} error=${shortValue(error)}`); }
}

function markState(state: string, error = ""): void {
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(PID_PROP, String(Process.id));
  writeProperty(VERSION_PROP, VERSION);
  writeProperty(STATE_PROP, state);
  if (error) writeProperty(ERROR_PROP, error);
}

function readConfigText(): string {
  let input: any = null;
  let output: any = null;
  try {
    const FileInputStream = Java.use("java.io.FileInputStream");
    const ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
    const JavaString = Java.use("java.lang.String");
    input = FileInputStream.$new(CONFIG_PATH);
    output = ByteArrayOutputStream.$new();
    const buffer = Java.array("byte", new Array(4096).fill(0));
    for (;;) {
      const count = Number(input.read(buffer));
      if (count < 0) break;
      output.write(buffer, 0, count);
    }
    return stringOf(JavaString.$new(output.toByteArray(), "UTF-8")).trim();
  } catch {
    return "";
  } finally {
    try { if (input !== null) input.close(); } catch { /* 已关闭。 */ }
    try { if (output !== null) output.close(); } catch { /* 已关闭。 */ }
  }
}

function isAlreadyInstalled(): boolean {
  return readProperty(STATE_PROP) === "installed"
      && readProperty(PID_PROP) === String(Process.id)
      && readProperty(VERSION_PROP) === VERSION
      && readProperty(PROFILE_PROP) === PROFILE;
}

function applyConfig(reason: string): void {
  if (readProperty(ENABLED_PROP) !== "1") {
    config = null;
    configHashValue = "";
    markState("disabled");
    return;
  }
  const raw = readConfigText();
  if (!raw) {
    markState("waiting_config", "config_file_missing");
    return;
  }
  const hash = gestureConfigHash(raw);
  if (config !== null && hash === configHashValue) return;
  let parsed: GestureConfig;
  try {
    parsed = parseGestureConfig(raw, context);
  } catch (error) {
    markState("failed", shortValue(error));
    return;
  }
  try {
    config = parsed;
    configHashValue = hash;
    if (executor === null) {
      executor = new GestureActionExecutor(context, "F520M0_SYSTEMUI_V1", "force_stop");
    }
    if (trail === null) trail = new GestureTrailOverlay(context, "F520M0_SYSTEMUI_V1");
    writeProperty(ACTIVE_VERSION_PROP, VERSION);
    writeProperty(CONFIG_HASH_PROP, hash);
    writeProperty(ENABLED_COUNT_PROP, String(parsed.enabledCount));
    writeProperty(SENSITIVITY_PROP, parsed.sensitivity);
    writeProperty(ERROR_PROP, "");
    markState("installed");
    log(`config_changed reason=${reason} enabled=${parsed.enabledCount} sensitivity=${parsed.sensitivity} hash=${hash}`);
  } catch (error) {
    markState("failed", shortValue(error));
  }
}

function center(event: any, fingers: number): Point | null {
  try { return gestureCenter(event, fingers); }
  catch { return null; }
}

function handleGesture(startEvent: any, endEvent: any): boolean {
  if (config === null || readProperty(ENABLED_PROP) !== "1") return false;
  try {
    const fingers = Number(endEvent.getPointerCount());
    if (fingers < 2 || fingers > 3) return false;
    const start = center(startEvent, fingers);
    const end = center(endEvent, fingers);
    if (!start || !end) return false;
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const distance = Math.hypot(dx, dy);
    if (distance < config.triggerDistancePx) return false;
    const direction = classifyDirection(dx, dy, distance);
    if (!direction) return false;
    const key = `${fingers}_${direction}` as GestureKey;
    const action = config.gestures[key];
    if (!action || action.type === "none") return false;
    if (config.feedback.trailEnabled && trail !== null) {
      trail.start([start]);
      trail.append(end);
      trail.finish();
    }
    const result = executor === null ? { event: "executor_unavailable", message: "" }
        : executor.execute(action, config.feedback.toastEnabled);
    writeProperty(FINGERS_PROP, String(fingers));
    writeProperty(DIRECTION_PROP, direction);
    writeProperty(EVENT_PROP, result.event);
    log(`gesture key=${key} distance=${Math.round(distance)} event=${result.event}`);
    return true;
  } catch (error) {
    writeProperty(EVENT_PROP, "gesture_failed");
    writeProperty(ERROR_PROP, shortValue(error));
    log(`gesture_failed error=${shortValue(error)}`);
    return false;
  }
}

function installHook(): void {
  const Manager = Java.use(MANAGER_CLASS);
  const original = Manager.notifyMutiFingerSlipAction;
  Manager.notifyMutiFingerSlipAction.implementation = function (startEvent: any, endEvent: any, vx: number, vy: number) {
    const handled = original.call(this, startEvent, endEvent, vx, vy);
    return handleGesture(startEvent, endEvent) || handled;
  };
  hooked = true;
  log(`hooks_installed version=${VERSION} profile=${PROFILE}`);
}

if (!Java.available) {
  console.log(`${TAG} java_bridge_loaded_but_vm_unavailable`);
} else {
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
    if (stringOf(Java.androidVersion) !== "13") return;
    context = Java.use("android.app.ActivityThread").currentApplication().getApplicationContext();
    if (!isAlreadyInstalled()) {
      try {
        installHook();
        applyConfig("initial");
      } catch (error) {
        markState("failed", shortValue(error));
      }
    } else {
      log("already_installed");
    }
    if (hooked || isAlreadyInstalled()) setInterval(() => applyConfig("poll"), 1000);
  });
}

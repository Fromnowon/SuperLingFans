import Java from "frida-java-bridge";
import {
  DIRECTIONS,
  GestureActionExecutor,
  GestureConfig,
  GestureKey,
  GestureTrailOverlay,
  Point,
  classifyDirection,
  configHash,
  gestureCenter,
  parseGestureConfig,
  shortValue,
  stringOf,
} from "./fullscreen_gesture_runtime.js";

const TAG = "[LINGFANS_FULLSCREEN_GESTURE_EQ100L]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const PROFILE = "EQ100L";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_fullscreen_gesture_config.json";
const CONFIG_CHANGED_ACTION =
  "com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED";
const MIN_POINTER_PROGRESS_RATIO = 0.45;

const STATE_PROP = "debug.lf.fullscreen_gesture_eq100l_state";
const PID_PROP = "debug.lf.fullscreen_gesture_eq100l_pid";
const VERSION_PROP = "debug.lf.fullscreen_gesture_eq100l_version";
const PROFILE_PROP = "debug.lf.fullscreen_gesture_eq100l_profile";
const ACTIVE_VERSION_PROP = "debug.lf.fullscreen_gesture_eq100l_active_version";
const ENABLED_PROP = "debug.lf.fullscreen_gesture_enabled";
const CONFIG_HASH_PROP = "debug.lf.fullscreen_gesture_config_hash";
const ENABLED_COUNT_PROP = "debug.lf.fullscreen_gesture_eq100l_enabled_count";
const SENSITIVITY_PROP = "debug.lf.fullscreen_gesture_eq100l_sensitivity";
const FINGERS_PROP = "debug.lf.fullscreen_gesture_eq100l_fingers";
const DIRECTION_PROP = "debug.lf.fullscreen_gesture_eq100l_direction";
const EVENT_PROP = "debug.lf.fullscreen_gesture_eq100l_event";
const ERROR_PROP = "debug.lf.fullscreen_gesture_eq100l_error";

let systemProperties: any = null;
let motionEventClass: any = null;
let systemContext: any = null;
let listenerRef: any = null;
let windowManagerRef: any = null;
let configReceiverClass: any = null;
let configReceiverRef: any = null;
let executor: GestureActionExecutor | null = null;
let trail: GestureTrailOverlay | null = null;
let armedFingers = 0;
let maxFingers = 0;
let triggered = false;
let origins = new Map<number, Point>();
let centerPoints: Point[] = [];
let config: GestureConfig | null = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function readProperty(name: string): string {
  try {
    return stringOf(systemProperties.get(name, ""));
  } catch {
    return "";
  }
}

function writeProperty(name: string, value: unknown): void {
  try {
    systemProperties.set(name, shortValue(value));
  } catch (error) {
    log(`property_failed name=${name} error=${shortValue(error)}`);
  }
}

function markState(state: string, error = ""): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(ERROR_PROP, error);
}

function markEvent(event: string): void {
  writeProperty(EVENT_PROP, event);
}

function isActive(): boolean {
  return readProperty(ENABLED_PROP) === "1"
    && readProperty(ACTIVE_VERSION_PROP) === VERSION
    && config !== null;
}

function readConfigText(): string {
  const File = Java.use("java.io.File");
  const file = File.$new(CONFIG_PATH);
  if (!file.exists()) throw new Error("config_missing");
  const BufferedReader = Java.use("java.io.BufferedReader");
  const FileReader = Java.use("java.io.FileReader");
  const reader = BufferedReader.$new(FileReader.$new(file));
  const lines: string[] = [];
  try {
    let line = reader.readLine();
    while (line !== null) {
      lines.push(stringOf(line));
      line = reader.readLine();
    }
  } finally {
    reader.close();
  }
  return lines.join("\n").trim();
}

function resetGesture(reason: string, finishTrail = true): void {
  if (armedFingers > 0 || triggered) {
    log(`gesture_reset reason=${reason} fingers=${armedFingers} triggered=${triggered}`);
  }
  if (finishTrail) trail?.finish();
  armedFingers = 0;
  maxFingers = 0;
  triggered = false;
  origins = new Map<number, Point>();
  centerPoints = [];
}

function refreshConfig(reason: string, expectedHash = ""): boolean {
  try {
    const next = parseGestureConfig(readConfigText(), systemContext);
    const actualHash = configHash(next.signature);
    if (expectedHash !== "" && expectedHash !== actualHash) {
      markEvent("config_notification_rejected");
      log(`config_notification_rejected expected=${expectedHash} actual=${actualHash}`);
      return false;
    }
    const trailWasEnabled = config?.feedback.trailEnabled === true;
    if (config === null || config.signature !== next.signature) {
      resetGesture("config_changed", false);
      config = next;
      if (trailWasEnabled && !next.feedback.trailEnabled) trail?.clearImmediate();
      log(`config_changed reason=${reason} enabled=${next.enabledCount}`
        + ` sensitivity=${next.sensitivity} hash=${actualHash}`);
    }
    writeProperty(CONFIG_HASH_PROP, actualHash);
    writeProperty(ENABLED_COUNT_PROP, next.enabledCount);
    writeProperty(SENSITIVITY_PROP, next.sensitivity);
    markState(listenerRef === null ? "waiting" : "installed");
    return true;
  } catch (error) {
    if (config !== null) {
      markEvent("config_notification_rejected");
      markState(listenerRef === null ? "waiting" : "installed",
        `config_rejected:${shortValue(error)}`);
      log(`config_update_rejected reason=${reason} error=${shortValue(error, 160)}`);
      return false;
    }
    config = null;
    resetGesture("config_invalid", false);
    trail?.clearImmediate();
    writeProperty(CONFIG_HASH_PROP, "");
    writeProperty(ENABLED_COUNT_PROP, "0");
    writeProperty(SENSITIVITY_PROP, "");
    markState("unavailable", `config:${shortValue(error)}`);
    return false;
  }
}

function registerConfigReceiver(): void {
  const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
  const IntentFilter = Java.use("android.content.IntentFilter");
  configReceiverClass = Java.registerClass({
    name: `com.lingfans.fullscreengesture.F510CConfigReceiverV4_${Process.id}`,
    superClass: BroadcastReceiver,
    methods: {
      onReceive: {
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_context: any, intent: any): void {
          if (stringOf(intent.getAction()) !== CONFIG_CHANGED_ACTION) return;
          const expectedHash = stringOf(intent.getStringExtra("config_hash")).trim();
          if (!/^[0-9a-f]{8}$/.test(expectedHash)) {
            markEvent("config_notification_rejected");
            return;
          }
          refreshConfig("broadcast", expectedHash);
        },
      },
    },
  });
  configReceiverRef = configReceiverClass.$new();
  systemContext.registerReceiver(configReceiverRef, IntentFilter.$new(CONFIG_CHANGED_ACTION));
}

function hasEnabledDirection(fingers: number): boolean {
  return config !== null && DIRECTIONS.some((direction) =>
    config?.gestures[`${fingers}_${direction}` as GestureKey].type !== "none");
}

function captureOrigins(event: any, fingers: number): void {
  const next = new Map<number, Point>();
  for (let index = 0; index < fingers; index += 1) {
    next.set(Number(event.getPointerId(index)), {
      x: Number(event.getX(index)), y: Number(event.getY(index)),
    });
  }
  origins = next;
  armedFingers = fingers;
  triggered = false;
  const center = gestureCenter(event, fingers);
  centerPoints = center === null ? [] : [center];
  writeProperty(FINGERS_PROP, fingers);
  writeProperty(DIRECTION_PROP, "");
  markEvent(`${fingers}_armed`);
}

function displacement(event: any): Point | null {
  let totalDx = 0;
  let totalDy = 0;
  for (let index = 0; index < armedFingers; index += 1) {
    const origin = origins.get(Number(event.getPointerId(index)));
    if (!origin) return null;
    totalDx += Number(event.getX(index)) - origin.x;
    totalDy += Number(event.getY(index)) - origin.y;
  }
  return { x: totalDx / armedFingers, y: totalDy / armedFingers };
}

function pointerMovementIsCoherent(event: any, direction: string): boolean {
  if (config === null) return false;
  const minimum = config.triggerDistancePx * MIN_POINTER_PROGRESS_RATIO;
  for (let index = 0; index < armedFingers; index += 1) {
    const origin = origins.get(Number(event.getPointerId(index)));
    if (!origin) return false;
    const dx = Number(event.getX(index)) - origin.x;
    const dy = Number(event.getY(index)) - origin.y;
    if (direction === "left" && !(dx <= -minimum && Math.abs(dx) > Math.abs(dy))) return false;
    if (direction === "right" && !(dx >= minimum && Math.abs(dx) > Math.abs(dy))) return false;
    if (direction === "up" && !(dy <= -minimum && Math.abs(dy) > Math.abs(dx))) return false;
    if (direction === "down" && !(dy >= minimum && Math.abs(dy) > Math.abs(dx))) return false;
  }
  return true;
}

function handleMotionEvent(event: any, displayId: number): void {
  if (displayId !== 0 || !isActive()) {
    if (armedFingers > 0) resetGesture("inactive_or_other_display");
    return;
  }
  const action = Number(event.getActionMasked());
  const pointerCount = Number(event.getPointerCount());
  if (action === motionEventClass.ACTION_DOWN.value) {
    resetGesture("new_down");
    maxFingers = 1;
    return;
  }
  if (action === motionEventClass.ACTION_POINTER_DOWN.value) {
    maxFingers = Math.max(maxFingers, pointerCount);
    if (pointerCount >= 2 && pointerCount <= 5 && hasEnabledDirection(pointerCount)) {
      captureOrigins(event, pointerCount);
    } else if (pointerCount >= 2) {
      resetGesture(pointerCount > 5 ? "too_many_fingers" : "finger_count_disabled");
      maxFingers = pointerCount;
    }
    return;
  }
  if (action === motionEventClass.ACTION_MOVE.value && armedFingers >= 2) {
    if (pointerCount !== armedFingers || maxFingers > 5) {
      resetGesture("pointer_structure_changed");
      return;
    }
    const center = gestureCenter(event, armedFingers);
    if (center !== null) {
      if (centerPoints.length >= 128) centerPoints.splice(1, 1);
      centerPoints.push(center);
      if (triggered) trail?.append(center);
    }
    if (triggered || config === null) return;
    const movement = displacement(event);
    if (movement === null) {
      resetGesture("pointer_identity_changed");
      return;
    }
    const direction = classifyDirection(movement.x, movement.y, config.triggerDistancePx);
    if (direction === null || !pointerMovementIsCoherent(event, direction)) return;
    const key = `${armedFingers}_${direction}` as GestureKey;
    const gestureAction = config.gestures[key];
    if (gestureAction.type === "none") return;
    triggered = true;
    writeProperty(DIRECTION_PROP, direction);
    if (config.feedback.trailEnabled) trail?.start(centerPoints);
    const result = executor?.execute(gestureAction, config.feedback.toastEnabled);
    markEvent(`${key}_${result?.event || "submitted"}`);
    markState("installed");
    return;
  }
  if (action === motionEventClass.ACTION_POINTER_UP.value
      || action === motionEventClass.ACTION_UP.value
      || action === motionEventClass.ACTION_CANCEL.value) {
    resetGesture(action === motionEventClass.ACTION_CANCEL.value ? "cancel" : "up");
  }
}

Java.perform(() => {
  systemProperties = Java.use("android.os.SystemProperties");
  motionEventClass = Java.use("android.view.MotionEvent");
  writeProperty(ACTIVE_VERSION_PROP, VERSION);
  markState("starting");
  log(`java_available android=${Java.androidVersion} pid=${Process.id} version=${VERSION}`);
  try {
    const PointerListener = Java.use("android.view.WindowManagerPolicyConstants$PointerEventListener");
    const Listener = Java.registerClass({
      name: `com.lingfans.fullscreengesture.F510CPointerListenerV4_${Process.id}`,
      implements: [PointerListener],
      methods: {
        onPointerEvent: [
          { returnType: "void", argumentTypes: ["android.view.MotionEvent"],
            implementation(event: any) { handleMotionEvent(event, 0); } },
          { returnType: "void", argumentTypes: ["android.view.MotionEvent", "int"],
            implementation(event: any, displayId: number) {
              handleMotionEvent(event, Number(displayId));
            } },
        ],
      },
    });
    listenerRef = Listener.$new();
    let installed = false;
    Java.choose("com.android.server.wm.WindowManagerService", {
      onMatch(instance: any) {
        if (installed) return;
        installed = true;
        windowManagerRef = instance;
        const field = instance.getClass().getDeclaredField("mContext");
        field.setAccessible(true);
        systemContext = Java.cast(field.get(instance), Java.use("android.content.Context"));
        executor = new GestureActionExecutor(systemContext, "F510CV4", "force_stop");
        trail = new GestureTrailOverlay(systemContext, "F510CV4");
        registerConfigReceiver();
        instance.registerPointerEventListener(listenerRef);
        refreshConfig("listener_registered");
        log(`hooks_installed version=${VERSION} profile=${PROFILE}`);
      },
      onComplete() {
        if (!installed) throw new Error("window_manager_instance_missing");
      },
    });
  } catch (error) {
    markState("failed", `install:${shortValue(error)}`);
    log(`listener_register_failed error=${shortValue(error, 180)}`);
  }
});

void windowManagerRef;
void configReceiverClass;
void configReceiverRef;

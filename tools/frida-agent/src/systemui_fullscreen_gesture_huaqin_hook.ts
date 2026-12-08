import Java from "frida-java-bridge";
import {
  DIRECTIONS,
  Direction,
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
import { HuaqinForegroundActionClient } from
  "./fullscreen_gesture_huaqin_action_client.js";

const TAG = "[LINGFANS_FULLSCREEN_GESTURE_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const PROFILE = "HUAQIN";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_fullscreen_gesture_config.json";
const CONFIG_CHANGED_ACTION =
  "com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED";
const RECEIVER_CLASS = "com.sgmw.gesture.SystemUIFingerInputEventReceiver";
const GESTURE_MANAGER_CLASS = "com.sgmw.gesture.AiwaysGestureManager";
const WINDOW_CONTROLLER_CLASS = "com.sgmw.components.WindowController";
const MIN_POINTER_PROGRESS_RATIO = 0.45;
const CLAIM_DISTANCE_DP = 24;

const STATE_PROP = "debug.lf.fullscreen_gesture_state";
const PID_PROP = "debug.lf.fullscreen_gesture_pid";
const VERSION_PROP = "debug.lf.fullscreen_gesture_version";
const PROFILE_PROP = "debug.lf.fullscreen_gesture_profile";
const ENABLED_PROP = "debug.lf.fullscreen_gesture_enabled";
const CONFIG_HASH_PROP = "debug.lf.fullscreen_gesture_config_hash";
const ENABLED_COUNT_PROP = "debug.lf.fullscreen_gesture_enabled_count";
const SENSITIVITY_PROP = "debug.lf.fullscreen_gesture_sensitivity";
const FINGERS_PROP = "debug.lf.fullscreen_gesture_fingers";
const DIRECTION_PROP = "debug.lf.fullscreen_gesture_direction";
const EVENT_PROP = "debug.lf.fullscreen_gesture_event";
const ERROR_PROP = "debug.lf.fullscreen_gesture_error";

let systemProperties: any = null;
let motionEventClass: any = null;
let appContext: any = null;
let inputMonitor: any = null;
let gestureManager: any = null;
let configReceiverClass: any = null;
let configReceiverRef: any = null;
let executor: GestureActionExecutor | null = null;
let actionClient: HuaqinForegroundActionClient | null = null;
let trail: GestureTrailOverlay | null = null;
let config: GestureConfig | null = null;
let claimDistancePx = 24;
let armedFingers = 0;
let maxFingers = 0;
let claimed = false;
let claimedDirection: Direction | null = null;
let triggered = false;
let origins = new Map<number, Point>();
let centerPoints: Point[] = [];
let executingGestureKey = "";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function readProperty(name: string): string {
  try { return stringOf(systemProperties.get(name, "")); } catch { return ""; }
}

function writeProperty(name: string, value: unknown): void {
  try { systemProperties.set(name, shortValue(value)); }
  catch (error) { log(`property_write_failed name=${name} error=${shortValue(error)}`); }
}

function markState(state: string, error = ""): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(ERROR_PROP, error);
}

function markEvent(event: string): void { writeProperty(EVENT_PROP, event); }

function isActive(): boolean {
  return readProperty(ENABLED_PROP) === "1" && config !== null
    && inputMonitor !== null && gestureManager !== null;
}

function applicationContext(): any {
  if (appContext !== null) return appContext;
  const application = Java.use("android.app.ActivityThread").currentApplication();
  if (application !== null) appContext = Java.retain(application.getApplicationContext());
  return appContext;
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
    while (line !== null) { lines.push(stringOf(line)); line = reader.readLine(); }
  } finally { reader.close(); }
  return lines.join("\n").trim();
}

function resetGesture(reason: string, finishTrail = true): void {
  if (armedFingers > 0 || claimed || triggered) {
    log(`gesture_reset reason=${reason} fingers=${armedFingers}`
      + ` claimed=${claimed} triggered=${triggered}`);
  }
  if (finishTrail) trail?.finish();
  armedFingers = 0;
  maxFingers = 0;
  claimed = false;
  claimedDirection = null;
  triggered = false;
  origins = new Map<number, Point>();
  centerPoints = [];
}

function refreshConfig(reason: string, expectedHash = ""): boolean {
  try {
    const context = applicationContext();
    if (context === null) throw new Error("application_context_missing");
    const next = parseGestureConfig(readConfigText(), context);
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
    markState(inputMonitor !== null && gestureManager !== null ? "installed" : "waiting");
    return true;
  } catch (error) {
    if (config !== null) {
      markEvent("config_notification_rejected");
      markState(inputMonitor !== null && gestureManager !== null ? "installed" : "waiting",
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

function registerConfigReceiver(context: any): void {
  const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
  const IntentFilter = Java.use("android.content.IntentFilter");
  configReceiverClass = Java.registerClass({
    name: `com.lingfans.fullscreengesture.HuaqinConfigReceiverV4_${Process.id}`,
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
  context.registerReceiver.overload(
    "android.content.BroadcastReceiver", "android.content.IntentFilter", "int",
  ).call(context, configReceiverRef, IntentFilter.$new(CONFIG_CHANGED_ACTION), 2);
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
  claimed = false;
  claimedDirection = null;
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

function pointerMovementIsCoherent(event: any, direction: Direction, distance: number): boolean {
  const minimum = distance * MIN_POINTER_PROGRESS_RATIO;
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

function claimGesture(event: any, direction: Direction): void {
  inputMonitor.pilferPointers();
  const cancel = motionEventClass.obtain(event);
  try {
    cancel.setAction(motionEventClass.ACTION_CANCEL.value);
    gestureManager.onTouchEvent(cancel);
  } finally { cancel.recycle(); }
  claimed = true;
  claimedDirection = direction;
  writeProperty(DIRECTION_PROP, direction);
  markEvent(`${armedFingers}_${direction}_claimed`);
}

function handleGesture(event: any): boolean {
  if (Number(event.getDisplayId()) !== 0 || !isActive()) {
    if (armedFingers > 0 || claimed) resetGesture("inactive_or_other_display");
    return false;
  }
  const action = Number(event.getActionMasked());
  const pointerCount = Number(event.getPointerCount());
  if (action === motionEventClass.ACTION_DOWN.value) {
    resetGesture("new_down");
    maxFingers = 1;
    return false;
  }
  if (action === motionEventClass.ACTION_POINTER_DOWN.value) {
    maxFingers = Math.max(maxFingers, pointerCount);
    if (pointerCount >= 2 && pointerCount <= 5 && hasEnabledDirection(pointerCount)) {
      captureOrigins(event, pointerCount);
    } else if (pointerCount >= 2) {
      resetGesture(pointerCount > 5 ? "too_many_fingers" : "finger_count_disabled");
      maxFingers = pointerCount;
    }
    return false;
  }
  if (action === motionEventClass.ACTION_MOVE.value && armedFingers >= 2) {
    if (pointerCount !== armedFingers || maxFingers > 5) {
      const consumed = claimed;
      resetGesture("pointer_structure_changed");
      return consumed;
    }
    const center = gestureCenter(event, armedFingers);
    if (center !== null) {
      if (centerPoints.length >= 128) centerPoints.splice(1, 1);
      centerPoints.push(center);
      if (triggered) trail?.append(center);
    }
    const movement = displacement(event);
    if (movement === null) {
      const consumed = claimed;
      resetGesture("pointer_identity_changed");
      return consumed;
    }
    if (!claimed) {
      const direction = classifyDirection(movement.x, movement.y, claimDistancePx);
      if (direction !== null && pointerMovementIsCoherent(event, direction, claimDistancePx)) {
        const key = `${armedFingers}_${direction}` as GestureKey;
        if (config?.gestures[key].type !== "none") claimGesture(event, direction);
      }
    }
    if (claimed && !triggered && claimedDirection !== null && config !== null) {
      const direction = classifyDirection(movement.x, movement.y, config.triggerDistancePx);
      if (direction === claimedDirection
          && pointerMovementIsCoherent(event, direction, config.triggerDistancePx)) {
        const key = `${armedFingers}_${direction}` as GestureKey;
        triggered = true;
        if (config.feedback.trailEnabled) trail?.start(centerPoints);
        executingGestureKey = key;
        const result = executor?.execute(config.gestures[key], config.feedback.toastEnabled);
        executingGestureKey = "";
        markEvent(`${key}_${result?.event || "submitted"}`);
        markState("installed");
      }
    }
    return claimed;
  }
  if (action === motionEventClass.ACTION_POINTER_UP.value
      || action === motionEventClass.ACTION_UP.value
      || action === motionEventClass.ACTION_CANCEL.value) {
    const consumed = claimed;
    resetGesture(action === motionEventClass.ACTION_CANCEL.value ? "cancel" : "up");
    return consumed;
  }
  return claimed;
}

function captureRuntimeObjects(): void {
  Java.choose(WINDOW_CONTROLLER_CLASS, {
    onMatch(instance: any): void {
      if (inputMonitor === null && instance.mInputMonitor.value !== null) {
        inputMonitor = Java.retain(instance.mInputMonitor.value);
      }
    },
    onComplete(): void { if (inputMonitor === null) markState("waiting", "input_monitor_missing"); },
  });
  Java.choose(GESTURE_MANAGER_CLASS, {
    onMatch(instance: any): void {
      if (gestureManager === null) gestureManager = Java.retain(instance);
    },
    onComplete(): void { if (gestureManager === null) markState("waiting", "gesture_manager_missing"); },
  });
}

function installReceiverHook(): void {
  const InputEvent = Java.use("android.view.InputEvent");
  const Receiver = Java.use(RECEIVER_CLASS);
  const onInputEvent = Receiver.onInputEvent.overload("android.view.InputEvent");
  onInputEvent.implementation = function (inputEvent: any): void {
    let consumed = false;
    try {
      if (stringOf(inputEvent.getClass().getName()) === "android.view.MotionEvent") {
        consumed = handleGesture(Java.cast(inputEvent, motionEventClass));
      }
    } catch (error) {
      markState("unavailable", `gesture:${shortValue(error)}`);
      resetGesture("error");
    }
    if (consumed) {
      this.finishInputEvent(Java.cast(inputEvent, InputEvent), true);
    } else {
      onInputEvent.call(this, inputEvent);
    }
  };
}

function main(): void {
  log(`loaded version=${VERSION} pid=${Process.id} arch=${Process.arch}`);
  if (!Java.available) { log("java_bridge_loaded_but_vm_unavailable"); return; }
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    try {
      systemProperties = Java.use("android.os.SystemProperties");
      motionEventClass = Java.use("android.view.MotionEvent");
      const context = applicationContext();
      if (context === null) throw new Error("application_context_missing");
      claimDistancePx = Math.round(CLAIM_DISTANCE_DP
        * Number(context.getResources().getDisplayMetrics().density.value));
      actionClient = new HuaqinForegroundActionClient(context,
        (result, toastEnabled, gestureKey) => {
          executor?.completeDelegatedAction(result, toastEnabled);
          markEvent(`${gestureKey}_${result.event}`);
          markState("installed");
        });
      executor = new GestureActionExecutor(context, "HUAQINV4", "delegate",
        (restart, toastEnabled) => {
          if (actionClient === null || executingGestureKey === "") {
            throw new Error("foreground_action_client_unavailable");
          }
          return actionClient.submit(restart, toastEnabled, executingGestureKey);
        });
      trail = new GestureTrailOverlay(context, "HUAQINV4");
      registerConfigReceiver(context);
      installReceiverHook();
      captureRuntimeObjects();
      refreshConfig("initial");
      log(`hooks_installed version=${VERSION} profile=${PROFILE}`);
    } catch (error) {
      markState("unavailable", `install:${shortValue(error)}`);
      log(`install_failed error=${shortValue(error, 180)}`);
    }
  });
}

setImmediate(main);

void configReceiverClass;
void configReceiverRef;
void actionClient;

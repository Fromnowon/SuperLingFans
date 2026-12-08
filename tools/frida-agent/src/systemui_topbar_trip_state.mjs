import Java from "frida-java-bridge";
import {
  advanceChargingEnergySegment,
  calculateCurrentTripMetrics,
  isTripDateBoundary,
  normalizeTripWakeupActions,
} from "./systemui_topbar_trip_metrics.mjs";

/**
 * 顶栏本次行程共享状态机。
 *
 * 新行程判定采用广播监听 + 轮询兜底机制：
 * - SCREEN_ON / USER_PRESENT（F510S 额外接受 ACTION_BOOT_HU）作为唤醒事件；
 * - 同一轮唤醒 10 秒内去重；
 * - 距上次真实唤醒 >= 5 分钟或 elapsedRealtime 回退（重启）视为真实唤醒，清空行程基线；
 * - 每秒 poll 用 elapsed-uptime 差值兜底检测深睡（SystemUI 进程被冻结时）；
 * - 日期键变化时立即清空里程与可用电量基线，禁止跨日期累计；
 * - 明确检测到充电时只重置能耗段，完整本次行程里程继续累计。
 *
 * 状态持久化在 SystemUI 自身 SharedPreferences（lingfans_topbar_trip），
 * 关键切换使用 commit() 保证进程可能被杀前落盘。
 */

export const TRIP_METRIC_TOKEN = "metric_trip_distance";
export const NEW_TRIP_GAP_MS = 5 * 60 * 1000;

const WAKEUP_DUPLICATE_WINDOW_MS = 10 * 1000;
const MAX_REASONABLE_ODOMETER_JUMP_KM = 500;
const MIN_VALID_ODOMETER_KM = 0.1;
const PREF_NAME = "lingfans_topbar_trip";
const STATE_VERSION = 3;

const KEY_VERSION = "state_version";
const KEY_TRIP_VALID = "trip_valid";
const KEY_TRIP_START_ODOMETER = "trip_start_odometer";
const KEY_TRIP_START_ENERGY = "trip_start_energy";
const KEY_ENERGY_START_ODOMETER = "energy_start_odometer";
const KEY_CHARGING = "charging";
const KEY_TRIP_DATE_KEY = "trip_date_key";
const KEY_TRIP_START_WALL_MS = "trip_start_wall_ms";
const KEY_LAST_WAKE_ELAPSED = "last_wake_elapsed";

let cachedAppContext = null;
let cachedPreferences = null;
let lastSeenElapsed = 0;
let lastSeenUptime = 0;
let lastWakeupBroadcastElapsed = 0;

function log(message) {
  console.log(`[LINGFANS_TOPBAR_TRIP] ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansTopbarTrip", message);
  } catch {
    // logcat 不可用时只保留 console 输出。
  }
}

function safeString(value) {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch {
    return "";
  }
}

function appContext() {
  if (cachedAppContext === null) {
    cachedAppContext = Java.use("android.app.ActivityThread").currentApplication();
  }
  if (cachedAppContext === null) {
    throw new Error("app_context_missing");
  }
  return cachedAppContext;
}

function preferences() {
  if (cachedPreferences === null) {
    const String = Java.use("java.lang.String");
    cachedPreferences = appContext().getSharedPreferences.overload(
      "java.lang.String", "int").call(
      appContext(), String.$new(PREF_NAME), 0);
  }
  return cachedPreferences;
}

function elapsedRealtime() {
  return Number(Java.use("android.os.SystemClock").elapsedRealtime());
}

function uptimeMillis() {
  return Number(Java.use("android.os.SystemClock").uptimeMillis());
}

function wallClockMs() {
  return Number(Java.use("java.lang.System").currentTimeMillis());
}

function currentDateKey() {
  const Calendar = Java.use("java.util.Calendar");
  const calendar = Calendar.getInstance();
  return `${Number(calendar.get(Calendar.YEAR.value))}`
    + `-${Number(calendar.get(Calendar.DAY_OF_YEAR.value))}`;
}

function isValidOdometer(odometer) {
  return Number.isFinite(odometer) && odometer >= MIN_VALID_ODOMETER_KM;
}

function isValidEnergy(energy) {
  return Number.isFinite(energy) && energy >= 0;
}

function emptyState() {
  return {
    tripValid: false,
    tripStartOdometer: Number.NaN,
    tripStartEnergy: Number.NaN,
    energyStartOdometer: Number.NaN,
    charging: false,
    tripDateKey: "",
    tripStartWallMs: 0,
    lastWakeElapsed: 0,
  };
}

function commitState(state) {
  try {
    const editor = preferences().edit();
    editor.putInt(KEY_VERSION, STATE_VERSION);
    editor.putBoolean(KEY_TRIP_VALID, state.tripValid);
    if (Number.isFinite(state.tripStartOdometer)) {
      editor.putFloat(KEY_TRIP_START_ODOMETER, state.tripStartOdometer);
    } else {
      editor.remove(KEY_TRIP_START_ODOMETER);
    }
    if (Number.isFinite(state.tripStartEnergy)) {
      editor.putFloat(KEY_TRIP_START_ENERGY, state.tripStartEnergy);
    } else {
      editor.remove(KEY_TRIP_START_ENERGY);
    }
    if (Number.isFinite(state.energyStartOdometer)) {
      editor.putFloat(KEY_ENERGY_START_ODOMETER, state.energyStartOdometer);
    } else {
      editor.remove(KEY_ENERGY_START_ODOMETER);
    }
    editor.putBoolean(KEY_CHARGING, state.charging === true);
    editor.putString(KEY_TRIP_DATE_KEY, state.tripDateKey);
    editor.putLong(KEY_TRIP_START_WALL_MS, state.tripStartWallMs);
    editor.putLong(KEY_LAST_WAKE_ELAPSED, state.lastWakeElapsed);
    editor.commit();
  } catch (error) {
    log(`commit_failed error=${safeString(error)}`);
  }
}

export function loadTripState() {
  try {
    const prefs = preferences();
    const version = Number(prefs.getInt(KEY_VERSION, 0));
    if (version !== 2 && version !== STATE_VERSION) {
      const state = emptyState();
      state.lastWakeElapsed = 0;
      commitState(state);
      return state;
    }
    const state = emptyState();
    state.tripValid = prefs.getBoolean(KEY_TRIP_VALID, false);
    state.tripStartOdometer = Number(prefs.getFloat(KEY_TRIP_START_ODOMETER, Number.NaN));
    state.tripStartEnergy = Number(prefs.getFloat(KEY_TRIP_START_ENERGY, Number.NaN));
    state.energyStartOdometer = version === STATE_VERSION
      ? Number(prefs.getFloat(KEY_ENERGY_START_ODOMETER, Number.NaN))
      : state.tripStartOdometer;
    state.charging = version === STATE_VERSION
      && prefs.getBoolean(KEY_CHARGING, false);
    state.tripDateKey = safeString(prefs.getString(KEY_TRIP_DATE_KEY, ""));
    state.tripStartWallMs = Number(prefs.getLong(KEY_TRIP_START_WALL_MS, 0));
    state.lastWakeElapsed = Number(prefs.getLong(KEY_LAST_WAKE_ELAPSED, 0));
    if (version === 2) {
      commitState(state);
      log(`state_migrated from=2 to=${STATE_VERSION}`);
    }
    return state;
  } catch (error) {
    log(`load_failed error=${safeString(error)}`);
    return emptyState();
  }
}

function beginPendingTrip(state, nowElapsed) {
  state.tripValid = false;
  state.tripStartOdometer = Number.NaN;
  state.tripStartEnergy = Number.NaN;
  state.energyStartOdometer = Number.NaN;
  state.charging = false;
  state.tripDateKey = "";
  state.tripStartWallMs = 0;
  state.lastWakeElapsed = nowElapsed;
  lastSeenElapsed = nowElapsed;
  lastSeenUptime = uptimeMillis();
  commitState(state);
  log(`trip_rotation pending=true elapsed=${nowElapsed}`);
}

function startNewTrip(state, odometer, energy, nowElapsed, nowWallMs) {
  state.tripValid = true;
  state.tripStartOdometer = odometer;
  state.tripStartEnergy = isValidEnergy(energy) ? energy : Number.NaN;
  state.energyStartOdometer = odometer;
  state.charging = false;
  state.tripDateKey = currentDateKey();
  state.tripStartWallMs = nowWallMs;
  state.lastWakeElapsed = nowElapsed;
  lastSeenElapsed = nowElapsed;
  lastSeenUptime = uptimeMillis();
  commitState(state);
  log(`trip_started odometer=${odometer.toFixed(1)}`
    + ` energy=${isValidEnergy(energy) ? energy.toFixed(1) : "na"}`
    + ` date=${state.tripDateKey} elapsed=${nowElapsed}`);
}

function rotateOrTouch(state, odometer, energy, nowElapsed, nowUptime, nowWallMs) {
  const realWake = state.lastWakeElapsed <= 0
    || nowElapsed < state.lastWakeElapsed
    || nowElapsed - state.lastWakeElapsed >= NEW_TRIP_GAP_MS;
  if (realWake) {
    beginPendingTrip(state, nowElapsed);
  } else if (state.lastWakeElapsed !== nowElapsed) {
    state.lastWakeElapsed = nowElapsed;
    commitState(state);
  }
  if (!state.tripValid) {
    if (!isValidOdometer(odometer)) return false;
    startNewTrip(state, odometer, energy, nowElapsed, nowWallMs);
    return true;
  }
  if (!isValidOdometer(odometer)) return false;
  const delta = odometer - state.tripStartOdometer;
  if (delta < 0 || delta > MAX_REASONABLE_ODOMETER_JUMP_KM) {
    log(`odometer_jump_rejected delta=${delta.toFixed(1)}`
      + ` start=${state.tripStartOdometer.toFixed(1)} now=${odometer.toFixed(1)}`);
    startNewTrip(state, odometer, energy, nowElapsed, nowWallMs);
    return true;
  }
  return false;
}

/**
 * 脚本加载时调用：消费重启/深睡后的真实唤醒，并初始化进程内双时钟。
 */
export function tripStateInit(state) {
  const nowElapsed = elapsedRealtime();
  const nowUptime = uptimeMillis();
  const realWake = state.lastWakeElapsed <= 0
    || nowElapsed < state.lastWakeElapsed
    || nowElapsed - state.lastWakeElapsed >= NEW_TRIP_GAP_MS;
  const dateChanged = state.tripValid
    && isTripDateBoundary(state.tripDateKey, currentDateKey());
  if (realWake || dateChanged) {
    if (dateChanged) log(`date_boundary previous=${state.tripDateKey}`);
    beginPendingTrip(state, nowElapsed);
  }
  lastSeenElapsed = nowElapsed;
  lastSeenUptime = nowUptime;
}

/**
 * 每秒 poll 调用：检测深睡、建立/校验行程基线，返回本次是否刚切新行程。
 */
export function tripTick(state, odometer, availableEnergy = Number.NaN) {
  const nowElapsed = elapsedRealtime();
  const nowUptime = uptimeMillis();
  const sleepGap = (nowElapsed - lastSeenElapsed) - (nowUptime - lastSeenUptime);
  lastSeenElapsed = nowElapsed;
  lastSeenUptime = nowUptime;
  if (sleepGap >= NEW_TRIP_GAP_MS) {
    log(`deep_sleep_detected sleepGapMs=${Math.round(sleepGap)}`);
    beginPendingTrip(state, nowElapsed);
  }
  const dateKey = currentDateKey();
  if (state.tripValid && isTripDateBoundary(state.tripDateKey, dateKey)) {
    log(`date_boundary previous=${state.tripDateKey} current=${dateKey}`);
    beginPendingTrip(state, nowElapsed);
  }
  if (!state.tripValid) {
    if (!isValidOdometer(odometer)) {
      log(`odometer_invalid value=${Number.isFinite(odometer) ? odometer : "na"}`);
      return false;
    }
    startNewTrip(state, odometer, availableEnergy, nowElapsed, wallClockMs());
    return true;
  }
  if (!isValidOdometer(odometer)) {
    log(`odometer_invalid value=${Number.isFinite(odometer) ? odometer : "na"}`);
    return false;
  }
  const delta = odometer - state.tripStartOdometer;
  if (delta < 0 || delta > MAX_REASONABLE_ODOMETER_JUMP_KM) {
    log(`odometer_jump_rejected delta=${delta.toFixed(1)}`
      + ` start=${state.tripStartOdometer.toFixed(1)} now=${odometer.toFixed(1)}`);
    startNewTrip(state, odometer, availableEnergy, nowElapsed, wallClockMs());
    return true;
  }
  if (!isValidEnergy(state.tripStartEnergy) && isValidEnergy(availableEnergy)) {
    state.tripStartEnergy = availableEnergy;
    state.energyStartOdometer = odometer;
    commitState(state);
    log(`trip_energy_started odometer=${odometer.toFixed(1)}`
      + ` energy=${availableEnergy.toFixed(1)}`);
  }
  return false;
}

/**
 * 明确充电信号的边界处理。充电只切换能耗段，整次行程里程基线保持不变。
 */
export function tripChargingTick(
  state,
  odometer,
  availableEnergy,
  charging,
) {
  if (!state.tripValid) return "none";
  const transition = advanceChargingEnergySegment(
    state.charging,
    state.energyStartOdometer,
    state.tripStartEnergy,
    odometer,
    availableEnergy,
    charging,
  );
  state.charging = transition.charging;
  state.energyStartOdometer = transition.energyStartOdometer;
  state.tripStartEnergy = transition.tripStartEnergy;
  if (transition.persist) commitState(state);
  if (transition.event === "started" || transition.event === "ended") {
    log(`charging_${transition.event}`
      + ` odometer=${isValidOdometer(odometer) ? odometer.toFixed(1) : "na"}`
      + ` energy=${isValidEnergy(availableEnergy) ? availableEnergy.toFixed(1) : "na"}`);
  }
  return transition.event;
}

/**
 * 唤醒广播处理：10 秒去重；真实唤醒清空基线，临时关屏只更新唤醒标记。
 */
export function handleTripWakeup(state) {
  const nowElapsed = elapsedRealtime();
  if (lastWakeupBroadcastElapsed > 0
      && nowElapsed - lastWakeupBroadcastElapsed < WAKEUP_DUPLICATE_WINDOW_MS) {
    return;
  }
  lastWakeupBroadcastElapsed = nowElapsed;
  rotateOrTouch(state, Number.NaN, Number.NaN,
    nowElapsed, uptimeMillis(), wallClockMs());
}

/**
 * 注册唤醒广播接收器；F510S 可额外传 BOOT_HU 动作（MTK 深睡唤醒广播）。
 */
export function registerTripWakeupReceiver(state, extraActions) {
  try {
    const context = appContext();
    const IntentFilter = Java.use("android.content.IntentFilter");
    const Receiver = Java.registerClass({
      name: `com.lingfans.systemui.TopbarTripWakeReceiver_${Process.id}_${Date.now()}`,
      superClass: Java.use("android.content.BroadcastReceiver"),
      methods: {
        onReceive: {
          returnType: "void",
          argumentTypes: ["android.content.Context", "android.content.Intent"],
          implementation(_context, intent) {
            const action = intent === null ? "" : safeString(intent.getAction());
            log(`wakeup_broadcast action=${action || "unknown"}`);
            handleTripWakeup(state);
          },
        },
      },
    });
    const receiver = Receiver.$new();
    const filter = IntentFilter.$new();
    const actions = normalizeTripWakeupActions(extraActions);
    for (const action of actions) filter.addAction(action);
    const sdkInt = Number(Java.use("android.os.Build$VERSION").SDK_INT.value);
    if (sdkInt >= 33) {
      context.registerReceiver.overload(
        "android.content.BroadcastReceiver", "android.content.IntentFilter", "int",
      ).call(context, receiver, filter, 2);
    } else {
      context.registerReceiver.overload(
        "android.content.BroadcastReceiver", "android.content.IntentFilter",
      ).call(context, receiver, filter);
    }
    globalThis.__lingfansTopbarTripWakeReceiver = receiver;
    log(`wakeup_broadcast_receiver_registered actions=${actions.join("|")}`);
  } catch (error) {
    log(`wakeup_broadcast_receiver_register_failed error=${safeString(error)}`);
  }

  try {
    const appContextInstance = appContext();
    const String = Java.use("java.lang.String");
    const DisplayManager = Java.use("android.hardware.display.DisplayManager");
    const Display = Java.use("android.view.Display");
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const Listener = Java.registerClass({
      name: `com.lingfans.systemui.TopbarTripDisplayListener_${Process.id}_${Date.now()}`,
      implements: [Java.use("android.hardware.display.DisplayManager$DisplayListener")],
      methods: {
        onDisplayAdded: {
          returnType: "void",
          argumentTypes: ["int"],
          implementation() { },
        },
        onDisplayRemoved: {
          returnType: "void",
          argumentTypes: ["int"],
          implementation() { },
        },
        onDisplayChanged: {
          returnType: "void",
          argumentTypes: ["int"],
          implementation(displayId) {
            try {
              const manager = Java.cast(
                appContextInstance.getSystemService(String.$new("display")),
                DisplayManager);
              const display = manager.getDisplay(Number(displayId));
              if (display === null) return;
              if (Number(display.getState()) === Display.STATE_ON.value) {
                handleTripWakeup(state);
              }
            } catch (error) {
              log(`display_listener_error error=${safeString(error)}`);
            }
          },
        },
      },
    });
    const listener = Java.retain(Listener.$new());
    const manager = Java.cast(
      appContextInstance.getSystemService(String.$new("display")),
      DisplayManager);
    manager.registerDisplayListener(listener, Handler.$new(Looper.getMainLooper()));
    log(`wake_listener_registered`);
  } catch (error) {
    log(`wake_listener_register_failed error=${safeString(error)}`);
  }
}

/**
 * 当前行程距离（km）；无有效基线或里程表无效时返回 NaN。
 */
export function tripDistanceKm(state, odometer) {
  if (!state.tripValid || !isValidOdometer(odometer)) return Number.NaN;
  const delta = odometer - state.tripStartOdometer;
  if (!Number.isFinite(delta) || delta < 0 || delta > MAX_REASONABLE_ODOMETER_JUMP_KM) {
    return Number.NaN;
  }
  return delta;
}

export function tripStateSummary(state) {
  return `v=${state.tripValid ? 1 : 0}`
    + `,t=${Number.isFinite(state.tripStartOdometer)
      ? state.tripStartOdometer.toFixed(1) : "na"}`
    + `,eo=${Number.isFinite(state.energyStartOdometer)
      ? state.energyStartOdometer.toFixed(1) : "na"}`
    + `,e=${Number.isFinite(state.tripStartEnergy)
      ? state.tripStartEnergy.toFixed(1) : "na"}`
    + `,c=${state.charging ? 1 : 0}`
    + `,d=${state.tripDateKey || "na"}`
    + `,w=${state.lastWakeElapsed}`;
}

export function currentTripMetrics(state, realOdometer, availableEnergy) {
  tripTick(state, realOdometer, availableEnergy);
  const distance = tripDistanceKm(state, realOdometer);
  const energySegmentDistance = isValidOdometer(realOdometer)
      && isValidOdometer(state.energyStartOdometer)
    ? realOdometer - state.energyStartOdometer
    : Number.NaN;
  return calculateCurrentTripMetrics(
    distance, state.tripStartEnergy, availableEnergy, energySegmentDistance);
}

export function tripMetricValue(state, realOdometer, availableEnergy = Number.NaN) {
  const metrics = currentTripMetrics(state, realOdometer, availableEnergy);
  if (!Number.isFinite(metrics.distanceKm)) throw new Error("trip_distance_unavailable");
  return metrics.distanceKm.toFixed(1);
}

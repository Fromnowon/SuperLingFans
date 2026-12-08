import Java from "frida-java-bridge";

import { StabilityCore, WheelState } from "./location_stability_core.mjs";
import { frameTimestamp, canAlignImu } from "./location_vehicle_input.mjs";
import { MotionEvidence } from "./location_motion_evidence.mjs";
import { LocationDecisionTrace } from "./location_decision_trace.mjs";
import type { WheelStateValue } from "./location_stability_core.mjs";

/**
 * 超级菱粉「定位优化」agent（Android 9 行驶守卫 / Android 13 华勤停车锁位）。
 *
 * <p>A9以GNSS横向残差为候选，车辆车速/方向盘/原生IMU共同否决真实转向；
 * 仅时序与运动模型可信时，从上个放行锚点返回短步预测位置，否则原样放行。
 * A13沿用应用发布的四轮静止状态。system_server不调car_service或注册传感器。</p>
 * <p>输入：`debug.lf.location_stability_enabled`（0 热停 / 1 工作）、
 * `_still`（A13）；输出安装态、算法阶段、改写计数及逐帧诊断。</p>
 */
const TAG = "[LF_LOC_STAB]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const decisionTrace = new LocationDecisionTrace(Process.id, HOOK_VERSION);
let lastRejectedKey = "";
const PROFILE_A13 = "trinket_510s00_a13";
const PROFILE_A9 = "f510c_a9";
let PROFILE = PROFILE_A13;

/**
 * 算法策略按系统版本走（施工方案七点十八）：A13 停车时自己会漂，做锁位；
 * A9 停着本来就不漂，缺陷是行驶中瞬移，所以关掉锁位、只拦跳点。
 */
const CORE_CONFIG_A9 = { lockEnabled: false, jumpGuard: true, lateralSlackM: 3.5, requireMotionEvidence: true };
const motionEvidence = new MotionEvidence();
let latestMotion: ReturnType<MotionEvidence["evaluate"]> | null = null;

function coreConfigFor(sdk: number): any {
  return sdk === 28 ? CORE_CONFIG_A9 : {};
}

const PROP_ENABLED = "debug.lf.location_stability_enabled";
const PROP_STILL = "debug.lf.location_stability_still";
const PROP_STATE = "debug.lf.location_stability_state";
/** A9 计划用独立状态键，保证两条注入计划契约不重复。 */
const PROP_STATE_A9 = "debug.lf.location_stability_a9_state";
const PROP_GYRO = "debug.lf.location_stability_gyro";
let lastProcessedNanos = 0;
let lastFrameUtc = 0;
let wasEnabled = false;
const PROP_HEADING = "debug.lf.location_stability_heading";
const PROP_RESID = "debug.lf.location_stability_resid";
const PROP_STEER = "debug.lf.location_stability_steer";
const PROP_VEHICLE_USED = "debug.lf.location_stability_vehicle_used";
const PROP_SPEED = "debug.lf.location_stability_speed_mps";
const PROP_SPEED_SOURCE = "debug.lf.location_stability_speed_src";
/** 算法阶段（idle/locked/release），与安装态分开，避免健康检查误判。 */
const PROP_PHASE = "debug.lf.location_stability_phase";
const PROP_LOCKS = "debug.lf.location_stability_locks";
const PROP_CUT = "debug.lf.location_stability_cut";
const PROP_PID = "debug.lf.location_stability_pid";
const PROP_VERSION = "debug.lf.location_stability_version";
const PROP_PROFILE = "debug.lf.location_stability_profile";
const PROP_ERR = "debug.lf.location_stability_err";
/** Android 9 的跳点守卫计数。 */
const PROP_GUARD = "debug.lf.location_stability_guard";
/** 已处理帧数：用于判断 hook 到底有没有收到上报。 */
const PROP_FRAMES = "debug.lf.location_stability_frames";
/** 心跳：每 30 秒写一次时间戳（秒），用于判断脚本是否真的在跑。 */
const PROP_BEAT = "debug.lf.location_stability_beat";
let sdkInt = 0;

let props: any = null;
let clock: any = null;
let core: StabilityCore | null = null;
let installed = false;
let frames = 0;
let cut = 0;
let lastError = "";
const seen = new Set<string>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    (Java.use("android.util.Log") as any).i(TAG, message);
  } catch (e) {
    // stdout 足够
  }
}

function prop(key: string, fallback: string): string {
  try {
    return String(props.get(key, fallback));
  } catch (e) {
    return fallback;
  }
}

function beat(): void {
  try {
    setProp(PROP_BEAT, String(Math.floor(Date.now() / 1000)));
  } catch (e) {
  }
}

function setProp(key: string, value: string): void {
  try {
    props.set(key, value);
  } catch (e) {
    // 属性写失败不影响 Hook 本身
  }
}

function fail(reason: string): void {
  lastError = reason;
  setProp(PROP_ERR, reason.replace(/[^\x20-\x7e]/g, "?").slice(0, 80));
}

function wheelState(): WheelStateValue {
  const raw = prop(PROP_STILL, "");
  if (raw === "1") return WheelState.STILL;
  if (raw === "0") return WheelState.MOVING;
  return WheelState.UNKNOWN;
}

let speedMpsUsed = Number.NaN;
let speedSourceUsed = "unknown";
let lastFrameAtMs = 0;
let lastRawElapsedNanos = 0;
let uniqueFrames = 0;

function resetInputSession(): void {
  if (core) core.reset();
  motionEvidence.reset(); latestMotion = null;
  seen.clear();
  lastProcessedNanos = 0; lastFrameUtc = 0; lastFrameAtMs = 0;
  decisionTrace.reset(); lastRejectedKey = "";
  wasEnabled = false;
}

function onFrame(loc: any): void {
  frames += 1;
  if (prop(PROP_ENABLED, "0") !== "1") {
    if (wasEnabled) resetInputSession();
    return;
  }
  wasEnabled = true;
  const nowMs = Number(clock.elapsedRealtime());
  lastRawElapsedNanos = Number(loc.getElapsedRealtimeNanos());
  // A9 的原始 HAL Location 在框架补 elapsedRealtime 前进入 Hook，可能仍是 0。
  // 不能把所有这些帧都以 key=0 去重；用 GNSS 原始 UTC 时刻辨认同一帧。
  const utcMs = Number(loc.getTime());
  // 整秒UTC回退只做新鲜度/顺序及模型一致性检查，不能冒充精确惯导端点；
  // 粗时间下车辆读取区间只作弱距离先验，保留量化不确定性与GPS前向约束。
  const timestamp = frameTimestamp(lastRawElapsedNanos, utcMs, nowMs, Date.now());
  if (!timestamp) {
    fail("location_timestamp_missing_or_old");
    const key = `${lastRawElapsedNanos},${utcMs}`;
    if (key !== lastRejectedKey) {
      lastRejectedKey = key;
      const lat = Number(loc.getLatitude()), lon = Number(loc.getLongitude());
      decisionTrace.record({ utcMs, rawElapsedNanos: lastRawElapsedNanos, receivedElapsedMs: nowMs,
        rawLatitude: lat, rawLongitude: lon, actualLatitude: lat, actualLongitude: lon,
        gpsSpeedMps: loc.hasSpeed() ? Number(loc.getSpeed()) : Number.NaN,
        hasBearing: loc.hasBearing(), bearingDeg: loc.hasBearing() ? Number(loc.getBearing()) : Number.NaN,
        decisionState: "PASS", decisionReason: "timestamp_rejected", guardMode: "none",
        guardReason: "timestamp_rejected", plannedRewrite: false, rewriteApplied: false });
    }
    return;
  }
  if (seen.has(timestamp.key)) return;
  if (timestamp.elapsedNanos <= lastProcessedNanos || (lastRawElapsedNanos === 0 && utcMs <= lastFrameUtc)) return;
  seen.add(timestamp.key);
  if (seen.size > 512) seen.delete(seen.values().next().value as string);
  lastProcessedNanos = timestamp.elapsedNanos;
  lastFrameUtc = utcMs;
  uniqueFrames += 1;
  if (!core) core = new StabilityCore(coreConfigFor(sdkInt));

  lastFrameAtMs = nowMs;
  const gpsSpeed = loc.hasSpeed() ? Number(loc.getSpeed()) : Number.NaN;
  latestMotion = sdkInt === 28 ? motionEvidence.evaluate(
    prop("debug.lf.location_stability_vehicle", ""), prop("debug.lf.location_stability_imu", ""), nowMs, gpsSpeed) : null;
  speedSourceUsed = latestMotion && Number.isFinite(latestMotion.speedMps) ? "vehicle"
    : Number.isFinite(gpsSpeed) && gpsSpeed >= 0 ? "gps" : "unknown";
  speedMpsUsed = speedSourceUsed === "vehicle" ? latestMotion!.speedMps : gpsSpeed;
  const wheels = sdkInt === 28 ? WheelState.UNKNOWN : wheelState();
  const accuracyM = loc.hasAccuracy() ? Number(loc.getAccuracy()) : Number.NaN;
  const bearingAccuracyDeg = loc.hasBearingAccuracy()
    ? Number(loc.getBearingAccuracyDegrees()) : Number.NaN;
  const rawLatitude = Number(loc.getLatitude()), rawLongitude = Number(loc.getLongitude());
  const hasBearing = loc.hasBearing();
  const bearingDeg = hasBearing ? Number(loc.getBearing()) : Number.NaN;
  const decision = core.onFrame({
    elapsedNanos: timestamp.elapsedNanos,
    predictionTimePrecise: canAlignImu(lastRawElapsedNanos, utcMs),
    latitude: rawLatitude,
    longitude: rawLongitude,
    speedMps: speedMpsUsed,
    hasSpeed: speedSourceUsed !== "unknown",
    wheels,
    hasBearing,
    bearingDeg,
    accuracyM,
    bearingAccuracyDeg,
    motionEvidence: latestMotion || undefined,
  });

  let rewriteApplied = false;
  if (decision.rewritten) {
    try {
      loc.setLatitude(decision.latitude);
      loc.setLongitude(decision.longitude);
      rewriteApplied = true;
      cut += 1;
    } catch (e) {
      fail(`rewrite_failed:${e}`);
    }
  }
  // 唯一帧只入有界JS队列，现有1Hz状态任务负责发布，不在GNSS回调写文件或等采集端。
  decisionTrace.record({ utcMs, rawElapsedNanos: lastRawElapsedNanos, receivedElapsedMs: nowMs,
    measurementElapsedNanos: timestamp.elapsedNanos, rawLatitude, rawLongitude,
    gpsSpeedMps: gpsSpeed, bearingDeg, hasBearing, usedSpeedMps: speedMpsUsed,
    speedSource: speedSourceUsed, wheels,
    steerAngleDeg: latestMotion?.steerAngleDeg, vehicleElapsedMs: latestMotion?.vehicleElapsedMs,
    gyroDeltaRad: latestMotion?.gyroDeltaRad, imuEndpointMs: latestMotion?.imuEndpointMs,
    gyroState: latestMotion?.reason || "off",
    accuracyM, bearingAccuracyDeg,
    decisionState: decision.state, decisionReason: decision.reason,
    guardMode: decision.guardMode || "lock", guardReason: decision.guardReason || decision.reason,
    plannedLatitude: decision.latitude, plannedLongitude: decision.longitude,
    actualLatitude: Number(loc.getLatitude()), actualLongitude: Number(loc.getLongitude()),
    plannedRewrite: decision.rewritten, rewriteApplied });
}

/** 本插件只适配 Android 13 华勤车机与 Android 9 F510C；其它系统一律不装 Hook。 */
function androidSdkInt(): number {
  try {
    return Number((Java.use("android.os.Build$VERSION") as any).SDK_INT.value);
  } catch (e) {
    return -1;
  }
}

/** 挂单帧入口；签名不存在就跳过（各 Android 版本方法名不同）。 */
function hookSingle(Cls: any, name: string, onFrame: (loc: any) => void): number {
  try {
    const method = Cls[name].overload("boolean", "android.location.Location");
    method.implementation = function (this: any, reported: boolean, loc: any) {
      try {
        if (loc) onFrame(loc);
      } catch (e) {
        fail(`hook_${name}:${e}`);
      }
      return method.call(this, reported, loc);
    };
    return 1;
  } catch (e) {
    return 0;
  }
}

/** Android 13 的 LocationResult 批量入口。 */
function hookResult(Cls: any, name: string, onFrame: (loc: any) => void): number {
  try {
    const method = Cls[name].overload("android.location.LocationResult");
    method.implementation = function (this: any, result: any) {
      try {
        if (result && typeof result.getLocations === "function") {
          const list = result.getLocations();
          const size = list ? Number(list.size()) : 0;
          for (let i = 0; i < size; i += 1) onFrame(list.get(i));
        }
      } catch (e) {
        // 取不到批量列表就跳过，单帧入口已覆盖
      }
      return method.call(this, result);
    };
    return 1;
  } catch (e) {
    return 0;
  }
}

/** Android 9 的 Location[] 批量入口；不同 ROM 方法名不一样，逐个尝试。 */
function hookBatch(Cls: any, name: string, onFrame: (loc: any) => void): number {
  try {
    const method = Cls[name].overload("[Landroid.location.Location;");
    method.implementation = function (this: any, batch: any) {
      try {
        const length = batch ? Number(batch.length) : 0;
        for (let i = 0; i < length; i += 1) onFrame(batch[i]);
      } catch (e) {
        fail(`hook_batch:${e}`);
      }
      return method.call(this, batch);
    };
    return 1;
  } catch (e) {
    return 0;
  }
}

function install(): void {
  const sdk = androidSdkInt();
  if (sdk !== 33 && sdk !== 28) {
    lastError = `sdk_${sdk}`;
    setProp(PROP_ERR, lastError);
    setProp(PROP_STATE, "off");
    setProp(PROP_STATE_A9, "off");
    log(`target_mismatch sdk=${sdk} profile=${PROFILE}`);
    return;
  }

  if (installed) {
    log("already_installed");
    return;
  }
  sdkInt = sdk;
  PROFILE = sdk === 33 ? PROFILE_A13 : PROFILE_A9;
  // 先按版本建好算法核心，避免首帧用错策略
  core = new StabilityCore(coreConfigFor(sdk));
  props = Java.use("android.os.SystemProperties");
  clock = Java.use("android.os.SystemClock");
  // Android 13 在 ...location.gnss 包下；Android 9 直接在 ...location 包下
  const ClassName = sdk === 33
    ? "com.android.server.location.gnss.GnssLocationProvider"
    : "com.android.server.location.GnssLocationProvider";
  const Cls = Java.use(ClassName) as any;

  let hooked = 0;

  // 单帧入口：各 ROM 名称不同，能挂上哪个算哪个
  hooked += hookSingle(Cls, "onReportLocation", onFrame);
  hooked += hookSingle(Cls, "handleReportLocation", onFrame);
  hooked += hookSingle(Cls, "reportLocation", onFrame);
  hooked += hookResult(Cls, "reportLocation", onFrame);
  // Android 9 的批量入口是 Location[]：MTK HAL 常走 onReportLocations
  hooked += hookBatch(Cls, "onReportLocations", onFrame);
  hooked += hookBatch(Cls, "reportLocationBatch", onFrame);

  if (hooked === 0) {
    lastError = "no_entry_point";
    setProp(PROP_ERR, lastError);
    setProp(PROP_STATE, "off");
    setProp(PROP_STATE_A9, "off");
    log(`hook_install_failed reason=no_entry_point class=${ClassName}`);
    return;
  }

  installed = true;
  // 已移除陀螺仪注册与车属性 Binder：system_server 不承担车辆数据采样。
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, HOOK_VERSION);
  setProp(PROP_PROFILE, PROFILE);
  setProp(PROP_STATE, "installed");
  setProp(PROP_STATE_A9, "installed");
  setProp(PROP_ERR, "");
  beat();
  log(`hooks_installed profile=${PROFILE} version=${HOOK_VERSION}`);
}

Java.perform(() => {
  if (!Java.available) {
    log("java_bridge_loaded_but_vm_unavailable");
    return;
  }
  try {
    install();
  } catch (e) {
    log(`install_failed ${e}`);
    return;
  }

  // 累计绝对转角由应用端计算；GNSS到来时只读两份短属性，无高频属性轮询。

  // 状态回写：只在值变化时写属性，1 Hz 轮询
  let lastState = "";
  let lastPhase = "";
  let lastLocks = -1;
  let lastCut = -1;
  let lastGuard = -1;
  let lastFrames = -1;
  setInterval(() => Java.perform(() => {
    try {
      decisionTrace.flush((name, value) => props.set(name, value));
      beat();
      setProp("debug.lf.location_stability_frame_elapsed", String(lastRawElapsedNanos));
      setProp("debug.lf.location_stability_unique", String(uniqueFrames));
      const enabled = prop(PROP_ENABLED, "0") === "1";
      const nowMs = Number(clock.elapsedRealtime());
      const recent = enabled && lastFrameAtMs > 0 && nowMs - lastFrameAtMs <= 3000;
      if (!enabled && wasEnabled) resetInputSession();
      setProp(PROP_STEER, recent && Number.isFinite(latestMotion?.steerAngleDeg) ? String(latestMotion!.steerAngleDeg) : "na");
      setProp(PROP_SPEED, recent && Number.isFinite(speedMpsUsed) ? speedMpsUsed.toFixed(3) : "na");
      setProp(PROP_SPEED_SOURCE, recent ? speedSourceUsed : "unknown");
      setProp(PROP_VEHICLE_USED, recent ? String(latestMotion?.vehicleElapsedMs || "") : "");
      setProp(PROP_GYRO, recent ? latestMotion?.reason || "off" : "off");
      setProp("debug.lf.location_stability_gyro_delta", recent && Number.isFinite(latestMotion?.gyroDeltaRad)
        ? latestMotion!.gyroDeltaRad.toFixed(5) : "na");
      setProp("debug.lf.location_stability_imu_used", recent ? String(latestMotion?.imuEndpointMs || "") : "");
      setProp("debug.lf.location_stability_imu_frames", "0");
      setProp("debug.lf.location_stability_imu_cover", "");
      const heading = (core as any).guardHeading;
      const residual = (core as any).lastLateralResidual;
      setProp(PROP_HEADING, Number.isFinite(heading) ? (heading * 57.29578).toFixed(1) : "na");
      setProp(PROP_RESID, Number.isFinite(residual) ? residual.toFixed(2) : "na");
      // _state 只表达安装态（与平台约定一致，健康检查按 installed 判活）
      const state = !enabled ? "off" : "installed";
      if (state !== lastState) {
        lastState = state;
        setProp(PROP_STATE, state);
      }
      const phase = !enabled ? "off" : core ? core.state.toLowerCase() : "idle";
      if (phase !== lastPhase) {
        lastPhase = phase;
        setProp(PROP_PHASE, phase);
      }
      const locks = core ? core.lockCount : 0;
      if (locks !== lastLocks) {
        lastLocks = locks;
        setProp(PROP_LOCKS, String(locks));
      }
      if (cut !== lastCut) {
        lastCut = cut;
        setProp(PROP_CUT, String(cut));
      }
      const guarded = core ? core.guardHeld : 0;
      if (guarded !== lastGuard) {
        lastGuard = guarded;
        setProp(PROP_GUARD, String(guarded));
      }
      if (frames !== lastFrames) {
        lastFrames = frames;
        setProp(PROP_FRAMES, String(frames));
      }
    } catch (e) {
      fail(`publish:${e}`);
    }
  }), 1000);

  setTimeout(() => {
    log(`stat frames=${frames} cut=${cut} state=${core ? core.state : "-"} err=${lastError || "-"}`);
  }, 8000);
});

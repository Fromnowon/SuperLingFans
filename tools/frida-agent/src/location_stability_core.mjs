import { predictMotionStep } from './location_motion_prediction.mjs';

/** A13保留停车锁位；A9只在可信直行横跳时返回独立运动数据推算的短步位置。 */
export const WheelState = Object.freeze({ UNKNOWN: "UNKNOWN", STILL: "STILL", MOVING: "MOVING" });
export const State = Object.freeze({ IDLE: "IDLE", LOCKED: "LOCKED", RELEASE: "RELEASE", HOLD: "HOLD" });

export const DEFAULT_CONFIG = Object.freeze({
  stillSpeedMps: 0.35,
  stillFrames: 3,
  anchorSamples: 5,
  unlockDistanceM: 50.0,
  reanchorAfterNanos: 0,
  movingSpeedMps: 0.5,
  lockConvergeMps: 0.5,
  releaseExtraMps: 0.5,
  settleEpsilonM: 0.05,
  lockEnabled: true,
  jumpGuard: false,
  // A9：不追逐1–3米噪声；实际门槛还需覆盖位置与航向的不确定性。
  lateralSlackM: 4.5,
  lateralMinSpeedMps: 3,
  lateralMaxAccuracyM: 5,
  lateralMaxBearingAccuracyDeg: 10,
  // 不用整秒UTC估转弯率；连续相邻航向变化小于3°才积累稳定区间。
  lateralStraightAngleDeg: 3,
  lateralStableIntervals: 3,
  requireMotionEvidence: false,
});

const METERS_PER_DEG_LAT = 110540.0;
const METERS_PER_DEG_LON_EQUATOR = 111320.0;
const finite = v => typeof v === "number" && Number.isFinite(v);
const metersPerDegLon = lat => METERS_PER_DEG_LON_EQUATOR * Math.cos(lat * Math.PI / 180);
const wrapRad = a => Math.atan2(Math.sin(a), Math.cos(a));
function metersBetween(lat0, lon0, lat1, lon1) {
  return Math.hypot((lat1 - lat0) * METERS_PER_DEG_LAT, (lon1 - lon0) * metersPerDegLon(lat0));
}
function median(values, count) {
  if (count <= 0) return 0;
  return values.slice(0, count).sort((a, b) => a - b)[Math.floor(count / 2)];
}

export class StabilityCore {
  constructor(config = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.state = State.IDLE;
    this.stillFrames = 0;
    this.lastNanos = 0;
    this.lockStartNanos = 0;
    this.ringLat = new Array(Math.max(1, this.config.anchorSamples)).fill(0);
    this.ringLon = new Array(Math.max(1, this.config.anchorSamples)).fill(0);
    this.ringCount = 0;
    this.ringIndex = 0;
    this.anchorLat = 0;
    this.anchorLon = 0;
    this.outLat = 0;
    this.outLon = 0;
    this.targetLat = 0;
    this.targetLon = 0;
    this.lockCount = 0;
    this.guardHeld = 0;
    this.clearGuard();
  }

  isLocked() { return this.state === State.LOCKED; }

  clearGuard() {
    this.guardLat = 0;
    this.guardLon = 0;
    this.guardNanos = 0;
    this.guardHeading = NaN;
    this.guardAccuracy = NaN;
    this.guardBearingAccuracy = NaN;
    this.lastRawHeading = NaN;
    this.straightIntervals = 0;
    this.guardStreak = 0;
    this.lastLateralResidual = 0;
    this.guardMotion = null;
    this.guardTimePrecise = false;
    this.headingSamples = [];
  }

  reset() {
    this.state = State.IDLE;
    this.stillFrames = 0;
    this.ringCount = 0;
    this.ringIndex = 0;
    this.lastNanos = 0;
    this.lockStartNanos = 0;
    this.clearGuard();
  }

  onFrame(frame) {
    if (!frame || !finite(frame.latitude) || !finite(frame.longitude)) {
      const lat = frame && finite(frame.latitude) ? frame.latitude : 0;
      const lon = frame && finite(frame.longitude) ? frame.longitude : 0;
      this.reset();
      return { latitude: lat, longitude: lon, speedMps: 0, state: State.IDLE, rewritten: false, reason: "invalid_input" };
    }
    const hasSpeed = frame.hasSpeed !== false && finite(frame.speedMps) && frame.speedMps >= 0;
    const speed = hasSpeed ? frame.speedMps : 0;
    const wheels = frame.wheels || WheelState.UNKNOWN;
    if (this.config.jumpGuard) return this.lateralGuard(frame, speed, hasSpeed);
    if (!this.config.lockEnabled) return this.passThrough(frame, speed, "lock_disabled");

    this.pushRing(frame.latitude, frame.longitude);
    if (this.state === State.IDLE) return this.idle(frame, speed, hasSpeed, wheels);
    if (this.state === State.LOCKED) return this.locked(frame, speed, hasSpeed, wheels);
    return this.release(frame, speed);
  }

  /** 横向几何保留原始向前位移；可要求独立车辆/IMU运动证据，绝不按粗时间外推位置。 */
  lateralGuard(f, speed, hasSpeed) {
    const pass = reason => ({ ...this.passThrough(f, speed, "lock_disabled"),
      guardMode: "lateral", guardReason: reason });
    const heading = f.hasBearing !== false && finite(f.bearingDeg)
      && f.bearingDeg >= 0 && f.bearingDeg < 360 ? f.bearingDeg * Math.PI / 180 : NaN;
    const quality = finite(heading) && finite(f.accuracyM) && f.accuracyM > 0
      && f.accuracyM <= this.config.lateralMaxAccuracyM
      && finite(f.bearingAccuracyDeg) && f.bearingAccuracyDeg >= 0
      && f.bearingAccuracyDeg <= this.config.lateralMaxBearingAccuracyDeg;
    if (!finite(f.elapsedNanos) || f.elapsedNanos <= 0 || !hasSpeed
        || speed < this.config.lateralMinSpeedMps || !quality) {
      this.clearGuard();
      return pass(!hasSpeed || speed < this.config.lateralMinSpeedMps ? "low_speed" : "quality");
    }
    if (this.config.requireMotionEvidence && f.motionEvidence?.ready !== true) {
      this.clearGuard();
      return pass(f.motionEvidence?.reason || "motion_unavailable");
    }
    const gap = (f.elapsedNanos - this.guardNanos) / 1e9;
    const baseline = this.guardNanos <= 0;
    if (baseline || gap <= 0 || gap > 3) {
      this.clearGuard();
      this.acceptGuard(f, heading);
      return pass(baseline ? "baseline" : "gap");
    }
    const turn = wrapRad(heading - this.lastRawHeading);
    const fromBase = wrapRad(heading - this.guardHeading);
    const straight = Math.max(Math.abs(turn), Math.abs(fromBase))
      <= this.config.lateralStraightAngleDeg * Math.PI / 180;
    this.straightIntervals = straight ? this.straightIntervals + 1 : 0;
    this.lastRawHeading = heading;
    if (!straight || this.straightIntervals < this.config.lateralStableIntervals) {
      this.acceptGuard(f, heading);
      return pass(straight ? "settling" : "turn");
    }
    // 连续异常无法凭GNSS区分持续偏移与真实路径，不把上一条修正变成新的轨迹约束。
    if (this.guardStreak > 0) {
      this.straightIntervals = 0;
      this.acceptGuard(f, heading);
      return pass("continuous_release");
    }
    const direction = this.guardHeading + fromBase * 0.5;
    const sinH = Math.sin(direction), cosH = Math.cos(direction);
    const lonScale = metersPerDegLon(f.latitude);
    const east = (f.longitude - this.guardLon) * lonScale;
    const north = (f.latitude - this.guardLat) * METERS_PER_DEG_LAT;
    const lateral = east * cosH - north * sinH;
    const forward = east * sinH + north * cosH;
    this.lastLateralResidual = lateral;
    // 无独立运动证据时沿用双倍精度包络；运动证据已确认直行时用两点合成精度。
    // 仍保留航向误差投影与3.5m下限，不把精度报告当作道路真值。
    const uncertainty = (this.config.requireMotionEvidence ? 1 : 2) * Math.hypot(this.guardAccuracy, f.accuracyM)
      + Math.abs(forward) * Math.sin(Math.max(this.guardBearingAccuracy, f.bearingAccuracyDeg) * Math.PI / 180);
    const limit = Math.max(this.config.lateralSlackM, uncertainty);
    if (forward > 0 && Math.abs(lateral) > limit) {
      if (this.config.requireMotionEvidence) {
        const step = predictMotionStep(this.guardMotion, f.motionEvidence.sample,
          this.guardNanos / 1e6, f.elapsedNanos / 1e6,
          this.guardTimePrecise && f.predictionTimePrecise === true);
        if (!step.ready) {
          this.clearGuard(); this.acceptGuard(f, heading);
          return pass(step.reason);
        }
        // 只用已放行历史航向，按同代陀螺角差转到锚点时刻后取圆周中位数。
        // 不让本次疑似异常GPS航向决定输出方向；粗时间下纵向必须保留GPS约束。
        const offsets = this.headingSamples.map(p => wrapRad(p.heading
          + this.guardMotion.angleRad - p.angleRad - this.guardHeading));
        const referenceHeading = this.guardHeading + median(offsets, offsets.length);
        const predictedHeading = referenceHeading + step.halfYawRad;
        const observedForward = east * Math.sin(predictedHeading) + north * Math.cos(predictedHeading);
        if (observedForward <= 0) {
          this.clearGuard(); this.acceptGuard(f, heading); return pass('prediction_direction');
        }
        // 精确区间按运动模型推进；粗区间不把1.004s读取间隔冒充真实1.4s PVT间隔。
        // 用显式工程尺度做逆方差式加权，不宣称这是已标定的统计协方差。
        const gpsScaleM = Math.hypot(this.guardAccuracy, f.accuracyM);
        const modelScaleM = Math.hypot(step.timingScaleM, step.spreadM);
        const weight = step.preciseInterval ? 1 : gpsScaleM ** 2 / (gpsScaleM ** 2 + modelScaleM ** 2);
        const distanceM = observedForward + weight * (step.distanceM - observedForward);
        this.guardStreak = 1; this.guardHeld += 1;
        return { latitude: this.guardLat + distanceM * Math.cos(predictedHeading) / METERS_PER_DEG_LAT,
          longitude: this.guardLon + distanceM * Math.sin(predictedHeading) / metersPerDegLon(this.guardLat),
          speedMps: speed, state: State.HOLD, rewritten: true, reason: "motion_prediction",
          guardMode: "lateral", guardReason: "spike",
          prediction: { distanceM, motionDistanceM: step.distanceM, observedForwardM: observedForward,
            motionWeight: weight, timingScaleM: step.timingScaleM, preciseInterval: step.preciseInterval,
            headingRad: predictedHeading, spreadM: step.spreadM, durationMs: step.durationMs,
            vehicleDurationMs: step.vehicleDurationMs } };
      }
      this.guardStreak = 1;
      this.guardHeld += 1;
      // 未启用独立运动输入的通用几何模式；生产A9始终走上面的预测分支。
      return { latitude: f.latitude + lateral * sinH / METERS_PER_DEG_LAT,
        longitude: f.longitude - lateral * cosH / lonScale, speedMps: speed,
        state: State.HOLD, rewritten: true, reason: "lateral_spike",
        guardMode: "lateral", guardReason: "spike" };
    }
    this.acceptGuard(f, heading);
    return pass(forward <= 0 ? "no_forward" : "within_uncertainty");
  }

  acceptGuard(f, heading) {
    this.guardLat = f.latitude;
    this.guardLon = f.longitude;
    this.guardNanos = f.elapsedNanos;
    this.guardHeading = heading;
    this.lastRawHeading = heading;
    this.guardAccuracy = f.accuracyM;
    this.guardBearingAccuracy = f.bearingAccuracyDeg;
    this.guardStreak = 0;
    const sample = f.motionEvidence?.sample;
    if (!sample || sample.epoch !== this.guardMotion?.epoch) this.headingSamples = [];
    this.guardMotion = sample ? { ...sample } : null;
    this.guardTimePrecise = f.predictionTimePrecise === true;
    if (sample) {
      this.headingSamples.push({ heading, angleRad: sample.angleRad });
      if (this.headingSamples.length > 5) this.headingSamples.shift();
    }
  }

  idle(f, speed, hasSpeed, wheels) {
    if (this.isStill(speed, hasSpeed, wheels)) this.stillFrames += 1;
    else this.stillFrames = 0;
    if (this.stillFrames >= this.config.stillFrames) {
      this.anchorLat = median(this.ringLat, this.ringCount);
      this.anchorLon = median(this.ringLon, this.ringCount);
      this.targetLat = this.anchorLat;
      this.targetLon = this.anchorLon;
      this.outLat = f.latitude;
      this.outLon = f.longitude;
      this.state = State.LOCKED;
      this.lockStartNanos = f.elapsedNanos;
      this.lockCount += 1;
      this.stepToward(1.0, this.config.lockConvergeMps);
      return this.output(State.LOCKED, 0, true, "locked");
    }
    return this.passThrough(f, speed, "idle");
  }

  locked(f, speed, hasSpeed, wheels) {
    const distToLive = metersBetween(this.outLat, this.outLon, f.latitude, f.longitude);
    if (this.isMoving(speed, hasSpeed, wheels) || distToLive > this.config.unlockDistanceM) {
      this.state = State.RELEASE;
      this.lockStartNanos = 0;
      return this.release(f, speed);
    }
    if (this.config.reanchorAfterNanos > 0 && f.elapsedNanos - this.lockStartNanos >= this.config.reanchorAfterNanos) {
      this.lockStartNanos = f.elapsedNanos;
      this.targetLat = median(this.ringLat, this.ringCount);
      this.targetLon = median(this.ringLon, this.ringCount);
    }
    const dt = this.frameDeltaSeconds(f);
    this.stepToward(dt, this.config.lockConvergeMps);
    return this.output(State.LOCKED, 0, true, "locked");
  }

  release(f, speed) {
    const dt = this.frameDeltaSeconds(f);
    this.targetLat = f.latitude;
    this.targetLon = f.longitude;
    this.stepToward(dt, Math.max(this.config.lockConvergeMps, speed + this.config.releaseExtraMps));
    const remaining = metersBetween(this.outLat, this.outLon, f.latitude, f.longitude);
    if (remaining <= this.config.settleEpsilonM) {
      this.outLat = f.latitude;
      this.outLon = f.longitude;
      this.state = State.IDLE;
      this.stillFrames = 0;
      return this.passThrough(f, speed, "released");
    }
    return this.output(State.RELEASE, speed, true, "releasing");
  }

  stepToward(dt, mps) {
    const maxStep = Math.max(0.02, mps) * Math.max(0.02, dt);
    const dLat = this.targetLat - this.outLat;
    const dLon = this.targetLon - this.outLon;
    const dist = Math.hypot(dLat * METERS_PER_DEG_LAT, dLon * metersPerDegLon(this.outLat));
    if (!finite(dist) || dist <= 1e-9) { this.outLat = this.targetLat; this.outLon = this.targetLon; return; }
    const k = Math.min(1, maxStep / dist);
    this.outLat += dLat * k;
    this.outLon += dLon * k;
  }

  frameDeltaSeconds(f) {
    let dt = this.lastNanos === 0 ? 1.0 : (f.elapsedNanos - this.lastNanos) / 1e9;
    if (!finite(dt) || dt <= 0 || dt > 5) dt = 1.0;
    this.lastNanos = f.elapsedNanos;
    return dt;
  }
  passThrough(f, speed, reason) {
    return { latitude: f.latitude, longitude: f.longitude, speedMps: speed, state: State.IDLE, rewritten: false, reason };
  }
  output(state, speed, rewritten, reason) {
    return { latitude: this.outLat, longitude: this.outLon, speedMps: speed, state, rewritten, reason };
  }
  pushRing(lat, lon) {
    this.ringLat[this.ringIndex] = lat;
    this.ringLon[this.ringIndex] = lon;
    this.ringIndex = (this.ringIndex + 1) % this.ringLat.length;
    if (this.ringCount < this.ringLat.length) this.ringCount += 1;
  }
  isStill(speed, hasSpeed, wheels) {
    if (wheels === WheelState.MOVING) return false;
    if (wheels === WheelState.STILL) return !hasSpeed || speed < this.config.stillSpeedMps;
    return hasSpeed && speed < this.config.stillSpeedMps;
  }
  isMoving(speed, hasSpeed, wheels) {
    if (wheels === WheelState.MOVING) return true;
    return hasSpeed && speed >= this.config.movingSpeedMps;
  }
}

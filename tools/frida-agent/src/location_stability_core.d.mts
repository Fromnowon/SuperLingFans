import type { MotionPredictionSample } from './location_motion_evidence.mjs';

export type WheelStateValue = "UNKNOWN" | "STILL" | "MOVING";
export type StabilityStateValue = "IDLE" | "LOCKED" | "RELEASE" | "HOLD";

export const WheelState: {
  readonly UNKNOWN: "UNKNOWN";
  readonly STILL: "STILL";
  readonly MOVING: "MOVING";
};

export const State: {
  readonly IDLE: "IDLE";
  readonly LOCKED: "LOCKED";
  readonly RELEASE: "RELEASE";
  readonly HOLD: "HOLD";
};

export type StabilityConfig = {
  stillSpeedMps: number;
  stillFrames: number;
  anchorSamples: number;
  unlockDistanceM: number;
  reanchorAfterNanos: number;
  movingSpeedMps: number;
  lockConvergeMps: number;
  releaseExtraMps: number;
  settleEpsilonM: number;
  /** false 时完全透传，不做停车锁位（Android 9）。 */
  lockEnabled: boolean;
  /** true时只处理单帧横向突跳；生产A9启用独立运动输入后返回短步预测位置。 */
  jumpGuard: boolean;
  lateralSlackM: number;
  lateralMinSpeedMps: number;
  lateralMaxAccuracyM: number;
  lateralMaxBearingAccuracyDeg: number;
  lateralStraightAngleDeg: number;
  lateralStableIntervals: number;
  requireMotionEvidence: boolean;
};

export const DEFAULT_CONFIG: Readonly<StabilityConfig>;

export type StabilityFrame = {
  elapsedNanos: number;
  /** Hook原始单调测量时刻或亚秒UTC；缺省false，不能将应用回调时刻冒充测量时刻。 */
  predictionTimePrecise?: boolean;
  latitude: number;
  longitude: number;
  speedMps: number;
  hasSpeed: boolean;
  wheels: WheelStateValue;
  /** 原始 Location 航向（度，北为0、顺时针为正）；A9 守卫优先使用独立于位置差分的方向。 */
  bearingDeg?: number;
  hasBearing?: boolean;
  /** 原始 Location 位置/航向精度，缺失为NaN并放行，不能用0填充。 */
  accuracyM?: number;
  bearingAccuracyDeg?: number;
  motionEvidence?: { ready: boolean; reason: string; sample?: MotionPredictionSample };
};

export type StabilityDecision = {
  latitude: number;
  longitude: number;
  speedMps: number;
  state: StabilityStateValue;
  rewritten: boolean;
  reason: string;
  /** 仅诊断，表达本次返回路径；与内部锁位状态分开。 */
  guardMode?: string;
  guardReason?: string;
  /** 仅独立运动预测改写时存在；spreadM为模型保护量，不是绝对精度声明。 */
  prediction?: { distanceM: number; motionDistanceM: number; observedForwardM: number;
    motionWeight: number; timingScaleM: number; preciseInterval: boolean;
    headingRad: number; spreadM: number; durationMs: number; vehicleDurationMs: number };
};

export class StabilityCore {
  constructor(config?: Partial<StabilityConfig>);
  readonly config: StabilityConfig;
  state: StabilityStateValue;
  readonly lockCount: number;
  /** Android 9 跳点守卫拦下的帧数。 */
  readonly guardHeld: number;
  anchorLat: number;
  anchorLon: number;
  isLocked(): boolean;
  reset(): void;
  onFrame(frame: StabilityFrame): StabilityDecision;
}

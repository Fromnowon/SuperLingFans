/**
 * 单次跳点的短步模型，不是连续惯导，也不是精确GNSS测量时刻积分。
 * 测量时间精确时采用其区间；粗时间只形成车辆读取区间的弱距离先验，
 * 并显式保留整秒端点丢失相位带来的1秒区间不确定性，不能硬覆盖GPS前向量。
 * spreadM是可观测时序/速度变化的保护量，不是统计置信区间或绝对误差上界。
 */
export function predictMotionStep(start, end, startFrameMs, endFrameMs, preciseInterval = false) {
  const deny = reason => ({ ready: false, reason });
  const valid = p => p && typeof p.epoch === 'string' && /^\d+-\d+\.\d+$/.test(p.epoch)
    && ['vehicleMs', 'imuMs', 'speedMps', 'angleRad', 'travelRad', 'offsetMs', 'speedRangeMps']
      .every(k => Number.isFinite(p[k]))
    && p.vehicleMs > 0 && p.imuMs > 0 && p.speedMps >= 3 && p.speedMps <= 45
    && p.travelRad >= 0 && p.speedRangeMps >= 0;
  if (!valid(start) || !valid(end)) return deny('prediction_missing');
  if (start.epoch !== end.epoch || Math.abs(end.offsetMs - start.offsetMs) > 20
      || end.travelRad < start.travelRad) return deny('prediction_epoch');
  const dt = (end.vehicleMs - start.vehicleMs) / 1000;
  const imuDt = (end.imuMs - start.imuMs) / 1000;
  const frameDt = (endFrameMs - startFrameMs) / 1000;
  if (![dt, imuDt, frameDt].every(Number.isFinite)
      || Math.min(dt, imuDt, frameDt) < 0.2 || Math.max(dt, imuDt, frameDt) > 1.5) {
    return deny('prediction_time');
  }
  const endpointSkew = Math.max(Math.abs(start.vehicleMs - start.imuMs),
    Math.abs(end.vehicleMs - end.imuMs));
  const phase = Math.max(Math.abs(start.vehicleMs - startFrameMs),
    Math.abs(start.imuMs - startFrameMs), Math.abs(end.vehicleMs - endFrameMs),
    Math.abs(end.imuMs - endFrameMs)) / 1000;
  const intervalSkew = Math.max(Math.abs(dt - frameDt), Math.abs(imuDt - frameDt), Math.abs(dt - imuDt));
  if (endpointSkew > 250 || phase > 1 || intervalSkew > 0.15) return deny('prediction_time');
  const turn = end.travelRad - start.travelRad;
  const yaw = end.angleRad - start.angleRad;
  // 同代累计量仍需自洽；不让反打抵消净角度后进入预测。
  if (turn > 2 * Math.PI / 180 || Math.abs(yaw) > turn + 0.0002) return deny('prediction_turn');
  const speedRange = Math.max(start.speedRangeMps, end.speedRangeMps, Math.abs(end.speedMps - start.speedMps));
  const spreadM = Math.max(start.speedMps, end.speedMps) * intervalSkew + speedRange * phase;
  if (spreadM > 2) return deny('prediction_spread');
  const duration = preciseInterval ? frameDt : dt;
  const distanceM = (start.speedMps + end.speedMps) * 0.5 * duration;
  // 整秒UTC的两端小数部分之差可达1秒；读取时钟一致不能消除这个未知量。
  const timingScaleM = preciseInterval ? 0 : Math.max(start.speedMps, end.speedMps);
  return { ready: true, reason: 'motion_step', distanceM, yawRad: yaw,
    halfYawRad: yaw * 0.5, durationMs: duration * 1000, vehicleDurationMs: dt * 1000,
    spreadM, timingScaleM, preciseInterval };

}

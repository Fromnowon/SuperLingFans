/** A9 实测整秒 UTC 可对应 +0.2–0.8s 的 PVT，不能当作精确 IMU 测量端点。 */
export function canAlignImu(rawElapsedNanos, utcMs) {
  if (Number.isFinite(rawElapsedNanos) && rawElapsedNanos > 0) return true;
  return Number.isFinite(utcMs) && utcMs > 0 && utcMs % 1000 !== 0;
}

export function frameTimestamp(rawElapsedNanos, utcMs, nowMs, wallNowMs) {
  if (Number.isFinite(rawElapsedNanos) && rawElapsedNanos > 0) {
    return { key: String(rawElapsedNanos), elapsedNanos: rawElapsedNanos };
  }
  if (Number.isFinite(utcMs) && utcMs > 0 && Number.isFinite(nowMs) && nowMs > 0) {
    if (Number.isFinite(wallNowMs)) {
      const age = wallNowMs - utcMs;
      if (Math.abs(age) > 3000 || nowMs - age <= 0) return null;
      return { key: `utc:${utcMs}`, elapsedNanos: (nowMs - age) * 1e6 };
    }
    return { key: `utc:${utcMs}`, elapsedNanos: nowMs * 1e6 };
  }
  return null;
}

/** 超级菱粉自身后台传给定位 agent 的单次样本，使用开机单调时钟，3 秒过期。 */
export function vehicleInput(raw, nowMs, measurementMs = nowMs) {
  const unknown = { speedMps: NaN, steerAngleDeg: NaN, elapsedMs: 0 };
  const fields = String(raw).split(",");
  if (fields.length !== 3 || !/^\d+$/.test(fields[0])) return unknown;
  const elapsedMs = Number(fields[0]);
  const age = nowMs - elapsedMs;
  if (!Number.isSafeInteger(elapsedMs) || elapsedMs <= 0 || !Number.isFinite(age) || age < 0 || age > 3000
      || !Number.isFinite(measurementMs) || elapsedMs > measurementMs || measurementMs - elapsedMs > 3000) {
    return unknown;
  }
  const number = (text) => text.trim() === "" || text === "na" ? NaN : Number(text);
  const speed = number(fields[1]);
  const steering = number(fields[2]);
  return {
    speedMps: Number.isFinite(speed) ? Math.abs(speed) : NaN,
    steerAngleDeg: Number.isFinite(steering) ? steering : NaN,
    elapsedMs,
  };
}

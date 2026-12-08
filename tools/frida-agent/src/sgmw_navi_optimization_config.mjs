const CONFIG_KEYS = ["debugOverlay"];

function hasExactKeys(value, expected) {
  const keys = Object.keys(value).sort();
  const sorted = [...expected].sort();
  return keys.length === sorted.length
    && keys.every((key, index) => key === sorted[index]);
}

export function parseSgmwNaviOptimizationConfig(value) {
  let raw = value;
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)
      || !hasExactKeys(raw, CONFIG_KEYS)
      || typeof raw.debugOverlay !== "boolean") {
    return null;
  }
  return { debugOverlay: raw.debugOverlay };
}

export function canonicalSgmwNaviOptimizationConfig(value) {
  const parsed = parseSgmwNaviOptimizationConfig(value);
  return parsed === null ? null : JSON.stringify(parsed);
}

export function sgmwNaviOptimizationSummary(value) {
  const parsed = parseSgmwNaviOptimizationConfig(value);
  return parsed === null ? null : parsed.debugOverlay ? "调试信息已开启" : "调试信息已关闭";
}

export function trafficDirectionLabel(direction) {
  const labels = new Map([[1, "左转"], [2, "右转"], [7, "掉头"], [8, "直行"]]);
  return labels.get(Number(direction)) || `方向 ${Number(direction)}`;
}

export function trafficLightLabel(type) {
  const labels = new Map([[1, "红灯"], [10, "绿灯"], [20, "即将转红"]]);
  return labels.get(Number(type)) || `灯色 ${Number(type)}`;
}

export function resolveCurrentLightState(states, nowSeconds) {
  if (!Array.isArray(states) || !Number.isFinite(Number(nowSeconds))) return null;
  const now = Number(nowSeconds);
  let current = null;
  for (const state of states) {
    const startTime = Number(state?.startTime);
    const endTime = Number(state?.endTime);
    if (!Number.isFinite(startTime) || !Number.isFinite(endTime)
        || startTime > endTime || now < startTime || now > endTime) {
      continue;
    }
    if (current === null || startTime > Number(current.startTime)) current = state;
  }
  return current;
}

export function resolveTrafficGroups(groups, nowSeconds) {
  if (!Array.isArray(groups)) return [];
  const resolved = [];
  for (const group of groups) {
    const state = resolveCurrentLightState(group?.states, nowSeconds);
    if (state === null) continue;
    resolved.push({
      direction: Number(group.direction),
      lightType: Number(state.lightType),
      seconds: Math.max(0, Number(state.endTime) - Number(nowSeconds)),
      waitCount: Number(group.waitCount),
    });
  }
  return resolved;
}

export function formatTrafficPanel(snapshot, page = 0, pageSize = 4) {
  const mode = snapshot.mode === "cruise" ? "巡航"
    : snapshot.mode === "navi" ? "导航" : "空闲";
  const time = snapshot.time || "--:--:--";
  const groups = Array.isArray(snapshot.groups) ? snapshot.groups : [];
  const lines = [`灯态调试  ${mode}  ${time}`, `当前灯组：${groups.length}`];
  if (groups.length === 0) {
    lines.push("当前没有实时灯态");
  } else {
    const start = (Math.max(0, page) * pageSize) % groups.length;
    for (let offset = 0; offset < Math.min(pageSize, groups.length); offset += 1) {
      const group = groups[(start + offset) % groups.length];
      lines.push(`${trafficDirectionLabel(group.direction)}  ${trafficLightLabel(group.lightType)}`
        + `  ${Number(group.seconds)} 秒  排队${Number(group.waitCount)}`);
    }
  }
  const detail = snapshot.detail || {};
  lines.push(`路径 ${detail.pathId ?? "-"} / 路段 ${detail.linkId ?? "-"}`);
  lines.push(`位置 ${detail.longitude ?? "-"}, ${detail.latitude ?? "-"}`);
  return lines.join("\n");
}

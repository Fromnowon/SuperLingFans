export const TOPBAR_METRIC_TOKENS = Object.freeze([
  "metric_power",
  "metric_energy",
  "metric_trip_energy",
  "metric_trip_average_energy",
  "metric_dynamic_range",
  "metric_voltage",
  "metric_trip_distance",
]);

export const TOPBAR_TRIP_ENERGY_TOKEN = "metric_trip_energy";
export const TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN = "metric_trip_average_energy";
export const TOPBAR_DYNAMIC_RANGE_TOKEN = "metric_dynamic_range";

const TOPBAR_METRIC_GROUPS = Object.freeze({
  metric_power: "battery",
  metric_energy: "battery",
  metric_trip_energy: "trip_efficiency",
  metric_trip_average_energy: "trip_efficiency",
  metric_dynamic_range: "trip_efficiency",
  metric_voltage: "low_voltage",
  metric_trip_distance: "trip_distance",
});

export function topbarMetricGroup(token) {
  return TOPBAR_METRIC_GROUPS[token] || "";
}

export const TOPBAR_DATE_WEEKDAY_TOKEN = "metric_date_weekday";
export const TOPBAR_CONFIG_SCHEMA_VERSION = 2;
export const TOPBAR_POPUP_AUTO_CLOSE_SECONDS = Object.freeze([3, 5, 10]);

export const TOPBAR_DATA_TOKENS = Object.freeze([
  ...TOPBAR_METRIC_TOKENS,
  TOPBAR_DATE_WEEKDAY_TOKEN,
]);

export function parseTopbarConfig(rawValue, allowedTokens = TOPBAR_DATA_TOKENS) {
  if (typeof rawValue !== "string" || rawValue.trim() === "" || rawValue.trim() === "off") {
    throw new RangeError("topbar config must be V2 JSON");
  }
  let parsed;
  try { parsed = JSON.parse(rawValue.trim()); } catch (error) { throw new RangeError("invalid V2 JSON"); }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new RangeError("topbar config must be an object");
  }
  const keys = Object.keys(parsed).sort();
  if (keys.join(",") !== "hiddenElements,popupAutoCloseSeconds,residentMetrics,schemaVersion,showDateWeekday") {
    throw new RangeError("unknown topbar config field");
  }
  if (parsed.schemaVersion !== TOPBAR_CONFIG_SCHEMA_VERSION
      || !Array.isArray(parsed.residentMetrics) || parsed.residentMetrics.length < 1
      || parsed.residentMetrics.length > 3 || !Array.isArray(parsed.hiddenElements)
      || typeof parsed.showDateWeekday !== "boolean"
      || typeof parsed.popupAutoCloseSeconds !== "number"
      || !TOPBAR_POPUP_AUTO_CLOSE_SECONDS.includes(parsed.popupAutoCloseSeconds)) {
    throw new RangeError("invalid topbar config value");
  }
  const metrics = new Set(parsed.residentMetrics);
  if (metrics.size !== parsed.residentMetrics.length
      || parsed.residentMetrics.some((token) => !TOPBAR_METRIC_TOKENS.includes(token))) {
    throw new RangeError("invalid resident metric");
  }
  const hiddenAllowed = new Set(allowedTokens.filter((token) => !TOPBAR_METRIC_TOKENS.includes(token)
    && token !== TOPBAR_DATE_WEEKDAY_TOKEN));
  const hidden = new Set(parsed.hiddenElements);
  if (hidden.size !== parsed.hiddenElements.length
      || parsed.hiddenElements.some((token) => !hiddenAllowed.has(token))) {
    throw new RangeError("invalid hidden element");
  }
  const orderedMetrics = TOPBAR_METRIC_TOKENS.filter((token) => metrics.has(token));
  const orderedHidden = allowedTokens.filter((token) => hidden.has(token));
  return Object.freeze({ schemaVersion: 2, residentMetrics: orderedMetrics,
    popupAutoCloseSeconds: parsed.popupAutoCloseSeconds,
    showDateWeekday: parsed.showDateWeekday, hiddenElements: orderedHidden });
}

export function serializeTopbarConfig(config, allowedTokens) {
  if (!Array.isArray(allowedTokens)) throw new TypeError("allowedTokens must be an array");
  const normalized = parseTopbarConfig(JSON.stringify(config), allowedTokens);
  return JSON.stringify(normalized);
}

export function topbarValueHash(value) {
  const text = String(value);
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function topbarConfigHash(config, allowedTokens) {
  return topbarValueHash(serializeTopbarConfig(config, allowedTokens));
}

const TOPBAR_WEEKDAY_LABELS = Object.freeze([
  "星期日",
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六",
]);

export function formatTopbarDateWeekday(month, dayOfMonth, dayOfWeek) {
  const weekday = TOPBAR_WEEKDAY_LABELS[Number(dayOfWeek) - 1];
  if (!weekday) {
    throw new RangeError(`invalid dayOfWeek: ${dayOfWeek}`);
  }
  return `${Number(month)} 月 ${Number(dayOfMonth)} 日 ${weekday}`;
}

export function topbarSelectionMask(selectedTokens, allowedTokens) {
  if (!Array.isArray(selectedTokens)) throw new TypeError("selectedTokens must be an array");
  const selected = new Set(selectedTokens);
  if (selected.size !== selectedTokens.length
      || selectedTokens.some((token) => typeof token !== "string" || !allowedTokens.includes(token))) {
    throw new RangeError("invalid selected topbar token");
  }
  let mask = 0;
  allowedTokens.forEach((token, index) => {
    if (selected.has(token)) {
      mask += 2 ** index;
    }
  });
  return mask.toString(16);
}

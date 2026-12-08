/**
 * Pure decision helpers for the SystemUI topbar apply path.
 *
 * The apply path historically rebuilt the metrics container and rewrote the
 * time area on every invocation, which forced a full StatusBarView relayout
 * and made the right-hand icon group (bluetooth/wifi/traffic/time) visibly
 * flash together. These helpers let the agent skip unnecessary work while the
 * decision logic stays unit-testable without a Java VM.
 */

/**
 * Returns true when the metrics container must be recreated.
 * Reuse is safe only when the selection key is unchanged, the container is
 * still attached, and the compact/wide layout mode did not change.
 */
export function shouldRebuildMetrics({
  enabledTokens = [],
  renderedSelection = "",
  containerAttached = false,
  compact = false,
  currentCompact = false,
} = {}) {
  if (!Array.isArray(enabledTokens)) return true;
  if (!containerAttached) return true;
  if (renderedSelection !== enabledTokens.join(",")) return true;
  return compact !== currentCompact;
}

const TIME_AREA_STATE_KEYS = Object.freeze([
  "dateWeekdaySelected",
  "compact",
  "text",
  "textWidth",
  "containerWidth",
  "maxLines",
  "singleLine",
  "gravity",
  // F510S 时间区使用独立 TextView 定位：宽度与内边距参与脏检查，
  // translationX 由 positionTimeArea 幂等结算，不纳入快照。
  "width",
  "paddingLeft",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
]);

/**
 * Compares a target time-area state with the last applied state.
 * A missing previous state always counts as changed.
 */
export function timeAreaStateMatches(current, previous) {
  if (previous === null || previous === undefined) return false;
  for (const key of TIME_AREA_STATE_KEYS) {
    if (current[key] !== previous[key]) return false;
  }
  return true;
}

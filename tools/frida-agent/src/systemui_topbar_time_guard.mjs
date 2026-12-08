/**
 * Returns true when an external write to the active time TextView must be
 * replaced with the configured date/weekday text.
 */
export function shouldRestoreTimeText({
  dateWeekdaySelected = false,
  writeDepth = 0,
  boundViewKey = "",
  activeViewKey = "",
  currentText = "",
  desiredText = "",
} = {}) {
  if (!dateWeekdaySelected || writeDepth > 0) return false;
  if (!boundViewKey || boundViewKey !== activeViewKey) return false;
  if (!desiredText) return false;
  return currentText !== desiredText;
}

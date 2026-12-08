export function computeF410sSidebarLayout(availableHeight, visibleCount,
                                           preferredButtonSize, minimumButtonSize = 56,
                                           minimumGapSize = 0, topMarginCorrection = 0) {
  const height = Math.max(0, Math.floor(Number(availableHeight) || 0));
  const count = Math.max(0, Math.floor(Number(visibleCount) || 0));
  const preferred = Math.max(1, Math.floor(Number(preferredButtonSize) || 0));
  const minimum = Math.min(preferred,
    Math.max(1, Math.floor(Number(minimumButtonSize) || 0)));
  const minimumGap = Math.max(0, Math.floor(Number(minimumGapSize) || 0));
  if (height <= 0 || count <= 0) return null;

  const gapCount = count + 1;
  const reservedGaps = minimumGap * gapCount;
  const fittedSize = Math.floor(Math.max(0, height - reservedGaps) / count);
  const buttonSize = fittedSize < minimum
    ? Math.max(1, fittedSize) : Math.min(preferred, fittedSize);
  const freeSpace = Math.max(0, height - buttonSize * count);
  const distributable = Math.max(0, freeSpace - minimumGap * gapCount);
  const baseGap = minimumGap + Math.floor(distributable / gapCount);
  let remainder = distributable % gapCount;
  const topMargins = [];
  for (let index = 0; index < count; index += 1) {
    topMargins.push(baseGap + (remainder > 0 ? 1 : 0));
    if (remainder > 0) remainder -= 1;
  }
  const correction = Math.min(topMargins[0],
    Math.max(0, Math.floor(Number(topMarginCorrection) || 0)));
  topMargins[0] -= correction;
  const bottomGap = baseGap + (remainder > 0 ? 1 : 0) + correction;
  return { buttonSize, topMargins, bottomGap };
}

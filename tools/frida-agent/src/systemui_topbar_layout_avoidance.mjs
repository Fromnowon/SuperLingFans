export const TopbarLayoutStatus = Object.freeze({
  NORMAL: "normal",
  AVOIDED: "avoided",
  NO_SPACE: "no_space",
});

export const TopbarNodeKind = Object.freeze({
  ANCHOR: "anchor",
  OCCUPIED: "occupied",
  HIDDEN_SLOT: "hidden_slot",
  EMPTY: "empty",
});

function noSpace() {
  return { status: TopbarLayoutStatus.NO_SPACE, left: null };
}

function validRect(rect) {
  return rect !== null && typeof rect === "object"
    && isFiniteNumber(rect.left) && isFiniteNumber(rect.top)
    && isFiniteNumber(rect.right) && isFiniteNumber(rect.bottom)
    && rect.right > rect.left && rect.bottom > rect.top;
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function intersectsVertically(first, second) {
  return first.top < second.bottom && first.bottom > second.top;
}

function intersectsHorizontally(first, second) {
  return first.left < second.right && first.right > second.left;
}

function mergeIntervals(intervals) {
  const merged = [];
  for (const interval of intervals.sort((first, second) => first.left - second.left)) {
    const previous = merged[merged.length - 1];
    if (previous === undefined || interval.left > previous.right) {
      merged.push({ ...interval });
      continue;
    }
    previous.right = Math.max(previous.right, interval.right);
  }
  return merged;
}

/**
 * Finds the nearest complete slot at or left of the original right-aligned slot.
 * timeRightBoundary and bluetoothRightBoundary are the maximum permitted right edge.
 */
export function chooseRightPreferredTopbarSlot({
  preferredLeft,
  timeRightBoundary,
  bluetoothRightBoundary,
  metricsWidth,
  metricsTop,
  metricsHeight,
  occupiedRects = [],
  leftBoundary = 0,
  safeGap = 8,
} = {}) {
  const requiredValues = [
    preferredLeft,
    timeRightBoundary,
    bluetoothRightBoundary,
    metricsWidth,
    metricsTop,
    metricsHeight,
    leftBoundary,
    safeGap,
  ];
  if (!requiredValues.every(isFiniteNumber)
      || metricsWidth <= 0
      || metricsHeight <= 0
      || safeGap < 0
      || !Array.isArray(occupiedRects)) {
    return noSpace();
  }

  const metricsBottom = metricsTop + metricsHeight;
  const preferredRight = preferredLeft + metricsWidth;
  const rightBoundary = Math.min(timeRightBoundary, bluetoothRightBoundary);
  const searchRight = Math.min(preferredRight, rightBoundary);
  if (searchRight <= leftBoundary) {
    return noSpace();
  }

  const metricRect = {
    left: preferredLeft,
    right: preferredRight,
    top: metricsTop,
    bottom: metricsBottom,
  };
  const blockedIntervals = [];
  for (const rect of occupiedRects) {
    if (rect === null || typeof rect !== "object"
        || !isFiniteNumber(rect.left)
        || !isFiniteNumber(rect.top)
        || !isFiniteNumber(rect.right)
        || !isFiniteNumber(rect.bottom)
        || rect.right <= rect.left
        || rect.bottom <= rect.top) {
      return noSpace();
    }

    const expanded = {
      left: rect.left - safeGap,
      right: rect.right + safeGap,
      top: rect.top - safeGap,
      bottom: rect.bottom + safeGap,
    };
    if (!intersectsVertically(metricRect, expanded)
        || expanded.right <= leftBoundary
        || expanded.left >= searchRight) {
      continue;
    }
    blockedIntervals.push({
      left: Math.max(leftBoundary, expanded.left),
      right: Math.min(searchRight, expanded.right),
    });
  }

  const mergedIntervals = mergeIntervals(blockedIntervals);
  const preferredFits = preferredLeft >= leftBoundary
    && preferredRight <= rightBoundary
    && !mergedIntervals.some((interval) => intersectsHorizontally(metricRect, interval));
  if (preferredFits) {
    return { status: TopbarLayoutStatus.NORMAL, left: preferredLeft };
  }

  const gaps = [];
  let gapStart = leftBoundary;
  for (const interval of mergedIntervals) {
    if (interval.left > gapStart) {
      gaps.push({ left: gapStart, right: interval.left });
    }
    gapStart = Math.max(gapStart, interval.right);
  }
  if (gapStart < searchRight) {
    gaps.push({ left: gapStart, right: searchRight });
  }

  for (let index = gaps.length - 1; index >= 0; index -= 1) {
    const gap = gaps[index];
    const candidateLeft = Math.min(gap.right - metricsWidth, preferredLeft);
    if (candidateLeft >= gap.left && candidateLeft >= leftBoundary) {
      return { status: TopbarLayoutStatus.AVOIDED, left: candidateLeft };
    }
  }
  return noSpace();
}

/**
 * Converts Android View classification into the collision model used by the
 * metrics group. Hidden and empty nodes deliberately do not become obstacles;
 * their original bounds remain available as a slot for the data group.
 */
export function chooseTopbarMetricSlot({
  displayWidth,
  preferredLeft,
  metricsWidth,
  metricsTop,
  metricsHeight,
  nodes = [],
  leftBoundary = 0,
  safeGap = 8,
  anchorGap = 0,
} = {}) {
  const values = [displayWidth, preferredLeft, metricsWidth, metricsTop, metricsHeight,
    leftBoundary, safeGap, anchorGap];
  if (!values.every(isFiniteNumber) || displayWidth <= 0 || anchorGap < 0
      || !Array.isArray(nodes)) {
    return { ...noSpace(), rightBoundary: null, anchorCount: 0, occupiedRects: [] };
  }

  const validNodes = [];
  for (const node of nodes) {
    if (node === null || typeof node !== "object" || !validRect(node.rect)) {
      return { ...noSpace(), rightBoundary: null, anchorCount: 0, occupiedRects: [] };
    }
    validNodes.push(node);
  }
  const anchors = validNodes.filter((node) => node.kind === TopbarNodeKind.ANCHOR);
  const rightBoundary = anchors.length === 0
    ? displayWidth
    : Math.min(...anchors.map((node) => node.rect.left)) - anchorGap;
  const occupiedRects = validNodes
    .filter((node) => node.kind === TopbarNodeKind.OCCUPIED)
    .map((node) => node.rect);
  const result = chooseRightPreferredTopbarSlot({
    preferredLeft,
    timeRightBoundary: displayWidth,
    bluetoothRightBoundary: rightBoundary,
    metricsWidth,
    metricsTop,
    metricsHeight,
    occupiedRects,
    leftBoundary,
    safeGap,
  });
  return { ...result, rightBoundary, anchorCount: anchors.length, occupiedRects };
}

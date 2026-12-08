export interface TopbarLayoutRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface TopbarLayoutInput {
  preferredLeft?: number;
  timeRightBoundary?: number;
  bluetoothRightBoundary?: number;
  metricsWidth?: number;
  metricsTop?: number;
  metricsHeight?: number;
  occupiedRects?: TopbarLayoutRect[];
  leftBoundary?: number;
  safeGap?: number;
}

export interface TopbarLayoutResult {
  status: "normal" | "avoided" | "no_space";
  left: number | null;
}

export interface TopbarMetricNode {
  kind: string;
  token?: string;
  rect: TopbarLayoutRect;
}

export interface TopbarMetricLayoutInput {
  displayWidth?: number;
  preferredLeft?: number;
  metricsWidth?: number;
  metricsTop?: number;
  metricsHeight?: number;
  nodes?: TopbarMetricNode[];
  leftBoundary?: number;
  safeGap?: number;
  anchorGap?: number;
}

export interface TopbarMetricLayoutResult extends TopbarLayoutResult {
  rightBoundary: number | null;
  anchorCount: number;
  occupiedRects: TopbarLayoutRect[];
}

export const TopbarLayoutStatus: Readonly<{
  NORMAL: "normal";
  AVOIDED: "avoided";
  NO_SPACE: "no_space";
}>;

export const TopbarNodeKind: Readonly<{
  ANCHOR: "anchor";
  OCCUPIED: "occupied";
  HIDDEN_SLOT: "hidden_slot";
  EMPTY: "empty";
}>;

export function chooseRightPreferredTopbarSlot(
  input?: TopbarLayoutInput,
): TopbarLayoutResult;

export function chooseTopbarMetricSlot(
  input?: TopbarMetricLayoutInput,
): TopbarMetricLayoutResult;

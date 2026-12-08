export type F510sSidebarLayout = {
  buttonSize: number;
  topMargins: number[];
  bottomGap: number;
};

export function computeF510sSidebarLayout(
  availableHeight: number,
  visibleCount: number,
  preferredButtonSize: number,
  minimumButtonSize?: number,
  minimumGapSize?: number,
  topMarginCorrection?: number,
): F510sSidebarLayout | null;

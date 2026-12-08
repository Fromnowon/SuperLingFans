export type F410sSidebarLayout = {
  buttonSize: number;
  topMargins: number[];
  bottomGap: number;
};

export function computeF410sSidebarLayout(
  availableHeight: number,
  visibleCount: number,
  preferredButtonSize: number,
  minimumButtonSize?: number,
  minimumGapSize?: number,
  topMarginCorrection?: number,
): F410sSidebarLayout | null;

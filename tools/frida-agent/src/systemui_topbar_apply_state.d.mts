export type TopbarTimeAreaState = {
  dateWeekdaySelected: boolean;
  compact: boolean;
  text: string;
  textWidth?: number;
  containerWidth?: number;
  maxLines: number;
  singleLine: boolean;
  gravity: number;
  width?: number;
  paddingLeft?: number;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
};

export function shouldRebuildMetrics(options?: {
  enabledTokens?: string[];
  renderedSelection?: string;
  containerAttached?: boolean;
  compact?: boolean;
  currentCompact?: boolean;
}): boolean;

export function timeAreaStateMatches(
  current: TopbarTimeAreaState,
  previous: TopbarTimeAreaState | null | undefined,
): boolean;

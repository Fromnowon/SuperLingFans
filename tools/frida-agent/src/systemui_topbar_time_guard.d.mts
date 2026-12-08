export type TopbarTimeTextGuardState = {
  dateWeekdaySelected?: boolean;
  writeDepth?: number;
  boundViewKey?: string;
  activeViewKey?: string;
  currentText?: string;
  desiredText?: string;
};

export function shouldRestoreTimeText(
  state?: TopbarTimeTextGuardState,
): boolean;

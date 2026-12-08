export const TOPBAR_METRIC_TOKENS: readonly string[];
export const TOPBAR_TRIP_ENERGY_TOKEN: string;
export const TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN: string;
export const TOPBAR_DYNAMIC_RANGE_TOKEN: string;
export const TOPBAR_DATE_WEEKDAY_TOKEN: string;
export const TOPBAR_DATA_TOKENS: readonly string[];
export const TOPBAR_CONFIG_SCHEMA_VERSION: number;
export const TOPBAR_POPUP_AUTO_CLOSE_SECONDS: readonly number[];
export function topbarMetricGroup(token: string): string;
export function parseTopbarConfig(rawValue: string, allowedTokens?: readonly string[]): any;
export function serializeTopbarConfig(config: any, allowedTokens: readonly string[]): string;
export function topbarConfigHash(config: any, allowedTokens: readonly string[]): string;
export function topbarValueHash(value: unknown): string;
export function formatTopbarDateWeekday(
  month: number,
  dayOfMonth: number,
  dayOfWeek: number,
): string;
export function topbarSelectionMask(
  selectedTokens: readonly string[],
  allowedTokens: readonly string[],
): string;

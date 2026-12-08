export const SYSTEM_PROPERTY_VALUE_MAX_LENGTH: 91;

export const TopbarLayoutMethod: Readonly<{
  NORMAL: "layout_n";
  AVOIDED: "layout_a";
  NO_SPACE: "layout_h";
}>;

export interface TopbarMethodMarkerInput {
  lifecycleHookInstalled?: boolean;
  carDispatchHookInstalled?: boolean;
  layoutMethod?: string;
  privacyHookInstalled?: boolean;
  registerListenersHookInstalled?: boolean;
  voltageEventRegistered?: boolean;
  powerTickerInstalled?: boolean;
  energyTickerInstalled?: boolean;
}

export function buildTopbarMethodMarkers(input?: TopbarMethodMarkerInput): string;

export function clampSystemPropertyValue(value: unknown, maximumLength?: number): string;

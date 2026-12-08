export const TRIP_METRIC_TOKEN: string;
export const NEW_TRIP_GAP_MS: number;

export type TopbarTripState = {
  tripValid: boolean;
  tripStartOdometer: number;
  tripStartEnergy: number;
  energyStartOdometer: number;
  charging: boolean;
  tripDateKey: string;
  tripStartWallMs: number;
  lastWakeElapsed: number;
};

export function loadTripState(): TopbarTripState;
export function tripStateInit(state: TopbarTripState): void;
export function tripTick(
  state: TopbarTripState,
  odometer: number,
  availableEnergy?: number,
): boolean;
export function tripChargingTick(
  state: TopbarTripState,
  odometer: number,
  availableEnergy: number,
  charging: boolean | null,
): "unknown" | "none" | "started" | "active" | "ended";
export function handleTripWakeup(state: TopbarTripState): void;
export function registerTripWakeupReceiver(
  state: TopbarTripState,
  extraActions?: readonly string[],
): void;
export function tripDistanceKm(state: TopbarTripState, odometer: number): number;
export function tripStateSummary(state: TopbarTripState): string;
export function currentTripMetrics(
  state: TopbarTripState,
  realOdometer: number,
  availableEnergy: number,
): import("./systemui_topbar_trip_metrics.mjs").CurrentTripMetrics;
export function tripMetricValue(
  state: TopbarTripState,
  realOdometer: number,
  availableEnergy?: number,
): string;

export const MIN_DYNAMIC_RANGE_DISTANCE_KM: number;
export const MAX_DYNAMIC_RANGE_KM: number;
export const SCREEN_ON_ACTION: string;
export const USER_PRESENT_ACTION: string;
export function isGeneralVehicleCharging(
  chargeRemainMinutes: number,
  vecChargingState: number,
): boolean;
export function isHuaqinVehicleCharging(
  chargeRemainMinutes: number,
  chargeState: number,
): boolean;

export type ChargingEnergySegmentTransition = {
  charging: boolean;
  energyStartOdometer: number;
  tripStartEnergy: number;
  event: "unknown" | "none" | "started" | "active" | "ended";
  persist: boolean;
};

export function advanceChargingEnergySegment(
  previousCharging: boolean,
  energyStartOdometer: number,
  tripStartEnergy: number,
  odometer: number,
  availableEnergy: number,
  charging: boolean | null,
): ChargingEnergySegmentTransition;
export function normalizeTripWakeupActions(extraActions?: readonly unknown[]): string[];
export function isTripDateBoundary(storedDateKey: string, currentDateKey: string): boolean;

export type CurrentTripMetrics = {
  distanceKm: number;
  energyKwh: number;
  averageKwhPer100Km: number;
  dynamicRangeKm: number;
};

export function calculateCurrentTripMetrics(
  distanceKm: number,
  tripStartEnergy: number,
  availableEnergy: number,
  energySegmentDistanceKm?: number,
): CurrentTripMetrics;

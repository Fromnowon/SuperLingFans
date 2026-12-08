export const MIN_DYNAMIC_RANGE_DISTANCE_KM = 3;
export const MAX_DYNAMIC_RANGE_KM = 999;
export const SCREEN_ON_ACTION = "android.intent.action.SCREEN_ON";
export const USER_PRESENT_ACTION = "android.intent.action.USER_PRESENT";

const CHARGE_REMAIN_NOT_CHARGING_SENTINEL = 8191;

function isChargingRemainTime(chargeRemainMinutes) {
  return Number.isFinite(chargeRemainMinutes)
    && chargeRemainMinutes > 0
    && chargeRemainMinutes < CHARGE_REMAIN_NOT_CHARGING_SENTINEL;
}

export function isGeneralVehicleCharging(chargeRemainMinutes, vecChargingState) {
  return isChargingRemainTime(chargeRemainMinutes)
    || (Number.isFinite(vecChargingState) && vecChargingState !== 0);
}

export function isHuaqinVehicleCharging(chargeRemainMinutes, chargeState) {
  return isChargingRemainTime(chargeRemainMinutes) || chargeState === 1;
}

export function advanceChargingEnergySegment(
  previousCharging,
  energyStartOdometer,
  tripStartEnergy,
  odometer,
  availableEnergy,
  charging,
) {
  if (typeof charging !== "boolean") {
    return {
      charging: previousCharging === true,
      energyStartOdometer,
      tripStartEnergy,
      event: "unknown",
      persist: false,
    };
  }

  const wasCharging = previousCharging === true;
  const boundaryChanged = wasCharging !== charging;
  if (!charging && !boundaryChanged) {
    return {
      charging: false,
      energyStartOdometer,
      tripStartEnergy,
      event: "none",
      persist: false,
    };
  }

  return {
    charging,
    energyStartOdometer: Number.isFinite(odometer) && odometer >= 0
      ? odometer : energyStartOdometer,
    tripStartEnergy: Number.isFinite(availableEnergy) && availableEnergy >= 0
      ? availableEnergy : tripStartEnergy,
    event: boundaryChanged ? (charging ? "started" : "ended") : "active",
    persist: boundaryChanged,
  };
}

export function normalizeTripWakeupActions(extraActions = []) {
  const actions = [SCREEN_ON_ACTION, USER_PRESENT_ACTION, ...extraActions]
    .map((action) => String(action || "").trim())
    .filter((action) => action.length > 0);
  return Array.from(new Set(actions));
}

export function isTripDateBoundary(storedDateKey, currentDateKey) {
  return String(storedDateKey || "").length > 0
    && String(storedDateKey) !== String(currentDateKey || "");
}

export function calculateCurrentTripMetrics(
  distanceKm,
  tripStartEnergy,
  availableEnergy,
  energySegmentDistanceKm = distanceKm,
) {
  const validDistance = Number.isFinite(distanceKm) && distanceKm >= 0;
  const validEnergy = Number.isFinite(tripStartEnergy) && tripStartEnergy >= 0
    && Number.isFinite(availableEnergy) && availableEnergy >= 0;
  if (!validDistance || !validEnergy) {
    return {
      distanceKm: validDistance ? distanceKm : Number.NaN,
      energyKwh: Number.NaN,
      averageKwhPer100Km: Number.NaN,
      dynamicRangeKm: Number.NaN,
    };
  }

  const energyKwh = Math.max(0, tripStartEnergy - availableEnergy);
  const averageKwhPer100Km = Number.isFinite(energySegmentDistanceKm)
      && energySegmentDistanceKm >= MIN_DYNAMIC_RANGE_DISTANCE_KM
      && energyKwh > 0
    ? (energyKwh / energySegmentDistanceKm) * 100
    : Number.NaN;
  const rawRange = Number.isFinite(averageKwhPer100Km) && averageKwhPer100Km > 0
    ? Math.round((availableEnergy / averageKwhPer100Km) * 100)
    : Number.NaN;
  const dynamicRangeKm = Number.isFinite(rawRange)
      && rawRange > 0 && rawRange <= MAX_DYNAMIC_RANGE_KM
    ? rawRange
    : Number.NaN;

  return { distanceKm, energyKwh, averageKwhPer100Km, dynamicRangeKm };
}

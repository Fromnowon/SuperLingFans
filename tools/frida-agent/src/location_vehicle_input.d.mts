export function canAlignImu(rawElapsedNanos: number, utcMs: number): boolean;
export function frameTimestamp(rawElapsedNanos: number, utcMs: number, nowMs: number, wallNowMs?: number): { key: string; elapsedNanos: number } | null;
export type VehicleInput = { speedMps: number; steerAngleDeg: number; elapsedMs: number };
export function vehicleInput(raw: string, nowMs: number, measurementMs?: number): VehicleInput;

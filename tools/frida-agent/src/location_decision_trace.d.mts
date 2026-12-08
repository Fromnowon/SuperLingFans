export const TRACE_PREFIX: string;
export const TRACE_SLOTS: number;
export const TRACE_CHUNK: number;
export const TRACE_MAX_PARTS: number;
export const TRACE_FIELDS: string[];
export class LocationDecisionTrace {
  constructor(pid: number, version: string);
  readonly dropped: number;
  readonly failed: number;
  reset(): void;
  record(frame: Record<string, unknown>): void;
  flush(write: (name: string, value: string) => void): void;
}

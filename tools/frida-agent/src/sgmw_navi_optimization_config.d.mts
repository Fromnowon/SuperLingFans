export type SgmwNaviOptimizationConfig = { debugOverlay: boolean };
export type TrafficPanelSnapshot = {
  mode: "idle" | "cruise" | "navi";
  time: string;
  groups: Array<{
    direction: number;
    waitCount: number;
    states: Array<{
      lightType: number;
      startTime: number;
      endTime: number;
    }>;
  }>;
  detail: {
    pathId?: string | number;
    linkId?: string | number;
    longitude?: string | number;
    latitude?: string | number;
  };
};
export function parseSgmwNaviOptimizationConfig(
  value: unknown): SgmwNaviOptimizationConfig | null;
export function canonicalSgmwNaviOptimizationConfig(value: unknown): string | null;
export function sgmwNaviOptimizationSummary(value: unknown): string | null;
export function trafficDirectionLabel(direction: unknown): string;
export function trafficLightLabel(type: unknown): string;
export function resolveCurrentLightState(
  states: TrafficPanelSnapshot["groups"][number]["states"], nowSeconds: number,
): TrafficPanelSnapshot["groups"][number]["states"][number] | null;
export function resolveTrafficGroups(
  groups: TrafficPanelSnapshot["groups"], nowSeconds: number,
): Array<{
  direction: number;
  lightType: number;
  seconds: number;
  waitCount: number;
}>;
export function formatTrafficPanel(
  snapshot: Omit<TrafficPanelSnapshot, "groups"> & {
    groups: ReturnType<typeof resolveTrafficGroups>;
  }, page?: number, pageSize?: number): string;

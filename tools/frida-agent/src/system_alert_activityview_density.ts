import Java from "frida-java-bridge";
import { EmbeddedActivityHost } from "./system_alert_activityview_host.js";

const PREFS_NAME = "lingfans_activityview_overlay";
const PREF_DISPLAY_DENSITY = "display_density_dpi";

export const DEFAULT_DISPLAY_DENSITY = 240;
export const MIN_DISPLAY_DENSITY = 160;
export const MAX_DISPLAY_DENSITY = 360;
export const DISPLAY_DENSITY_STEP = 20;

export type DensityLog = (message: string) => void;

export function clampDisplayDensity(value: number): number {
  return Math.max(MIN_DISPLAY_DENSITY, Math.min(
    Math.round(value), MAX_DISPLAY_DENSITY));
}

export function restoreDisplayDensity(context: any, log: DensityLog): number {
  const saved = Number(context.getSharedPreferences(PREFS_NAME, 0)
    .getInt(PREF_DISPLAY_DENSITY, DEFAULT_DISPLAY_DENSITY));
  const density = clampDisplayDensity(saved);
  log(`activity_view_density_restored dpi=${density} saved=${saved}`);
  return density;
}

export function persistDisplayDensity(
  context: any,
  density: number,
  log: DensityLog,
): number {
  const normalized = clampDisplayDensity(density);
  context.getSharedPreferences(PREFS_NAME, 0).edit()
    .putInt(PREF_DISPLAY_DENSITY, normalized).apply();
  log(`activity_view_density_persisted dpi=${normalized}`);
  return normalized;
}

export function resizeActivityViewDisplay(
  activityView: EmbeddedActivityHost | null,
  width: number,
  height: number,
  density: number,
  log: DensityLog,
): boolean {
  if (activityView === null) {
    return false;
  }
  const normalizedWidth = Math.max(1, Math.round(width));
  const normalizedHeight = Math.max(1, Math.round(height));
  const normalizedDensity = clampDisplayDensity(density);
  try {
    if (!activityView.resize(normalizedWidth, normalizedHeight, normalizedDensity)) {
      log(`activity_view_density_deferred dpi=${normalizedDensity}`
        + ` width=${normalizedWidth} height=${normalizedHeight}`);
      return false;
    }
    log(`activity_view_density_applied dpi=${normalizedDensity}`
      + ` width=${normalizedWidth} height=${normalizedHeight}`);
    return true;
  } catch (error) {
    log(`activity_view_density_apply_failed dpi=${normalizedDensity}`
      + ` width=${normalizedWidth} height=${normalizedHeight} error=${error}`);
    return false;
  }
}

export function scheduleActivityViewDisplayResize(
  activityView: EmbeddedActivityHost,
  width: number,
  height: number,
  density: number,
  delayMs: number,
  log: DensityLog,
): any[] {
  const Runnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewDensityApply${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        resizeActivityViewDisplay(activityView, width, height, density, log);
      },
    },
  });
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const runnable = Runnable.$new();
  handler.postDelayed(runnable, delayMs);
  log(`activity_view_density_reapply_scheduled dpi=${clampDisplayDensity(density)}`
    + ` delay_ms=${delayMs}`);
  return [handler, runnable];
}

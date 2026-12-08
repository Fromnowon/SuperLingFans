import Java from "frida-java-bridge";

const SESSION_PREFS = "lingfans_floating_activityview_session";
const ACTIVE_PACKAGES_KEY = "active_packages";
const ACTIVE_DISPLAYS_KEY = "active_displays";

const activePackages = new Set<string>();
const activeDisplays = new Map<string, number>();

function serializeActivePackages(): string {
  return Array.from(activePackages).sort().join(",");
}

function serializeActiveDisplays(): string {
  return Array.from(activeDisplays.entries())
    .filter(([packageName, displayId]) => activePackages.has(packageName) && displayId > 0)
    .map(([packageName, displayId]) => `${packageName}=${displayId}`)
    .join(",");
}

function sessionPreferences(context: any): any {
  return context.getSharedPreferences(SESSION_PREFS, 0);
}

function persistSession(context: any): void {
  sessionPreferences(context).edit()
    .putString(ACTIVE_PACKAGES_KEY, serializeActivePackages())
    .putString(ACTIVE_DISPLAYS_KEY, serializeActiveDisplays())
    .commit();
}

function isPackageName(value: string): boolean {
  return /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/.test(value);
}

export function readResidualTargetPackages(
  context: any,
  log: (message: string) => void,
): string[] {
  const packages = new Set<string>();
  try {
    const preferences = sessionPreferences(context);
    const rawPackages = String(preferences.getString(ACTIVE_PACKAGES_KEY, "") || "");
    rawPackages.split(",").forEach((entry) => packages.add(entry.trim()));
    const rawDisplays = String(preferences.getString(ACTIVE_DISPLAYS_KEY, "") || "");
    rawDisplays.split(",").forEach((entry) => {
      const separator = entry.lastIndexOf("=");
      packages.add((separator > 0 ? entry.substring(0, separator) : entry).trim());
    });
  } catch (error) {
    log(`residual_target_read_failed error=${error}`);
  }
  const result = Array.from(packages).filter(isPackageName);
  log(`residual_targets_read packages=${result.join(",") || "none"}`);
  return result;
}

export function beginTargetSession(
  context: any,
  packageName: string,
  log: (message: string) => void,
): void {
  try {
    activePackages.add(packageName);
    activeDisplays.delete(packageName);
    persistSession(context);
    log(`target_session_started packages=${Array.from(activePackages).join(",")}`);
  } catch (error) {
    activePackages.delete(packageName);
    log(`target_session_begin_failed package=${packageName} error=${error}`);
  }
}

export function bindTargetDisplay(
  context: any,
  packageName: string,
  displayId: number,
  log: (message: string) => void,
): boolean {
  if (!activePackages.has(packageName) || displayId <= 0) {
    log(`target_display_bind_rejected package=${packageName} display_id=${displayId}`);
    return false;
  }
  try {
    activeDisplays.set(packageName, displayId);
    persistSession(context);
    log(`target_display_bound package=${packageName} display_id=${displayId}`);
    return true;
  } catch (error) {
    activeDisplays.delete(packageName);
    log(`target_display_bind_failed package=${packageName}`
      + ` display_id=${displayId} error=${error}`);
    return false;
  }
}

export function endTargetSession(
  context: any,
  packageName: string | null,
  log: (message: string) => void,
): void {
  try {
    if (packageName === null) {
      activePackages.clear();
      activeDisplays.clear();
    } else {
      activePackages.delete(packageName);
      activeDisplays.delete(packageName);
    }
    persistSession(context);
    log(`target_session_ended removed=${packageName || "all"}`
      + ` remaining=${Array.from(activePackages).join(",") || "none"}`);
  } catch (error) {
    log(`target_session_end_failed package=${packageName || "none"} error=${error}`);
  }
}

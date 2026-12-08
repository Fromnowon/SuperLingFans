import Java from "frida-java-bridge";
import { EmbeddedActivityHost } from "./system_alert_activityview_host.js";

export type DisplayLog = (message: string) => void;

function readNumberField(instance: any, fieldName: string): number {
  try {
    const direct = instance[fieldName];
    if (direct !== undefined && direct !== null) {
      const value = direct.value === undefined ? direct : direct.value;
      return Number(value);
    }
  } catch (_error) {
    // Fall through to reflection for OEM framework wrappers.
  }
  const field = instance.getClass().getField(fieldName);
  field.setAccessible(true);
  return Number(field.get(instance));
}

export function getActivityViewDisplayId(
  activityView: EmbeddedActivityHost,
  log: DisplayLog,
): number {
  try {
    const displayId = activityView.getDisplayId();
    if (displayId <= 0) {
      log("activity_view_display_unavailable reason=virtual_display_null");
      return -1;
    }
    log(`activity_view_display_resolved display_id=${displayId}`);
    return displayId;
  } catch (error) {
    log(`activity_view_display_resolve_failed error=${error}`);
    return -1;
  }
}

export function getStackDisplayMap(log: DisplayLog): Map<number, number> {
  const result = new Map<number, number>();
  try {
    const ActivityManager = Java.use("android.app.ActivityManager");
    const service = ActivityManager.getService.overload().call(ActivityManager);
    const stackInfos = service.getAllStackInfos();
    if (stackInfos === null) {
      return result;
    }
    const count = Number(stackInfos.size());
    for (let index = 0; index < count; index += 1) {
      const stackInfo = stackInfos.get(index);
      result.set(
        readNumberField(stackInfo, "stackId"),
        readNumberField(stackInfo, "displayId"),
      );
    }
  } catch (error) {
    log(`stack_display_query_failed error=${error}`);
  }
  return result;
}

export function taskStackId(task: any): number {
  return readNumberField(task, "stackId");
}

export function directTaskDisplayId(task: any): number {
  try {
    return readNumberField(task, "displayId");
  } catch (_error) {
    return -1;
  }
}

export function startActivityOnDisplay(
  activityView: EmbeddedActivityHost,
  intent: any,
  displayId: number,
  log: DisplayLog,
): void {
  if (displayId <= 0) {
    throw new Error(`Invalid virtual display id: ${displayId}`);
  }
  const actualDisplayId = activityView.getDisplayId();
  if (actualDisplayId !== displayId) {
    throw new Error(`ActivityView display changed: expected=${displayId} actual=${actualDisplayId}`);
  }
  activityView.startActivity(intent);
  log(`target_start_dispatched display_id=${displayId}`);
}

import Java from "frida-java-bridge";
import {
  directTaskDisplayId,
  getStackDisplayMap,
  taskStackId,
} from "./system_alert_activityview_display.js";

const PREFS_NAME = "lingfans_activityview_overlay";
const PREF_TARGET_COMPONENT = "target_component";
const ACTION_STOP_TARGET = "com.lingfans.activityview.action.STOP_TARGET";
const EXTRA_TARGET_PACKAGE = "target_package";
const EXCLUDED_HOST_PACKAGES = ["com.zzh.superlingfans", "com.android.systemui"];

export interface LaunchTarget {
  label: string;
  packageName: string;
  activityName: string;
}

export type TargetLog = (message: string) => void;

export interface TargetTaskDisplayState {
  expectedTaskIds: number[];
  unexpectedTasks: Array<{ taskId: number; displayId: number; stackId: number }>;
}

export function componentKey(target: LaunchTarget): string {
  return `${target.packageName}/${target.activityName}`;
}

export function targetIntent(target: LaunchTarget): any {
  const Intent = Java.use("android.content.Intent");
  const intent = Intent.$new();
  intent.setClassName(target.packageName, target.activityName);
  intent.addFlags(0x10000000);
  intent.addFlags(0x08000000);
  intent.addFlags(0x00008000);
  return intent;
}

export function loadLaunchTargets(context: any, log: TargetLog): LaunchTarget[] {
  const Intent = Java.use("android.content.Intent");
  const ArrayList = Java.use("java.util.ArrayList");
  const ResolveInfo = Java.use("android.content.pm.ResolveInfo");
  const packageManager = context.getPackageManager();
  const query = Intent.$new("android.intent.action.MAIN");
  query.addCategory("android.intent.category.LAUNCHER");
  const resolved = Java.cast(packageManager.queryIntentActivities(query, 0), ArrayList);
  const excluded = new Set([
    ...EXCLUDED_HOST_PACKAGES,
    "com.sgmw.lingos.launcher",
    "android",
    "com.topjohnwu.magisk",
    "org.lsposed.manager",
  ]);
  const deduplicated = new Map<string, LaunchTarget>();
  const count = Number(ArrayList.size.overload().call(resolved));
  for (let index = 0; index < count; index += 1) {
    const item = Java.cast(ArrayList.get.overload("int").call(resolved, index), ResolveInfo);
    const activityInfo = item.activityInfo.value;
    if (activityInfo === null) {
      continue;
    }
    const packageName = String(activityInfo.packageName.value);
    const activityName = String(activityInfo.name.value);
    if (excluded.has(packageName)) {
      continue;
    }
    const labelValue = item.loadLabel(packageManager);
    const label = labelValue === null ? packageName : String(labelValue);
    const target = { label, packageName, activityName };
    deduplicated.set(componentKey(target), target);
  }
  const targets = Array.from(deduplicated.values());
  targets.sort((left, right) => left.label.localeCompare(right.label, "zh-CN"));
  log(`launch_targets_loaded count=${targets.length}`);
  return targets;
}

export function restoreSelectedTarget(
  context: any,
  targets: LaunchTarget[],
  log: TargetLog,
): LaunchTarget | null {
  const preferences = context.getSharedPreferences(PREFS_NAME, 0);
  const saved = String(preferences.getString(PREF_TARGET_COMPONENT, ""));
  const restored = targets.find((target) => componentKey(target) === saved) || null;
  log(`target_restore saved=${saved || "none"} available=${restored !== null}`);
  return restored;
}

export function persistSelectedTarget(
  context: any,
  target: LaunchTarget,
  log: TargetLog,
): void {
  context.getSharedPreferences(PREFS_NAME, 0).edit()
    .putString(PREF_TARGET_COMPONENT, componentKey(target)).apply();
  log(`target_persisted component=${componentKey(target)} label=${target.label}`);
}

export function removeTasksForPackage(
  context: any,
  packageName: string,
  reason: string,
  log: TargetLog,
): number {
  try {
    const ActivityManager = Java.use("android.app.ActivityManager");
    const ArrayList = Java.use("java.util.ArrayList");
    const RunningTaskInfo = Java.use("android.app.ActivityManager$RunningTaskInfo");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    const service = ActivityManager.getService.overload().call(ActivityManager);
    const tasks = Java.cast(manager.getRunningTasks(100), ArrayList);
    const count = Number(ArrayList.size.overload().call(tasks));
    let removed = 0;
    for (let index = 0; index < count; index += 1) {
      const task = Java.cast(ArrayList.get.overload("int").call(tasks, index), RunningTaskInfo);
      const base = task.baseActivity.value;
      const top = task.topActivity.value;
      const basePackage = base === null ? "" : String(base.getPackageName());
      const topPackage = top === null ? "" : String(top.getPackageName());
      if (basePackage !== packageName && topPackage !== packageName) {
        continue;
      }
      const taskId = Number(task.id.value);
      const result = Boolean(service.removeTask.overload("int").call(service, taskId));
      if (result) {
        removed += 1;
      }
      log(`task_remove_result package=${packageName} task_id=${taskId}`
        + ` result=${result} reason=${reason}`);
    }
    log(`task_remove_complete package=${packageName} removed=${removed} reason=${reason}`);
    return removed;
  } catch (error) {
    log(`task_remove_failed package=${packageName} reason=${reason} error=${error}`);
    return 0;
  }
}

export function hasRunningTaskForPackage(
  context: any,
  packageName: string,
  log: TargetLog,
): boolean {
  try {
    const ActivityManager = Java.use("android.app.ActivityManager");
    const ArrayList = Java.use("java.util.ArrayList");
    const RunningTaskInfo = Java.use("android.app.ActivityManager$RunningTaskInfo");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    const tasks = Java.cast(manager.getRunningTasks(100), ArrayList);
    const count = Number(ArrayList.size.overload().call(tasks));
    for (let index = 0; index < count; index += 1) {
      const task = Java.cast(ArrayList.get.overload("int").call(tasks, index), RunningTaskInfo);
      const base = task.baseActivity.value;
      const top = task.topActivity.value;
      const basePackage = base === null ? "" : String(base.getPackageName());
      const topPackage = top === null ? "" : String(top.getPackageName());
      if (basePackage === packageName || topPackage === packageName) {
        return true;
      }
    }
    return false;
  } catch (error) {
    log(`task_query_failed package=${packageName} error=${error}`);
    return false;
  }
}

export function getTargetTaskDisplayState(
  context: any,
  packageName: string,
  expectedDisplayId: number,
  log: TargetLog,
): TargetTaskDisplayState {
  const state: TargetTaskDisplayState = { expectedTaskIds: [], unexpectedTasks: [] };
  try {
    const ActivityManager = Java.use("android.app.ActivityManager");
    const ArrayList = Java.use("java.util.ArrayList");
    const RunningTaskInfo = Java.use("android.app.ActivityManager$RunningTaskInfo");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    const tasks = Java.cast(manager.getRunningTasks(100), ArrayList);
    let stackDisplays: Map<number, number> | null = null;
    const count = Number(ArrayList.size.overload().call(tasks));
    for (let index = 0; index < count; index += 1) {
      const task = Java.cast(ArrayList.get.overload("int").call(tasks, index), RunningTaskInfo);
      const base = task.baseActivity.value;
      const top = task.topActivity.value;
      const basePackage = base === null ? "" : String(base.getPackageName());
      const topPackage = top === null ? "" : String(top.getPackageName());
      if (basePackage !== packageName && topPackage !== packageName) {
        continue;
      }
      const taskId = Number(task.id.value);
      let displayId = directTaskDisplayId(task);
      let stackId = -1;
      if (displayId <= 0) {
        stackId = taskStackId(task);
        if (stackDisplays === null) {
          stackDisplays = getStackDisplayMap(log);
        }
        displayId = stackDisplays.get(stackId) ?? displayId;
        // Some Android 9 vehicle builds report display 0 for ActivityView tasks and stacks.
        if (displayId <= 0 && stackId > 0) {
          displayId = expectedDisplayId;
        }
      }
      if (displayId === expectedDisplayId) {
        state.expectedTaskIds.push(taskId);
      } else {
        state.unexpectedTasks.push({ taskId, displayId, stackId });
      }
    }
  } catch (error) {
    log(`task_display_query_failed package=${packageName}`
      + ` expected_display=${expectedDisplayId} error=${error}`);
  }
  return state;
}

export function removeTasksById(
  taskIds: number[],
  packageName: string,
  reason: string,
  log: TargetLog,
): number {
  if (taskIds.length === 0) {
    return 0;
  }
  try {
    const ActivityManager = Java.use("android.app.ActivityManager");
    const service = ActivityManager.getService.overload().call(ActivityManager);
    let removed = 0;
    for (const taskId of taskIds) {
      const result = Boolean(service.removeTask.overload("int").call(service, taskId));
      if (result) {
        removed += 1;
      }
      log(`task_remove_result package=${packageName} task_id=${taskId}`
        + ` result=${result} reason=${reason}`);
    }
    return removed;
  } catch (error) {
    log(`task_remove_ids_failed package=${packageName} reason=${reason} error=${error}`);
    return 0;
  }
}

export function findPackageProcessIds(
  context: any,
  packageName: string,
  log: TargetLog,
): number[] {
  try {
    const ActivityManager = Java.use("android.app.ActivityManager");
    const ArrayList = Java.use("java.util.ArrayList");
    const RunningAppProcessInfo = Java.use(
      "android.app.ActivityManager$RunningAppProcessInfo");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    const rawProcesses = manager.getRunningAppProcesses();
    if (rawProcesses === null) {
      log(`target_process_query_complete package=${packageName} pids=none`);
      return [];
    }
    const processes = Java.cast(rawProcesses, ArrayList);
    const count = Number(ArrayList.size.overload().call(processes));
    const processIds: number[] = [];
    for (let index = 0; index < count; index += 1) {
      const process = Java.cast(
        ArrayList.get.overload("int").call(processes, index), RunningAppProcessInfo);
      const processName = String(process.processName.value);
      if (processName !== packageName && !processName.startsWith(`${packageName}:`)) {
        continue;
      }
      processIds.push(Number(process.pid.value));
    }
    log(`target_process_query_complete package=${packageName}`
      + ` pids=${processIds.length === 0 ? "none" : processIds.join(",")}`);
    return processIds;
  } catch (error) {
    log(`target_process_query_failed package=${packageName} error=${error}`);
    return [];
  }
}

export function waitForOriginalProcessExit(
  context: any,
  packageName: string,
  originalProcessIds: number[],
  pollIntervalMs: number,
  timeoutMs: number,
  log: TargetLog,
  onComplete: (timedOut: boolean) => void,
): any[] {
  const startedAt = Date.now();
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const PollRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityTargetStopPoll${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        const runningProcessIds = new Set(
          findPackageProcessIds(context, packageName, log));
        const remainingProcessIds = originalProcessIds.filter(
          (processId) => runningProcessIds.has(processId));
        if (remainingProcessIds.length === 0) {
          onComplete(false);
          return;
        }
        if (Date.now() - startedAt >= timeoutMs) {
          log(`target_stop_wait_timeout package=${packageName}`
            + ` remaining_pids=${remainingProcessIds.join(",")}`);
          onComplete(true);
          return;
        }
        handler.postDelayed(runnable, pollIntervalMs);
      },
    },
  });
  const runnable = PollRunnable.$new();
  handler.postDelayed(runnable, pollIntervalMs);
  return [handler, runnable];
}

export function requestTargetProcessStop(
  context: any,
  packageName: string,
  reason: string,
  log: TargetLog,
): void {
  try {
    const Intent = Java.use("android.content.Intent");
    const intent = Intent.$new(ACTION_STOP_TARGET);
    intent.putExtra(EXTRA_TARGET_PACKAGE, packageName);
    context.sendBroadcast(intent);
    log(`target_stop_broadcast_sent package=${packageName} reason=${reason}`);
  } catch (error) {
    log(`target_stop_broadcast_failed package=${packageName} reason=${reason} error=${error}`);
  }
}

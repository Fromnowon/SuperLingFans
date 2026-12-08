import Java from "frida-java-bridge";
import {
  LaunchTarget,
  TargetLog,
  componentKey,
  getTargetTaskDisplayState,
  removeTasksById,
} from "./system_alert_activityview_targets.js";

const TARGET_TASK_POLL_MS = 100;
const TARGET_TASK_STABLE_MS = 300;
const TARGET_LAUNCH_TIMEOUT_MS = 10000;
const TARGET_FAILURE_VISIBLE_MS = 1200;
const TARGET_DISPLAY_GUARD_POLL_MS = 250;
const TARGET_WRONG_DISPLAY_STABLE_MS = 500;
const SYSTEM_TARGET_STABLE_MS = 1500;

export function watchTargetLaunch(
  context: any,
  target: LaunchTarget,
  expectedDisplayId: number,
  isActive: () => boolean,
  onStable: () => void,
  onFailure: (reason: string) => void,
  log: TargetLog,
  isSystemTargetConfirmed?: () => boolean,
): any[] {
  const startedAt = Date.now();
  let firstSeenAt: number | null = null;
  let wrongDisplaySeenAt: number | null = null;
  let systemTargetSeenAt: number | null = null;
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const PollRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityLaunchPoll${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        if (!isActive()) {
          return;
        }
        const now = Date.now();
        const state = getTargetTaskDisplayState(
          context, target.packageName, expectedDisplayId, log);
        if (state.unexpectedTasks.length > 0) {
          const escaped = state.unexpectedTasks;
          if (state.expectedTaskIds.length === 0) {
            if (wrongDisplaySeenAt === null) {
              wrongDisplaySeenAt = now;
              log(`target_task_wrong_display_pending component=${componentKey(target)}`
                + ` expected_display=${expectedDisplayId}`
                + ` actual=${escaped.map((task) => task.displayId).join(",")}`
                + ` stack=${escaped.map((task) => task.stackId).join(",")}`);
            } else if (now - wrongDisplaySeenAt >= TARGET_WRONG_DISPLAY_STABLE_MS) {
              removeTasksById(
                escaped.map((task) => task.taskId),
                target.packageName,
                "escaped_display",
                log,
              );
              log(`target_task_escaped component=${componentKey(target)}`
                + ` expected_display=${expectedDisplayId}`
                + ` actual=${escaped.map((task) => task.displayId).join(",")}`);
              onFailure("task_wrong_display");
              return;
            }
          } else {
            removeTasksById(
              escaped.map((task) => task.taskId),
              target.packageName,
              "escaped_display_with_expected_task",
              log,
            );
          }
        } else {
          wrongDisplaySeenAt = null;
        }
        if (state.expectedTaskIds.length > 0) {
          if (firstSeenAt === null) {
            firstSeenAt = now;
            log(`target_task_detected component=${componentKey(target)}`
              + ` display_id=${expectedDisplayId}`);
          } else if (now - firstSeenAt >= TARGET_TASK_STABLE_MS) {
            onStable();
            return;
          }
        } else {
          firstSeenAt = null;
        }
        if (isSystemTargetConfirmed !== undefined && isSystemTargetConfirmed()) {
          if (systemTargetSeenAt === null) {
            systemTargetSeenAt = now;
            log(`target_system_confirmation_pending component=${componentKey(target)}`
              + ` display_id=${expectedDisplayId}`);
          } else if (now - systemTargetSeenAt >= SYSTEM_TARGET_STABLE_MS) {
            log(`target_system_confirmation_stable component=${componentKey(target)}`
              + ` display_id=${expectedDisplayId} stable_ms=${SYSTEM_TARGET_STABLE_MS}`);
            onStable();
            return;
          }
        } else {
          systemTargetSeenAt = null;
        }
        if (now - startedAt >= TARGET_LAUNCH_TIMEOUT_MS) {
          onFailure("task_timeout");
          return;
        }
        handler.postDelayed(runnable, TARGET_TASK_POLL_MS);
      },
    },
  });
  const runnable = PollRunnable.$new();
  handler.postDelayed(runnable, TARGET_TASK_POLL_MS);
  return [handler, runnable];
}

export function scheduleLaunchFailureRecovery(callback: () => void): any[] {
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const FailureRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityLaunchFailure${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: { run(): void { callback(); } },
  });
  const runnable = FailureRunnable.$new();
  handler.postDelayed(runnable, TARGET_FAILURE_VISIBLE_MS);
  return [handler, runnable];
}

export function watchTargetDisplayGuard(
  context: any,
  target: LaunchTarget,
  expectedDisplayId: number,
  isActive: () => boolean,
  onEscape: (actualDisplayIds: number[]) => void,
  log: TargetLog,
): any[] {
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const GuardRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityDisplayGuard${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        if (!isActive()) {
          return;
        }
        const state = getTargetTaskDisplayState(
          context, target.packageName, expectedDisplayId, log);
        if (state.unexpectedTasks.length > 0) {
          const escaped = state.unexpectedTasks;
          removeTasksById(
            escaped.map((task) => task.taskId),
            target.packageName,
            "runtime_escaped_display",
            log,
          );
          const actualDisplayIds = escaped.map((task) => task.displayId);
          log(`runtime_task_escaped component=${componentKey(target)}`
            + ` expected_display=${expectedDisplayId}`
            + ` actual=${actualDisplayIds.join(",")}`);
          onEscape(actualDisplayIds);
          return;
        }
        handler.postDelayed(runnable, TARGET_DISPLAY_GUARD_POLL_MS);
      },
    },
  });
  const runnable = GuardRunnable.$new();
  handler.postDelayed(runnable, TARGET_DISPLAY_GUARD_POLL_MS);
  return [handler, runnable];
}

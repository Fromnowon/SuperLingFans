import Java from "frida-java-bridge";
import { LaunchTarget, componentKey, findPackageProcessIds, loadLaunchTargets,
  persistSelectedTarget, removeTasksForPackage, requestTargetProcessStop, restoreSelectedTarget, targetIntent, waitForOriginalProcessExit } from "./system_alert_activityview_targets.js";
import { PickerGeometry, PickerView, createPickerView, hidePickerTransition,
  schedulePickerPopulation, showPickerTransition, updatePickerTransition } from "./system_alert_activityview_picker.js";
import { TRANSITION_TAG, TransitionView, createTransitionView, removeTransitionView, updateTransitionMessage } from "./system_alert_activityview_transition.js";
import { scheduleLaunchFailureRecovery, watchTargetDisplayGuard, watchTargetLaunch } from "./system_alert_activityview_launch.js";
import { createOverlayWindowContent } from "./system_alert_activityview_window.js";
import { createOverlayPopupMenu } from "./system_alert_activityview_menu.js";
import { DEFAULT_DISPLAY_DENSITY, persistDisplayDensity, resizeActivityViewDisplay,
  restoreDisplayDensity, scheduleActivityViewDisplayResize } from "./system_alert_activityview_density.js";
import { LaunchButtonView, createLaunchButton } from "./system_alert_activityview_button.js";
import { dismissPreviousWindowAfterFirstFrame } from "./system_alert_activityview_handoff.js";
import { beginTargetSession, bindTargetDisplay, endTargetSession,
  readResidualTargetPackages } from "./system_alert_activityview_session.js";
import { getActivityViewDisplayId, startActivityOnDisplay } from "./system_alert_activityview_display.js";
import { MAX_OVERLAY_INSTANCES, OverlayInstance, createOverlayInstance,
  hasTargetPackage, removeOverlayInstance } from "./system_alert_activityview_instances.js";
import { EmbeddedActivityHost, EmbeddedActivityHostCallbacks,
  releaseEmbeddedActivityHostView } from "./system_alert_activityview_host.js";
import { OVERLAY_STACK_TAG, OverlayWindowStack,
  createOverlayWindowStack } from "./system_alert_activityview_stack.js";
import { readPreLaunchBrightness,
  scheduleBrightnessCalibration } from "./system_alert_activityview_brightness.js";

const TAG = "[LINGFANS_SYSTEM_ALERT_ACTIVITYVIEW]";
const LOG_TAG = "LINGFANS_ALERT_ACTIVITYVIEW";
const OVERLAY_TAG = "lingfans_system_alert_activityview_overlay";
const LAUNCH_BUTTON_TAG = "lingfans_system_alert_activityview_launch_button";
const ACTIVITY_VIEW_TAG = "lingfans_system_alert_activityview_content";
const PICKER_TAG = "lingfans_system_alert_activityview_picker";
const HOST_PACKAGE = "com.zzh.superlingfans";
const INITIAL_X = 260;
const INITIAL_Y = 150;
const INITIAL_WIDTH = 1020;
const INITIAL_HEIGHT = 560;
const MIN_WIDTH = 300;
const MIN_HEIGHT = 300;
const TARGET_STOP_POLL_MS = 100;
const TARGET_STOP_TIMEOUT_MS = 1500;
const TARGET_TASK_STABLE_MS = 300;

export interface OverlayDebugControlConfig {
  action: string;
  enabledProperty: string;
  targetDisplayProperty?: string;
}

const TYPE_APPLICATION_OVERLAY = 2038;
const FLAG_NOT_FOCUSABLE = 0x00000008;
const FLAG_NOT_TOUCH_MODAL = 0x00000020;
const FLAG_LAYOUT_IN_SCREEN = 0x00000100;
const FLAG_HARDWARE_ACCELERATED = 0x01000000;
const OVERLAY_FLAGS = FLAG_NOT_FOCUSABLE
  | FLAG_NOT_TOUCH_MODAL
  | FLAG_LAYOUT_IN_SCREEN
  | FLAG_HARDWARE_ACCELERATED;

let retainedLaunchButtonView: LaunchButtonView | null = null;
let retainedPickerRoot: any | null = null;
let retainedPickerView: PickerView | null = null;
let retainedPickerListeners: any[] = [];
let retainedPickerTransition: TransitionView | null = null;
let overlayCreatePending = false;
let pickerLaunchPending = false;
let launchTransactionId = 0;
let selectedTarget: LaunchTarget | null = null;
let retainedThemeReceiver: any | null = null;
let retainedDebugReceiver: any | null = null;
let currentOverlayDensity = DEFAULT_DISPLAY_DENSITY;
let cachedLaunchTargets: LaunchTarget[] = [];
const overlayInstances: OverlayInstance[] = [];
let overlayWindowStack: OverlayWindowStack | null = null;
let debugControlConfig: OverlayDebugControlConfig | null = null;
let controllerContext: any | null = null;
let controllerWindowManager: any | null = null;
let controllerBounds: { width: number; height: number } | null = null;

export function configureOverlayDebugControl(config: OverlayDebugControlConfig): void {
  debugControlConfig = config;
  if (controllerContext !== null && controllerWindowManager !== null && controllerBounds !== null) {
    registerDebugReceiver(controllerContext, controllerWindowManager, controllerBounds);
  }
}

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i(LOG_TAG, message);
  } catch (_error) {
    // stdout remains available during direct injection.
  }
}

function showToast(context: any, message: string): void {
  const Toast = Java.use("android.widget.Toast");
  const JString = Java.use("java.lang.String");
  Toast.makeText(context, JString.$new(message), 0).show();
}

function isSystemTargetDisplayConfirmed(target: LaunchTarget, displayId: number): boolean {
  const property = debugControlConfig === null
    ? undefined : debugControlConfig.targetDisplayProperty;
  if (property === undefined || displayId <= 0) {
    return false;
  }
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    const mappings = String(SystemProperties.get(property, ""));
    return mappings.split(",").some((entry) => {
      const separator = entry.lastIndexOf("=");
      return separator > 0
        && entry.substring(0, separator) === target.packageName
        && Number(entry.substring(separator + 1)) === displayId;
    });
  } catch (error) {
    log(`target_system_confirmation_failed package=${target.packageName}`
      + ` display_id=${displayId} error=${error}`);
    return false;
  }
}

function clearResidualTargetDisplayMappings(packageNames: string[]): void {
  const property = debugControlConfig === null
    ? undefined : debugControlConfig.targetDisplayProperty;
  if (property === undefined || packageNames.length === 0) {
    return;
  }
  try {
    const stalePackages = new Set(packageNames);
    const SystemProperties = Java.use("android.os.SystemProperties");
    const before = String(SystemProperties.get(property, ""));
    const retained = before.split(",").filter((entry) => {
      const separator = entry.lastIndexOf("=");
      return separator > 0 && !stalePackages.has(entry.substring(0, separator));
    });
    const after = retained.join(",");
    SystemProperties.set(property, after);
    log(`residual_target_mappings_cleared packages=${packageNames.join(",")}`
      + ` before=${before || "none"} after=${after || "none"}`);
  } catch (error) {
    log(`residual_target_mappings_clear_failed packages=${packageNames.join(",")}`
      + ` error=${error}`);
  }
}

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(value, maximum));
}

function defaultOverlayGeometry(bounds: { width: number; height: number }): PickerGeometry {
  const width = clamp(INITIAL_WIDTH, MIN_WIDTH, bounds.width);
  const height = clamp(INITIAL_HEIGHT, MIN_HEIGHT, bounds.height);
  return {
    x: clamp(INITIAL_X, 0, bounds.width - width),
    y: clamp(INITIAL_Y, 0, bounds.height - height),
    width,
    height,
  };
}

function nextOverlayGeometry(bounds: { width: number; height: number }): PickerGeometry {
  const base = defaultOverlayGeometry(bounds);
  const offset = overlayInstances.length * 42;
  return normalizeGeometry({
    x: base.x + offset,
    y: base.y + offset,
    width: base.width,
    height: base.height,
  }, bounds);
}

function normalizeGeometry(
  geometry: PickerGeometry,
  bounds: { width: number; height: number },
): PickerGeometry {
  const width = clamp(geometry.width, MIN_WIDTH, bounds.width);
  const height = clamp(geometry.height, MIN_HEIGHT, bounds.height);
  return {
    x: clamp(geometry.x, 0, bounds.width - width),
    y: clamp(geometry.y, 0, bounds.height - height),
    width,
    height,
  };
}

function displayBounds(windowManager: any, context: any): { width: number; height: number } {
  const Point = Java.use("android.graphics.Point");
  const point = Point.$new();
  try {
    windowManager.getDefaultDisplay().getRealSize(point);
    const width = Number(point.x.value);
    const height = Number(point.y.value);
    if (width > 0 && height > 0) {
      return { width, height };
    }
  } catch (_error) {
    // Fall through to resource metrics.
  }
  const metrics = context.getResources().getDisplayMetrics();
  return {
    width: Number(metrics.widthPixels.value),
    height: Number(metrics.heightPixels.value),
  };
}

function releaseActivityView(activityView: EmbeddedActivityHost | null, reason: string): void {
  if (activityView === null) {
    return;
  }
  try {
    activityView.release();
    log(`activity_view_released reason=${reason}`);
  } catch (error) {
    log(`activity_view_release_failed reason=${reason} error=${error}`);
  }
}

function addWindow(windowManager: any, view: any, params: any): void {
  const WindowManagerImpl = Java.use("android.view.WindowManagerImpl");
  WindowManagerImpl.addView.overload(
    "android.view.View", "android.view.ViewGroup$LayoutParams")
    .call(windowManager, view, params);
}

function removeWindow(windowManager: any, view: any): void {
  const WindowManagerImpl = Java.use("android.view.WindowManagerImpl");
  WindowManagerImpl.removeViewImmediate.overload("android.view.View")
    .call(windowManager, view);
}

function promoteOverlayWindow(instance: OverlayInstance, reason: string): void {
  if (instance.closePending || instance.root === null || overlayWindowStack === null
    || overlayInstances[overlayInstances.length - 1] === instance) {
    return;
  }
  try {
    overlayWindowStack.promote(instance.root);
    removeOverlayInstance(overlayInstances, instance);
    overlayInstances.push(instance);
    log(`overlay_promoted id=${instance.id} reason=${reason}`
      + ` order=${overlayInstances.map((item) => item.id).join(",")}`);
  } catch (error) {
    log(`overlay_promote_failed id=${instance.id} reason=${reason} error=${error}`);
  }
}

function releaseEmbeddedHostsInTree(view: any): void {
  if (String(view.getTag()) === ACTIVITY_VIEW_TAG) {
    releaseEmbeddedActivityHostView(view, log);
    return;
  }
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    const group = Java.cast(view, ViewGroup);
    for (let index = 0; index < Number(group.getChildCount()); index += 1) {
      releaseEmbeddedHostsInTree(group.getChildAt(index));
    }
  } catch (_error) {
    // Leaf views do not contain embedded hosts.
  }
}

function removePreviousWindows(windowManager: any): void {
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const ArrayList = Java.use("java.util.ArrayList");
    const Class = Java.use("java.lang.Class");
    const ReflectField = Java.use("java.lang.reflect.Field");
    log("previous_windows_stage=resolve_field");
    const rawViewsField = Class.getDeclaredField.overload("java.lang.String")
      .call(WindowManagerGlobal.class, "mViews");
    const viewsField = Java.cast(rawViewsField, ReflectField);
    ReflectField.setAccessible.overload("boolean").call(viewsField, true);
    log("previous_windows_stage=resolve_global");
    const global = WindowManagerGlobal.getInstance.overload().call(WindowManagerGlobal);
    const rawViews = ReflectField.get.overload("java.lang.Object").call(viewsField, global);
    const views = Java.cast(rawViews, ArrayList);
    const View = Java.use("android.view.View");
    const viewCount = Number(ArrayList.size.overload().call(views));
    log(`previous_windows_stage=scan count=${viewCount}`);
    for (let index = viewCount - 1; index >= 0; index -= 1) {
      const rawView = ArrayList.get.overload("int").call(views, index);
      const view = Java.cast(rawView, View);
      const viewTag = String(view.getTag());
      if (viewTag !== OVERLAY_TAG && viewTag !== LAUNCH_BUTTON_TAG
        && viewTag !== PICKER_TAG && viewTag !== TRANSITION_TAG
        && viewTag !== OVERLAY_STACK_TAG) {
        continue;
      }
      try {
        const ViewGroup = Java.use("android.view.ViewGroup");
        if (viewTag === OVERLAY_TAG || viewTag === PICKER_TAG
          || viewTag === OVERLAY_STACK_TAG) {
          const group = Java.cast(view, ViewGroup);
          const transition = group.findViewWithTag(TRANSITION_TAG);
          if (transition !== null) {
            group.removeView(transition);
            log(`previous_transition_removed parent=${viewTag}`);
          }
          releaseEmbeddedHostsInTree(group);
        }
      } catch (_error) {
        // Removing the root still detaches all children.
      }
      removeWindow(windowManager, view);
      log(`previous_window_removed tag=${viewTag} index=${index}`);
    }
  } catch (error) {
    log(`previous_windows_scan_failed error=${error}`);
  }
}

function dismissPicker(windowManager: any, reason: string): void {
  if (retainedPickerRoot === null) {
    return;
  }
  if (retainedPickerTransition !== null) {
    hidePickerTransition(retainedPickerRoot, retainedPickerTransition);
    retainedPickerTransition = null;
  }
  try {
    removeWindow(windowManager, retainedPickerRoot);
    log(`picker_dismissed reason=${reason}`);
  } catch (error) {
    log(`picker_dismiss_failed reason=${reason} error=${error}`);
  }
  if (retainedPickerView !== null) {
    retainedPickerView.release();
  }
  retainedPickerRoot = null;
  retainedPickerView = null;
  retainedPickerListeners = [];
}

function dismissOverlayMenu(instance: OverlayInstance, reason: string): void {
  if (instance.menu === null) {
    return;
  }
  try {
    instance.menu.popup.dismiss();
    log(`overlay_menu_dismissed id=${instance.id} reason=${reason}`);
  } catch (error) {
    log(`overlay_menu_dismiss_failed id=${instance.id} reason=${reason} error=${error}`);
  }
  instance.menu = null;
}

function closeOverlay(
  context: any,
  windowManager: any,
  instance: OverlayInstance,
  reason: string,
  onClosed?: () => void,
  showClosingTransition = true,
): void {
  if (instance.closePending) {
    log(`overlay_close_skipped id=${instance.id} pending=true reason=${reason}`);
    return;
  }
  dismissOverlayMenu(instance, reason);
  const cancelsActiveLaunch = instance.launchPending
    && instance.transactionId === launchTransactionId;
  instance.closePending = true;
  instance.launchPending = false;
  if (cancelsActiveLaunch) {
    launchTransactionId += 1;
    pickerLaunchPending = false;
    log(`target_launch_cancelled id=${instance.id} reason=${reason}`);
  }
  if (showClosingTransition && instance.root !== null && instance.transition === null) {
    instance.transition = createTransitionView(
      context, instance.geometry.width, instance.geometry.height, "正在关闭…");
    const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
    instance.root.addView(instance.transition.root, FrameLayoutParams.$new(-1, -1));
    log(`close_transition_shown id=${instance.id} reason=${reason}`);
  }
  const targetToStop = instance.target;
  const originalProcessIds = findPackageProcessIds(context, targetToStop.packageName, log);
  const startedAt = Date.now();

  const finalizeClose = (timedOut: boolean): void => {
    log(`target_stop_wait_complete id=${instance.id} package=${targetToStop.packageName}`
      + ` original_pids=${originalProcessIds.length === 0
        ? "none" : originalProcessIds.join(",")}`
      + ` timed_out=${timedOut} elapsed_ms=${Date.now() - startedAt}`);
    removeTasksForPackage(context, targetToStop.packageName, reason, log);
    releaseActivityView(instance.activityView, reason);
    if (instance.root !== null && instance.transition !== null) {
      removeTransitionView(instance.root, instance.transition);
      instance.transition = null;
    }
    if (instance.root !== null) {
      try {
        if (overlayWindowStack !== null) {
          overlayWindowStack.remove(instance.root);
        }
        log(`overlay_closed id=${instance.id} reason=${reason}`);
      } catch (error) {
        log(`overlay_close_failed id=${instance.id} reason=${reason} error=${error}`);
      }
    }
    instance.root = null;
    instance.windowParams = null;
    instance.activityView = null;
    if (instance.chrome !== null) {
      instance.chrome.release();
      instance.chrome = null;
    }
    instance.callback = null;
    instance.listeners = [];
    instance.closeHandler = null;
    instance.closeRunnable = null;
    instance.closePending = false;
    removeOverlayInstance(overlayInstances, instance);
    if (overlayWindowStack !== null && overlayWindowStack.isEmpty()) {
      overlayWindowStack.release();
      overlayWindowStack = null;
    }
    endTargetSession(context, targetToStop.packageName, log);
    if (onClosed !== undefined) {
      onClosed();
    }
  };

  requestTargetProcessStop(context, targetToStop.packageName, reason, log);
  if (originalProcessIds.length === 0) {
    finalizeClose(false);
    return;
  }

  const retainedWait = waitForOriginalProcessExit(
    context,
    targetToStop.packageName,
    originalProcessIds,
    TARGET_STOP_POLL_MS,
    TARGET_STOP_TIMEOUT_MS,
    log,
    finalizeClose,
  );
  instance.closeHandler = retainedWait[0];
  instance.closeRunnable = retainedWait[1];
}

function launchTarget(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  target: LaunchTarget,
  geometry: PickerGeometry,
  replacement: OverlayInstance | null,
  source: string,
): boolean {
  if (pickerLaunchPending || overlayCreatePending) {
    log(`target_launch_skipped source=${source} launch_pending=${pickerLaunchPending}`
      + ` create_pending=${overlayCreatePending}`);
    return false;
  }
  if (replacement === null && (overlayInstances.length >= MAX_OVERLAY_INSTANCES
      || hasTargetPackage(overlayInstances, target.packageName))) {
    log(`target_launch_blocked source=${source} count=${overlayInstances.length}`
      + ` duplicate=${hasTargetPackage(overlayInstances, target.packageName)}`);
    return false;
  }
  selectedTarget = target;
  persistSelectedTarget(context, target, log);
  pickerLaunchPending = true;
  const transactionId = ++launchTransactionId;
  if (retainedPickerRoot !== null) {
    retainedPickerTransition = showPickerTransition(
      context, retainedPickerRoot, geometry, `正在打开 ${target.label}…`);
    log(`launch_transition_shown location=picker component=${componentKey(target)}`);
  }
  if (replacement !== null) {
    closeOverlay(context, windowManager, replacement, "switch_target", () => {
      showOverlay(context, windowManager, bounds, target, geometry, transactionId);
    }, false);
  } else {
    showOverlay(context, windowManager, bounds, target, geometry, transactionId);
  }
  log(`target_launch_dispatched source=${source} component=${componentKey(target)}`);
  return true;
}

function showTargetPicker(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  replacement: OverlayInstance | null = null,
): void {
  if (pickerLaunchPending || overlayCreatePending) {
    log(`picker_show_skipped launch_pending=${pickerLaunchPending}`
      + ` create_pending=${overlayCreatePending}`);
    return;
  }
  if (replacement === null && overlayInstances.length >= MAX_OVERLAY_INSTANCES) {
    showToast(context, `最多可同时打开 ${MAX_OVERLAY_INSTANCES} 个小窗`);
    log(`picker_show_blocked limit=${MAX_OVERLAY_INSTANCES}`);
    return;
  }
  if (retainedPickerRoot !== null) {
    log("picker_show_skipped already_visible=true");
    return;
  }
  const allTargets = cachedLaunchTargets.length === 0
    ? loadLaunchTargets(context, log) : cachedLaunchTargets;
  const targets = allTargets.filter((target) => !hasTargetPackage(
    overlayInstances, target.packageName, replacement));
  log(`launch_targets_cache_hit count=${targets.length}`);
  const geometry = replacement === null
    ? nextOverlayGeometry(bounds) : normalizeGeometry(replacement.geometry, bounds);
  const picker = createPickerView(
    context,
    geometry,
    targets,
    replacement === null ? selectedTarget : replacement.target,
    TYPE_APPLICATION_OVERLAY,
    OVERLAY_FLAGS,
    PICKER_TAG,
    log,
    {
      onClose(): void {
        if (pickerLaunchPending) {
          log("picker_close_skipped launch_pending=true");
          return;
        }
        dismissPicker(windowManager, "cancel");
      },
      onSelect(target: LaunchTarget): void {
        if (pickerLaunchPending) {
          log("picker_select_skipped launch_pending=true");
          return;
        }
        picker.stopPopulation();
        launchTarget(
          context, windowManager, bounds, target, geometry, replacement, "picker");
      },
    },
  );
  addWindow(windowManager, picker.root, picker.params);
  retainedPickerRoot = picker.root;
  retainedPickerView = picker;
  retainedPickerListeners = picker.retained;
  log(`picker_added count=${targets.length} x=${picker.params.x.value}`
    + ` y=${picker.params.y.value} width=${geometry.width} height=${geometry.height}`
    + ` columns=${picker.columns} icon=${picker.iconSize} night=${picker.night}`);
  schedulePickerPopulation(picker, () => retainedPickerView === picker);
}

function updateOverlayBounds(
  instance: OverlayInstance,
  root: any,
  params: any,
  screenWidth: number,
  screenHeight: number,
): void {
  const width = clamp(Number(params.width.value), MIN_WIDTH, screenWidth);
  const height = clamp(Number(params.height.value), MIN_HEIGHT, screenHeight);
  const x = clamp(instance.geometry.x, 0, screenWidth - width);
  const y = clamp(instance.geometry.y, 0, screenHeight - height);
  params.width.value = width;
  params.height.value = height;
  instance.geometry = { x, y, width, height };
  if (overlayWindowStack !== null) {
    overlayWindowStack.update(root, params, instance.geometry);
  }
}

function createDragListener(
  context: any,
  windowManager: any,
  instance: OverlayInstance,
  root: any,
  params: any,
  screenWidth: number,
  screenHeight: number,
  onTap: () => void,
): any {
  let downRawX = 0;
  let downRawY = 0;
  let downX = 0;
  let downY = 0;
  let dragging = false;
  let touchSlop = 8;
  try {
    touchSlop = Number(Java.use("android.view.ViewConfiguration")
      .get(context).getScaledTouchSlop());
  } catch (_error) {
    touchSlop = 8;
  }
  const OnTouchListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewDrag${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(_view: any, event: any): boolean {
        const action = Number(event.getActionMasked());
        if (action === 0) {
          promoteOverlayWindow(instance, "header_touch");
          downRawX = Number(event.getRawX());
          downRawY = Number(event.getRawY());
          downX = instance.geometry.x;
          downY = instance.geometry.y;
          dragging = false;
          return true;
        }
        if (action === 2) {
          const deltaX = Number(event.getRawX()) - downRawX;
          const deltaY = Number(event.getRawY()) - downRawY;
          if (!dragging && Math.hypot(deltaX, deltaY) > touchSlop) {
            dragging = true;
            dismissOverlayMenu(instance, "handle_drag_started");
          }
          if (!dragging) {
            return true;
          }
          instance.geometry.x = Math.round(downX + deltaX);
          instance.geometry.y = Math.round(downY + deltaY);
          updateOverlayBounds(instance, root, params, screenWidth, screenHeight);
          return true;
        }
        if (action === 1) {
          updateOverlayBounds(instance, root, params, screenWidth, screenHeight);
          if (dragging) {
            log(`move_finished x=${instance.geometry.x} y=${instance.geometry.y}`
              + ` width=${params.width.value} height=${params.height.value}`);
          } else {
            onTap();
          }
          dragging = false;
          return true;
        }
        if (action === 3) {
          updateOverlayBounds(instance, root, params, screenWidth, screenHeight);
          dragging = false;
          return true;
        }
        return false;
      },
    },
  });
  return OnTouchListener.$new();
}

function createResizeListener(
  windowManager: any,
  instance: OverlayInstance,
  root: any,
  params: any,
  screenWidth: number,
  screenHeight: number,
  activityView: any,
): any {
  let downRawX = 0;
  let downRawY = 0;
  let downWidth = 0;
  let downHeight = 0;
  const OnTouchListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewResize${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(_view: any, event: any): boolean {
        const action = Number(event.getActionMasked());
        if (action === 0) {
          promoteOverlayWindow(instance, "resize_touch");
          downRawX = Number(event.getRawX());
          downRawY = Number(event.getRawY());
          downWidth = Number(params.width.value);
          downHeight = Number(params.height.value);
          return true;
        }
        if (action === 2) {
          const maximumWidth = screenWidth - instance.geometry.x;
          const maximumHeight = screenHeight - instance.geometry.y;
          params.width.value = clamp(
            Math.round(downWidth + Number(event.getRawX()) - downRawX), MIN_WIDTH, maximumWidth);
          params.height.value = clamp(
            Math.round(downHeight + Number(event.getRawY()) - downRawY), MIN_HEIGHT, maximumHeight);
          updateOverlayBounds(instance, root, params, screenWidth, screenHeight);
          return true;
        }
        if (action === 1 || action === 3) {
          updateOverlayBounds(instance, root, params, screenWidth, screenHeight);
          resizeActivityViewDisplay(
            activityView,
            Number(params.width.value),
            Number(params.height.value),
            instance.density,
            log,
          );
          log(`resize_finished x=${instance.geometry.x} y=${instance.geometry.y}`
            + ` width=${params.width.value} height=${params.height.value}`);
          return true;
        }
        return false;
      },
    },
  });
  return OnTouchListener.$new();
}

function showOverlayMenu(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  instance: OverlayInstance,
  anchor: any,
): void {
  if (instance.launchPending || instance.closePending) {
    log(`overlay_menu_skipped id=${instance.id} launch_pending=${instance.launchPending}`
      + ` close_pending=${instance.closePending}`);
    return;
  }
  if (instance.menu !== null) {
    dismissOverlayMenu(instance, "toggle");
    return;
  }
  for (const other of overlayInstances) {
    if (other !== instance) {
      dismissOverlayMenu(other, "other_menu_opened");
    }
  }
  instance.menu = createOverlayPopupMenu(
    context,
    instance.target,
    anchor,
    bounds,
    instance.density,
    () => {
      dismissOverlayMenu(instance, "switch_selected");
      showTargetPicker(context, windowManager, bounds, instance);
    },
    () => {
      closeOverlay(context, windowManager, instance, "close");
    },
    (density) => {
      currentOverlayDensity = persistDisplayDensity(context, density, log);
      instance.density = currentOverlayDensity;
      resizeActivityViewDisplay(
        instance.activityView,
        instance.geometry.width,
        instance.geometry.height,
        instance.density,
        log,
      );
    },
    () => { instance.menu = null; },
  );
  log(`overlay_menu_shown id=${instance.id}`);
}

function refreshActiveTheme(): void {
  try {
    if (retainedLaunchButtonView !== null) {
      retainedLaunchButtonView.applyTheme();
    }
    if (retainedPickerView !== null) {
      retainedPickerView.applyTheme();
    }
    if (retainedPickerTransition !== null) {
      retainedPickerTransition.applyTheme();
    }
    for (const instance of overlayInstances) {
      if (instance.chrome !== null) {
        instance.chrome.applyTheme();
      }
      if (instance.transition !== null) {
        instance.transition.applyTheme();
      }
      if (instance.menu !== null) {
        instance.menu.applyTheme();
      }
    }
    log("theme_refreshed");
  } catch (error) {
    log(`theme_refresh_failed error=${error}`);
  }
}

function registerThemeReceiver(context: any): void {
  if (retainedThemeReceiver !== null) {
    return;
  }
  const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
  const ThemeReceiver = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewTheme${Process.id}_${Date.now()}`,
    superClass: BroadcastReceiver,
    methods: {
      onReceive: [{
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_receiverContext: any, intent: any): void {
          const action = intent === null ? "" : String(intent.getAction());
          if (action === "android.intent.action.CONFIGURATION_CHANGED") {
            refreshActiveTheme();
          }
        },
      }],
    },
  });
  const receiver = ThemeReceiver.$new();
  const IntentFilter = Java.use("android.content.IntentFilter");
  context.registerReceiver(receiver, IntentFilter.$new(
    "android.intent.action.CONFIGURATION_CHANGED"));
  retainedThemeReceiver = receiver;
  log("theme_receiver_registered");
}

function registerDebugReceiver(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
): void {
  const config = debugControlConfig;
  if (config === null || retainedDebugReceiver !== null) {
    return;
  }
  const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
  const DebugReceiver = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewDebug${Process.id}_${Date.now()}`,
    superClass: BroadcastReceiver,
    methods: {
      onReceive: [{
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_receiverContext: any, intent: any): void {
          const action = intent === null ? "" : String(intent.getAction());
          if (action !== config.action) {
            return;
          }
          const SystemProperties = Java.use("android.os.SystemProperties");
          if (String(SystemProperties.get(config.enabledProperty, "0")) !== "1") {
            log(`debug_command_rejected reason=disabled action=${action}`);
            return;
          }
          const command = String(intent.getStringExtra("command") || "status");
          if (command === "status") {
            const instances = overlayInstances.map((instance) =>
              `${componentKey(instance.target)}@${instance.displayId}`).join("|") || "none";
            log(`debug_status instances=${instances} picker=${retainedPickerRoot !== null}`
              + ` launch_pending=${pickerLaunchPending} create_pending=${overlayCreatePending}`);
            return;
          }
          if (command === "picker") {
            showTargetPicker(context, windowManager, bounds);
            log("debug_command_complete command=picker");
            return;
          }
          if (command === "close_all") {
            const closing = overlayInstances.slice();
            for (const instance of closing) {
              closeOverlay(context, windowManager, instance, "debug_close_all");
            }
            log(`debug_command_complete command=close_all count=${closing.length}`);
            return;
          }
          if (command === "launch") {
            const requested = String(intent.getStringExtra("component") || "");
            const targets = cachedLaunchTargets.length === 0
              ? loadLaunchTargets(context, log) : cachedLaunchTargets;
            const target = targets.find((candidate) => componentKey(candidate) === requested)
              || targets.find((candidate) => candidate.packageName === requested)
              || (requested.length === 0 ? selectedTarget : null);
            if (target === null) {
              log(`debug_command_failed command=launch reason=target_not_found`
                + ` requested=${requested || "none"}`);
              return;
            }
            const launched = launchTarget(
              context,
              windowManager,
              bounds,
              target,
              nextOverlayGeometry(bounds),
              null,
              "debug_broadcast",
            );
            log(`debug_command_complete command=launch result=${launched}`
              + ` component=${componentKey(target)}`);
            return;
          }
          log(`debug_command_failed command=${command} reason=unsupported`);
        },
      }],
    },
  });
  const receiver = DebugReceiver.$new();
  const IntentFilter = Java.use("android.content.IntentFilter");
  const filter = IntentFilter.$new(config.action);
  const BuildVersion = Java.use("android.os.Build$VERSION");
  if (Number(BuildVersion.SDK_INT.value) >= 33) {
    context.registerReceiver.overload(
      "android.content.BroadcastReceiver", "android.content.IntentFilter", "int")
      .call(context, receiver, filter, 2);
  } else {
    context.registerReceiver.overload(
      "android.content.BroadcastReceiver", "android.content.IntentFilter")
      .call(context, receiver, filter);
  }
  retainedDebugReceiver = receiver;
  log(`debug_receiver_registered action=${config.action}`);
}

function finishLaunch(context: any, windowManager: any, instance: OverlayInstance): void {
  if (!instance.launchPending || instance.transactionId !== launchTransactionId) {
    return;
  }
  if (instance.root !== null) {
    removeTransitionView(instance.root, instance.transition);
  }
  instance.transition = null;
  instance.launchPending = false;
  pickerLaunchPending = false;
  log(`target_launch_stable id=${instance.id} component=${componentKey(instance.target)}`
    + ` display_id=${instance.displayId} stable_ms=${TARGET_TASK_STABLE_MS}`);
  instance.listeners.push(...watchTargetDisplayGuard(context, instance.target, instance.displayId,
    () => instance.root !== null && !instance.closePending,
    (actualDisplayIds) => {
      log(`runtime_escape_closing id=${instance.id}`
        + ` expected_display=${instance.displayId}`
        + ` actual=${actualDisplayIds.join(",")}`);
      closeOverlay(context, windowManager, instance, "runtime_escape");
    }, log));
}

function failLaunch(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  instance: OverlayInstance,
  reason: string,
): void {
  if (!instance.launchPending || instance.transactionId !== launchTransactionId) {
    return;
  }
  log(`target_launch_failed id=${instance.id}`
    + ` component=${componentKey(instance.target)} reason=${reason}`);
  if (instance.transition !== null) {
    updateTransitionMessage(instance.transition, "打开失败，请重试");
  }
  if (retainedPickerTransition !== null) {
    updatePickerTransition(retainedPickerTransition, "打开失败，请重试");
  }
  launchTransactionId += 1;
  instance.listeners.push(...scheduleLaunchFailureRecovery(() => {
    if (instance.root !== null) {
      closeOverlay(context, windowManager, instance, "launch_failed", () => {
        pickerLaunchPending = false;
        showTargetPicker(context, windowManager, bounds);
      }, false);
      return;
    }
    if (retainedPickerRoot !== null) {
      hidePickerTransition(retainedPickerRoot, retainedPickerTransition);
      retainedPickerTransition = null;
    }
    removeOverlayInstance(overlayInstances, instance);
    endTargetSession(context, instance.target.packageName, log);
    pickerLaunchPending = false;
    showTargetPicker(context, windowManager, bounds);
  }));
}

function createActivityViewCallback(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  instance: OverlayInstance,
): EmbeddedActivityHostCallbacks {
  return {
    onReady(view: EmbeddedActivityHost): void {
          try {
            log(`activity_view_ready id=${instance.id}`
              + ` component=${componentKey(instance.target)}`);
            if (overlayWindowStack !== null) {
              overlayWindowStack.refreshSurfaceLayers();
            }
            resizeActivityViewDisplay(
              view,
              instance.geometry.width,
              instance.geometry.height,
              instance.density,
              log,
            );
            removeTasksForPackage(
              context, instance.target.packageName, "before_virtual_display_start", log);
            if (!instance.launchPending || instance.transactionId !== launchTransactionId) {
              log(`target_start_cancelled id=${instance.id}`
                + ` component=${componentKey(instance.target)}`
                + " reason=transaction_inactive");
              return;
            }
            instance.displayId = getActivityViewDisplayId(view, log);
            if (!bindTargetDisplay(
              context, instance.target.packageName, instance.displayId, log)) {
              failLaunch(context, windowManager, bounds, instance, "display_bind_failed");
              return;
            }
            const preLaunchBrightness = readPreLaunchBrightness(context, log);
            startActivityOnDisplay(
              view, targetIntent(instance.target), instance.displayId, log);
            instance.listeners.push(...scheduleBrightnessCalibration(
              context,
              preLaunchBrightness,
              () => overlayInstances.includes(instance)
                && instance.root !== null
                && !instance.closePending
                && instance.transactionId === launchTransactionId,
              log,
            ));
            instance.listeners.push(...scheduleActivityViewDisplayResize(
              view,
              instance.geometry.width,
              instance.geometry.height,
              instance.density,
              200,
              log,
            ));
            log(`target_start_requested id=${instance.id}`
              + ` component=${componentKey(instance.target)}`);
            instance.listeners.push(...watchTargetLaunch(
              context,
              instance.target,
              instance.displayId,
              () => instance.launchPending
                && instance.transactionId === launchTransactionId,
              () => finishLaunch(context, windowManager, instance),
              (reason) => failLaunch(
                context, windowManager, bounds, instance, reason),
              log,
              () => isSystemTargetDisplayConfirmed(instance.target, instance.displayId),
            ));
          } catch (error) {
            failLaunch(
              context, windowManager, bounds, instance, `start_error:${error}`);
          }
    },
    onDestroyed(_view: EmbeddedActivityHost): void {
      log(`activity_view_destroyed id=${instance.id}`);
    },
    onInteraction(): void {
      promoteOverlayWindow(instance, "content_touch");
    },
  };
}

function showOverlay(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  target: LaunchTarget,
  geometry: PickerGeometry,
  transactionId: number,
): void {
  if (overlayCreatePending || transactionId !== launchTransactionId) {
    log(`overlay_show_skipped create_pending=${overlayCreatePending}`
      + ` transaction=${transactionId} active=${launchTransactionId}`);
    pickerLaunchPending = false;
    return;
  }
  if (overlayInstances.length >= MAX_OVERLAY_INSTANCES
    || hasTargetPackage(overlayInstances, target.packageName)) {
    log(`overlay_show_blocked count=${overlayInstances.length}`
      + ` duplicate=${hasTargetPackage(overlayInstances, target.packageName)}`);
    pickerLaunchPending = false;
    showTargetPicker(context, windowManager, bounds);
    return;
  }
  const instance = createOverlayInstance(
    target, normalizeGeometry(geometry, bounds), currentOverlayDensity, transactionId);
  overlayInstances.push(instance);
  beginTargetSession(context, target.packageName, log);
  removeTasksForPackage(context, target.packageName, "before_overlay_create", log);
  overlayCreatePending = true;
  const Runnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewInstall${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        try {
          log("overlay_stage=resolve_classes");
          const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");

          log("overlay_stage=create_child_params");
          const params = FrameLayoutParams.$new(
            instance.geometry.width, instance.geometry.height);
          instance.windowParams = params;

          const callback = createActivityViewCallback(
            context, windowManager, bounds, instance);
          const content = createOverlayWindowContent(
            context, callback, OVERLAY_TAG, ACTIVITY_VIEW_TAG, log);
          const root = content.root;
          const activityView = content.activityView;

          log("overlay_stage=create_listeners");
          const dragListener = createDragListener(
            context, windowManager, instance, root, params, bounds.width, bounds.height,
            () => {
              promoteOverlayWindow(instance, "menu_click");
              showOverlayMenu(
                context, windowManager, bounds, instance, content.handleView);
            });
          const resizeListener = createResizeListener(
            windowManager, instance, root, params, bounds.width, bounds.height, activityView);
          content.handleView.setOnTouchListener(dragListener);
          content.resizeView.setOnTouchListener(resizeListener);
          instance.chrome = content.chrome;

          instance.transition = createTransitionView(
            context, instance.geometry.width, instance.geometry.height,
            `正在打开 ${instance.target.label}…`);
          root.addView(instance.transition.root, FrameLayoutParams.$new(-1, -1));

          log("overlay_stage=add_to_stack");
          instance.activityView = activityView;
          instance.callback = callback;
          instance.listeners = [
            dragListener,
            resizeListener,
            instance.chrome,
          ];
          instance.listeners.push(...dismissPreviousWindowAfterFirstFrame(
            root,
            () => dismissPicker(windowManager, "overlay_first_frame"),
            log,
          ));
          if (overlayWindowStack === null) {
            overlayWindowStack = createOverlayWindowStack(
              context,
              windowManager,
              bounds.width,
              bounds.height,
              TYPE_APPLICATION_OVERLAY,
              OVERLAY_FLAGS,
              addWindow,
              removeWindow,
              log,
            );
          }
          overlayWindowStack.add(
            root,
            params,
            instance.geometry,
            (layer: number) => activityView.setSurfaceLayer(layer),
          );
          instance.root = root;
          overlayCreatePending = false;
          log(`launch_transition_shown location=overlay id=${instance.id}`
            + ` component=${componentKey(instance.target)}`);
          log(`overlay_added id=${instance.id} count=${overlayInstances.length}`
            + ` type=${TYPE_APPLICATION_OVERLAY}`
            + ` x=${instance.geometry.x} y=${instance.geometry.y}`
            + ` width=${params.width.value} height=${params.height.value}`
            + ` min=${MIN_WIDTH}x${MIN_HEIGHT}`);
        } catch (error) {
          overlayCreatePending = false;
          releaseActivityView(instance.activityView, "create_failed");
          instance.activityView = null;
          instance.windowParams = null;
          instance.callback = null;
          instance.listeners = [];
          if (instance.chrome !== null) {
            instance.chrome.release();
            instance.chrome = null;
          }
          instance.transition = null;
          if (overlayWindowStack !== null && overlayWindowStack.isEmpty()) {
            overlayWindowStack.release();
            overlayWindowStack = null;
          }
          const stack = (error as { stack?: unknown }).stack;
          log(`overlay_create_failed id=${instance.id} error=${error}`
            + ` stack=${stack || "none"}`);
          failLaunch(
            context, windowManager, bounds, instance, `overlay_create:${error}`);
        }
      },
    },
  });
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  Handler.$new(Looper.getMainLooper()).post(Runnable.$new());
}

function installController(context: any): void {
  const Runnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewController${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        try {
          const Context = Java.use("android.content.Context");
          const WindowManagerImpl = Java.use("android.view.WindowManagerImpl");
          const windowManager = Java.retain(Java.cast(
            context.getSystemService(Context.WINDOW_SERVICE.value), WindowManagerImpl));
          const bounds = displayBounds(windowManager, context);
          controllerContext = context;
          controllerWindowManager = windowManager;
          controllerBounds = bounds;
          log(`controller_ready window_manager=${windowManager.getClass().getName()}`
            + ` display=${bounds.width}x${bounds.height}`);
          if (retainedLaunchButtonView !== null) {
            retainedLaunchButtonView.release();
            retainedLaunchButtonView = null;
          }
          removePreviousWindows(windowManager);
          overlayInstances.splice(0, overlayInstances.length);
          overlayWindowStack = null;
          retainedPickerRoot = null;
          retainedPickerView = null;
          retainedPickerListeners = [];
          retainedPickerTransition = null;
          overlayCreatePending = false;
          pickerLaunchPending = false;
          launchTransactionId += 1;
          currentOverlayDensity = restoreDisplayDensity(context, log);
          const targets = loadLaunchTargets(context, log);
          cachedLaunchTargets = targets;
          selectedTarget = restoreSelectedTarget(context, targets, log);
          const residualPackages = readResidualTargetPackages(context, log);
          clearResidualTargetDisplayMappings(residualPackages);
          for (const packageName of residualPackages) {
            requestTargetProcessStop(context, packageName, "controller_recovery", log);
            removeTasksForPackage(context, packageName, "controller_recovery", log);
          }
          endTargetSession(context, null, log);
          registerThemeReceiver(context);
          registerDebugReceiver(context, windowManager, bounds);
          const launchButton = createLaunchButton(
            context,
            windowManager,
            bounds,
            LAUNCH_BUTTON_TAG,
            () => showTargetPicker(context, windowManager, bounds),
            log,
          );
          retainedLaunchButtonView = launchButton;
        } catch (error) {
          const stack = (error as { stack?: unknown }).stack;
          log(`controller_install_failed error=${error} stack=${stack || "none"}`);
        }
      },
    },
  });
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  Handler.$new(Looper.getMainLooper()).post(Runnable.$new());
}

Java.perform(() => {
  try {
    const BuildVersion = Java.use("android.os.Build$VERSION");
    const application = Java.use("android.app.ActivityThread").currentApplication();
    const packageName = application === null ? "unknown" : String(application.getPackageName());
    log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id}`
      + ` package=${packageName}`);
    if (application === null || packageName !== HOST_PACKAGE) {
      log(`wrong_process package=${packageName} expected=${HOST_PACKAGE}`);
      return;
    }
    installController(Java.retain(application.getApplicationContext()));
  } catch (error) {
    log(`fatal error=${error}`);
  }
});

import Java from "frida-java-bridge";
import { publishLyraUiState } from "./lyra_ui_state_publisher";

const TAG = "[LINGFANS_LYRA_TIPS_EQ100L_HOOK]";
const MODE = "eq100l";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_LYRA_TIPS_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.lyra_tips_hook_state";
const PROP_PID = "debug.lf.lyra_tips_hook_pid";
const PROP_VERSION = "debug.lf.lyra_tips_hook_version";
const PROP_MODE = "debug.lf.lyra_tips_hook_mode";
const PROP_ENABLED = "debug.lf.lyra_tips_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const CLASS_STATUS_BAR_MANAGER = "com.desay_svautomotive.voice_engine.window.statusBarWindow.StatusBarWindowManager";
const CLASS_TOP_DIALOG_VO = "com.desay_svautomotive.voice_engine.ui.x952.bean.vo.top.TopDialogVo";
const CLASS_VIEW = "android.view.View";
const CLASS_VIEW_GROUP_LAYOUT_PARAMS = "android.view.ViewGroup$LayoutParams";
const CLASS_WINDOW_MANAGER = "android.view.WindowManager";
const CLASS_WINDOW_MANAGER_GLOBAL = "android.view.WindowManagerGlobal";
const CLASS_WINDOW_MANAGER_IMPL = "android.view.WindowManagerImpl";
const CLASS_WINDOW_MANAGER_LAYOUT_PARAMS = "android.view.WindowManager$LayoutParams";
const VISIBILITY_VISIBLE = 0;
const VISIBILITY_GONE = 8;
const WINDOW_TYPE_STATUS_BAR_PANEL = 2014;
const WINDOW_TYPE_SYSTEM_OVERLAY = 2006;
const GRAVITY_TOP = 0x30;
const GRAVITY_VERTICAL_MASK = 0x70;
const MATCH_PARENT = -1;
const WRAP_CONTENT = -2;
const STATUS_BAR_VIEW_FIELDS = [
  "statusBarLayout",
  "inputTextView",
  "bottomBarVoiceWave",
];
const STATUS_BAR_VIEW_LIST_FIELDS = [
  "showViewList",
  "showWaveViewList",
];

let internalCall = false;
let staticInstanceReadFailedLogged = false;
let initialGlobalScanScheduled = false;
const trackedHiddenViewHashes = new Set<string>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function isHookEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "1")) !== "0";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return true;
  }
}

function isHookMarkedInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  return globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION;
}

function markHookInstalled(SystemProperties: any): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, MODE);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function readField(instance: any, fieldName: string): any {
  try {
    return instance[fieldName].value;
  } catch (_error) {
    return null;
  }
}

function runOnMainThread(callback: () => void): void {
  Java.scheduleOnMainThread(() => {
    try {
      callback();
    } catch (error) {
      log(`main_thread_mutation_failed error=${error}`);
    }
  });
}

function callMutation(callback: () => void): void {
  if (internalCall) {
    return;
  }
  internalCall = true;
  try {
    callback();
  } catch (error) {
    log(`mutation_failed error=${error}`);
  } finally {
    internalCall = false;
  }
}

function asView(view: any): any {
  if (view === null || view === undefined) {
    return null;
  }
  try {
    const View = Java.use(CLASS_VIEW);
    return Java.cast(view, View);
  } catch (_error) {
    return view;
  }
}

function mutateVisibility(view: any, visibility: number): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  try {
    target.setVisibility(visibility);
  } catch (error) {
    log(`set_visibility_failed visibility=${visibility} error=${error}`);
  }
}

function mutateAlpha(view: any, alpha: number): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  try {
    target.setAlpha(alpha);
  } catch (error) {
    log(`set_alpha_failed alpha=${alpha} error=${error}`);
  }
}

function mutateClickable(view: any, clickable: boolean): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  try {
    target.setClickable(clickable);
  } catch (error) {
    log(`set_clickable_failed clickable=${clickable} error=${error}`);
  }
  try {
    target.setLongClickable(false);
  } catch (error) {
    log(`set_long_clickable_failed error=${error}`);
  }
}

function trackHiddenView(view: any): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  try {
    trackedHiddenViewHashes.add(String(target.hashCode()));
  } catch (error) {
    log(`track_hidden_view_failed error=${error}`);
  }
}

function isTrackedHiddenView(view: any): boolean {
  const target = asView(view);
  if (target === null || target === undefined) {
    return false;
  }
  try {
    return trackedHiddenViewHashes.has(String(target.hashCode()));
  } catch (_error) {
    return false;
  }
}

function hideDetachedView(view: any): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  mutateAlpha(target, 0);
  mutateVisibility(target, VISIBILITY_GONE);
  mutateClickable(target, false);
  trackHiddenView(target);
}

function removeOrHideWindowView(view: any, label: string): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  hideDetachedView(target);
  try {
    const context = target.getContext();
    const service = context.getSystemService("window");
    const WindowManager = Java.use(CLASS_WINDOW_MANAGER);
    const windowManager = Java.cast(service, WindowManager);
    try {
      windowManager.removeViewImmediate(target);
      log(`window_remove_success label=${label} method=removeViewImmediate`);
      return;
    } catch (immediateError) {
      try {
        windowManager.removeView(target);
        log(`window_remove_success label=${label} method=removeView immediateError=${immediateError}`);
        return;
      } catch (removeError) {
        log(`window_remove_failed label=${label} immediate=${immediateError} remove=${removeError}`);
      }
    }
  } catch (error) {
    log(`window_remove_failed label=${label} error=${error}`);
  }
  hideDetachedView(target);
}

function hideFieldView(instance: any, fieldName: string): boolean {
  const view = readField(instance, fieldName);
  if (view === null || view === undefined) {
    return false;
  }
  hideDetachedView(view);
  return true;
}

function hideFieldViewList(instance: any, fieldName: string): number {
  let hiddenCount = 0;
  const list = readField(instance, fieldName);
  forEachListItem(list, (item) => {
    hideDetachedView(item);
    hiddenCount++;
  });
  return hiddenCount;
}

function hideKnownStatusBarFields(instance: any): void {
  let hiddenCount = 0;
  for (const fieldName of STATUS_BAR_VIEW_FIELDS) {
    if (hideFieldView(instance, fieldName)) {
      hiddenCount++;
    }
  }
  for (const fieldName of STATUS_BAR_VIEW_LIST_FIELDS) {
    hiddenCount += hideFieldViewList(instance, fieldName);
  }
  if (hiddenCount > 0) {
    log(`status_fields_hidden count=${hiddenCount}`);
  }
}

function getStaticStatusBarManager(): any {
  try {
    const StatusBarManager = Java.use(CLASS_STATUS_BAR_MANAGER);
    return StatusBarManager.instance.value;
  } catch (error) {
    if (!staticInstanceReadFailedLogged) {
      staticInstanceReadFailedLogged = true;
      log(`static_instance_read_failed error=${error}`);
    }
    return null;
  }
}

function shouldHideAnyStatusBarWindow(SystemProperties: any): boolean {
  return isHookEnabled(SystemProperties);
}

function asLayoutParams(params: any): any {
  if (params === null || params === undefined) {
    return null;
  }
  try {
    const LayoutParams = Java.use(CLASS_WINDOW_MANAGER_LAYOUT_PARAMS);
    return Java.cast(params, LayoutParams);
  } catch (_error) {
    return params;
  }
}

function readNumberProperty(instance: any, fieldName: string): number {
  try {
    return Number(instance[fieldName].value);
  } catch (_error) {
    return Number.NaN;
  }
}

function readStringProperty(instance: any, fieldName: string): string {
  try {
    const value = instance[fieldName].value;
    if (value === null || value === undefined) {
      return "";
    }
    return String(value);
  } catch (_error) {
    return "";
  }
}

function isTopAreaWindow(layoutParams: any): boolean {
  const gravity = readNumberProperty(layoutParams, "gravity");
  const y = readNumberProperty(layoutParams, "y");
  const topGravity = Number.isFinite(gravity) && ((gravity & GRAVITY_VERTICAL_MASK) === GRAVITY_TOP);
  const topOffset = !Number.isFinite(y) || y <= 260;
  return topGravity || topOffset;
}

function isBottomLyraOverlay(layoutParams: any, width: number, height: number): boolean {
  const y = readNumberProperty(layoutParams, "y");
  const bottomOffset = Number.isFinite(y) && y >= 760;
  const exactBottomWave = width === 1000 && height === 200;
  return bottomOffset || exactBottomWave;
}

function isVisibleWindowSize(width: number, height: number, maxHeight: number): boolean {
  const widthVisible = width === MATCH_PARENT || width === WRAP_CONTENT || (width > 0 && width <= 1920);
  const heightVisible = height === WRAP_CONTENT || (height > 0 && height <= maxHeight);
  return widthVisible && heightVisible;
}

function isVoiceWindowPackage(layoutParams: any): boolean {
  const packageName = readStringProperty(layoutParams, "packageName");
  return packageName.length === 0 || packageName.indexOf("voice_engine") >= 0;
}

function isLyraWindowParams(params: any, view?: any): boolean {
  if (view !== undefined && isTrackedHiddenView(view)) {
    return true;
  }
  const layoutParams = asLayoutParams(params);
  if (layoutParams === null || layoutParams === undefined) {
    return false;
  }
  const type = readNumberProperty(layoutParams, "type");
  const width = readNumberProperty(layoutParams, "width");
  const height = readNumberProperty(layoutParams, "height");
  const topAreaWindow = isTopAreaWindow(layoutParams);
  const bottomOverlayWindow = isBottomLyraOverlay(layoutParams, width, height);
  const voicePackage = isVoiceWindowPackage(layoutParams);
  const exactKnownWindow = voicePackage
    && ((type === WINDOW_TYPE_STATUS_BAR_PANEL && height === 84 && (width === 122 || width === 1920))
      || (type === WINDOW_TYPE_SYSTEM_OVERLAY && height === 200 && width === 1000));
  const statusPanelCandidate = type === WINDOW_TYPE_STATUS_BAR_PANEL
    && voicePackage
    && topAreaWindow
    && isVisibleWindowSize(width, height, 300);
  const overlayCandidate = type === WINDOW_TYPE_SYSTEM_OVERLAY
    && voicePackage
    && (topAreaWindow || bottomOverlayWindow)
    && isVisibleWindowSize(width, height, 420);
  const matched = exactKnownWindow || statusPanelCandidate || overlayCandidate;
  if (matched) {
    log(`lyra_window_params type=${type} width=${width} height=${height} top=${topAreaWindow} bottom=${bottomOverlayWindow} voicePkg=${voicePackage}`);
  }
  return matched;
}

function forEachListItem(list: any, callback: (item: any) => void): void {
  if (list === null || list === undefined) {
    return;
  }
  try {
    const size = Number(list.size());
    for (let index = 0; index < size; index++) {
      callback(list.get(index));
    }
  } catch (error) {
    log(`list_iterate_failed error=${error}`);
  }
}

function callNoArg(instance: any, methodName: string): void {
  if (instance === null || instance === undefined) {
    return;
  }
  try {
    instance[methodName]();
  } catch (error) {
    log(`call_failed method=${methodName} error=${error}`);
  }
}

function shouldHideStatusBar(instance: any, SystemProperties: any): boolean {
  return isHookEnabled(SystemProperties);
}

function applyStatusBarHidden(instance: any): void {
  hideKnownStatusBarFields(instance);
  callNoArg(instance, "clearWindowWave");
  callNoArg(instance, "clearWindow");
  hideKnownStatusBarFields(instance);
  hideLyraWindowsFromGlobal();
}

function syncIdleState(instance: any, SystemProperties: any): void {
  shouldHideStatusBar(instance, SystemProperties);
}

function applyStatusBarVisible(instance: any): void {
  // Normal voice states are left to the vendor process.
}

function hideLyraWindowsFromGlobal(): void {
  try {
    const WindowManagerGlobal = Java.use(CLASS_WINDOW_MANAGER_GLOBAL);
    const global = WindowManagerGlobal.getInstance();
    const views = global.mViews.value;
    const params = global.mParams.value;
    if (views === null || views === undefined || params === null || params === undefined) {
      return;
    }
    for (let index = Number(views.size()) - 1; index >= 0; index--) {
      const view = views.get(index);
      const layoutParams = params.get(index);
      if (!isLyraWindowParams(layoutParams, view)) {
        continue;
      }
      removeOrHideWindowView(view, `global:${index}`);
      log(`global_window_hidden index=${index}`);
    }
  } catch (error) {
    log(`global_window_scan_failed error=${error}`);
  }
}

function applyCurrentState(instance: any, SystemProperties: any): void {
  if (instance === null || instance === undefined) {
    return;
  }
  callMutation(() => {
    if (shouldHideStatusBar(instance, SystemProperties)) {
      applyStatusBarHidden(instance);
    }
  });
}

function applyAllCurrentStates(SystemProperties: any): void {
  const instance = getStaticStatusBarManager();
  if (instance === null || instance === undefined) {
    log("initial_status_sweep count=0");
    return;
  }
  log("initial_status_sweep count=1");
  syncIdleState(instance, SystemProperties);
  if (shouldHideAnyStatusBarWindow(SystemProperties)) {
    scheduleInitialGlobalScan(SystemProperties);
  }
}

function scheduleInitialGlobalScan(SystemProperties: any): void {
  if (initialGlobalScanScheduled) {
    return;
  }
  initialGlobalScanScheduled = true;
  runOnMainThread(() => {
    callMutation(() => {
      const instance = getStaticStatusBarManager();
      if (instance !== null && instance !== undefined && shouldHideStatusBar(instance, SystemProperties)) {
        applyStatusBarHidden(instance);
      }
    });
  });
}

function installStatusBarHooks(SystemProperties: any): void {
  const StatusBarManager = Java.use(CLASS_STATUS_BAR_MANAGER);

  const setCurrentStatus = StatusBarManager.setCurrentStatus.overload("java.lang.String");
  setCurrentStatus.implementation = function (status: string): any {
    const result = setCurrentStatus.call(this, status);
    publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.setCurrentStatus");
    syncIdleState(this, SystemProperties);
    applyCurrentState(this, SystemProperties);
    return result;
  };

  const updateStatus = StatusBarManager.updateStatus.overload();
  updateStatus.implementation = function (): any {
    const result = updateStatus.call(this);
    publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.updateStatus");
    syncIdleState(this, SystemProperties);
    applyCurrentState(this, SystemProperties);
    return result;
  };

  const showStatusBarWindow = StatusBarManager.showStatusBarWindow.overload("com.desay_svautomotive.voice_engine.msg.EventBusMsg");
  showStatusBarWindow.implementation = function (eventBusMsg: any): any {
    const result = showStatusBarWindow.call(this, eventBusMsg);
    publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.showStatusBarWindow");
    syncIdleState(this, SystemProperties);
    applyCurrentState(this, SystemProperties);
    return result;
  };

  const showVoiceWave = StatusBarManager.showVoiceWave.overload("boolean");
  showVoiceWave.implementation = function (show: boolean): any {
    const result = showVoiceWave.call(this, show);
    publishLyraUiState(SystemProperties, HOOK_VERSION, show ? "active" : "ending", "eq100l.showVoiceWave");
    syncIdleState(this, SystemProperties);
    applyCurrentState(this, SystemProperties);
    return result;
  };

  try {
    const showDefaultStatusBarHander = StatusBarManager.showDefaultStatusBarHander.overload("int");
    showDefaultStatusBarHander.implementation = function (delay: number): any {
      const result = showDefaultStatusBarHander.call(this, delay);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "background", "eq100l.showDefaultStatusBarHander");
      syncIdleState(this, SystemProperties);
      applyCurrentState(this, SystemProperties);
      return result;
    };
  } catch (error) {
    log(`default_status_hook_unavailable error=${error}`);
  }

  const windowAddView = StatusBarManager.windowAddView.overload(CLASS_TOP_DIALOG_VO, CLASS_VIEW, "int");
  windowAddView.implementation = function (topDialogVo: any, view: any, type: number): any {
    syncIdleState(this, SystemProperties);
    if (shouldHideStatusBar(this, SystemProperties) && type >= 1 && type <= 3) {
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.windowAddView");
      hideDetachedView(view);
      log(`window_add_blocked type=${type}`);
      return;
    }
    const result = windowAddView.call(this, topDialogVo, view, type);
    if (type >= 1 && type <= 3) {
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.windowAddView");
    }
    applyCurrentState(this, SystemProperties);
    return result;
  };

  const clearWindow = StatusBarManager.clearWindow.overload();
  clearWindow.implementation = function (): any {
    const result = clearWindow.call(this);
    publishLyraUiState(SystemProperties, HOOK_VERSION, "background", "eq100l.clearWindow");
    syncIdleState(this, SystemProperties);
    applyCurrentState(this, SystemProperties);
    return result;
  };

  const clearWindowWave = StatusBarManager.clearWindowWave.overload();
  clearWindowWave.implementation = function (): any {
    const result = clearWindowWave.call(this);
    publishLyraUiState(SystemProperties, HOOK_VERSION, "background", "eq100l.clearWindowWave");
    syncIdleState(this, SystemProperties);
    applyCurrentState(this, SystemProperties);
    return result;
  };

  log(`hook_installed class=${CLASS_STATUS_BAR_MANAGER}`);
}

function installWindowManagerHooks(SystemProperties: any): void {
  const WindowManagerImpl = Java.use(CLASS_WINDOW_MANAGER_IMPL);
  const addView = WindowManagerImpl.addView.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  addView.implementation = function (view: any, params: any): any {
    const matchedLyraWindow = isLyraWindowParams(params, view);
    if (matchedLyraWindow) {
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.window.add");
    }
    if (shouldHideAnyStatusBarWindow(SystemProperties) && matchedLyraWindow) {
      hideDetachedView(view);
      log("window_manager_add_blocked");
      return;
    }
    return addView.call(this, view, params);
  };
  const updateViewLayout = WindowManagerImpl.updateViewLayout.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  updateViewLayout.implementation = function (view: any, params: any): any {
    const result = updateViewLayout.call(this, view, params);
    const matchedLyraWindow = isLyraWindowParams(params, view);
    if (matchedLyraWindow) {
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "eq100l.window.update");
    }
    if (shouldHideAnyStatusBarWindow(SystemProperties) && matchedLyraWindow) {
      removeOrHideWindowView(view, "update");
      log("window_manager_update_hidden");
    }
    return result;
  };
  log(`hook_installed class=${CLASS_WINDOW_MANAGER_IMPL}`);
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${Java.androidVersion}`);

  if (isHookMarkedInstalled()) {
    applyAllCurrentStates(SystemProperties);
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  installStatusBarHooks(SystemProperties);
  installWindowManagerHooks(SystemProperties);
  applyAllCurrentStates(SystemProperties);
  markHookInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} mode=${MODE}`);
}

Java.perform(() => {
  try {
    installHooks();
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

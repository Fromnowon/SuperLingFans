import Java from "frida-java-bridge";
import { publishLyraUiState } from "./lyra_ui_state_publisher";

const TAG = "[LINGFANS_LYRA_TIPS_LEGACY_HOOK]";
const MODE = "legacy_bingo";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_LYRA_TIPS_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.lyra_tips_hook_state";
const PROP_PID = "debug.lf.lyra_tips_hook_pid";
const PROP_VERSION = "debug.lf.lyra_tips_hook_version";
const PROP_MODE = "debug.lf.lyra_tips_hook_mode";
const PROP_ENABLED = "debug.lf.lyra_tips_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const CLASS_STATUS_BAR_MANAGER = "com.sgmw.voice_engine.window.statusBarWindow.StatusBarWindowManager";
const CLASS_EVENT_BUS_MSG = "com.sgmw.voice_engine.msg.EventBusMsg";
const CLASS_TOP_DIALOG_VO = "com.sgmw.voice_engine.ui.x952.bean.vo.top.TopDialogVo";
const CLASS_VIEW = "android.view.View";
const CLASS_TEXT_VIEW = "android.widget.TextView";
const CLASS_WINDOW_MANAGER_LAYOUT_PARAMS = "android.view.WindowManager$LayoutParams";
const VISIBILITY_GONE = 8;
const WINDOW_TYPE_STATUS_BAR_PANEL = 2014;
const WINDOW_TYPE_SYSTEM_OVERLAY = 2006;
const WINDOW_TYPE_APPLICATION_OVERLAY = 2018;
const STATUS_WIDTH_DP = 370;
const STATUS_HEIGHT_DP = 100;
const SIZE_TOLERANCE_DP = 40;

let internalCall = false;
let staticInstanceReadFailedLogged = false;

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

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    const state = String(SystemProperties.get(PROP_STATE, ""));
    const pid = String(SystemProperties.get(PROP_PID, ""));
    const version = String(SystemProperties.get(PROP_VERSION, ""));
    const mode = String(SystemProperties.get(PROP_MODE, ""));
    return state === PROP_STATE_INSTALLED
      && pid === String(Process.id)
      && version === HOOK_VERSION
      && mode === MODE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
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

function asTextView(view: any): any {
  if (view === null || view === undefined) {
    return null;
  }
  try {
    const TextView = Java.use(CLASS_TEXT_VIEW);
    return Java.cast(view, TextView);
  } catch (_error) {
    return null;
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

function clearText(view: any): void {
  const textView = asTextView(view);
  if (textView === null || textView === undefined) {
    return;
  }
  try {
    textView.setText("");
  } catch (error) {
    log(`clear_text_failed error=${error}`);
  }
}

function hideView(view: any, clear: boolean): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  if (clear) {
    clearText(target);
  }
  mutateAlpha(target, 0);
  mutateVisibility(target, VISIBILITY_GONE);
  mutateClickable(target, false);
}

function readField(instance: any, fieldName: string): any {
  if (instance === null || instance === undefined) {
    return null;
  }
  try {
    return instance[fieldName].value;
  } catch (_error) {
    return null;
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

function collectCandidateViews(instance: any): any[] {
  const views: any[] = [];
  const binding = readField(instance, "binding")
    || readField(instance, "statusBarWindowLayoutBinding")
    || readField(instance, "mBinding");
  const fieldNames = [
    "statusRoot",
    "inputTextView",
    "hintsTextView",
    "statusBarLeft",
    "statusBarRight",
    "voiceImage",
    "statusTextSwitcher",
  ];
  for (const fieldName of fieldNames) {
    const directView = readField(instance, fieldName);
    if (directView !== null && directView !== undefined) {
      views.push(directView);
    }
    const bindingView = readField(binding, fieldName);
    if (bindingView !== null && bindingView !== undefined) {
      views.push(bindingView);
    }
  }
  return views;
}

function applyStatusBarHidden(instance: any): void {
  if (instance === null || instance === undefined) {
    return;
  }
  const views = collectCandidateViews(instance);
  for (const view of views) {
    hideView(view, true);
  }
  log(`status_views_hidden count=${views.length}`);
}

function scheduleApplyStatusBarHidden(SystemProperties: any): void {
  if (!isHookEnabled(SystemProperties)) {
    return;
  }
  runOnMainThread(() => {
    callMutation(() => {
      const instance = getStaticStatusBarManager();
      applyStatusBarHidden(instance);
    });
  });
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

function readDensity(view: any): number {
  const target = asView(view);
  if (target === null || target === undefined) {
    return 1;
  }
  try {
    return Number(target.getResources().getDisplayMetrics().density);
  } catch (_error) {
    return 1;
  }
}

function nearDp(actualPx: number, expectedDp: number, density: number, toleranceDp: number): boolean {
  if (!Number.isFinite(actualPx) || actualPx <= 0) {
    return false;
  }
  const expectedPx = expectedDp * density;
  const tolerancePx = toleranceDp * density;
  return Math.abs(actualPx - expectedPx) <= tolerancePx;
}

function isLegacyStatusWindowParams(params: any, view: any): boolean {
  const layoutParams = asLayoutParams(params);
  if (layoutParams === null || layoutParams === undefined) {
    return false;
  }
  const type = readNumberProperty(layoutParams, "type");
  const width = readNumberProperty(layoutParams, "width");
  const height = readNumberProperty(layoutParams, "height");
  const density = readDensity(view);
  const typeMatched = type === WINDOW_TYPE_STATUS_BAR_PANEL
    || type === WINDOW_TYPE_SYSTEM_OVERLAY
    || type === WINDOW_TYPE_APPLICATION_OVERLAY;
  const sizeMatched = nearDp(width, STATUS_WIDTH_DP, density, SIZE_TOLERANCE_DP)
    && nearDp(height, STATUS_HEIGHT_DP, density, SIZE_TOLERANCE_DP);
  const fullWidthStatusMatched = width >= 1800 && nearDp(height, STATUS_HEIGHT_DP, density, SIZE_TOLERANCE_DP);
  const matched = typeMatched && (sizeMatched || fullWidthStatusMatched);
  if (matched) {
    log(`legacy_status_window_params type=${type} width=${width} height=${height} density=${density}`);
  }
  return matched;
}

function hideLegacyWindowView(view: any): void {
  hideView(view, true);
  try {
    const parent = asView(view).getParent();
    if (parent !== null && parent !== undefined) {
      hideView(parent, false);
    }
  } catch (_error) {
  }
}

function installNoArgHook(clazz: any, methodName: string, SystemProperties: any): void {
  try {
    const overload = clazz[methodName].overload();
    overload.implementation = function (): any {
      const result = overload.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", `legacy.${methodName}`);
      scheduleApplyStatusBarHidden(SystemProperties);
      return result;
    };
    log(`hook_installed method=${methodName}`);
  } catch (error) {
    log(`hook_unavailable method=${methodName} error=${error}`);
  }
}

function installEventHook(clazz: any, methodName: string, SystemProperties: any): void {
  try {
    const overload = clazz[methodName].overload(CLASS_EVENT_BUS_MSG);
    overload.implementation = function (eventBusMsg: any): any {
      const result = overload.call(this, eventBusMsg);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", `legacy.${methodName}`);
      scheduleApplyStatusBarHidden(SystemProperties);
      return result;
    };
    log(`hook_installed method=${methodName} event=${CLASS_EVENT_BUS_MSG}`);
  } catch (error) {
    log(`hook_unavailable method=${methodName} event=${CLASS_EVENT_BUS_MSG} error=${error}`);
  }
}

function installStringResultHook(clazz: any, methodName: string, SystemProperties: any): void {
  try {
    const overload = clazz[methodName].overload();
    overload.implementation = function (): any {
      const result = overload.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", `legacy.${methodName}`);
      scheduleApplyStatusBarHidden(SystemProperties);
      return result;
    };
    log(`hook_installed method=${methodName}`);
  } catch (error) {
    log(`hook_unavailable method=${methodName} error=${error}`);
  }
}

function installGetViewHook(clazz: any, SystemProperties: any): void {
  try {
    const overload = clazz.getView.overload();
    overload.implementation = function (): any {
      const result = overload.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "legacy.getView");
      scheduleApplyStatusBarHidden(SystemProperties);
      return result;
    };
    log("hook_installed method=getView");
  } catch (error) {
    log(`hook_unavailable method=getView error=${error}`);
  }
}

function installWindowAddViewHook(clazz: any, SystemProperties: any): void {
  try {
    const overload = clazz.windowAddView.overload(CLASS_TOP_DIALOG_VO, CLASS_VIEW, "int");
    overload.implementation = function (topDialogVo: any, view: any, windowKind: number): any {
      if (windowKind === 2 && isLikelyLegacyStatusView(view)) {
        publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "legacy.windowAddView");
      }
      if (isHookEnabled(SystemProperties) && windowKind === 2 && isLikelyLegacyStatusView(view)) {
        hideLegacyWindowView(view);
        log(`window_add_hidden kind=${windowKind}`);
      }
      const result = overload.call(this, topDialogVo, view, windowKind);
      if (isHookEnabled(SystemProperties) && windowKind === 2 && isLikelyLegacyStatusView(view)) {
        hideLegacyWindowView(view);
      }
      scheduleApplyStatusBarHidden(SystemProperties);
      return result;
    };
    log("hook_installed method=windowAddView");
  } catch (error) {
    log(`hook_unavailable method=windowAddView error=${error}`);
  }
}

function isLikelyLegacyStatusView(view: any): boolean {
  const target = asView(view);
  if (target === null || target === undefined) {
    return false;
  }
  const density = readDensity(target);
  let width = Number.NaN;
  let height = Number.NaN;
  try {
    width = Number(target.getWidth());
    height = Number(target.getHeight());
  } catch (_error) {
  }
  if (nearDp(width, STATUS_WIDTH_DP, density, SIZE_TOLERANCE_DP)
      && nearDp(height, STATUS_HEIGHT_DP, density, SIZE_TOLERANCE_DP)) {
    return true;
  }
  try {
    const params = target.getLayoutParams();
    return isLegacyStatusWindowParams(params, target);
  } catch (_error) {
    return false;
  }
}

function installStatusBarHooks(SystemProperties: any): void {
  const StatusBarManager = Java.use(CLASS_STATUS_BAR_MANAGER);
  installGetViewHook(StatusBarManager, SystemProperties);
  installNoArgHook(StatusBarManager, "updateText", SystemProperties);
  installEventHook(StatusBarManager, "updateText", SystemProperties);
  installStringResultHook(StatusBarManager, "getHintsByTopPackage", SystemProperties);
  installEventHook(StatusBarManager, "showStatusBarWindow", SystemProperties);
  installWindowAddViewHook(StatusBarManager, SystemProperties);
  installBackgroundNoArgHook(StatusBarManager, "clearWindow", SystemProperties);
  installBackgroundNoArgHook(StatusBarManager, "clearWindowWave", SystemProperties);
  log(`hook_installed class=${CLASS_STATUS_BAR_MANAGER}`);
}

function installBackgroundNoArgHook(clazz: any, methodName: string, SystemProperties: any): void {
  try {
    const overload = clazz[methodName].overload();
    overload.implementation = function (): any {
      const result = overload.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "background", `legacy.${methodName}`);
      scheduleApplyStatusBarHidden(SystemProperties);
      return result;
    };
    log(`hook_installed method=${methodName}`);
  } catch (error) {
    log(`hook_unavailable method=${methodName} error=${error}`);
  }
}

function applyAllCurrentStates(SystemProperties: any): void {
  const instance = getStaticStatusBarManager();
  if (instance === null || instance === undefined) {
    log("initial_status_sweep count=0");
  } else {
    log("initial_status_sweep count=1");
    scheduleApplyStatusBarHidden(SystemProperties);
  }
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${Java.androidVersion}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    applyAllCurrentStates(SystemProperties);
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  installStatusBarHooks(SystemProperties);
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

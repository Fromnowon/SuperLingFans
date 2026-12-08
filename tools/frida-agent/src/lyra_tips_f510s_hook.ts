import Java from "frida-java-bridge";
import { publishLyraUiState } from "./lyra_ui_state_publisher";

const TAG = "[LINGFANS_LYRA_TIPS_F510S_HOOK]";
const MODE = "f510s";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_LYRA_TIPS_F510S_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.lyra_tips_hook_state";
const PROP_PID = "debug.lf.lyra_tips_hook_pid";
const PROP_VERSION = "debug.lf.lyra_tips_hook_version";
const PROP_MODE = "debug.lf.lyra_tips_hook_mode";
const PROP_ENABLED = "debug.lf.lyra_tips_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const MARKER_WRITE_MAX_ATTEMPTS = 3;
const MARKER_RETRY_DELAY_MS = 25;
const CLASS_LYRA_MAIN_VIEW_NAMES = [
  "com.aispeech.lyraview.windowmanager.view.AutoWindowMainView",
  "com.aispeech.lyraview.windowmanager.view.AbsMainView.DefaultWindowMainViewImpl",
  "com.aispeech.lyraview.windowmanager.view.AbsMainView.MainView310SImpl",
];
const CLASS_LYRA_HINT_VIEW = "com.aispeech.widget.TextSwitcherSurfaceView";
const CLASS_NO_DOUBLE_CLICK_LISTENER = "com.aispeech.lyraview.windowmanager.view.custom.NoDoubleClickListener";
const CLASS_VIEW = "android.view.View";
const CLASS_VIEW_GROUP_LAYOUT_PARAMS = "android.view.ViewGroup$LayoutParams";
const CLASS_WINDOW_MANAGER_IMPL = "android.view.WindowManagerImpl";
const CLASS_WINDOW_MANAGER_LAYOUT_PARAMS = "android.view.WindowManager$LayoutParams";
const VISIBILITY_VISIBLE = 0;
const VISIBILITY_GONE = 8;
const WINDOW_TYPE_SYSTEM_DIALOG = 2008;
const WINDOW_TYPE_APPLICATION_ATTACHED_DIALOG = 2018;
const WINDOW_TYPE_APPLICATION_OVERLAY = 2038;
const GRAVITY_TOP_MASK = 0x30;
const GRAVITY_HORIZONTAL_MASK = 0x800007;
const GRAVITY_TOP_START = 8388659;
const GRAVITY_TOP_END = 8388661;

let internalCall = false;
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

function shouldKeepHidden(SystemProperties: any): boolean {
  return isHookEnabled(SystemProperties);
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

function writeAndConfirmHookMarker(SystemProperties: any, property: string, expected: string): void {
  let lastFailure = "";
  for (let attempt = 1; attempt <= MARKER_WRITE_MAX_ATTEMPTS; attempt += 1) {
    try {
      SystemProperties.set(property, expected);
      const actual = String(SystemProperties.get(property, ""));
      if (actual === expected) {
        return;
      }
      lastFailure = `attempt=${attempt} expected=${expected} actual=${actual}`;
    } catch (error) {
      lastFailure = `attempt=${attempt} error=${error}`;
    }
    if (attempt < MARKER_WRITE_MAX_ATTEMPTS) {
      Java.use("java.lang.Thread").sleep(MARKER_RETRY_DELAY_MS);
    }
  }
  throw new Error(`hook_marker_write_unconfirmed property=${property} ${lastFailure}`);
}

function markHookInstalled(SystemProperties: any): void {
  writeAndConfirmHookMarker(SystemProperties, PROP_PID, String(Process.id));
  writeAndConfirmHookMarker(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeAndConfirmHookMarker(SystemProperties, PROP_MODE, MODE);
  writeAndConfirmHookMarker(SystemProperties, PROP_STATE, PROP_STATE_INSTALLED);
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
}

function readVoiceView(instance: any): any {
  try {
    return instance.voiceTextView.value;
  } catch (error) {
    log(`voice_view_read_failed error=${error}`);
    return null;
  }
}

function disposeRetainedTarget(target: any): void {
  try {
    target.$dispose();
  } catch (error) {
    log(`retained_target_dispose_failed error=${error}`);
  }
}

function runOnMainThread(target: any, callback: (retainedTarget: any) => void): void {
  let retainedTarget: any;
  try {
    retainedTarget = Java.retain(target);
  } catch (error) {
    log(`retain_main_thread_target_failed error=${error}`);
    return;
  }
  try {
    Java.scheduleOnMainThread(() => {
      try {
        callback(retainedTarget);
      } catch (error) {
        log(`main_thread_mutation_failed error=${error}`);
      } finally {
        disposeRetainedTarget(retainedTarget);
      }
    });
  } catch (error) {
    disposeRetainedTarget(retainedTarget);
    log(`schedule_main_thread_mutation_failed error=${error}`);
  }
}

function callHiddenMutation(callback: () => void): void {
  if (internalCall) {
    return;
  }
  internalCall = true;
  try {
    callback();
  } catch (error) {
    log(`hidden_mutation_failed error=${error}`);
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

function disableClick(view: any): void {
  const target = asView(view);
  if (target === null || target === undefined) {
    return;
  }
  try {
    target.setOnClickListener(null);
  } catch (error) {
    log(`clear_click_listener_failed error=${error}`);
  }
  try {
    target.setClickable(false);
  } catch (error) {
    log(`set_clickable_failed error=${error}`);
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

function mutateHintHidden(voiceView: any): void {
  if (voiceView === null || voiceView === undefined) {
    return;
  }
  try {
    voiceView.setRecognizeText("");
  } catch (error) {
    log(`set_recognize_text_failed error=${error}`);
  }
  try {
    voiceView.setShowHints(false);
  } catch (error) {
    log(`set_show_hints_failed error=${error}`);
  }
  try {
    voiceView.showLeftMask(false);
  } catch (error) {
    log(`show_left_mask_failed error=${error}`);
  }
  mutateAlpha(voiceView, 0);
  mutateVisibility(voiceView, VISIBILITY_GONE);
  try {
    const parent = voiceView.getParent();
    mutateAlpha(parent, 0);
    mutateVisibility(parent, VISIBILITY_GONE);
  } catch (error) {
    log(`hide_parent_failed error=${error}`);
  }
}

function readField(instance: any, fieldName: string): any {
  try {
    return instance[fieldName].value;
  } catch (error) {
    return null;
  }
}

function isSupportedMainViewClassName(className: string): boolean {
  return CLASS_LYRA_MAIN_VIEW_NAMES.indexOf(className) >= 0;
}

function forEachAvailableMainViewClass(callback: (mainView: any, className: string) => void): number {
  let installedCount = 0;
  for (const className of CLASS_LYRA_MAIN_VIEW_NAMES) {
    try {
      const mainView = Java.use(className);
      callback(mainView, className);
      installedCount++;
    } catch (error) {
      log(`main_view_class_unavailable class=${className} error=${error}`);
    }
  }
  return installedCount;
}

function disableInteractiveTargets(instanceOrVoiceView: any): void {
  if (instanceOrVoiceView === null || instanceOrVoiceView === undefined) {
    return;
  }
  disableClick(instanceOrVoiceView);
  disableClick(readField(instanceOrVoiceView, "mainMicIv"));
  disableClick(readField(instanceOrVoiceView, "touchMainView"));
  disableClick(readField(instanceOrVoiceView, "rootView"));
}

function enforceHiddenState(instanceOrVoiceView: any): void {
  if (instanceOrVoiceView === null || instanceOrVoiceView === undefined) {
    return;
  }
  runOnMainThread(instanceOrVoiceView, (retainedTarget) => {
    callHiddenMutation(() => {
      const voiceView = readVoiceView(retainedTarget) || retainedTarget;
      mutateHintHidden(voiceView);
      mutateAlpha(readField(retainedTarget, "touchMainView"), 0);
      mutateVisibility(readField(retainedTarget, "touchMainView"), VISIBILITY_GONE);
      mutateAlpha(readField(retainedTarget, "rootView"), 0);
      mutateVisibility(readField(retainedTarget, "rootView"), VISIBILITY_GONE);
      mutateAlpha(readField(retainedTarget, "mainMicIv"), 0);
      mutateVisibility(readField(retainedTarget, "mainMicIv"), VISIBILITY_GONE);
      mutateAlpha(retainedTarget, 0);
      mutateVisibility(retainedTarget, VISIBILITY_GONE);
      disableInteractiveTargets(retainedTarget);
      trackHiddenView(retainedTarget);
      trackHiddenView(readField(retainedTarget, "touchMainView"));
      trackHiddenView(readField(retainedTarget, "rootView"));
    });
  });
}

function applyCurrentHiddenState(SystemProperties: any): void {
  if (!shouldKeepHidden(SystemProperties)) {
    return;
  }
  for (const className of CLASS_LYRA_MAIN_VIEW_NAMES) {
    let mainViewCount = 0;
    try {
      Java.choose(className, {
        onMatch(instance: any) {
          mainViewCount++;
          enforceHiddenState(instance);
        },
        onComplete() {
          log(`initial_main_view_sweep class=${className} count=${mainViewCount}`);
        },
      });
    } catch (error) {
      log(`initial_main_view_sweep_unavailable class=${className} error=${error}`);
    }
  }
  let hintViewCount = 0;
  Java.choose(CLASS_LYRA_HINT_VIEW, {
    onMatch(instance: any) {
      hintViewCount++;
      enforceHiddenState(instance);
    },
    onComplete() {
      log(`initial_hint_view_sweep count=${hintViewCount}`);
    },
  });
}

function installMainViewHooks(SystemProperties: any): void {
  const installedCount = forEachAvailableMainViewClass((mainView: any, className: string) => {
    const checkVoiceState = mainView.checkVoiceState.overload();
    checkVoiceState.implementation = function (): any {
      const result = checkVoiceState.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", `${className}.checkVoiceState`);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };

    const onDialogStart = mainView.onDialogStart.overload();
    onDialogStart.implementation = function (): any {
      const result = onDialogStart.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", `${className}.onDialogStart`);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };

    const onDialogEnd = mainView.onDialogEnd.overload();
    onDialogEnd.implementation = function (): any {
      const result = onDialogEnd.call(this);
      publishLyraUiState(SystemProperties, HOOK_VERSION, "ending", `${className}.onDialogEnd`);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };

    try {
      const setMicClickListener = mainView.setMicClickListener.overload(CLASS_NO_DOUBLE_CLICK_LISTENER);
      setMicClickListener.implementation = function (listener: any): any {
        const result = setMicClickListener.call(this, listener);
        if (isHookEnabled(SystemProperties)) {
          disableInteractiveTargets(this);
        }
        return result;
      };
    } catch (error) {
      log(`set_mic_click_listener_hook_unavailable class=${className} error=${error}`);
    }

    try {
      const onAttachedToWindow = mainView.onAttachedToWindow.overload();
      onAttachedToWindow.implementation = function (): any {
        const result = onAttachedToWindow.call(this);
        if (isHookEnabled(SystemProperties)) {
          disableInteractiveTargets(this);
        }
        return result;
      };
    } catch (error) {
      log(`attached_hook_unavailable class=${className} error=${error}`);
    }

    try {
      const addTouchView = mainView.addTouchView.overload();
      addTouchView.implementation = function (): any {
        const result = addTouchView.call(this);
        if (isHookEnabled(SystemProperties)) {
          disableInteractiveTargets(this);
        }
        return result;
      };
    } catch (error) {
      log(`add_touch_view_hook_unavailable class=${className} error=${error}`);
    }

    log(`hook_installed class=${className}`);
  });
  if (installedCount === 0) {
    throw new Error("No supported Lyra main view class found");
  }
}

function installHintViewHooks(SystemProperties: any): void {
  const HintView = Java.use(CLASS_LYRA_HINT_VIEW);

  const setShowHints = HintView.setShowHints.overload("boolean");
  setShowHints.implementation = function (showHints: boolean): any {
    if (!internalCall && shouldKeepHidden(SystemProperties) && showHints) {
      const result = setShowHints.call(this, false);
      enforceHiddenState(this);
      return result;
    }
    return setShowHints.call(this, showHints);
  };

  const setRecognizeText = HintView.setRecognizeText.overload("java.lang.String");
  setRecognizeText.implementation = function (text: string): any {
    if (!internalCall && shouldKeepHidden(SystemProperties)) {
      const result = setRecognizeText.call(this, "");
      enforceHiddenState(this);
      return result;
    }
    return setRecognizeText.call(this, text);
  };

  const setVisibility = HintView.setVisibility.overload("int");
  setVisibility.implementation = function (visibility: number): any {
    if (!internalCall && shouldKeepHidden(SystemProperties) && visibility === VISIBILITY_VISIBLE) {
      const result = setVisibility.call(this, VISIBILITY_GONE);
      enforceHiddenState(this);
      return result;
    }
    return setVisibility.call(this, visibility);
  };

  log(`hook_installed class=${CLASS_LYRA_HINT_VIEW}`);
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

function readClassName(instance: any): string {
  try {
    return String(instance.getClass().getName());
  } catch (_error) {
    return "";
  }
}

function isLyraMainView(view: any): boolean {
  return isSupportedMainViewClassName(readClassName(asView(view)));
}

function isLyraWindowParams(params: any): boolean {
  const layoutParams = asLayoutParams(params);
  if (layoutParams === null || layoutParams === undefined) {
    return false;
  }
  const type = readNumberProperty(layoutParams, "type");
  const format = readNumberProperty(layoutParams, "format");
  const gravity = readNumberProperty(layoutParams, "gravity");
  const width = readNumberProperty(layoutParams, "width");
  const height = readNumberProperty(layoutParams, "height");
  const lyraType = type === WINDOW_TYPE_SYSTEM_DIALOG
    || type === WINDOW_TYPE_APPLICATION_ATTACHED_DIALOG
    || type === WINDOW_TYPE_APPLICATION_OVERLAY;
  const topGravity = (gravity & GRAVITY_TOP_MASK) === GRAVITY_TOP_MASK;
  const edgeGravity = (gravity & GRAVITY_HORIZONTAL_MASK) !== 0;
  const mainWindow = lyraType
    && format === 1
    && width === -2
    && height === -2
    && topGravity
    && edgeGravity;
  const touchWindow = lyraType
    && format === 1
    && topGravity
    && edgeGravity
    && width >= 250
    && width <= 450
    && height >= 40
    && height <= 140;
  const matched = mainWindow || touchWindow;
  if (matched) {
    log(`lyra_window_params type=${type} format=${format} gravity=${gravity} width=${width} height=${height}`);
  }
  return matched;
}

function hideWindowView(view: any): void {
  callHiddenMutation(() => {
    mutateAlpha(view, 0);
    mutateVisibility(view, VISIBILITY_GONE);
    disableClick(view);
    trackHiddenView(view);
  });
}

function installWindowManagerHooks(SystemProperties: any): void {
  const WindowManagerImpl = Java.use(CLASS_WINDOW_MANAGER_IMPL);
  const addView = WindowManagerImpl.addView.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  addView.implementation = function (view: any, params: any): any {
    const matchedLyraWindow = isLyraMainView(view) || isLyraWindowParams(params);
    if (matchedLyraWindow) {
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "f510s.window.add");
    }
    const shouldHide = shouldKeepHidden(SystemProperties) && matchedLyraWindow;
    if (shouldHide) {
      hideWindowView(view);
    }
    const result = addView.call(this, view, params);
    if (shouldHide) {
      hideWindowView(view);
      log("window_manager_add_hidden");
    }
    return result;
  };

  const updateViewLayout = WindowManagerImpl.updateViewLayout.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  updateViewLayout.implementation = function (view: any, params: any): any {
    const result = updateViewLayout.call(this, view, params);
    const matchedLyraWindow = isTrackedHiddenView(view) || isLyraMainView(view) || isLyraWindowParams(params);
    if (matchedLyraWindow) {
      publishLyraUiState(SystemProperties, HOOK_VERSION, "active", "f510s.window.update");
    }
    if (shouldKeepHidden(SystemProperties) && matchedLyraWindow) {
      hideWindowView(view);
      log("window_manager_update_hidden");
    }
    return result;
  };
  log(`hook_installed class=${CLASS_WINDOW_MANAGER_IMPL}`);
}

function installClickGuardHooks(SystemProperties: any): void {
  try {
    const NoDoubleClickListener = Java.use(CLASS_NO_DOUBLE_CLICK_LISTENER);
    const onClick = NoDoubleClickListener.onClick.overload("android.view.View");
    onClick.implementation = function (view: any): any {
      if (isHookEnabled(SystemProperties)) {
        log("mic_click_blocked");
        return;
      }
      return onClick.call(this, view);
    };
    log(`hook_installed class=${CLASS_NO_DOUBLE_CLICK_LISTENER}`);
  } catch (error) {
    log(`click_guard_hook_unavailable error=${error}`);
  }
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  const BuildVersion = Java.use("android.os.Build$VERSION");
  log(`java_available android=${BuildVersion.RELEASE.value}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    applyCurrentHiddenState(SystemProperties);
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  installMainViewHooks(SystemProperties);
  installHintViewHooks(SystemProperties);
  installClickGuardHooks(SystemProperties);
  installWindowManagerHooks(SystemProperties);
  applyCurrentHiddenState(SystemProperties);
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

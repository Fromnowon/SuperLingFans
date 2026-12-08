import Java from "frida-java-bridge";
import { publishLyraUiState } from "./lyra_ui_state_publisher";

const TAG = "[LINGFANS_LYRA_TIPS_LEGACY_F410S_HOOK]";
const MODE = "legacy_f410s";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_LYRA_TIPS_LEGACY_F410S_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.lyra_tips_hook_state";
const PROP_PID = "debug.lf.lyra_tips_hook_pid";
const PROP_VERSION = "debug.lf.lyra_tips_hook_version";
const PROP_MODE = "debug.lf.lyra_tips_hook_mode";
const PROP_ENABLED = "debug.lf.lyra_tips_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const MARKER_WRITE_MAX_ATTEMPTS = 3;
const MARKER_RETRY_DELAY_MS = 25;
const CLASS_LYRA_MAIN_VIEW_NAMES = [
  "com.aispeech.lyraview.windowmanager.view.AbsMainView.DefaultWindowMainViewImpl",
  "com.aispeech.lyraview.windowmanager.view.AbsMainView.MainView310SImpl",
];
const CLASS_LYRA_HINT_VIEW = "com.aispeech.widget.TextSwitcherSurfaceView";
const CLASS_NO_DOUBLE_CLICK_LISTENER = "com.aispeech.lyraview.windowmanager.view.custom.NoDoubleClickListener";
const CLASS_VIEW = "android.view.View";
const CLASS_VIEW_GROUP_LAYOUT_PARAMS = "android.view.ViewGroup$LayoutParams";
const CLASS_WINDOW_MANAGER_IMPL = "android.view.WindowManagerImpl";
const CLASS_RENDER_THREAD = "com.aispeech.widget.SurfaceViewRenderThread";
const VISIBILITY_VISIBLE = 0;
const VISIBILITY_GONE = 8;

let internalCall = false;
const pendingHiddenViews = new Set<string>();
let touchOwners: any;

function findMainOwner(view: any): any {
  let current = view;
  for (let depth = 0; current != null && depth < 32; depth++) {
    const name = readClassName(current);
    if (isSupportedMainViewClassName(name)) {
      return Java.cast(current, Java.use(name));
    }
    try {
      const rawReference = touchOwners?.get(current);
      const reference = rawReference == null ? null
        : Java.cast(rawReference, Java.use("java.lang.ref.WeakReference"));
      if (reference != null && reference.get() != null) {
        const owner = reference.get();
        return Java.cast(owner, Java.use(readClassName(owner)));
      }
      current = Java.cast(current, Java.use(CLASS_VIEW)).getParent();
    } catch {
      return null;
    }
  }
  return null;
}

function rememberTouchOwner(owner: any): void {
  const touch = readField(owner, "touchMainView");
  if (touch != null) {
    touchOwners.put(touch, Java.use("java.lang.ref.WeakReference").$new(owner));
  }
}

function pauseBeforeHide(view: any): boolean {
  const owner = findMainOwner(view);
  if (owner == null) return false;
  rememberTouchOwner(owner);
  const thread = readField(owner, "renderThread");
  if (thread == null) return true; // Initial construction is covered by the resume guard.
  try {
    Java.cast(thread, Java.use(CLASS_RENDER_THREAD)).setPauseDraw(true);
    return true;
  } catch (error) {
    log(`render_pause_failed error=${error}`);
    return false;
  }
}

function installRenderGuard(SystemProperties: any): void {
  const RenderThread = Java.use(CLASS_RENDER_THREAD);
  RenderThread.class.getDeclaredField("surfaceViewsList");
  const pause = RenderThread.setPauseDraw.overload("boolean");
  pause.implementation = function (paused: boolean): any {
    let target = false;
    if (!paused && shouldKeepHidden(SystemProperties)) {
      const views = Java.cast(this.surfaceViewsList.value, Java.use("java.util.List"));
      for (let i = 0; i < views.size(); i++) {
        const view = views.get(i);
        if (readClassName(view) === CLASS_LYRA_HINT_VIEW && findMainOwner(view) != null) {
          target = true;
          break;
        }
      }
    }
    return pause.call(this, paused || target);
  };
}

function publishDialogState(SystemProperties: any, state: "active" | "ending", source: string): void {
  if (String(SystemProperties.get("debug.lf.lyra_suppress_action", "disable")) === "enable") {
    publishLyraUiState(SystemProperties, HOOK_VERSION, state, source);
  }
}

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
  if (readClassName(instance) === CLASS_LYRA_HINT_VIEW) return instance;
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
  const key = String(target.hashCode());
  if (pendingHiddenViews.has(key)) return;
  pendingHiddenViews.add(key);
  let retainedTarget: any;
  try {
    retainedTarget = Java.retain(target);
  } catch (error) {
    pendingHiddenViews.delete(key);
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
        pendingHiddenViews.delete(key);
        disposeRetainedTarget(retainedTarget);
      }
    });
  } catch (error) {
    pendingHiddenViews.delete(key);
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
    if (!shouldKeepHidden(Java.use("android.os.SystemProperties"))) return;
    const owner = findMainOwner(retainedTarget);
    if (owner == null || !pauseBeforeHide(owner)) return;
    callHiddenMutation(() => {
      retainedTarget = owner;
      const voiceView = readVoiceView(owner);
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
    });
  });
}

function applyCurrentHiddenState(SystemProperties: any): void {
  if (!shouldKeepHidden(SystemProperties)) {
    return;
  }
  forEachAvailableMainViewClass((_mainView: any, className: string) => {
    let mainViewCount = 0;
    Java.choose(className, {
      onMatch(instance: any) {
        mainViewCount++;
        enforceHiddenState(instance);
      },
      onComplete() {
        log(`initial_main_view_sweep class=${className} count=${mainViewCount}`);
      },
    });
  });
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
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };

    const onDialogStart = mainView.onDialogStart.overload();
    onDialogStart.implementation = function (): any {
      const result = onDialogStart.call(this);
      publishDialogState(SystemProperties, "active", `${className.split(".").pop()}.onDialogStart`);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };

    const onDialogEnd = mainView.onDialogEnd.overload();
    onDialogEnd.implementation = function (): any {
      const result = onDialogEnd.call(this);
      publishDialogState(SystemProperties, "ending", `${className.split(".").pop()}.onDialogEnd`);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };

    const visibility = mainView.setVisibility.overload("int");
    visibility.implementation = function (value: number): any {
      if (!internalCall && value === VISIBILITY_VISIBLE && shouldKeepHidden(SystemProperties)
          && pauseBeforeHide(this)) {
        const result = visibility.call(this, VISIBILITY_GONE);
        enforceHiddenState(this);
        return result;
      }
      return visibility.call(this, value);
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
        rememberTouchOwner(this);
        if (isHookEnabled(SystemProperties)) {
          disableInteractiveTargets(this);
          enforceHiddenState(this);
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
    if (!internalCall && findMainOwner(this) != null && shouldKeepHidden(SystemProperties) && showHints) {
      const result = setShowHints.call(this, false);
      enforceHiddenState(this);
      return result;
    }
    return setShowHints.call(this, showHints);
  };

  const setRecognizeText = HintView.setRecognizeText.overload("java.lang.String");
  setRecognizeText.implementation = function (text: string): any {
    if (!internalCall && findMainOwner(this) != null && shouldKeepHidden(SystemProperties)) {
      const result = setRecognizeText.call(this, "");
      enforceHiddenState(this);
      return result;
    }
    return setRecognizeText.call(this, text);
  };

  log(`hook_installed class=${CLASS_LYRA_HINT_VIEW}`);
}

function readClassName(instance: any): string {
  try {
    return String(instance.getClass().getName());
  } catch (_error) {
    return "";
  }
}

function hideWindowView(view: any): void {
  if (!pauseBeforeHide(view)) return;
  callHiddenMutation(() => {
    mutateAlpha(view, 0);
    mutateVisibility(view, VISIBILITY_GONE);
    disableClick(view);
  });
}

function installWindowManagerHooks(SystemProperties: any): void {
  const WindowManagerImpl = Java.use(CLASS_WINDOW_MANAGER_IMPL);
  const addView = WindowManagerImpl.addView.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  addView.implementation = function (view: any, params: any): any {
    const matchedLyraWindow = findMainOwner(view) != null;
    const shouldHide = shouldKeepHidden(SystemProperties) && matchedLyraWindow;
    if (shouldHide) {
      hideWindowView(view);
    }
    const result = addView.call(this, view, params);
    if (shouldHide) {
      hideWindowView(view);
    }
    return result;
  };

  const updateViewLayout = WindowManagerImpl.updateViewLayout.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  updateViewLayout.implementation = function (view: any, params: any): any {
    const result = updateViewLayout.call(this, view, params);
    const matchedLyraWindow = findMainOwner(view) != null;
    if (shouldKeepHidden(SystemProperties) && matchedLyraWindow) {
      hideWindowView(view);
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
      if (isHookEnabled(SystemProperties) && findMainOwner(view) != null) {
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
  if (touchOwners == null) {
    touchOwners = Java.use("java.util.WeakHashMap").$new();
  }

  if (isHookMarkedInstalled(SystemProperties)) {
    applyCurrentHiddenState(SystemProperties);
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  installRenderGuard(SystemProperties);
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


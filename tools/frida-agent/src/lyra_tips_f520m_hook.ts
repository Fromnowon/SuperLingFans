import Java from "frida-java-bridge";
import { publishLyraUiState } from "./lyra_ui_state_publisher";

const TAG = "[LINGFANS_LYRA_TIPS_F520M_HOOK]";
const MODE = "f520m";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_LYRA_TIPS_F520M_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.lyra_tips_hook_state";
const PROP_PID = "debug.lf.lyra_tips_hook_pid";
const PROP_VERSION = "debug.lf.lyra_tips_hook_version";
const PROP_MODE = "debug.lf.lyra_tips_hook_mode";
const PROP_ENABLED = "debug.lf.lyra_tips_hook_enabled";
const PROP_F520M_STATE = "debug.lf.lyra_tips_f520m_hook_state";
const PROP_F520M_PID = "debug.lf.lyra_tips_f520m_hook_pid";
const PROP_F520M_VERSION = "debug.lf.lyra_tips_f520m_hook_version";
const PROP_F520M_MODE = "debug.lf.lyra_tips_f520m_hook_mode";
const WINDOW_SWEEP_PROP = "debug.lf.lyra_tips_window_sweep";
const WINDOW_SWEEP_ERROR_PROP = "debug.lf.lyra_tips_window_sweep_error";
const WINDOW_RESTORE_PROP = "debug.lf.lyra_tips_window_restore";
const PROP_STATE_INSTALLED = "installed";
/**
 * 星光730（SGMWVoiceEngine_520MA）没有 AutoWindowMainView，小菱主视图实现换成
 * AbsMainView 下的两个 Impl；逐个探测，一个都找不到才 fatal。
 */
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
const CLASS_WINDOW_MANAGER_GLOBAL = "android.view.WindowManagerGlobal";
const CLASS_WINDOW_MANAGER_LAYOUT_PARAMS = "android.view.WindowManager$LayoutParams";
const VISIBILITY_VISIBLE = 0;
const VISIBILITY_GONE = 8;
const WINDOW_TYPE_SYSTEM_DIALOG = 2008;
const WINDOW_TYPE_OEM_TOAST_TIPS_HIERARCHY = 2051;
const WINDOW_TYPE_VENDOR_HIGH_OVERLAY = 2050;
const GRAVITY_TOP_START = 8388659;
const FORMAT_RGBA_8888 = 1;
const LYRA_MAIN_WINDOW_X = 124;
const LYRA_MAIN_WINDOW_Y = 16;
const LYRA_TOUCH_WINDOW_X = 124;
const LYRA_TOUCH_WINDOW_Y = 96;
const ENDING_HIDE_DELAY_MS = 900;
const VISIBILITY_POLL_MS = 500;

let internalCall = false;
let autoWindowMainView: any = null;
let mainViewClassName = "";
let hideGeneration = 0;
let pendingHideTimer: any = null;
let visibilityPollTimer: any = null;
let visibilityPollHandler: any = null;
let visibilityPollRunnable: any = null;
let lastDesiredVisible: boolean | null = null;
let mainThreadTaskHandler: any = null;
let mainThreadTaskRunnable: any = null;
const mainThreadTaskQueue: Array<{ reason: string; callback: () => void }> = [];
const trackedHiddenViewHashes = new Set<string>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansLyraTips", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
}

function isHookEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function shouldKeepHidden(SystemProperties: any): boolean {
  return isHookEnabled(SystemProperties);
}

function safeString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  try {
    return String(value);
  } catch (error) {
    return `string_error:${error}`;
  }
}

function shouldShowLyra(SystemProperties: any, reason: string): boolean {
  void reason;
  if (!shouldKeepHidden(SystemProperties)) {
    return true;
  }
  return false;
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

function writeHookProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`hook_mark_write_failed name=${name} error=${error}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${value}`
    ]);
    const process = Runtime.getRuntime().exec(command);
    process.waitFor();
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`hook_mark_root_fallback_failed name=${name} error=${error}`);
  }
  console.log(`LF_LF_PROP:${name}=${value}`);
}

function markHookInstalled(SystemProperties: any): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  writeHookProp(SystemProperties, PROP_STATE, PROP_STATE_INSTALLED);
  writeHookProp(SystemProperties, PROP_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_MODE, MODE);
  writeHookProp(SystemProperties, PROP_F520M_STATE, PROP_STATE_INSTALLED);
  writeHookProp(SystemProperties, PROP_F520M_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_F520M_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_F520M_MODE, MODE);
}

function setDiagnosticProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value.substring(0, 90));
  } catch (error) {
    log(`diagnostic_prop_failed name=${name} error=${error}`);
  }
}

function readVoiceView(instance: any): any {
  try {
    return instance.voiceTextView.value;
  } catch (error) {
    log(`voice_view_read_failed error=${error}`);
    return null;
  }
}

function retainJavaObject(instance: any, reason: string): any {
  if (instance === null || instance === undefined) {
    return null;
  }
  try {
    return Java.retain(instance);
  } catch (error) {
    log(`retain_failed reason=${reason} error=${error}`);
    return null;
  }
}

function disposeRetainedJavaObject(instance: any, reason: string): void {
  if (instance === null || instance === undefined) {
    return;
  }
  try {
    instance.$dispose();
  } catch (error) {
    log(`retain_dispose_failed reason=${reason} error=${error}`);
  }
}

function isCurrentMainThread(): boolean {
  try {
    const Looper = Java.use("android.os.Looper");
    const current = Looper.myLooper();
    if (current === null || current === undefined) {
      return false;
    }
    return current.$isSameObject(Looper.getMainLooper());
  } catch (error) {
    log(`main_thread_check_failed error=${error}`);
    return false;
  }
}

function ensureMainThreadTaskRunner(): boolean {
  if (mainThreadTaskHandler !== null && mainThreadTaskRunnable !== null) {
    return true;
  }
  try {
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const Runnable = Java.use("java.lang.Runnable");
    const TaskRunnable = Java.registerClass({
      name: "com.zzh.launcher50s.frida.LyraTipsMainTaskRunnableV34",
      implements: [Runnable],
      methods: {
        run(): void {
          const tasks = mainThreadTaskQueue.splice(0, mainThreadTaskQueue.length);
          for (const task of tasks) {
            try {
              task.callback();
            } catch (error) {
              log(`android_main_task_failed reason=${task.reason} error=${error}`);
            }
          }
        },
      },
    });
    mainThreadTaskHandler = Handler.$new(Looper.getMainLooper());
    mainThreadTaskRunnable = TaskRunnable.$new();
    return true;
  } catch (error) {
    log(`android_main_task_runner_init_failed error=${error}`);
    mainThreadTaskHandler = null;
    mainThreadTaskRunnable = null;
    return false;
  }
}

function runOnMainThreadRetained(instance: any, reason: string, callback: (retainedInstance: any) => void): void {
  const retainedInstance = retainJavaObject(instance, reason);
  if (retainedInstance === null) {
    return;
  }
  runOnMainThread(reason, () => {
    try {
      callback(retainedInstance);
    } catch (error) {
      log(`main_thread_mutation_failed reason=${reason} error=${error}`);
    } finally {
      disposeRetainedJavaObject(retainedInstance, reason);
    }
  });
}

function runOnMainThread(reason: string, callback: () => void): void {
  if (isCurrentMainThread()) {
    try {
      callback();
    } catch (error) {
      log(`main_thread_task_failed reason=${reason} error=${error}`);
    }
    return;
  }
  if (ensureMainThreadTaskRunner()) {
    mainThreadTaskQueue.push({ reason, callback });
    try {
      mainThreadTaskHandler.post(mainThreadTaskRunnable);
      return;
    } catch (error) {
      log(`android_main_task_post_failed reason=${reason} error=${error}`);
    }
  }
  Java.scheduleOnMainThread(() => {
    try {
      callback();
    } catch (error) {
      log(`frida_main_thread_task_failed reason=${reason} error=${error}`);
    }
  });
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

function disableInteractiveTargets(instanceOrVoiceView: any): void {
  if (instanceOrVoiceView === null || instanceOrVoiceView === undefined) {
    return;
  }
  disableClick(instanceOrVoiceView);
  disableClick(readField(instanceOrVoiceView, "mainMicIv"));
  disableClick(readField(instanceOrVoiceView, "touchMainView"));
  disableClick(readField(instanceOrVoiceView, "rootView"));
}

function enforceHiddenStateNow(instanceOrVoiceView: any): void {
  if (instanceOrVoiceView === null || instanceOrVoiceView === undefined) {
    return;
  }
  callHiddenMutation(() => {
    const voiceView = readVoiceView(instanceOrVoiceView) || instanceOrVoiceView;
    const touchMainView = readField(instanceOrVoiceView, "touchMainView");
    const rootView = readField(instanceOrVoiceView, "rootView");
    const mainMicIv = readField(instanceOrVoiceView, "mainMicIv");
    mutateHintHidden(voiceView);
    mutateAlpha(touchMainView, 0);
    mutateVisibility(touchMainView, VISIBILITY_GONE);
    mutateAlpha(rootView, 0);
    mutateVisibility(rootView, VISIBILITY_GONE);
    mutateAlpha(mainMicIv, 0);
    mutateVisibility(mainMicIv, VISIBILITY_GONE);
    mutateAlpha(instanceOrVoiceView, 0);
    mutateVisibility(instanceOrVoiceView, VISIBILITY_GONE);
    disableInteractiveTargets(instanceOrVoiceView);
    trackHiddenView(instanceOrVoiceView);
    trackHiddenView(touchMainView);
    trackHiddenView(rootView);
  });
}

function enforceHiddenState(instanceOrVoiceView: any): void {
  enforceHiddenStateNow(instanceOrVoiceView);
  if (!isCurrentMainThread()) {
    runOnMainThreadRetained(instanceOrVoiceView, "enforce_hidden_compensate", enforceHiddenStateNow);
  }
}

function publishVoiceActive(SystemProperties: any, reason: string): void {
  hideGeneration++;
  if (pendingHideTimer !== null) {
    clearTimeout(pendingHideTimer);
    pendingHideTimer = null;
  }
  publishLyraUiState(SystemProperties, HOOK_VERSION, "active", reason);
}

function applyVoiceActiveHiddenState(SystemProperties: any, reason: string, instanceOrVoiceView?: any): void {
  if (!shouldKeepHidden(SystemProperties)) {
    return;
  }
  log(`voice_active_hidden reason=${reason}`);
  applyWindowManagerVisibilityState(SystemProperties, false);
  runOnMainThread("voice_active_hide", () => applyWindowManagerVisibilityState(SystemProperties, false));
  if (instanceOrVoiceView !== undefined && instanceOrVoiceView !== null) {
    enforceHiddenState(instanceOrVoiceView);
  }
}

function rememberLocalWindowAndHide(SystemProperties: any, reason: string, instanceOrVoiceView?: any): void {
  log(`lyra_window_seen reason=${reason}`);
  if (shouldKeepHidden(SystemProperties) && instanceOrVoiceView !== undefined && instanceOrVoiceView !== null) {
    enforceHiddenState(instanceOrVoiceView);
  }
}

function scheduleRehide(SystemProperties: any, reason: string): void {
  publishLyraUiState(SystemProperties, HOOK_VERSION, "ending", reason);
  const generation = ++hideGeneration;
  if (pendingHideTimer !== null) {
    clearTimeout(pendingHideTimer);
    pendingHideTimer = null;
  }
  if (!shouldKeepHidden(SystemProperties)) {
    return;
  }
  applyCurrentVisibilityState(SystemProperties);
  pendingHideTimer = setTimeout(() => {
    Java.perform(() => {
      if (generation !== hideGeneration) {
        return;
      }
      pendingHideTimer = null;
      runOnMainThread("dialog_end_hide", () => applyCurrentVisibilityState(SystemProperties));
    });
  }, ENDING_HIDE_DELAY_MS);
}

function applyCurrentVisibilityState(SystemProperties: any): void {
  if (!shouldKeepHidden(SystemProperties)) {
    return;
  }
  const visible = shouldShowLyra(SystemProperties, "apply_current");
  applyWindowManagerVisibilityState(SystemProperties, visible);
  for (const className of CLASS_LYRA_MAIN_VIEW_NAMES) {
    let mainViewCount = 0;
    try {
      Java.choose(className, {
        onMatch(instance: any) {
          mainViewCount++;
          if (!visible && shouldKeepHidden(SystemProperties)) {
            enforceHiddenState(instance);
          }
        },
        onComplete() {
          log(`main_view_sweep class=${className} visible=${visible} count=${mainViewCount}`);
        },
      });
    } catch (error) {
      log(`main_view_sweep_failed class=${className} error=${error}`);
    }
  }
  let hintViewCount = 0;
  Java.choose(CLASS_LYRA_HINT_VIEW, {
    onMatch(instance: any) {
      hintViewCount++;
      if (!visible && shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(instance);
      }
    },
    onComplete() {
      log(`hint_view_sweep visible=${visible} count=${hintViewCount}`);
    },
  });
}

function isSupportedMainViewClassName(className: string): boolean {
  return CLASS_LYRA_MAIN_VIEW_NAMES.indexOf(className) >= 0;
}

/** 取第一个真实存在的候选主视图类；一个都没有才抛错。 */
function resolveMainViewClass(): any {
  for (const className of CLASS_LYRA_MAIN_VIEW_NAMES) {
    try {
      const mainView = Java.use(className);
      mainViewClassName = className;
      log(`main_view_class_resolved class=${className}`);
      return mainView;
    } catch (error) {
      log(`main_view_class_unavailable class=${className} error=${error}`);
    }
  }
  throw new Error(`no_supported_main_view_class tried=${CLASS_LYRA_MAIN_VIEW_NAMES.join("|")}`);
}

function installMainViewHooks(SystemProperties: any): void {
  autoWindowMainView = resolveMainViewClass();

  const checkVoiceState = autoWindowMainView.checkVoiceState.overload();
  checkVoiceState.implementation = function (): any {
    const result = checkVoiceState.call(this);
    if (shouldKeepHidden(SystemProperties)) {
      enforceHiddenState(this);
    }
    return result;
  };

  const onDialogStart = autoWindowMainView.onDialogStart.overload();
  onDialogStart.implementation = function (): any {
    publishVoiceActive(SystemProperties, "huaqin.onDialogStart.before");
    applyVoiceActiveHiddenState(SystemProperties, "huaqin.onDialogStart.before", this);
    const result = onDialogStart.call(this);
    publishVoiceActive(SystemProperties, "huaqin.onDialogStart.after");
    applyVoiceActiveHiddenState(SystemProperties, "huaqin.onDialogStart.after", this);
    return result;
  };

  const onDialogEnd = autoWindowMainView.onDialogEnd.overload();
  onDialogEnd.implementation = function (): any {
    const result = onDialogEnd.call(this);
    scheduleRehide(SystemProperties, "huaqin.onDialogEnd");
    return result;
  };

  try {
    const setMicClickListener = autoWindowMainView.setMicClickListener.overload(CLASS_NO_DOUBLE_CLICK_LISTENER);
    setMicClickListener.implementation = function (listener: any): any {
      const result = setMicClickListener.call(this, listener);
      if (shouldKeepHidden(SystemProperties) && !shouldShowLyra(SystemProperties, "setMicClickListener")) {
        disableInteractiveTargets(this);
      }
      return result;
    };
  } catch (error) {
    log(`set_mic_click_listener_hook_unavailable error=${error}`);
  }

  try {
    const onAttachedToWindow = autoWindowMainView.onAttachedToWindow.overload();
    onAttachedToWindow.implementation = function (): any {
      const result = onAttachedToWindow.call(this);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };
  } catch (error) {
    log(`attached_hook_unavailable error=${error}`);
  }

  try {
    const addTouchView = autoWindowMainView.addTouchView.overload();
    addTouchView.implementation = function (): any {
      const result = addTouchView.call(this);
      if (shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };
  } catch (error) {
    log(`add_touch_view_hook_unavailable error=${error}`);
  }

  try {
    const setVisibility = autoWindowMainView.setVisibility.overload("int");
    setVisibility.implementation = function (visibility: number): any {
      if (!internalCall
        && shouldKeepHidden(SystemProperties)
        && !shouldShowLyra(SystemProperties, "main.setVisibility")
        && visibility === VISIBILITY_VISIBLE) {
        const result = setVisibility.call(this, VISIBILITY_GONE);
        enforceHiddenState(this);
        return result;
      }
      const result = setVisibility.call(this, visibility);
      if (!internalCall && shouldKeepHidden(SystemProperties)) {
        enforceHiddenState(this);
      }
      return result;
    };
  } catch (error) {
    log(`main_visibility_hook_unavailable error=${error}`);
  }

  log(`hook_installed class=${mainViewClassName}`);
}

function installHintViewHooks(SystemProperties: any): void {
  const HintView = Java.use(CLASS_LYRA_HINT_VIEW);

  const setShowHints = HintView.setShowHints.overload("boolean");
  setShowHints.implementation = function (showHints: boolean): any {
    if (!internalCall
      && shouldKeepHidden(SystemProperties)
      && !shouldShowLyra(SystemProperties, "hint.setShowHints")
      && showHints) {
      const result = setShowHints.call(this, false);
      enforceHiddenState(this);
      return result;
    }
    return setShowHints.call(this, showHints);
  };

  const setRecognizeText = HintView.setRecognizeText.overload("java.lang.String");
  setRecognizeText.implementation = function (text: string): any {
    if (!internalCall
      && shouldKeepHidden(SystemProperties)
      && !shouldShowLyra(SystemProperties, "hint.setRecognizeText")) {
      const result = setRecognizeText.call(this, "");
      enforceHiddenState(this);
      return result;
    }
    return setRecognizeText.call(this, text);
  };

  const setVisibility = HintView.setVisibility.overload("int");
  setVisibility.implementation = function (visibility: number): any {
    if (!internalCall
      && shouldKeepHidden(SystemProperties)
      && !shouldShowLyra(SystemProperties, "hint.setVisibility")
      && visibility === VISIBILITY_VISIBLE) {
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
  const x = readNumberProperty(layoutParams, "x");
  const y = readNumberProperty(layoutParams, "y");
  const width = readNumberProperty(layoutParams, "width");
  const height = readNumberProperty(layoutParams, "height");
  const lyraType = type === WINDOW_TYPE_SYSTEM_DIALOG
    || type === WINDOW_TYPE_VENDOR_HIGH_OVERLAY
    || type === WINDOW_TYPE_OEM_TOAST_TIPS_HIERARCHY;
  const mainWindow = lyraType
    && format === FORMAT_RGBA_8888
    && gravity === GRAVITY_TOP_START
    && x === LYRA_MAIN_WINDOW_X
    && y === LYRA_MAIN_WINDOW_Y;
  const touchWindow = lyraType
    && format === FORMAT_RGBA_8888
    && gravity === GRAVITY_TOP_START
    && x === LYRA_TOUCH_WINDOW_X
    && y === LYRA_TOUCH_WINDOW_Y;
  const matched = mainWindow || touchWindow;
  if (matched) {
    log(`lyra_window_params type=${type} format=${format} gravity=${gravity} x=${x} y=${y} width=${width} height=${height}`);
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

function applyWindowManagerVisibilityState(SystemProperties: any, visible: boolean): void {
  if (!shouldKeepHidden(SystemProperties)) {
    return;
  }
  try {
    const WindowManagerGlobal = Java.use(CLASS_WINDOW_MANAGER_GLOBAL);
    const global = WindowManagerGlobal.getInstance();
    const views = readField(global, "mViews");
    const paramsList = readField(global, "mParams");
    if (views === null || views === undefined || paramsList === null || paramsList === undefined) {
      setDiagnosticProp(SystemProperties, WINDOW_SWEEP_ERROR_PROP, "missing_views_or_params");
      return;
    }
    const count = Number(views.size());
    let matchedCount = 0;
    let relayoutCount = 0;
    for (let index = count - 1; index >= 0; index--) {
      const view = views.get(index);
      const params = paramsList.get(index);
      const matchedLyraWindow = isTrackedHiddenView(view) || isLyraMainView(view) || isLyraWindowParams(params);
      if (!matchedLyraWindow) {
        continue;
      }
      matchedCount++;
      if (!visible && shouldKeepHidden(SystemProperties)) {
        hideWindowView(view);
      }
    }
    log(`window_global_sweep visible=${visible} count=${matchedCount} relayout=${relayoutCount}`);
    setDiagnosticProp(SystemProperties, WINDOW_SWEEP_PROP, `${visible ? "visible" : "hidden"}:${matchedCount}/${count}:relayout=${relayoutCount}`);
    setDiagnosticProp(SystemProperties, WINDOW_RESTORE_PROP, `${visible ? "active" : "idle"}:matched=${matchedCount}:relayout=${relayoutCount}`);
    setDiagnosticProp(SystemProperties, WINDOW_SWEEP_ERROR_PROP, "");
  } catch (error) {
    log(`window_global_sweep_failed error=${error}`);
    setDiagnosticProp(SystemProperties, WINDOW_SWEEP_ERROR_PROP, safeString(error));
  }
}

function installWindowManagerHooks(SystemProperties: any): void {
  const WindowManagerImpl = Java.use(CLASS_WINDOW_MANAGER_IMPL);
  const addView = WindowManagerImpl.addView.overload(CLASS_VIEW, CLASS_VIEW_GROUP_LAYOUT_PARAMS);
  addView.implementation = function (view: any, params: any): any {
    const shouldHide = shouldKeepHidden(SystemProperties)
      && (isLyraMainView(view) || isLyraWindowParams(params));
    if (shouldHide) {
      trackHiddenView(view);
      rememberLocalWindowAndHide(SystemProperties, "huaqin.window.add", view);
    }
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
    const hiddenEnabled = shouldKeepHidden(SystemProperties);
    const matchedBeforeUpdate = hiddenEnabled
      && (isTrackedHiddenView(view) || isLyraMainView(view) || isLyraWindowParams(params));
    const result = updateViewLayout.call(this, view, params);
    const matchedLyraWindow = hiddenEnabled
      && (matchedBeforeUpdate || isTrackedHiddenView(view) || isLyraMainView(view) || isLyraWindowParams(params));
    if (matchedLyraWindow) {
      trackHiddenView(view);
      rememberLocalWindowAndHide(SystemProperties, "huaqin.window.update", view);
    }
    if (matchedLyraWindow) {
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
      if (shouldKeepHidden(SystemProperties)
        && !shouldShowLyra(SystemProperties, "mic_click")) {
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

function startVisibilityPolling(SystemProperties: any): void {
  if (visibilityPollTimer !== null) {
    return;
  }
  try {
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const Runnable = Java.use("java.lang.Runnable");
    const PollRunnable = Java.registerClass({
      name: "com.zzh.launcher50s.frida.LyraTipsVisibilityPollRunnableV34",
      implements: [Runnable],
      methods: {
        run(): void {
          try {
            const desiredVisible = shouldShowLyra(SystemProperties, "visibility_poll");
            if (lastDesiredVisible !== desiredVisible) {
              lastDesiredVisible = desiredVisible;
              applyCurrentVisibilityState(SystemProperties);
            }
          } catch (error) {
            log(`visibility_poll_failed error=${error}`);
          } finally {
            try {
              visibilityPollHandler.postDelayed(visibilityPollRunnable, VISIBILITY_POLL_MS);
            } catch (error) {
              log(`visibility_poll_reschedule_failed error=${error}`);
            }
          }
        },
      },
    });
    visibilityPollHandler = Handler.$new(Looper.getMainLooper());
    visibilityPollRunnable = PollRunnable.$new();
    visibilityPollTimer = visibilityPollRunnable;
    visibilityPollHandler.post(visibilityPollRunnable);
  } catch (error) {
    log(`visibility_poll_start_failed error=${error}`);
    visibilityPollTimer = null;
    return;
  }
  log(`visibility_poll_started intervalMs=${VISIBILITY_POLL_MS}`);
}

function startLegacyVisibilityPolling(SystemProperties: any): void {
  if (visibilityPollTimer !== null) {
    return;
  }
  visibilityPollTimer = setInterval(() => {
    Java.perform(() => {
      try {
        const desiredVisible = shouldShowLyra(SystemProperties, "visibility_poll");
        if (lastDesiredVisible === desiredVisible) {
          return;
        }
        lastDesiredVisible = desiredVisible;
        runOnMainThread("visibility_poll_apply", () => applyCurrentVisibilityState(SystemProperties));
      } catch (error) {
        log(`visibility_poll_failed error=${error}`);
      }
    });
  }, VISIBILITY_POLL_MS);
  log(`visibility_poll_started intervalMs=${VISIBILITY_POLL_MS}`);
}

function installHooks(): void {
  try {
    Script.pin();
    log("script_pinned");
  } catch (error) {
    log(`script_pin_failed error=${error}`);
  }
  const SystemProperties = Java.use("android.os.SystemProperties");
  const BuildVersion = Java.use("android.os.Build$VERSION");
  log(`java_available android=${BuildVersion.RELEASE.value}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    try {
      autoWindowMainView = resolveMainViewClass();
    } catch (error) {
      log(`already_installed_main_view_unavailable error=${error}`);
    }
    runOnMainThread("already_installed_existing_window", () => {
      applyCurrentVisibilityState(SystemProperties);
    });
    markHookInstalled(SystemProperties);
    startVisibilityPolling(SystemProperties);
    log("hooks_already_installed");
    return;
  }

  installMainViewHooks(SystemProperties);
  installHintViewHooks(SystemProperties);
  installClickGuardHooks(SystemProperties);
  installWindowManagerHooks(SystemProperties);
  runOnMainThread("install_existing_window", () => {
    applyCurrentVisibilityState(SystemProperties);
  });
  markHookInstalled(SystemProperties);
  startVisibilityPolling(SystemProperties);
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

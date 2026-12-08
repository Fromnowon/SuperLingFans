import Java from "frida-java-bridge";

const TAG = "[LINGFANS_LYRA_SUPPRESS_F520M]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const GLOBAL_KEY = "__LINGFANS_LYRA_SUPPRESS_F520M_VERSION__";

const ACTION_PROP = "debug.lf.lyra_suppress_action";
const STATE_PROP = "debug.lf.lyra_suppress_state";
const PID_PROP = "debug.lf.lyra_suppress_pid";
const VERSION_PROP = "debug.lf.lyra_suppress_version";
const MODE_PROP = "debug.lf.lyra_suppress_mode";
const DETAIL_PROP = "debug.lf.lyra_suppress_detail";
const METHODS_PROP = "debug.lf.lyra_suppress_methods";
const UI_STATE_PROP = "debug.lf.lyra_suppress_ui_state";
const UI_SOURCE_PROP = "debug.lf.lyra_suppress_ui_source";
const UI_TS_PROP = "debug.lf.lyra_suppress_ui_ts";
const UI_PID_PROP = "debug.lf.lyra_suppress_ui_pid";
const UI_VERSION_PROP = "debug.lf.lyra_suppress_ui_version";
const F520M_STATE_PROP = "debug.lf.lyra_suppress_f520m_state";
const F520M_PID_PROP = "debug.lf.lyra_suppress_f520m_pid";
const F520M_VERSION_PROP = "debug.lf.lyra_suppress_f520m_version";
const F520M_MODE_PROP = "debug.lf.lyra_suppress_f520m_mode";
const F520M_METHODS_PROP = "debug.lf.lyra_suppress_f520m_methods";
const STATE_TS_PROP = "debug.lf.lyra_suppress_state_ts";
const TIPS_PID_PROP = "debug.lf.lyra_tips_hook_pid";
const INTERACTION_STATE_PROP = "debug.lf.lyra_interaction_state";
const INTERACTION_SOURCE_PROP = "debug.lf.lyra_interaction_source";
const INTERACTION_TS_PROP = "debug.lf.lyra_interaction_ts";
const INTERACTION_PID_PROP = "debug.lf.lyra_interaction_pid";
const DEEP_PROP = "debug.lf.lyra_suppress_deep";
const BLOCKED_PROP = "debug.lf.lyra_suppress_blocked";

const STATE_SUPPRESSED = "suppressed";
const STATE_FOREGROUND_RESTORED = "foreground_restored";
const STATE_RESUPPRESS_PENDING = "resuppress_pending";
const STATE_SUPPRESSED_AFTER_BACKGROUND = "suppressed_after_background";
const STATE_RESTORED = "restored";
const INTERACTION_ACTIVE = "active";
const INTERACTION_ENDING = "ending";
const INTERACTION_SUPPRESSED = "suppressed";
const INTERACTION_RESTORED = "restored";
const MODE_F520M = "f520m";

const WAKEUP_ENGINE_CLASS = "com.aispeech.speech.wakeup.SpeechWakeUpEngine";
const DDS_WAKEUP_ENGINE_CLASS = "com.aispeech.dui.dds.agent.wakeup.WakeupEngine";
const AI_SPEECH_MANAGER_CLASS = "com.aispeech.integrate.api.speech.AiSpeechManager";
const SPEECH_STUB_CLASS = "com.aispeech.integrate.contract.speech.SpeechServerInterface$Stub";
const SPEECH_CALLBACK_CLASS = "com.aispeech.integrate.contract.speech.SpeechCallbackInterface";
const START_INTERACTION_TRANSACTION = 9;
const STOP_INTERACTION_TRANSACTION = 10;
const TOGGLE_INTERACTION_TRANSACTION = 11;
const RESUPPRESS_DELAY_MS = 2500;
const UI_STATE_FRESH_MS = 4000;
const UI_STATE_POLL_MS = 750;
const FOREGROUND_RESTORED_MAX_MS = 12000;

const installedMethods = new Set<string>();
const hookedKeys = new Set<string>();
const blockedMethods = new Set<string>();
let allowInternalRestore = false;
let lastBlockedLogAt = 0;

let resuppressTimer: any = null;
let resuppressGeneration = 0;
let uiPollTimer: any = null;
let lastHandledUiTs = "";
let lastUiUnavailableLogAt = 0;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansLyraSuppress", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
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

function systemProperties(): any {
  return Java.use("android.os.SystemProperties");
}

function setProp(name: string, value: string): void {
  const clipped = value.substring(0, 90);
  try {
    systemProperties().set(name, clipped);
    if (safeString(systemProperties().get(name, "")) === clipped) return;
  } catch (error) {
    log(`setprop_failed name=${name} error=${error}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${clipped}`
    ]);
    const process = Runtime.getRuntime().exec(command);
    process.waitFor();
    if (safeString(systemProperties().get(name, "")) === clipped) return;
  } catch (error) {
    log(`setprop_root_fallback_failed name=${name} error=${error}`);
  }
  console.log(`LF_LF_PROP:${name}=${clipped}`);
}

function getProp(name: string, fallback: string): string {
  try {
    return safeString(systemProperties().get(name, fallback)).trim();
  } catch (error) {
    log(`getprop_failed name=${name} error=${error}`);
    return fallback;
  }
}

function elapsedRealtime(): number {
  try {
    const SystemClock = Java.use("android.os.SystemClock");
    return Number(SystemClock.elapsedRealtime());
  } catch (error) {
    log(`elapsed_realtime_failed error=${error}`);
    return 0;
  }
}

function markMethod(method: string): void {
  installedMethods.add(method);
  const methods = Array.from(installedMethods).sort().join(",");
  setProp(METHODS_PROP, methods);
  setProp(F520M_METHODS_PROP, methods);
}

function markBlocked(method: string, detail: string): void {
  blockedMethods.add(method);
  setProp(BLOCKED_PROP, Array.from(blockedMethods).sort().join(","));
  const now = elapsedRealtime();
  if (now <= 0 || now - lastBlockedLogAt >= 5000) {
    lastBlockedLogAt = now;
    log(`internal_restore_blocked method=${method} detail=${detail}`);
  }
}

function markState(state: string, detail: string): void {
  setProp(STATE_PROP, state);
  setProp(PID_PROP, String(Process.id));
  setProp(VERSION_PROP, VERSION);
  setProp(MODE_PROP, MODE_F520M);
  setProp(F520M_STATE_PROP, state);
  setProp(F520M_PID_PROP, String(Process.id));
  setProp(F520M_VERSION_PROP, VERSION);
  setProp(F520M_MODE_PROP, MODE_F520M);
  setProp(F520M_METHODS_PROP, Array.from(installedMethods).sort().join(","));
  setProp(DEEP_PROP, state === STATE_SUPPRESSED
    || state === STATE_SUPPRESSED_AFTER_BACKGROUND
    || state === STATE_RESUPPRESS_PENDING ? "1" : "0");
  setProp(DETAIL_PROP, detail);
  setProp(METHODS_PROP, Array.from(installedMethods).sort().join(","));
  setProp(STATE_TS_PROP, String(elapsedRealtime()));
}

function isSuppressedState(): boolean {
  const state = getProp(STATE_PROP, "");
  return state === STATE_SUPPRESSED
    || state === STATE_SUPPRESSED_AFTER_BACKGROUND
    || state === STATE_RESUPPRESS_PENDING;
}

function markInteractionState(state: string, source: string): void {
  setProp(INTERACTION_STATE_PROP, state);
  setProp(INTERACTION_SOURCE_PROP, source);
  setProp(INTERACTION_TS_PROP, String(elapsedRealtime()));
  setProp(INTERACTION_PID_PROP, String(Process.id));
  log(`interaction_bridge state=${state} source=${source}`);
}

function isReliableInteractionSource(source: string): boolean {
  return source === "stub_toggleInteraction"
    || source === "stub_startInteraction"
    || source === "manager_startInteraction";
}

function readAction(): string {
  const action = getProp(ACTION_PROP, "enable").toLowerCase();
  if (action === "enable" || action === "disable") {
    return action;
  }
  return "enable";
}

function isEnabledAction(): boolean {
  return readAction() === "enable";
}

function withClassLoader(loader: any | undefined, callback: () => void): void {
  if (loader === undefined) {
    callback();
    return;
  }
  const classFactory = Java.classFactory as any;
  const previousLoader = classFactory.loader;
  classFactory.loader = loader;
  try {
    callback();
  } finally {
    classFactory.loader = previousLoader;
  }
}

function tryUseClass(className: string, loader?: any): any | null {
  let result: any | null = null;
  withClassLoader(loader, () => {
    try {
      result = Java.use(className);
    } catch {
      result = null;
    }
  });
  return result;
}

function callRecorder(methodName: "enableRecorder" | "disableRecorder", reason: string): boolean {
  try {
    const WakeUpEngine = Java.use(WAKEUP_ENGINE_CLASS) as any;
    const engine = WakeUpEngine.getInstance();
    const result = engine[methodName]();
    markMethod(methodName === "disableRecorder" ? "recorder.disable" : "recorder.enable");
    log(`recorder_call method=${methodName} reason=${reason} result=${safeString(result)}`);
    return true;
  } catch (error) {
    log(`recorder_call_failed method=${methodName} reason=${reason} error=${error}`);
    return false;
  }
}

function callDdsWakeup(methodName: string, args: unknown[]): boolean {
  try {
    const WakeupEngine = Java.use(DDS_WAKEUP_ENGINE_CLASS) as any;
    const engine = WakeupEngine.getInstance();
    if (engine === null || engine === undefined) {
      log(`dds_wakeup_engine_unavailable method=${methodName}`);
      return false;
    }
    const enable = args.length > 0 ? Boolean(args[0]) : false;
    if (methodName === "setAudioRecordEnable") {
      engine.setAudioRecordEnable(enable);
    } else if (methodName === "disableWakeup") {
      engine.disableWakeup();
    } else if (methodName === "enableWakeup") {
      engine.enableWakeup();
    } else if (methodName === "setWakeupSwitch") {
      engine.setWakeupSwitch(enable);
    } else {
      log(`dds_wakeup_method_unknown method=${methodName}`);
      return false;
    }
    log(`dds_wakeup_call method=${methodName} args=${safeString(args)}`);
    return true;
  } catch (error) {
    log(`dds_wakeup_call_failed method=${methodName} args=${safeString(args)} error=${error}`);
    return false;
  }
}

function suppressAll(reason: string, state: string = STATE_SUPPRESSED): boolean {
  const failures: string[] = [];
  if (!callDdsWakeup("disableWakeup", [])) {
    failures.push("dds.disableWakeup");
  } else {
    markMethod("dds.disableWakeup");
  }
  if (!callDdsWakeup("setWakeupSwitch", [false])) {
    failures.push("dds.wakeupSwitch");
  } else {
    markMethod("dds.wakeupSwitch.disable");
  }
  if (!callRecorder("disableRecorder", reason)) {
    failures.push("legacy.disableRecorder");
  }
  if (failures.length > 0) {
    markState("failed", `${reason}:deep_silence_partial:${failures.join(",")}`);
    log(`suppress_all_failed reason=${reason} failures=${failures.join(",")}`);
    return false;
  }
  markState(state, `${reason}:deep_silence`);
  markInteractionState(INTERACTION_SUPPRESSED, reason);
  log(`suppress_all_ok reason=${reason} state=${state}`);
  return true;
}

function restoreAll(reason: string, state: string): boolean {
  allowInternalRestore = true;
  const failures: string[] = [];
  try {
    if (!callDdsWakeup("enableWakeup", [])) {
      failures.push("dds.enableWakeup");
    } else {
      markMethod("dds.enableWakeup");
    }
    if (!callDdsWakeup("setWakeupSwitch", [true])) {
      failures.push("dds.wakeupSwitch");
    } else {
      markMethod("dds.wakeupSwitch.enable");
    }
    if (!callRecorder("enableRecorder", reason)) {
      failures.push("legacy.enableRecorder");
    }
  } finally {
    allowInternalRestore = false;
  }
  if (failures.length > 0) {
    markState("failed", `${reason}:deep_restore_partial:${failures.join(",")}`);
    log(`restore_all_failed reason=${reason} failures=${failures.join(",")}`);
    return false;
  }
  markState(state, `${reason}:deep_restore`);
  if (state === STATE_RESTORED) {
    markInteractionState(INTERACTION_RESTORED, reason);
  }
  log(`restore_all_ok reason=${reason} state=${state}`);
  return true;
}

function cancelResuppress(reason: string): void {
  resuppressGeneration++;
  if (resuppressTimer !== null) {
    clearTimeout(resuppressTimer);
    resuppressTimer = null;
    log(`resuppress_cancel reason=${reason}`);
  }
}

function restoreForInteraction(reason: string): void {
  if (!isEnabledAction()) {
    log(`interaction_restore_skip reason=${reason} action=${readAction()}`);
    return;
  }
  cancelResuppress(reason);
  if (isReliableInteractionSource(reason)) {
    markInteractionState(INTERACTION_ACTIVE, reason);
  }
  const currentState = getProp(STATE_PROP, "");
  if (currentState === STATE_FOREGROUND_RESTORED) {
    log(`interaction_restore_skip reason=${reason} state=${currentState}`);
    return;
  }
  restoreAll(reason, STATE_FOREGROUND_RESTORED);
}

type UiStateSnapshot = {
  state: string;
  source: string;
  ts: number;
  pid: string;
  version: string;
  ageMs: number;
  fresh: boolean;
};

function readUiState(): UiStateSnapshot | null {
  const state = getProp(UI_STATE_PROP, "");
  const tsText = getProp(UI_TS_PROP, "");
  const ts = Number(tsText);
  if (state.length === 0 || !Number.isFinite(ts) || ts <= 0) {
    return null;
  }
  const now = elapsedRealtime();
  const ageMs = now > 0 ? now - ts : Number.MAX_SAFE_INTEGER;
  return {
    state,
    source: getProp(UI_SOURCE_PROP, ""),
    ts,
    pid: getProp(UI_PID_PROP, ""),
    version: getProp(UI_VERSION_PROP, ""),
    ageMs,
    fresh: ageMs >= 0 && ageMs <= UI_STATE_FRESH_MS,
  };
}

function isLifecycleUiActiveSource(source: string): boolean {
  return source.endsWith(".onDialogStart")
    || source.indexOf("onDialogStart") >= 0;
}

function isFreshUiActive(reason: string): boolean {
  const uiState = readUiState();
  if (uiState === null) {
    log(`ui_state_unavailable reason=${reason}`);
    return false;
  }
  if (!uiState.fresh) {
    log(`ui_state_stale reason=${reason} state=${uiState.state} ageMs=${uiState.ageMs}`);
    return false;
  }
  const currentTipsPid = getProp(TIPS_PID_PROP, "");
  if (currentTipsPid.length === 0 || uiState.pid !== currentTipsPid) {
    log(`ui_state_pid_mismatch reason=${reason} uiPid=${uiState.pid} tipsPid=${currentTipsPid}`);
    return false;
  }
  const active = uiState.state === "active" && isLifecycleUiActiveSource(uiState.source);
  log(`ui_state_check reason=${reason} state=${uiState.state} active=${active} ageMs=${uiState.ageMs} source=${uiState.source}`);
  return active;
}

function readCurrentStateAgeMs(): number {
  const ts = Number(getProp(STATE_TS_PROP, ""));
  const now = elapsedRealtime();
  if (!Number.isFinite(ts) || ts <= 0 || now <= 0) {
    return Number.MAX_SAFE_INTEGER;
  }
  return now - ts;
}

function logUiUnavailable(message: string): void {
  const now = elapsedRealtime();
  if (now <= 0 || now - lastUiUnavailableLogAt >= 5000) {
    lastUiUnavailableLogAt = now;
    log(message);
  }
}

function handleUiStatePoll(): void {
  if (!isEnabledAction()) {
    return;
  }
  const currentState = getProp(STATE_PROP, "");
  if (currentState === STATE_FOREGROUND_RESTORED) {
    const stateAgeMs = readCurrentStateAgeMs();
    if (stateAgeMs > FOREGROUND_RESTORED_MAX_MS && !isFreshUiActive("foreground_timeout")) {
      suppressAll("foreground_timeout", STATE_SUPPRESSED_AFTER_BACKGROUND);
      return;
    }
  }
  const uiState = readUiState();
  if (uiState === null) {
    logUiUnavailable("ui_state_unavailable reason=poll");
    return;
  }
  if (!uiState.fresh) {
    logUiUnavailable(`ui_state_stale reason=poll state=${uiState.state} ageMs=${uiState.ageMs}`);
    return;
  }
  const uiKey = `${uiState.state}:${uiState.ts}:${uiState.pid}`;
  if (uiKey === lastHandledUiTs) {
    return;
  }
  lastHandledUiTs = uiKey;
  if (uiState.state === "active" && isLifecycleUiActiveSource(uiState.source)) {
    restoreForInteraction(`ui_active:${uiState.source}`);
    return;
  }
  if (uiState.state === "active") {
    log(`ui_active_ignored source=${uiState.source} ageMs=${uiState.ageMs}`);
    return;
  }
  if (uiState.state === "ending" || uiState.state === "background") {
    scheduleResuppress(`ui_${uiState.state}:${uiState.source}`);
  }
}

function startUiStatePolling(): void {
  if (uiPollTimer !== null) {
    return;
  }
  uiPollTimer = setInterval(() => {
    Java.perform(() => {
      try {
        handleUiStatePoll();
      } catch (error) {
        log(`ui_poll_failed error=${error}`);
      }
    });
  }, UI_STATE_POLL_MS);
  markMethod("ui.state.poll");
  log(`ui_state_poll_started intervalMs=${UI_STATE_POLL_MS} freshMs=${UI_STATE_FRESH_MS}`);
}

function scheduleResuppress(reason: string): void {
  if (!isEnabledAction()) {
    log(`resuppress_skip reason=${reason} action=${readAction()}`);
    return;
  }
  cancelResuppress(reason);
  const generation = resuppressGeneration;
  markInteractionState(INTERACTION_ENDING, reason);
  markState(STATE_RESUPPRESS_PENDING, `${reason}:delay_${RESUPPRESS_DELAY_MS}ms`);
  resuppressTimer = setTimeout(() => {
    Java.perform(() => {
      if (generation !== resuppressGeneration) {
        log(`resuppress_stale reason=${reason}`);
        return;
      }
      resuppressTimer = null;
      if (!isEnabledAction()) {
        log(`resuppress_cancelled_by_action reason=${reason} action=${readAction()}`);
        return;
      }
      const currentState = getProp(STATE_PROP, "");
      if (currentState !== STATE_RESUPPRESS_PENDING) {
        log(`resuppress_skip reason=${reason} state=${currentState}`);
        return;
      }
      if (isFreshUiActive(reason)) {
        markState(STATE_FOREGROUND_RESTORED, `${reason}:ui_active_cancel`);
        log(`resuppress_cancelled_by_ui_active reason=${reason}`);
        return;
      }
      suppressAll(reason, STATE_SUPPRESSED_AFTER_BACKGROUND);
    });
  }, RESUPPRESS_DELAY_MS);
  log(`resuppress_scheduled reason=${reason} delayMs=${RESUPPRESS_DELAY_MS}`);
}

function signatureOf(overload: any): string {
  try {
    return `(${overload.argumentTypes.map((type: any) => safeString(type.name)).join(",")})`;
  } catch {
    return "(unknown)";
  }
}

function hookOverloads(
  targetClass: any,
  className: string,
  methodName: string,
  markName: string,
  beforeCall?: (args: any[]) => boolean | void,
  afterCall?: (args: any[]) => void
): boolean {
  if (targetClass === null || targetClass[methodName] === undefined) {
    return false;
  }
  let installed = false;
  targetClass[methodName].overloads.forEach((overload: any, index: number) => {
    const key = `${className}.${methodName}#${index}${signatureOf(overload)}`;
    if (hookedKeys.has(key)) {
      return;
    }
    hookedKeys.add(key);
    overload.implementation = function (...args: any[]) {
      if (beforeCall !== undefined) {
        const decision = beforeCall(args);
        if (decision === false) {
          return;
        }
      }
      let result: any;
      let thrown: any = null;
      try {
        result = overload.apply(this, args);
      } catch (error) {
        thrown = error;
      }
      if (afterCall !== undefined) {
        afterCall(args);
      }
      if (thrown !== null) {
        throw thrown;
      }
      return result;
    };
    markMethod(markName);
    log(`hook_installed ${key}`);
    installed = true;
  });
  return installed;
}

function installAiSpeechManagerHooks(loader?: any): boolean {
  const Manager = tryUseClass(AI_SPEECH_MANAGER_CLASS, loader);
  if (Manager === null) {
    return false;
  }
  let installed = false;
  installed = hookOverloads(
    Manager,
    AI_SPEECH_MANAGER_CLASS,
    "startInteraction",
    "manager.startInteraction",
    () => restoreForInteraction("manager_startInteraction")
  ) || installed;
  installed = hookOverloads(
    Manager,
    AI_SPEECH_MANAGER_CLASS,
    "stopInteraction",
    "manager.stopInteraction",
    undefined,
    () => scheduleResuppress("manager_stopInteraction")
  ) || installed;
  return installed;
}

function installDdsWakeupHooks(loader?: any): boolean {
  const WakeupEngine = tryUseClass(DDS_WAKEUP_ENGINE_CLASS, loader);
  if (WakeupEngine === null) {
    return false;
  }
  let installed = false;
  const ddsEnableMethods = [
    "enableGlobalWakeup",
    "enableMainWakeupWord",
    "enableMinorWakeupWord",
    "enableCommandWakeupWord",
    "enableShortCutWakeupWord",
    "enableIncrementWakeup",
    "enableOneShot",
    "enableNearWakeup",
    "enableQuickStartWakeupWord",
    "enableWakeupWhenAsr"
  ];
  for (const methodName of ddsEnableMethods) {
    installed = hookOverloads(
      WakeupEngine,
      DDS_WAKEUP_ENGINE_CLASS,
      methodName,
      `dds.${methodName}`,
      (args: any[]) => {
        if (args.length > 0 && !Boolean(args[0])) {
          return undefined;
        }
        if (isSuppressedState() && !allowInternalRestore) {
          markBlocked(`dds.${methodName}`, "enable");
          return false;
        }
        return undefined;
      }
    ) || installed;
  }
  installed = hookOverloads(
    WakeupEngine,
    DDS_WAKEUP_ENGINE_CLASS,
    "setAudioRecordEnable",
    "dds.setAudioRecordEnable",
    (args: any[]) => {
      if (args.length > 0 && Boolean(args[0]) && isSuppressedState() && !allowInternalRestore) {
        markBlocked("dds.setAudioRecordEnable", "enable");
        return false;
      }
      return undefined;
    }
  ) || installed;
  installed = hookOverloads(
    WakeupEngine,
    DDS_WAKEUP_ENGINE_CLASS,
    "enableWakeup",
    "dds.enableWakeup",
    () => {
      if (isSuppressedState() && !allowInternalRestore) {
        markBlocked("dds.enableWakeup", "enable");
        return false;
      }
      return undefined;
    }
  ) || installed;
  installed = hookOverloads(
    WakeupEngine,
    DDS_WAKEUP_ENGINE_CLASS,
    "setWakeupSwitch",
    "dds.setWakeupSwitch",
    (args: any[]) => {
      if (args.length > 0 && Boolean(args[0]) && isSuppressedState() && !allowInternalRestore) {
        markBlocked("dds.setWakeupSwitch", "enable");
        return false;
      }
      return undefined;
    }
  ) || installed;
  return installed;
}

function installSpeechWakeupGuardHooks(loader?: any): boolean {
  const WakeUpEngine = tryUseClass(WAKEUP_ENGINE_CLASS, loader);
  if (WakeUpEngine === null) {
    return false;
  }
  let installed = false;
  installed = hookOverloads(
    WakeUpEngine,
    WAKEUP_ENGINE_CLASS,
    "enableRecorder",
    "speech.enableRecorder",
    () => {
      if (isSuppressedState() && !allowInternalRestore) {
        markBlocked("speech.enableRecorder", "enable");
        return false;
      }
      return undefined;
    }
  ) || installed;
  installed = hookOverloads(
    WakeUpEngine,
    WAKEUP_ENGINE_CLASS,
    "enableWakeUpWord",
    "speech.enableWakeUpWord",
    () => {
      if (isSuppressedState() && !allowInternalRestore) {
        markBlocked("speech.enableWakeUpWord", "enable");
        return false;
      }
      return undefined;
    }
  ) || installed;
  return installed;
}

function installSpeechCallbackHooks(loader?: any): boolean {
  const Callback = tryUseClass(SPEECH_CALLBACK_CLASS, loader);
  return hookOverloads(
    Callback,
    SPEECH_CALLBACK_CLASS,
    "onInteractionEnd",
    "callback.onInteractionEnd",
    undefined,
    () => scheduleResuppress("callback_onInteractionEnd")
  );
}

function installSpeechStubHooks(loader?: any): boolean {
  const Stub = tryUseClass(SPEECH_STUB_CLASS, loader);
  if (Stub === null || Stub.onTransact === undefined) {
    return false;
  }
  let installed = false;
  Stub.onTransact.overloads.forEach((overload: any, index: number) => {
    const key = `${SPEECH_STUB_CLASS}.onTransact#${index}${signatureOf(overload)}`;
    if (hookedKeys.has(key)) {
      return;
    }
    hookedKeys.add(key);
    overload.implementation = function (...args: any[]) {
      const code = args.length > 0 ? Number(args[0]) : -1;
      if (code === START_INTERACTION_TRANSACTION) {
        markMethod("stub.startInteraction");
        restoreForInteraction("stub_startInteraction");
      } else if (code === TOGGLE_INTERACTION_TRANSACTION) {
        markMethod("stub.toggleInteraction");
        restoreForInteraction("stub_toggleInteraction");
      }
      let result: any;
      let thrown: any = null;
      try {
        result = overload.apply(this, args);
      } catch (error) {
        thrown = error;
      }
      if (code === STOP_INTERACTION_TRANSACTION) {
        markMethod("stub.stopInteraction");
        scheduleResuppress("stub_stopInteraction");
      }
      if (thrown !== null) {
        throw thrown;
      }
      return result;
    };
    markMethod("stub.onTransact");
    log(`hook_installed ${key}`);
    installed = true;
  });
  return installed;
}

function installInteractionHooks(loader?: any): boolean {
  let installed = false;
  installed = installDdsWakeupHooks(loader) || installed;
  installed = installSpeechWakeupGuardHooks(loader) || installed;
  installed = installAiSpeechManagerHooks(loader) || installed;
  installed = installSpeechCallbackHooks(loader) || installed;
  installed = installSpeechStubHooks(loader) || installed;
  return installed;
}

function installClassLoaderHook(): void {
  try {
    const ClassLoader = Java.use("java.lang.ClassLoader");
    const loadClassOne = ClassLoader.loadClass.overload("java.lang.String");
    loadClassOne.implementation = function (name: string) {
      const result = loadClassOne.call(this, name);
      if (name === AI_SPEECH_MANAGER_CLASS
          || name === SPEECH_CALLBACK_CLASS
          || name === SPEECH_STUB_CLASS) {
        installInteractionHooks(this);
      }
      return result;
    };
    markMethod("loader.watch");
    log("hook_installed java.lang.ClassLoader.loadClass");
  } catch (error) {
    log(`classloader_hook_failed error=${error}`);
  }
}

function installHooks(): void {
  const global = globalThis as any;
  if (global[GLOBAL_KEY] === VERSION) {
    log(`already_installed version=${VERSION}`);
  } else {
    installClassLoaderHook();
    startUiStatePolling();
    let interactionHooked = false;
    interactionHooked = installInteractionHooks() || interactionHooked;
    Java.enumerateClassLoaders({
      onMatch(loader: any): void {
        interactionHooked = installInteractionHooks(loader) || interactionHooked;
      },
      onComplete(): void {
        if (!interactionHooked) {
          log("interaction_hooks_not_ready");
        }
      }
    });
    global[GLOBAL_KEY] = VERSION;
    markState("installed", "hooks_ready");
    log(`hooks_installed version=${VERSION}`);
  }

  const action = readAction();
  if (action === "enable") {
    cancelResuppress("action_enable");
    suppressAll("action_enable");
  } else {
    cancelResuppress("action_disable");
    restoreAll("action_disable", STATE_RESTORED);
  }
  const timerKey = "__LINGFANS_LYRA_SUPPRESS_F520M_ACTION_TIMER__";
  const previousTimer = global[timerKey];
  if (previousTimer !== undefined && previousTimer !== null) {
    clearInterval(previousTimer);
  }
  let lastAction = action;
  global[timerKey] = setInterval(() => {
    const nextAction = readAction();
    if (nextAction === lastAction) return;
    lastAction = nextAction;
    if (nextAction === "enable") {
      cancelResuppress("action_enable");
      suppressAll("action_enable");
    } else {
      cancelResuppress("action_disable");
      restoreAll("action_disable", STATE_RESTORED);
    }
  }, 500);
}

log(`pid=${Process.id} arch=${Process.arch} version=${VERSION}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      installHooks();
    } catch (error) {
      markState("failed", safeString(error));
      log(`install_failed error=${error}`);
    }
  });
}

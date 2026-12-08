import Java from "frida-java-bridge";

const TAG = "[LINGFANS_LYRA_SUPPRESS_F410S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const GLOBAL_KEY = "__LINGFANS_LYRA_SUPPRESS_F410S_VERSION__";

const ACTION_PROP = "debug.lf.lyra_suppress_action";
const STATE_PROP = "debug.lf.lyra_suppress_state";
const PID_PROP = "debug.lf.lyra_suppress_pid";
const VERSION_PROP = "debug.lf.lyra_suppress_version";
const MODE_PROP = "debug.lf.lyra_suppress_mode";
const PROFILE_PROP = "debug.lf.lyra_suppress_profile";
const DETAIL_PROP = "debug.lf.lyra_suppress_detail";
const METHODS_PROP = "debug.lf.lyra_suppress_methods";
const UI_STATE_PROP = "debug.lf.lyra_suppress_ui_state";
const UI_SOURCE_PROP = "debug.lf.lyra_suppress_ui_source";
const UI_TS_PROP = "debug.lf.lyra_suppress_ui_ts";
const UI_PID_PROP = "debug.lf.lyra_suppress_ui_pid";
const UI_VERSION_PROP = "debug.lf.lyra_suppress_ui_version";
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
const MODE_F410S = "f410s";
const PROFILE_F410S = "F410S";

const WAKEUP_ENGINE_CLASS = "com.aispeech.speech.wakeup.SpeechWakeUpEngine";
const DDS_WAKEUP_ENGINE_CLASS = "com.aispeech.dui.dds.agent.wakeup.WakeupEngine";
const SPEECH_INPUTER_CLASS = "com.aispeech.speech.inputer.SpeechInputer";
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
const BLOCKED_LOG_INTERVAL_MS = 5000;

// --- Field-verification telemetry (added 2026-09-22, Yunhai F410S input-latency investigation).
// Hypothesis under test: this script is the pre-F610S copy and therefore lacks the F510S anti-spin
// caches. If the engine keeps re-enabling itself, every hooked guard used to cost a SystemProperties
// read (binder), so suppression could turn into a property-service storm instead of silence. These
// counters make that measurable in the field. They count ONLY the functional property traffic; the
// diagnostic emitter writes through spSet(), which bypasses the counters, so the telemetry cannot
// become the storm it is meant to detect.
const HOOK_LOG_PROP = "debug.lf.lyra_suppress_log";
const PROP_PUT_PROP = "debug.lf.lyra_suppress_prop_put";
const PROP_GET_PROP = "debug.lf.lyra_suppress_prop_get";
const HOOK_EVENT_PROP = "debug.lf.lyra_hook_event";
const HOOK_EVENT_TS_PROP = "debug.lf.lyra_hook_event_ts";
const AUDIO_COUNTER_PROP = "debug.lf.lyra_suppress_audio";
const AUDIO_PROBE_PROP = "debug.lf.lyra_probe_audio";
const AUDIO_RECORD_CLASS = "android.media.AudioRecord";
const AI_AUDIO_RECORD_CLASS = "com.aispeech.AIAudioRecord";
const AI_AUDIO_READ_METHOD = "_native_read_in_byte_array";
const DIAG_HEARTBEAT_MS = 5000;
const DIAG_EVENT_MIN_INTERVAL_MS = 1000;

let propPutCount = 0;
let propGetCount = 0;
let guardChecks = 0;
let blockedTotal = 0;
let hookActionCount = 0;
let pendingDiag = "";
let pendingDiagAt = 0;
let lastDiagLogAt = 0;
let lastDiagEventAt = 0;
let diagHeartbeatTimer: any = null;
let diagStartedAt = 0;

// Observe-only recorder counters. The decisive open question for the Yunhai report is whether the
// voice daemon keeps pulling audio while it reports "suppressed" (idle spin). These hooks call the
// original method through unchanged, but entering JS adds latency.
// Only debug.lf.lyra_probe_audio=1 enables these hooks and diagnostic heartbeats.
let audioReads = 0;
let audioReadsSuppressed = 0;
let audioErrors = 0;
let audioErrorsSuppressed = 0;
let audioProbeInstalled = false;
let diagnosticsEnabled = false;
let loaderHook: any = null;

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

// Anti-spin caches. The engine re-enable attempts, repeated interaction callbacks and the 750 ms
// poll are all hot paths inside the voice daemon: they must not read SystemProperties, call
// Java.use or rebuild diagnostic strings unless a value really changed. Previously every hooked
// invocation read the state property and every blocked retry rewrote a diagnostic property, so a
// retrying engine became a property-service (binder) storm instead of staying silent.
let cachedSystemProperties: any = null;
let cachedSystemClock: any = null;
let stateValue = "";
let detailValue = "";
let methodsValue = "";
let blockedValue = "";
let interactionStateValue = "";
let interactionSourceValue = "";
let interactionPidWritten = false;
let identityWritten = false;
let suppressedFlag = false;
let applyingState = false;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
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
  if (cachedSystemProperties === null) {
    cachedSystemProperties = Java.use("android.os.SystemProperties");
  }
  return cachedSystemProperties;
}

function setProp(name: string, value: string): void {
  propPutCount++;
  try {
    systemProperties().set(name, value.substring(0, 90));
  } catch (error) {
    log(`setprop_failed name=${name} error=${error}`);
  }
}

function getProp(name: string, fallback: string): string {
  propGetCount++;
  try {
    return safeString(systemProperties().get(name, fallback)).trim();
  } catch (error) {
    log(`getprop_failed name=${name} error=${error}`);
    return fallback;
  }
}

function elapsedRealtime(): number {
  try {
    if (cachedSystemClock === null) {
      cachedSystemClock = Java.use("android.os.SystemClock");
    }
    return Number(cachedSystemClock.elapsedRealtime());
  } catch (error) {
    log(`elapsed_realtime_failed error=${error}`);
    return 0;
  }
}

// Raw property write that bypasses the traffic counters; only the diagnostic emitter uses it.
function spSet(name: string, value: string): void {
  try {
    systemProperties().set(name, value.substring(0, 90));
  } catch (error) {
    log(`setprop_failed name=${name} error=${error}`);
  }
}

function takePendingDiag(): string {
  if (pendingDiag.length === 0) {
    return "";
  }
  const detail = pendingDiag;
  pendingDiag = "";
  return detail;
}

function recordDiag(kind: string, detail: string): void {
  pendingDiag = `${kind}:${detail}`;
  pendingDiagAt = elapsedRealtime();
  publishDiagnostics(kind, false);
}

// The single flush point. The 5 s heartbeat publishes unconditionally (it is the liveness and
// counter sample). The event path is additionally throttled by DIAG_EVENT_MIN_INTERVAL_MS and only
// parks the newest event, so a burst of interaction callbacks or blocked retries costs at most one
// event write per second instead of turning the telemetry into the property storm it must measure.
function publishDiagnostics(kind: string, forced: boolean): void {
  if (!diagnosticsEnabled) return;
  const detail = takePendingDiag();
  const now = elapsedRealtime();
  const eventThrottled = now > 0 && now - lastDiagEventAt < DIAG_EVENT_MIN_INTERVAL_MS;
  if (forced !== true) {
    if (detail.length === 0 && now > 0 && now - lastDiagLogAt < DIAG_HEARTBEAT_MS) {
      return;
    }
    if (detail.length > 0 && eventThrottled) {
      // Park the raw detail and keep its original timestamp so the eventual flush reports true age.
      pendingDiag = detail;
      return;
    }
  }
  const ageMs = detail.length > 0 ? now - pendingDiagAt : -1;
  lastDiagLogAt = now;
  const uptimeSeconds = now > 0 && diagStartedAt > 0
    ? Math.round((now - diagStartedAt) / 1000)
    : 0;
  const eventText = detail.length > 0 && ageMs >= 0
    ? `${detail} ageMs=${Math.round(ageMs)}`
    : detail;
  if (eventText.length > 0) {
    lastDiagEventAt = now;
    spSet(HOOK_EVENT_PROP, eventText);
    spSet(HOOK_EVENT_TS_PROP, String(now));
  }
  spSet(HOOK_LOG_PROP, `pid=${Process.id} kind=${kind} up=${uptimeSeconds}s`
    + ` gets=${propGetCount} puts=${propPutCount} guards=${guardChecks}`
    + ` blocks=${blockedTotal} actions=${hookActionCount}`
    + ` reads=${audioReads}/${audioReadsSuppressed} err=${audioErrors}`
    + (eventText.length > 0 ? ` last=${eventText}` : ""));
  spSet(PROP_PUT_PROP, String(propPutCount));
  spSet(PROP_GET_PROP, String(propGetCount));
  spSet(AUDIO_COUNTER_PROP, `reads=${audioReads} sup=${audioReadsSuppressed}`
    + ` err=${audioErrors} supErr=${audioErrorsSuppressed}`);
}

function startDiagnosticsHeartbeat(): void {
  if (diagHeartbeatTimer !== null) {
    return;
  }
  diagStartedAt = elapsedRealtime();
  diagHeartbeatTimer = setInterval(() => {
    Java.perform(() => {
      try {
        publishDiagnostics("hb", true);
      } catch (error) {
        log(`diag_heartbeat_failed error=${error}`);
      }
    });
  }, DIAG_HEARTBEAT_MS);
  log(`diag_heartbeat_started intervalMs=${DIAG_HEARTBEAT_MS}`);
}

function countAudioRead(result: any, thrown: any): void {
  try {
    const suppressed = isSuppressedState();
    audioReads++;
    if (suppressed) {
      audioReadsSuppressed++;
    }
    if (thrown !== null || !(Number(result) > 0)) {
      audioErrors++;
      if (suppressed) {
        audioErrorsSuppressed++;
      }
    }
  } catch (error) {
    // Observation must never disturb the audio path.
  }
}

function installObservedRead(
  targetClass: any,
  className: string,
  methodName: string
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
      let result: any;
      let thrown: any = null;
      try {
        result = overload.apply(this, args);
      } catch (error) {
        thrown = error;
      }
      countAudioRead(result, thrown);
      if (thrown !== null) {
        throw thrown;
      }
      return result;
    };
    markMethod(`audio.observe.${methodName}`);
    installed = true;
  });
  return installed;
}

function installAudioReadProbe(loader?: any): boolean {
  if (audioProbeInstalled) {
    return true;
  }
  if (!diagnosticsEnabled) {
    log("audio_read_probe_disabled_by_prop");
    return false;
  }
  let installed = false;
  installed = installObservedRead(
    tryUseClass(AUDIO_RECORD_CLASS, loader), AUDIO_RECORD_CLASS, "read") || installed;
  installed = installObservedRead(
    tryUseClass(AI_AUDIO_RECORD_CLASS, loader),
    AI_AUDIO_RECORD_CLASS,
    AI_AUDIO_READ_METHOD) || installed;
  audioProbeInstalled = installed;
  log(`audio_read_probe installed=${installed}`);
  return installed;
}

function isSuppressedStateName(state: string): boolean {
  return state === STATE_SUPPRESSED
    || state === STATE_SUPPRESSED_AFTER_BACKGROUND
    || state === STATE_RESUPPRESS_PENDING;
}

function isSuppressedState(): boolean {
  return suppressedFlag;
}

// "Silence is already applied" is narrower than "suppressed": a pending re-suppress must still
// run the engine calls, so only the two steady silent states may short-circuit suppressAll().
function isSilenceApplied(): boolean {
  return stateValue === STATE_SUPPRESSED
    || stateValue === STATE_SUPPRESSED_AFTER_BACKGROUND;
}

function resyncState(): string {
  const state = getProp(STATE_PROP, "");
  if (state !== stateValue) {
    stateValue = state;
    suppressedFlag = isSuppressedStateName(state);
  }
  return state;
}

function markMethod(method: string): void {
  installedMethods.add(method);
  const value = Array.from(installedMethods).sort().join(",");
  if (value !== methodsValue) {
    methodsValue = value;
    setProp(METHODS_PROP, value);
  }
}

function markBlocked(method: string, detail: string): void {
  blockedTotal++;
  if (!blockedMethods.has(method)) {
    blockedMethods.add(method);
    const value = Array.from(blockedMethods).sort().join(",");
    if (value !== blockedValue) {
      blockedValue = value;
      setProp(BLOCKED_PROP, value);
    }
  }
  const now = elapsedRealtime();
  if (now <= 0 || now - lastBlockedLogAt >= BLOCKED_LOG_INTERVAL_MS) {
    lastBlockedLogAt = now;
    log(`internal_restore_blocked method=${method} detail=${detail} total=${blockedTotal}`);
    recordDiag("blocked", `method=${method} total=${blockedTotal}`);
  }
}

function markState(state: string, detail: string): void {
  if (!identityWritten) {
    setProp(PID_PROP, String(Process.id));
    setProp(VERSION_PROP, VERSION);
    setProp(MODE_PROP, MODE_F410S);
    setProp(PROFILE_PROP, PROFILE_F410S);
    identityWritten = true;
  }
  if (state !== stateValue) {
    setProp(STATE_PROP, state);
    setProp(DEEP_PROP, isSuppressedStateName(state) ? "1" : "0");
    stateValue = state;
    suppressedFlag = isSuppressedStateName(state);
    recordDiag("state", `state=${state} detail=${detail}`);
  }
  if (detail !== detailValue) {
    setProp(DETAIL_PROP, detail);
    detailValue = detail;
  }
  setProp(STATE_TS_PROP, String(elapsedRealtime()));
}

function markInteractionState(state: string, source: string): void {
  if (state !== interactionStateValue) {
    setProp(INTERACTION_STATE_PROP, state);
    interactionStateValue = state;
  }
  if (source !== interactionSourceValue) {
    setProp(INTERACTION_SOURCE_PROP, source);
    interactionSourceValue = source;
  }
  setProp(INTERACTION_TS_PROP, String(elapsedRealtime()));
  if (!interactionPidWritten) {
    setProp(INTERACTION_PID_PROP, String(Process.id));
    interactionPidWritten = true;
  }
  log(`interaction_bridge state=${state} source=${source}`);
  recordDiag("interaction", `state=${state} source=${source}`);
}

function isReliableInteractionSource(source: string): boolean {
  return source === "speech_inputer_toggle"
    || source === "stub_toggleInteraction"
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
    if (!result) {
      // The engine reported the recorder switch did not apply. The shipped call path treats any
      // return as success, so this is telemetry only: the field test needs to know whether
      // "suppressed" ever coexists with a rejected disableRecorder().
      recordDiag("recorder_false", `method=${methodName} reason=${reason}`);
    }
    return true;
  } catch (error) {
    log(`recorder_call_failed method=${methodName} reason=${reason} error=${error}`);
    recordDiag("recorder_error", `method=${methodName} reason=${reason}`);
    return false;
  }
}

function callDdsWakeup(methodName: string, args: unknown[]): boolean {
  try {
    const WakeupEngine = Java.use(DDS_WAKEUP_ENGINE_CLASS) as any;
    const engine = WakeupEngine.getInstance();
    if (engine === null || engine === undefined) {
      log(`dds_wakeup_engine_unavailable method=${methodName}`);
      recordDiag("dds_engine_null", methodName);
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
    recordDiag("dds_call_failed", `method=${methodName} error=${safeString(error)}`);
    return false;
  }
}

function suppressAll(reason: string, state: string = STATE_SUPPRESSED): boolean {
  if (applyingState) {
    log(`suppress_skip reason=${reason} reentrant`);
    return isSuppressedState();
  }
  if (isSilenceApplied() && isSuppressedStateName(state)) {
    log(`suppress_skip reason=${reason} already=${stateValue}`);
    return true;
  }
  applyingState = true;
  const failures: string[] = [];
  try {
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
  } finally {
    applyingState = false;
  }
  if (failures.length > 0) {
    markState("failed", `${reason}:deep_silence_partial:${failures.join(",")}`);
    log(`suppress_all_failed reason=${reason} failures=${failures.join(",")}`);
    return false;
  }
  markState(state, `${reason}:deep_silence`);
  markInteractionState(INTERACTION_SUPPRESSED, reason);
  log(`suppress_all_ok reason=${reason} state=${state} puts=${propPutCount} gets=${propGetCount}`);
  return true;
}

function restoreAll(reason: string, state: string): boolean {
  if (applyingState) {
    log(`restore_skip reason=${reason} reentrant`);
    return false;
  }
  if (!isSuppressedState() && state === stateValue) {
    log(`restore_skip reason=${reason} already=${stateValue}`);
    return true;
  }
  applyingState = true;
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
    applyingState = false;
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
  if (applyingState) {
    log(`interaction_restore_skip reason=${reason} applying`);
    return;
  }
  hookActionCount++;
  if (!isEnabledAction()) {
    log(`interaction_restore_skip reason=${reason} action=${readAction()}`);
    return;
  }
  cancelResuppress(reason);
  if (isReliableInteractionSource(reason)) {
    markInteractionState(INTERACTION_ACTIVE, reason);
  }
  if (resyncState() === STATE_FOREGROUND_RESTORED) {
    log(`interaction_restore_skip reason=${reason} state=${stateValue}`);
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
  const pid = getProp(UI_PID_PROP, "");
  const version = getProp(UI_VERSION_PROP, "");
  if (state.length === 0 || !Number.isFinite(ts) || ts <= 0
      || pid.length === 0 || pid !== getProp(TIPS_PID_PROP, "")
      || version.length === 0 || version !== getProp("debug.lf.lyra_tips_hook_version", "")) {
    return null;
  }
  const now = elapsedRealtime();
  const ageMs = now > 0 ? now - ts : Number.MAX_SAFE_INTEGER;
  return {
    state,
    source: getProp(UI_SOURCE_PROP, ""),
    ts,
    pid,
    version,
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
  const currentState = resyncState();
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
  if (applyingState) {
    log(`resuppress_skip reason=${reason} applying`);
    return;
  }
  hookActionCount++;
  if (!isEnabledAction()) {
    log(`resuppress_skip reason=${reason} action=${readAction()}`);
    return;
  }
  if (isSilenceApplied()) {
    log(`resuppress_skip reason=${reason} state=${stateValue}`);
    return;
  }
  if (resuppressTimer !== null) {
    log(`resuppress_skip reason=${reason} pending`);
    return;
  }
  cancelResuppress(reason);
  const generation = resuppressGeneration;
  markInteractionState(INTERACTION_ENDING, reason);
  markState(STATE_RESUPPRESS_PENDING, `${reason}:delay_${RESUPPRESS_DELAY_MS}ms`);
  resuppressTimer = setTimeout(() => {
    Java.perform(() => {
      try {
        if (generation !== resuppressGeneration) {
          log(`resuppress_stale reason=${reason}`);
          return;
        }
        resuppressTimer = null;
        if (!isEnabledAction()) {
          log(`resuppress_cancelled_by_action reason=${reason} action=${readAction()}`);
          return;
        }
        if (resyncState() !== STATE_RESUPPRESS_PENDING) {
          log(`resuppress_skip reason=${reason} state=${stateValue}`);
          return;
        }
        if (isFreshUiActive(reason)) {
          markState(STATE_FOREGROUND_RESTORED, `${reason}:ui_active_cancel`);
          log(`resuppress_cancelled_by_ui_active reason=${reason}`);
          return;
        }
        suppressAll(reason, STATE_SUPPRESSED_AFTER_BACKGROUND);
      } catch (error) {
        log(`resuppress_failed reason=${reason} error=${error}`);
      }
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
        let decision: boolean | void;
        try {
          guardChecks++;
          decision = beforeCall(args);
        } catch (error) {
          // An escaping error would tear down the whole script and leave the engine
          // un-suppressed; a swallowed error keeps the original call running instead.
          log(`before_call_failed key=${key} error=${error}`);
          decision = undefined;
        }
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
        try {
          afterCall(args);
        } catch (error) {
          log(`after_call_failed key=${key} error=${error}`);
        }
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

function installSpeechInputerHooks(loader?: any): boolean {
  const SpeechInputer = tryUseClass(SPEECH_INPUTER_CLASS, loader);
  return hookOverloads(
    SpeechInputer,
    SPEECH_INPUTER_CLASS,
    "toggle",
    "speechInputer.toggle",
    (args: any[]) => {
      const source = args.length > 0 ? safeString(args[0]) : "";
      log(`speech_inputer_toggle arg=${source}`);
      recordDiag("toggle", `arg=${source}`);
      if (source.includes("WakeUpPressed")) {
        restoreForInteraction("speech_inputer_toggle");
      }
    }
  );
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
      try {
        if (code === START_INTERACTION_TRANSACTION) {
          markMethod("stub.startInteraction");
          recordDiag("stub", "start");
          restoreForInteraction("stub_startInteraction");
        } else if (code === TOGGLE_INTERACTION_TRANSACTION) {
          markMethod("stub.toggleInteraction");
          recordDiag("stub", "toggle");
          restoreForInteraction("stub_toggleInteraction");
        }
      } catch (error) {
        log(`stub_pre_failed code=${code} error=${error}`);
      }
      let result: any;
      let thrown: any = null;
      try {
        result = overload.apply(this, args);
      } catch (error) {
        thrown = error;
      }
      try {
        if (code === STOP_INTERACTION_TRANSACTION) {
          markMethod("stub.stopInteraction");
          recordDiag("stub", "stop");
          scheduleResuppress("stub_stopInteraction");
        }
      } catch (error) {
        log(`stub_post_failed code=${code} error=${error}`);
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
  installed = installSpeechInputerHooks(loader) || installed;
  installed = installAiSpeechManagerHooks(loader) || installed;
  installed = installSpeechCallbackHooks(loader) || installed;
  installed = installSpeechStubHooks(loader) || installed;
  if (loaderHook != null && [
    "speech.enableRecorder", "dds.setAudioRecordEnable", "speechInputer.toggle",
    "manager.startInteraction", "callback.onInteractionEnd", "stub.onTransact"
  ].every((method) => installedMethods.has(method))) {
    loaderHook.implementation = null;
    loaderHook = null;
  }
  return installed;
}

function installClassLoaderHook(): void {
  try {
    const ClassLoader = Java.use("java.lang.ClassLoader");
    const loadClassOne = ClassLoader.loadClass.overload("java.lang.String");
    loaderHook = loadClassOne;
    loadClassOne.implementation = function (name: string) {
      const result = loadClassOne.call(this, name);
      if (name === SPEECH_INPUTER_CLASS
          || name === AI_SPEECH_MANAGER_CLASS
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
  diagnosticsEnabled = getProp(AUDIO_PROBE_PROP, "0") === "1";
  const global = globalThis as any;
  if (global[GLOBAL_KEY] === VERSION) {
    log(`already_installed version=${VERSION}`);
  } else {
    installClassLoaderHook();
    startUiStatePolling();
    if (diagnosticsEnabled) startDiagnosticsHeartbeat();
    installAudioReadProbe();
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
    log(`hooks_installed version=${VERSION} profile=${PROFILE_F410S}`
      + ` methods=${Array.from(installedMethods).sort().join(",")}`);
  }

  const action = readAction();
  hookActionCount++;
  log(`action_read action=${action} gets=${propGetCount} puts=${propPutCount}`);
  recordDiag("action", `action=${action}`);
  if (action === "enable") {
    cancelResuppress("action_enable");
    suppressAll("action_enable");
  } else {
    cancelResuppress("action_disable");
    restoreAll("action_disable", STATE_RESTORED);
  }
  publishDiagnostics("install_done", true);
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

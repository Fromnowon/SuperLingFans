import Java from "frida-java-bridge";

const TAG = "[LINGFANS_LYRA_SUPPRESS_EQ100]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const GLOBAL_KEY = "__LINGFANS_LYRA_SUPPRESS_EQ100_VERSION__";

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
const STATE_TS_PROP = "debug.lf.lyra_suppress_state_ts";

const STATE_SUPPRESSED = "suppressed";
const STATE_FOREGROUND_RESTORED = "foreground_restored";
const STATE_RESUPPRESS_PENDING = "resuppress_pending";
const STATE_SUPPRESSED_AFTER_BACKGROUND = "suppressed_after_background";
const STATE_INSTALLED = "installed";
const STATE_FAILED = "failed";
const MODE_XG = "eq100";
const CLASS_VOICE_ENGINE = "com.desay_svautomotive.voice_engine.impl.VoiceEngineImpl";
const CLASS_RECORDER = "com.desay_svautomotive.voice_engine.impl.RecorderImpl";
const CLASS_DISPATCH = "com.desay_svautomotive.voice_engine.scenehandle.SceneDispatch";
const RESUPPRESS_DELAY_MS = 2500;
const UI_STATE_FRESH_MS = 4000;
const UI_STATE_POLL_MS = 750;
const FOREGROUND_RESTORED_MAX_MS = 12000;

const installedMethods = new Set<string>();
const hookedKeys = new Set<string>();
let resuppressTimer: any = null;
let resuppressGeneration = 0;
let uiPollTimer: any = null;
let lastHandledUiKey = "";
let lastUiUnavailableLogAt = 0;
let internalRecordCall = false;
let listeningAllowed = false;
let activeButtonDepth = 0;
let lastAppliedAction = "";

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
  return Java.use("android.os.SystemProperties");
}

function setProp(name: string, value: string): void {
  try {
    systemProperties().set(name, value.substring(0, 90));
  } catch (error) {
    log(`setprop_failed name=${name} error=${error}`);
  }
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
    return Number(Java.use("android.os.SystemClock").elapsedRealtime());
  } catch (error) {
    log(`elapsed_realtime_failed error=${error}`);
    return 0;
  }
}

function markMethod(method: string): void {
  installedMethods.add(method);
  setProp(METHODS_PROP, Array.from(installedMethods).sort().join(","));
}

function markState(state: string, detail: string): void {
  setProp(STATE_PROP, state);
  setProp(PID_PROP, String(Process.id));
  setProp(VERSION_PROP, VERSION);
  setProp(MODE_PROP, MODE_XG);
  setProp(DETAIL_PROP, detail);
  setProp(METHODS_PROP, Array.from(installedMethods).sort().join(","));
  setProp(STATE_TS_PROP, String(elapsedRealtime()));
}

function readAction(): string {
  const action = getProp(ACTION_PROP, "enable").toLowerCase();
  return action === "disable" ? "disable" : "enable";
}

function isEnabledAction(): boolean {
  return readAction() === "enable";
}

function callRecord(methodName: "startRecord" | "stopRecord",
                    state: string,
                    reason: string): boolean {
  const restore = methodName === "startRecord";
  if (!restore) listeningAllowed = false;
  try {
    const recorder = Java.use(CLASS_RECORDER).getInstance();
    const audio = recorder.recordImpl.value;
    internalRecordCall = true;
    if (restore) {
      if (audio === null) throw new Error("recorder_not_initialized");
      recorder.startAudioRecorder();
      const startedAudio = recorder.recordImpl.value;
      if (startedAudio === null || Number(startedAudio.getRecordingState()) !== 3) {
        throw new Error("recorder_not_started");
      }
    } else if (audio !== null && Number(audio.getRecordingState()) === 3) {
      audio.stop();
      if (Number(audio.getRecordingState()) === 3) throw new Error("recorder_not_stopped");
    }
    listeningAllowed = restore;
    markMethod(listeningAllowed ? "audio.start" : "audio.stop");
    markState(state, `${reason}:audio_${listeningAllowed ? "started" : "stopped"}`);
    return true;
  } catch (error) {
    listeningAllowed = false;
    markState(STATE_FAILED, `${reason}:${safeString(error)}`);
    log(`record_call_failed reason=${reason} error=${error}`);
    return false;
  } finally {
    internalRecordCall = false;
  }
}

function isListeningBlocked(): boolean {
  return !listeningAllowed;
}

function isRecognizing(): boolean {
  return Boolean(Java.use(CLASS_VOICE_ENGINE).getInstance().isVoiceEngineOn());
}

function suppressRecord(reason: string, state: string = STATE_SUPPRESSED): boolean {
  return callRecord("stopRecord", state, reason);
}

function restoreRecord(reason: string, state: string): boolean {
  return callRecord("startRecord", state, reason);
}

function applyAction(action: string): void {
  if (lastAppliedAction === action) return;
  lastAppliedAction = action;
  cancelResuppress(`action_${action}`);
  if (action === "enable") {
    suppressRecord("action_enable");
  } else {
    // Keep the resident Hook healthy for the independent app's immediate hot-enable check.
    restoreRecord("action_disable", STATE_INSTALLED);
  }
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
  const currentState = getProp(STATE_PROP, "");
  if (currentState === STATE_FOREGROUND_RESTORED) {
    log(`interaction_restore_skip reason=${reason} state=${currentState}`);
    return;
  }
  restoreRecord(reason, STATE_FOREGROUND_RESTORED);
}

type UiStateSnapshot = {
  state: string;
  source: string;
  ts: number;
  pid: string;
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
    ageMs,
    fresh: ageMs >= 0 && ageMs <= UI_STATE_FRESH_MS,
  };
}

function isLifecycleUiActiveSource(source: string): boolean {
  return source.endsWith(".onDialogStart")
    || source.indexOf("onDialogStart") >= 0
    || source.indexOf("showStatusBarWindow") >= 0;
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

function scheduleResuppress(reason: string): void {
  if (!isEnabledAction()) {
    log(`resuppress_skip reason=${reason} action=${readAction()}`);
    return;
  }
  const currentState = getProp(STATE_PROP, "");
  if (currentState === STATE_SUPPRESSED || currentState === STATE_SUPPRESSED_AFTER_BACKGROUND) {
    log(`resuppress_skip reason=${reason} state=${currentState}`);
    return;
  }
  if (resuppressTimer !== null) return;
  cancelResuppress(reason);
  const generation = resuppressGeneration;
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
      if (getProp(STATE_PROP, "") !== STATE_RESUPPRESS_PENDING) {
        log(`resuppress_skip reason=${reason} state=${getProp(STATE_PROP, "")}`);
        return;
      }
      if (isRecognizing()) {
        markState(STATE_FOREGROUND_RESTORED, `${reason}:ui_active_cancel`);
        log(`resuppress_cancelled_by_ui_active reason=${reason}`);
        return;
      }
      suppressRecord(reason, STATE_SUPPRESSED_AFTER_BACKGROUND);
    });
  }, RESUPPRESS_DELAY_MS);
  log(`resuppress_scheduled reason=${reason} delayMs=${RESUPPRESS_DELAY_MS}`);
}

function handleUiStatePoll(): void {
  const action = readAction();
  applyAction(action);
  if (action === "disable" || getProp(STATE_PROP, "") === STATE_FAILED) {
    return;
  }
  if (getProp(STATE_PROP, "") === STATE_FOREGROUND_RESTORED
      && readCurrentStateAgeMs() > FOREGROUND_RESTORED_MAX_MS
      && !isRecognizing()) {
    suppressRecord("foreground_timeout", STATE_SUPPRESSED_AFTER_BACKGROUND);
    return;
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
  if (uiKey === lastHandledUiKey) {
    return;
  }
  lastHandledUiKey = uiKey;
  if (uiState.state === "active" && isLifecycleUiActiveSource(uiState.source)) {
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

function signatureOf(overload: any): string {
  try {
    return `(${overload.argumentTypes.map((type: any) => safeString(type.name)).join(",")})`;
  } catch {
    return "(unknown)";
  }
}

function hookVoiceEngineMethod(methodName: string,
                               beforeCall?: (...args: any[]) => boolean | void,
                               afterCall?: () => void,
                               className: string = CLASS_VOICE_ENGINE): boolean {
  const VoiceEngineImpl = Java.use(className) as any;
  if (VoiceEngineImpl[methodName] === undefined) {
    return false;
  }
  let installed = false;
  VoiceEngineImpl[methodName].overloads.forEach((overload: any, index: number) => {
    const key = `${className}.${methodName}#${index}${signatureOf(overload)}`;
    if (hookedKeys.has(key)) {
      return;
    }
    hookedKeys.add(key);
    overload.implementation = function (...args: any[]) {
      if (!internalRecordCall && beforeCall !== undefined) {
        if (beforeCall(...args) === false) return;
      }
      let result: any;
      let thrown: any = null;
      try {
        result = overload.apply(this, args);
      } catch (error) {
        thrown = error;
      }
      if (!internalRecordCall && afterCall !== undefined) {
        afterCall();
      }
      if (thrown !== null) {
        throw thrown;
      }
      return result;
    };
    markMethod(`hook.${methodName}`);
    log(`hook_installed ${key}`);
    installed = true;
  });
  return installed;
}

function installVoiceEngineHooks(): void {
  for (const name of ["startRecord", "startSr", "startInteractionSr", "startWakeUpSr", "startVpSr"]) {
    hookVoiceEngineMethod(name, () => {
      if (isListeningBlocked()) return false;
      if (isEnabledAction() && name !== "startRecord") {
        cancelResuppress(name);
        markState(STATE_FOREGROUND_RESTORED, `interaction:${name}`);
      }
    });
  }
  hookVoiceEngineMethod("stopSr", undefined, () => scheduleResuppress("stopSr"));

  const dispatch = Java.use(CLASS_DISPATCH).onWakeUpEventBus.overload(
    "com.desay_svautomotive.voice_engine.scenehandle.eventmodel.EWakeUp");
  dispatch.implementation = function (event: any) {
    const type = safeString(event.getWakeUpType());
    const key = Number(event.getKeyId());
    const activeButton = Number(event.getSceneId()) === 101
      && ((type === "svkeymode" && key === 101)
        || (type === "systemUiButton" && (key === 10 || key === 20)));
    if (activeButton) restoreForInteraction(`button:${type}`);
    if (isListeningBlocked()) {
      setProp("debug.lf.lyra_suppress_blocked", `wakeup:${event.getSceneId()}`);
      return;
    }
    if (activeButton) activeButtonDepth++;
    try { return dispatch.call(this, event); }
    finally { if (activeButton) activeButtonDepth--; }
  };
  markMethod("wakeup.button_gate");
  // A button normally re-feeds cached microphone audio. There is no such cache while idle.
  hookVoiceEngineMethod("reFeedFespcarEngine", () => {
    if (activeButtonDepth > 0 && isEnabledAction()) {
      Java.use(CLASS_RECORDER).getInstance().simpleMasterWakeUp();
      return false;
    }
  }, undefined, CLASS_RECORDER);

  for (const name of ["startRecord", "startRecording", "startAudioRecorder", "audioRecorderRestart"]) {
    hookVoiceEngineMethod(name, () => !isListeningBlocked(), undefined, CLASS_RECORDER);
  }
  const AudioRecord = Java.use("android.media.AudioRecord");
  const recorder = Java.retain(Java.use(CLASS_RECORDER).getInstance());
  const isManaged = (audio: any) => {
    const owned = recorder.recordImpl.value;
    return owned !== null && Boolean(audio.equals(owned));
  };
  AudioRecord.startRecording.overloads.forEach((method: any) => {
    method.implementation = function (...args: any[]) {
      if (!internalRecordCall && isManaged(this) && isListeningBlocked()) return;
      return method.apply(this, args);
    };
  });
  const Thread = Java.use("java.lang.Thread");
  const Arrays = Java.use("java.util.Arrays");

  // Measured on the EQ100 build (V4.8.22 / SGMW-EQ100_..._32f2a89_240529): the vendor
  // RecorderImpl$RecordThread reads through AudioRecord.read(byte[], int, int, int), NOT the
  // 3-argument overload. Gating only read([B,int,int) therefore never took effect: the reader kept
  // hammering native_read on the stopped recorder and burned 110% of one core (DesayRecord 116%).
  // Gating every overload drops the same process to ~20% (DesayRecord ~6%), so all overloads must
  // be covered: a partial gate silently disables the whole silence path.
  function silenceArrayRead(method: any, buffer: any, offset: number, size: number): number {
    // Keep the existing reader alive without triggering its ERROR_INVALID_OPERATION restart loop.
    Thread.sleep(100);
    try {
      const kind = method.argumentTypes[0] ? safeString(method.argumentTypes[0].className) : "";
      const end = Number(offset) + Number(size);
      if (kind === "[B") {
        Arrays.fill.overload("[B", "int", "int", "byte").call(Arrays, buffer, Number(offset), end, 0);
      } else if (kind === "[S") {
        Arrays.fill.overload("[S", "int", "int", "short").call(Arrays, buffer, Number(offset), end, 0);
      } else if (kind === "[F") {
        Arrays.fill.overload("[F", "int", "int", "float").call(Arrays, buffer, Number(offset), end, 0);
      } else {
        for (let i = Number(offset); i < end; i++) {
          buffer[i] = 0;
        }
      }
    } catch (error) {
      log(`read_silence_failed error=${safeString(error)}`);
    }
    return Number(size);
  }

  AudioRecord.read.overloads.forEach((method: any, index: number) => {
    const key = "hook.audio.read#" + index + signatureOf(method);
    if (hookedKeys.has(key)) {
      return;
    }
    hookedKeys.add(key);
    const firstClass = method.argumentTypes[0] ? safeString(method.argumentTypes[0].className) : "";
    const arrayBacked = firstClass === "[B" || firstClass === "[S" || firstClass === "[F";
    method.implementation = function (...args: any[]) {
      if (!isManaged(this)) return method.apply(this, args);
      if (isListeningBlocked()) {
        if (arrayBacked) return silenceArrayRead(method, args[0], Number(args[1]), Number(args[2]));
        Thread.sleep(100);
        return 0;
      }
      const count = method.apply(this, args);
      if (isListeningBlocked()) {
        if (arrayBacked) return silenceArrayRead(method, args[0], Number(args[1]), Number(args[2]));
        return 0;
      }
      return count;
    };
    markMethod("hook.audio.read#" + index);
    log("read_gate_installed " + key);
  });
  hookVoiceEngineMethod("feed", () => !isListeningBlocked(), undefined, "com.aispeech.echo.EchoKernel");
  const consumers = Java.use(CLASS_RECORDER).mlistRecorder.value.values().iterator();
  while (consumers.hasNext()) {
    const name = safeString(consumers.next().getClass().getName());
    hookVoiceEngineMethod("sendAudioData4ch", () => !isListeningBlocked(), undefined, name);
  }
  markMethod("audio.idle_gate");
}

function installHooks(): void {
  const global = globalThis as any;
  const action = readAction();
  if (global[GLOBAL_KEY] === VERSION) {
    log(`already_installed version=${VERSION}`);
  } else {
    global[GLOBAL_KEY] = VERSION;
    installVoiceEngineHooks();
    applyAction(action);
    startUiStatePolling();
    log(`hooks_installed version=${VERSION}`);
    return;
  }

  applyAction(action);
}

log(`pid=${Process.id} arch=${Process.arch} version=${VERSION}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
      installHooks();
    } catch (error) {
      markState(STATE_FAILED, safeString(error));
      log(`install_failed error=${error}`);
    }
  });
}

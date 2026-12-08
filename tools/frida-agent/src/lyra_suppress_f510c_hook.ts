import Java from "frida-java-bridge";

const TAG = "[LINGFANS_LYRA_SUPPRESS_F510C]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const GLOBAL_KEY = "__LINGFANS_LYRA_SUPPRESS_F510C_VERSION__";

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
const MODE_XG = "f510c";
const CLASS_VOICE_ENGINE = "com.desay_svautomotive.voice_engine.impl.VoiceEngineImpl";
const CLASS_RECORDER = "com.desay_svautomotive.voice_engine.impl.RecorderImpl";
const CLASS_DISPATCH = "com.desay_svautomotive.voice_engine.scenehandle.SceneDispatch";
const RESUPPRESS_DELAY_MS = 2500;
const UI_STATE_FRESH_MS = 4000;
const UI_STATE_POLL_MS = 750;
const FOREGROUND_RESTORED_MAX_MS = 12000;
const CLASS_ECHO_KERNEL = "com.aispeech.echo.EchoKernel";
const CLASS_SPEE_KERNEL = "com.aispeech.kernel.Sspe";
const KERNEL_STATE_PROP = "debug.lf.lyra_suppress_kernel";
const CPU_PROP = "debug.lf.lyra_suppress_cpu";
const SILENCE_RETRY_PROP = "debug.lf.lyra_suppress_silence_retry";
const SILENCE_WATCHDOG_MS = 10000;
// Only used as a secondary decay signal. The engine's own management threads keep a measurable
// floor even with capture fully stopped (measured ~26% of one core on F510C V4.1.39 while audio,
// kernels and reads were all silenced), so a low threshold would re-apply forever. The primary
// trigger is the deterministic one below: the recorder actually recording again.
const SILENCE_CPU_LIMIT_PERCENT = 60;

const installedMethods = new Set<string>();
const hookedKeys = new Set<string>();
let resuppressTimer: any = null;
let resuppressGeneration = 0;
let uiPollTimer: any = null;
let lastHandledUiKey = "";
let lastUiUnavailableLogAt = 0;
let internalRecordCall = false;
let internalKernelCall = false;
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

function threadSleep(milliseconds: number): void {
  try {
    Java.use("java.lang.Thread").sleep(milliseconds);
  } catch (error) {
    log(`thread_sleep_failed ms=${milliseconds} error=${error}`);
  }
}

type KernelTarget = {
  className: string;
  stopMethod: string;
  startMethod: string;
  startArgs: unknown[];
  label: string;
  blockedReturn: unknown;
};

// Measured on F510C (V4.1.39 / com.desay_svautomotive.voice_engine): blocking the
// audio ingress alone leaves the engine at ~47% of one core, because the voice front-end kernels
// keep consuming; stopping the echo/AEC kernel and the SSPE kernel drops it to ~3%. Both entries
// have a symmetric no-argument start call, so suppress/restore stays a reversible state flip.
const KERNEL_TARGETS: KernelTarget[] = [
  { className: CLASS_ECHO_KERNEL, stopMethod: "stopKernel", startMethod: "startKernel", startArgs: [], label: "echo", blockedReturn: undefined },
  { className: CLASS_SPEE_KERNEL, stopMethod: "stop", startMethod: "start", startArgs: [""], label: "sspe", blockedReturn: 0 },
];

let lastCpuMs = -1;
let lastCpuWallMs = -1;
let silenceRetries = 0;

function forEachLiveInstance(className: string, visit: (instance: any) => void): number {
  let count = 0;
  try {
    Java.choose(className as any, {
      onMatch(instance: any) {
        count += 1;
        try {
          visit(instance);
        } catch (error) {
          log(`kernel_call_failed class=${className} error=${safeString(error)}`);
        }
      },
      onComplete() {
        return;
      },
    } as any);
  } catch (error) {
    log(`kernel_choose_failed class=${className} error=${safeString(error)}`);
  }
  return count;
}

function applyKernelState(stopping: boolean, reason: string): void {
  const results: string[] = [];
  for (const target of KERNEL_TARGETS) {
    let touched = 0;
    forEachLiveInstance(target.className, (instance) => {
      if (stopping) {
        instance[target.stopMethod]();
      } else {
        internalKernelCall = true;
        try {
          instance[target.startMethod](...target.startArgs);
        } finally {
          internalKernelCall = false;
        }
      }
      touched += 1;
    });
    results.push(`${target.label}:${touched}`);
  }
  setProp(KERNEL_STATE_PROP, `${stopping ? "stopped" : "started"}:${reason}:${results.join(",")}`);
  markMethod(stopping ? "kernel.stop" : "kernel.start");
  log(`kernel_${stopping ? "stop" : "start"} reason=${reason} ${results.join(",")}`);
}

function readSelfCpuTicks(): number {
  try {
    const stat = (globalThis as any).File.readAllText("/proc/self/stat") as string;
    const close = stat.lastIndexOf(")");
    if (close < 0) {
      return -1;
    }
    const fields = stat.slice(close + 2).trim().split(/\s+/);
    const utime = Number(fields[11]);
    const stime = Number(fields[12]);
    if (!Number.isFinite(utime) || !Number.isFinite(stime)) {
      return -1;
    }
    return utime + stime;
  } catch (error) {
    log(`stat_sample_failed error=${safeString(error)}`);
    return -1;
  }
}

function readSelfCpuPercent(): number {
  try {
    const clock = Java.use("android.os.SystemClock") as any;
    const cpuTicks = readSelfCpuTicks();
    const wallMs = Number(clock.elapsedRealtime());
    if (!Number.isFinite(cpuTicks) || !Number.isFinite(wallMs) || cpuTicks < 0) {
      return -1;
    }
    if (lastCpuMs < 0 || wallMs <= lastCpuWallMs) {
      lastCpuMs = cpuTicks;
      lastCpuWallMs = wallMs;
      return -1;
    }
    const deltaTicks = cpuTicks - lastCpuMs;
    const deltaWall = wallMs - lastCpuWallMs;
    lastCpuMs = cpuTicks;
    lastCpuWallMs = wallMs;
    if (deltaWall <= 0 || deltaTicks < 0) {
      return -1;
    }
    // USER_HZ is 100 on this platform, so one tick is 10 ms of CPU time.
    return Math.round((deltaTicks * 10 * 100 / deltaWall) * 10) / 10;
  } catch (error) {
    log(`cpu_sample_failed error=${safeString(error)}`);
    return -1;
  }
}

function isManagedRecording(): boolean {
  try {
    const recorder = Java.use(CLASS_RECORDER).getInstance();
    const audio = recorder.recordImpl.value;
    return audio !== null && Number(audio.getRecordingState()) === 3;
  } catch (error) {
    log(`recorder_state_probe_failed error=${safeString(error)}`);
    return false;
  }
}

// A marker-only success claim is what made the previous validation wrong: the state property said
// "suppressed" while the engine still burned half a core. The primary decay signal is deterministic
// - the managed AudioRecord is recording again - because that is the one thing the engine can do to
// un-silence itself; the CPU reading is only a secondary net with a high threshold.
function startSilenceWatchdog(): void {
  setInterval(() => {
    Java.perform(() => {
      try {
        if (!isEnabledAction()) {
          return;
        }
        const state = getProp(STATE_PROP, "");
        if (state === STATE_INSTALLED || state === STATE_FOREGROUND_RESTORED) {
          return;
        }
        const cpu = readSelfCpuPercent();
        if (cpu >= 0) {
          setProp(CPU_PROP, String(cpu));
        }
        const recording = isManagedRecording();
        const cpuDecay = cpu >= 0 && cpu > SILENCE_CPU_LIMIT_PERCENT;
        if (recording || cpuDecay) {
          silenceRetries += 1;
          setProp(SILENCE_RETRY_PROP, String(silenceRetries));
          log(`silence_watchdog_reapply reason=${recording ? "recorder_running" : "cpu"} cpu=${cpu} retries=${silenceRetries}`);
          suppressRecord(recording ? "watchdog_recorder_running" : `watchdog_cpu_${cpu}`,
            STATE_SUPPRESSED_AFTER_BACKGROUND);
        } else if (silenceRetries !== 0) {
          silenceRetries = 0;
          setProp(SILENCE_RETRY_PROP, "0");
        }
      } catch (error) {
        log(`silence_watchdog_failed error=${safeString(error)}`);
      }
    });
  }, SILENCE_WATCHDOG_MS);
  markMethod("silence.watchdog");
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
  // Flip the gate before touching the engine: suppress must close it immediately (the read gate
  // swallows every subsequent AudioRecord.read), and restore must open it before the engine's own
  // restart entries run.
  listeningAllowed = restore;
  try {
    const recorder = Java.use(CLASS_RECORDER).getInstance();
    const audio = recorder.recordImpl.value;
    internalRecordCall = true;
    if (restore) {
      // Start the front-end kernels first, then rebuild the capture path. Do NOT call
      // audioRecorderRestart() here: it re-enters the engine's own silence path.
      applyKernelState(false, reason);
      if (audio === null) {
        throw new Error("recorder_not_initialized");
      }
      recorder.startAudioRecorder();
      const startedAudio = recorder.recordImpl.value;
      if (startedAudio === null || Number(startedAudio.getRecordingState()) !== 3) {
        throw new Error("recorder_not_started");
      }
    } else {
      // Measured on this engine family (EQ100 V4.8.22, same voice_engine package): the vendor
      // RecorderImpl$RecordThread reads through AudioRecord.read(byte[], int, int, int), NOT the
      // 3-argument overload, and it keeps hammering native_read on a stopped recorder unless every
      // overload is gated. Stopping only the kernels left the engine at ~42% of one core; stopping
      // AudioRecord alone left it at 110-118%. Real suppression is stop audio + stop kernels +
      // gate all reads, which measured ~20%.
      applyKernelState(true, reason);
      if (audio !== null && Number(audio.getRecordingState()) === 3) {
        audio.stop();
        if (Number(audio.getRecordingState()) === 3) {
          throw new Error("recorder_not_stopped");
        }
      }
    }
    listeningAllowed = restore;
    markMethod(restore ? "audio.start" : "audio.stop");
    markState(state, `${reason}:audio_${restore ? "started" : "stopped"}`);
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
  try {
    if (action === "enable") {
      suppressRecord("action_enable");
    } else {
      // Keep the resident Hook healthy for the independent app's immediate hot-enable check.
      restoreRecord("action_disable", STATE_INSTALLED);
    }
  } catch (error) {
    log(`apply_action_failed action=${action} error=${safeString(error)}`);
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

function installKernelStartGates(): void {
  for (const target of KERNEL_TARGETS) {
    try {
      const klass = Java.use(target.className) as any;
      if (klass[target.startMethod] === undefined) {
        continue;
      }
      klass[target.startMethod].overloads.forEach((overload: any, index: number) => {
        const key = `kernel.gate.${target.className}.${target.startMethod}#${index}`;
        if (hookedKeys.has(key)) {
          return;
        }
        hookedKeys.add(key);
        overload.implementation = function (...args: any[]) {
          try {
            if (!internalKernelCall && isListeningBlocked()) {
              // The engine re-arms its front-end kernels on its own schedule; while suppression is
              // active those restarts must not slip through, otherwise the silence decays back to
              // full-rate consumption (observed: kernels restarted within seconds after a stop).
              return target.blockedReturn;
            }
            return overload.apply(this, args);
          } catch (error) {
            // Never let an exception escape into the hooked Java frame: an escaping error tears
            // down the whole script, which is exactly how a hook can silently stop suppressing.
            log(`kernel_gate_threw class=${target.className} error=${safeString(error)}`);
            return target.blockedReturn;
          }
        };
      });
      markMethod(`kernel.gate.${target.label}`);
      log(`kernel_gate_installed class=${target.className} method=${target.startMethod}`);
    } catch (error) {
      log(`kernel_gate_failed class=${target.className} error=${error}`);
    }
  }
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

  // Engine-side restart entries stay gated so a suppressed engine cannot silently resume.
  for (const name of ["startRecord", "startRecording", "startAudioRecorder", "audioRecorderRestart"]) {
    hookVoiceEngineMethod(name, () => !isListeningBlocked(), undefined, CLASS_RECORDER);
  }

  // The vendor read loop must be gated on every overload. Its reads are NOT limited to the
  // 3-argument AudioRecord.read(byte[], int, int): RecorderImpl$RecordThread uses the 4-argument
  // overload, so gating only one signature silently disables the whole silence path and the reader
  // keeps hammering native_read on the stopped recorder (measured 110-118% of one core).
  const AudioRecord = Java.use("android.media.AudioRecord") as any;
  const recorder = Java.retain(Java.use(CLASS_RECORDER).getInstance()) as any;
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
  const Thread = Java.use("java.lang.Thread") as any;
  const Arrays = Java.use("java.util.Arrays") as any;
  // Keep the existing reader alive without triggering its ERROR_INVALID_OPERATION restart loop:
  // sleep, then hand back a zeroed buffer of the requested size.
  function silenceArrayRead(method: any, buffer: any, offset: number, size: number): number {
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
    log(`read_gate_installed ${key}`);
  });
  hookVoiceEngineMethod("feed", () => !isListeningBlocked(), undefined, "com.aispeech.echo.EchoKernel");
  const consumers = Java.use(CLASS_RECORDER).mlistRecorder.value.values().iterator();
  while (consumers.hasNext()) {
    const name = safeString(consumers.next().getClass().getName());
    hookVoiceEngineMethod("sendAudioData4ch", () => !isListeningBlocked(), undefined, name);
  }
  markMethod("audio.idle_gate");
  installKernelStartGates();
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
    startSilenceWatchdog();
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

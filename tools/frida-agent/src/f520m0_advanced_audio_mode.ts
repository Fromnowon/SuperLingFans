import Java from "frida-java-bridge";


const TAG = "[LINGFANS_ADVANCED_AUDIO_F520M0]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_advanced_audio_mode";
const SOUND_MODEL = "com.sgmw.systemsettings.ui.sound.SoundModel";
const SOUND_FRAGMENT = "com.sgmw.systemsettings.ui.sound.SoundSettingFragment";
const CAR_AUDIO_MANAGER = "android.car.media.CarAudioManager";
const ENABLE_GLOBAL_KEY = "android.car.3D_OR_EFFECT";
const TYPE_GLOBAL_KEY = "effect_3d";
const UI_PID_PROP = "debug.lf.advanced_audio_ui_pid";
const UI_VERSION_PROP = "debug.lf.advanced_audio_ui_version";
const HARDWARE_ENABLED_PROP = "debug.lf.advanced_audio_hardware_enabled";
const PROP_F520M0_STATE = "debug.lf.advanced_audio_f520m0_state";
const PROP_F520M0_PID = "debug.lf.advanced_audio_f520m0_pid";
const PROP_F520M0_VERSION = "debug.lf.advanced_audio_f520m0_version";
const PROP_F520M0_MODE = "debug.lf.advanced_audio_f520m0_mode";
const INVALID = -2147483648;

type Mode = "off" | "dts" | "arkamys";

interface ActualState {
  mode: Mode | "unknown";
  valid: boolean;
  hardwareEnabled: boolean;
  enableGlobal: number;
  carType: number;
  globalType: number;
  reason: string;
}

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansAdvancedAudio", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
}

function writeProp(name: string, value: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(name, value);
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`property_write_failed name=${name} error=${error}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${value}`
    ]);
    const process = Runtime.getRuntime().exec(command);
    process.waitFor();
  } catch (error) {
    log(`property_root_fallback_failed name=${name} error=${error}`);
  }
}

function setStatus(state: string, pid: string, version: string, mode: string,
                   hardwareEnabled: string): void {
  writeProp("debug.lf.advanced_audio_state", state);
  writeProp("debug.lf.advanced_audio_pid", pid);
  writeProp("debug.lf.advanced_audio_version", version);
  writeProp("debug.lf.advanced_audio_mode", mode);
  writeProp(HARDWARE_ENABLED_PROP, hardwareEnabled);
  writeProp(PROP_F520M0_STATE, state);
  writeProp(PROP_F520M0_PID, pid);
  writeProp(PROP_F520M0_VERSION, version);
  writeProp(PROP_F520M0_MODE, mode);
}

function fail(reason: string, error?: unknown): void {
  try { setStatus(`failed:${reason}`, "", "", "", ""); } catch { /* no-op */ }
  log(`advanced_audio_result failed reason=${reason}`
    + `${error === undefined ? "" : ` error=${error}`}`);
}

function readRequest(): Mode | null {
  const FileReader = Java.use("java.io.FileReader");
  const BufferedReader = Java.use("java.io.BufferedReader");
  let reader: any = null;
  try {
    reader = BufferedReader.$new(FileReader.$new(CONFIG_PATH));
    const mode = String(reader.readLine()).trim();
    if (["off", "dts", "arkamys"].indexOf(mode) < 0) {
      fail("invalid_config");
      return null;
    }
    return mode as Mode;
  } catch (error) {
    fail("config_read_failed", error);
    return null;
  } finally {
    if (reader !== null) {
      try { reader.close(); } catch { /* no-op */ }
    }
  }
}

function getAudioManager(model: any): any | null {
  const SoundModel = Java.use(SOUND_MODEL);
  const field = SoundModel.class.getDeclaredField("mAudioManager");
  field.setAccessible(true);
  const value = field.get(model);
  return value === null ? null : Java.cast(value, Java.use(CAR_AUDIO_MANAGER));
}

function readActual(application: any, audioManager: any): ActualState {
  const SettingsGlobal = Java.use("android.provider.Settings$Global");
  const resolver = application.getContentResolver();
  const hardwareEnabled = Boolean(audioManager.isAudioEffectEnabled());
  const enableGlobal = Number(SettingsGlobal.getInt(resolver, ENABLE_GLOBAL_KEY, INVALID));
  const carType = Number(audioManager.get3DType());
  const globalType = Number(SettingsGlobal.getInt(resolver, TYPE_GLOBAL_KEY, INVALID));
  if (!hardwareEnabled && enableGlobal === 0) {
    return { mode: "off", valid: true, hardwareEnabled, enableGlobal,
      carType, globalType, reason: "matched_off" };
  }
  if (!hardwareEnabled || enableGlobal !== 1) {
    return { mode: "unknown", valid: false, hardwareEnabled, enableGlobal,
      carType, globalType, reason: "enable_mismatch" };
  }
  if (carType !== globalType) {
    return { mode: "unknown", valid: false, hardwareEnabled, enableGlobal,
      carType, globalType, reason: "type_mismatch" };
  }
  if (carType === 0) {
    return { mode: "dts", valid: true, hardwareEnabled, enableGlobal,
      carType, globalType, reason: "matched_dts" };
  }
  if (carType === 3) {
    return { mode: "arkamys", valid: true, hardwareEnabled, enableGlobal,
      carType, globalType, reason: "matched_arkamys" };
  }
  return { mode: "unknown", valid: false, hardwareEnabled, enableGlobal,
    carType, globalType, reason: "unsupported_type" };
}

function stateTitle(mode: Mode): string {
  if (mode === "off") return "音效设置 · 已关闭";
  return mode === "dts" ? "音效设置 · DTS" : "音效设置 · Arkamys";
}

function syncAudioUi(application: any, actual: ActualState, reason: string,
                     complete: (success: boolean) => void): void {
  if (!actual.valid || actual.mode === "unknown") {
    log(`ui_sync failed reason=${reason} actual_reason=${actual.reason}`);
    complete(false);
    return;
  }
  try {
    const resources = application.getResources();
    const logoId = Number(resources.getIdentifier(
      "iv_dts_logo", "id", "com.sgmw.systemsettings",
    ));
    const titleId = Number(resources.getIdentifier(
      "tv_effects_title", "id", "com.sgmw.systemsettings",
    ));
    if (logoId <= 0 || titleId <= 0) {
      log(`ui_sync failed reason=${reason} resource_missing logo=${logoId} title=${titleId}`);
      complete(false);
      return;
    }
    Java.scheduleOnMainThread(() => {
      try {
        let mounted = 0;
        let updated = 0;
        Java.choose(SOUND_FRAGMENT, {
          onMatch(fragment: any): void {
            try {
              const root = fragment.getView();
              if (root === null) return;
              mounted += 1;
              const rawLogo = root.findViewById(logoId);
              const rawTitle = root.findViewById(titleId);
              if (rawLogo === null || rawTitle === null) return;
              const logo = Java.cast(rawLogo, Java.use("android.widget.ImageView"));
              const title = Java.cast(rawTitle, Java.use("android.widget.TextView"));
              logo.setVisibility(actual.mode === "dts" ? 0 : 8);
              title.setText(Java.use("java.lang.String").$new(stateTitle(actual.mode as Mode)));
              updated += 1;
            } catch (error) {
              log(`ui_sync_item_failed reason=${reason} error=${error}`);
            }
          },
          onComplete(): void {
            const success = mounted === 0 || updated === mounted;
            log(`ui_sync=${success ? "ready" : "failed"} reason=${reason}`
              + ` mode=${actual.mode} mounted=${mounted} updated=${updated}`);
            complete(success);
          },
        });
      } catch (error) {
        log(`ui_sync failed reason=${reason} error=${error}`);
        complete(false);
      }
    });
  } catch (error) {
    log(`ui_sync failed reason=${reason} error=${error}`);
    complete(false);
  }
}

function publishActual(application: any, reason: string): void {
  try {
    const model = Java.use(SOUND_MODEL).getInstance();
    const audioManager = getAudioManager(model);
    if (audioManager === null) {
      fail("car_audio_unavailable");
      return;
    }
    const actual = readActual(application, audioManager);
    if (!actual.valid || actual.mode === "unknown") {
      fail(`actual_readback_${actual.reason}`);
      return;
    }
    syncAudioUi(application, actual, reason, (success) => {
      if (!success) {
        fail("ui_sync_failed");
        return;
      }
      const pid = String(Java.use("android.os.Process").myPid());
      setStatus("running", pid, HOOK_VERSION, actual.mode,
        String(actual.hardwareEnabled));
      log(`actual_publish reason=${reason} actual=${actual.mode}`
        + ` hardware_enabled=${actual.hardwareEnabled}`
        + ` enable_global=${actual.enableGlobal}`
        + ` car_type=${actual.carType} global_type=${actual.globalType}`);
    });
  } catch (error) {
    fail("actual_publish_failed", error);
  }
}

function installUiHooks(application: any, pid: string): "installed" | "reused" | "failed" {
  const SystemProperties = Java.use("android.os.SystemProperties");
  if (String(SystemProperties.get(UI_PID_PROP, "")) === pid
      && String(SystemProperties.get(UI_VERSION_PROP, "")) === HOOK_VERSION) {
    log(`ui_hooks=reused pid=${pid}`);
    return "reused";
  }
  try {
    const Fragment = Java.use(SOUND_FRAGMENT);
    const onResume = Fragment.onResume.overload();
    onResume.implementation = function (): void {
      onResume.call(this);
      publishActual(application, "fragment_resume");
    };
    const updateEffectDisplay = Fragment.updateEffectDisplay.overload("int");
    updateEffectDisplay.implementation = function (effect: number): void {
      updateEffectDisplay.call(this, effect);
      publishActual(application, `effect_display_${effect}`);
    };
    SystemProperties.set(UI_PID_PROP, pid);
    SystemProperties.set(UI_VERSION_PROP, HOOK_VERSION);
    log(`ui_hooks=installed pid=${pid} lifecycle=onResume/updateEffectDisplay`);
    return "installed";
  } catch (error) {
    log(`ui_hooks=failed error=${error}`);
    return "failed";
  }
}

function startActualMonitor(): void {
  setInterval(() => {
    Java.perform(() => {
      try {
        const application = Java.use("android.app.ActivityThread").currentApplication();
        if (application === null) {
          fail("monitor_application_unavailable");
          return;
        }
        const requested = readRequest();
        if (requested === null) return;
        const model = Java.use(SOUND_MODEL).getInstance();
        const audioManager = getAudioManager(model);
        if (audioManager === null) {
          fail("monitor_car_audio_unavailable");
          return;
        }
        const actual = readActual(application, audioManager);
        if (!actual.valid || actual.mode !== requested) {
          log(`config_change requested=${requested} actual=${actual.mode}`);
          applyMode();
          return;
        }
        publishActual(application, "monitor");
      } catch (error) {
        fail("monitor_failed", error);
      }
    });
  }, 3000);
  log("actual_monitor=started interval_ms=3000");
}

function applyMode(): void {
  const requested = readRequest();
  if (requested === null) return;
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const application = ActivityThread.currentApplication();
    if (application === null) {
      fail("application_unavailable");
      return;
    }
    const model = Java.use(SOUND_MODEL).getInstance();
    const audioManager = getAudioManager(model);
    if (audioManager === null) {
      fail("car_audio_unavailable");
      return;
    }
    const SettingsGlobal = Java.use("android.provider.Settings$Global");
    const resolver = application.getContentResolver();
    const enabled = requested !== "off";
    audioManager.audioEffectEnable(enabled);
    if (enabled) {
      const target = requested === "dts" ? 0 : 3;
      model.set3DType(target);
    }
    const Thread = Java.use("java.lang.Thread");
    Thread.sleep(600);
    if (enabled) {
      const target = requested === "dts" ? 0 : 3;
      if (!SettingsGlobal.putInt(resolver, TYPE_GLOBAL_KEY, target)) {
        fail("type_global_write_failed");
        return;
      }
    }
    if (!SettingsGlobal.putInt(resolver, ENABLE_GLOBAL_KEY, enabled ? 1 : 0)) {
      fail("enable_global_write_failed");
      return;
    }
    Thread.sleep(600);
    const firstActual = readActual(application, audioManager);
    Thread.sleep(600);
    const actual = readActual(application, audioManager);
    if (!firstActual.valid || firstActual.mode !== requested
        || !actual.valid || actual.mode !== requested) {
      fail(`final_readback_mismatch requested=${requested} actual=${actual.mode}`
        + ` reason=${actual.reason} hardware_enabled=${actual.hardwareEnabled}`
        + ` enable_global=${actual.enableGlobal} car_type=${actual.carType}`
        + ` global_type=${actual.globalType}`);
      return;
    }
    const pid = String(Java.use("android.os.Process").myPid());
    const hookState = installUiHooks(application, pid);
    if (hookState === "failed") {
      fail("ui_hook_install_failed");
      return;
    }
    setStatus("running", pid, HOOK_VERSION, actual.mode,
      String(actual.hardwareEnabled));
    if (hookState === "installed") startActualMonitor();
    log(`advanced_audio_result success version=${HOOK_VERSION}`
      + ` requested=${requested} actual=${actual.mode}`
      + ` hardware_enabled=${actual.hardwareEnabled}`
      + ` enable_global=${actual.enableGlobal}`
      + ` car_type=${actual.carType} global_type=${actual.globalType}`
      + ` ui_hooks=${hookState}`);
    syncAudioUi(application, actual, "apply", (success) => {
      if (!success) {
        fail("ui_sync_failed");
        return;
      }
      setStatus("running", pid, HOOK_VERSION, actual.mode,
        String(actual.hardwareEnabled));
      log(`ui_apply_sync=ready mode=${actual.mode}`);
    });
  } catch (error) {
    fail("exception", error);
  }
}

if (!Java.available) {
  fail("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    log(`java_available android=13 version=${HOOK_VERSION}`);
    applyMode();
  });
}

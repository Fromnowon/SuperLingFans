import Java from "frida-java-bridge";


const TAG = "[LINGFANS_F510S_ADVANCED_AUDIO]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_f510s_advanced_audio_mode";
const PROP = "debug.lf.f510s_advanced_audio_";
const EQ_KEY = "sgmw_key_eq_type";
const AKM_KEY = "sgmw_key_akm_value";
const FADER_KEY = "sgmw_effect_filed_fader";
const BALANCE_KEY = "sgmw_effect_filed_balance";
const UI_PID_SUFFIX = "ui_pid";
const UI_VERSION_SUFFIX = "ui_version";
const MARKER_RESOURCE_NAME = "iv_dts";
const MARKER_TEXT = "ARKAMYS";
const DEFAULT_AKM_POSITION = 1;
const VERIFIED_AKM_POSITION = 1;
const VERIFIED_AKM_EFFECT_MODEL_KEY = 0;

type Restore = {
  eq: number;
  akmPresent: boolean;
  akm: number;
  fader: number;
  balance: number;
};
type Request = { schema: number; model: string; mode: "off" | "akm_3d"; restore: Restore };
type Actual = { eq: number; akm: number | null; fader: number; balance: number };

function log(message: string): void { console.log(`${TAG} ${message}`); }

function status(state: string, pid = "", mode = ""): void {
  const properties = Java.use("android.os.SystemProperties");
  properties.set(`${PROP}state`, state);
  properties.set(`${PROP}pid`, pid);
  properties.set(`${PROP}version`, pid ? HOOK_VERSION : "");
  properties.set(`${PROP}mode`, mode);
}

function fail(reason: string, error?: unknown): void {
  try { status(`failed:${reason}`); } catch { /* no-op */ }
  log(`f510s_advanced_audio_result failed reason=${reason}${error === undefined ? "" : ` error=${error}`}`);
}

function assertRange(name: string, value: unknown, min: number, max: number): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < min || value > max) {
    throw new Error(`invalid_${name}`);
  }
  return value;
}

function readConfig(): Request {
  const reader = Java.use("java.io.BufferedReader").$new(
    Java.use("java.io.FileReader").$new(CONFIG_PATH),
  );
  let raw = "";
  try {
    let line = reader.readLine();
    while (line !== null) { raw += String(line); line = reader.readLine(); }
  } finally { reader.close(); }
  const parsed = JSON.parse(raw) as Record<string, any>;
  if (parsed.schema !== 2 || parsed.model !== "F510S"
      || (parsed.mode !== "off" && parsed.mode !== "akm_3d")
      || parsed.restore === null || typeof parsed.restore !== "object") {
    throw new Error("invalid_config_shape");
  }
  const restore = {
    eq: assertRange("restore_eq", parsed.restore.eq, 0, 7),
    akmPresent: parsed.restore.akmPresent,
    akm: assertRange("restore_akm", parsed.restore.akm, 0, 3),
    fader: assertRange("restore_fader", parsed.restore.fader, -7, 7),
    balance: assertRange("restore_balance", parsed.restore.balance, -7, 7),
  };
  if (typeof restore.akmPresent !== "boolean") throw new Error("invalid_restore_akm_present");
  if (!restore.akmPresent && restore.akm !== DEFAULT_AKM_POSITION) {
    throw new Error("invalid_missing_restore_akm_default");
  }
  if (restore.eq === 7 && restore.akm !== VERIFIED_AKM_POSITION) {
    throw new Error("unsupported_restore_akm_position");
  }
  return {
    schema: 2,
    model: "F510S",
    mode: parsed.mode,
    restore,
  };
}

function classBySimpleName(simpleName: string): any {
  const suffix = `.${simpleName}`;
  const matches = Java.enumerateLoadedClassesSync().filter((name: string) => name.endsWith(suffix));
  if (matches.length === 0) {
    const application = settingsContext();
    const dex = Java.use("dalvik.system.DexFile").$new(
      application.getApplicationInfo().sourceDir.value,
    );
    const entries = dex.entries();
    while (entries.hasMoreElements()) {
      const name = String(entries.nextElement());
      if (name.endsWith(suffix)) matches.push(name);
    }
    dex.close();
  }
  if (matches.length !== 1) throw new Error(`class_signature_${simpleName}_${matches.length}`);
  return Java.use(matches[0]);
}

function assertOverload(type: any, method: string, args: string[]): any {
  if (!type[method]) throw new Error(`method_missing_${method}`);
  return type[method].overload.apply(type[method], args);
}

function singleton(type: any): any {
  if (type.getInstance) return type.getInstance();
  if (type.INSTANCE) return type.INSTANCE.value;
  let found: any = null;
  Java.choose(type.$className, {
    onMatch(instance: any): void { if (found === null) found = Java.retain(instance); },
    onComplete(): void { /* synchronous in Java.perform */ },
  });
  if (found === null) throw new Error("sound_manager_instance_missing");
  return found;
}

function settingsContext(): any {
  const application = Java.use("android.app.ActivityThread").currentApplication();
  if (application === null) throw new Error("application_unavailable");
  return application;
}

function readInt(application: any, key: string): number {
  const settings = Java.use("android.provider.Settings$System");
  const getInt = assertOverload(settings, "getInt", [
    "android.content.ContentResolver", "java.lang.String", "int",
  ]);
  return Number(getInt.call(settings, application.getContentResolver(), key, -2147483648));
}

function readOptionalInt(application: any, key: string, min: number, max: number): number | null {
  const settings = Java.use("android.provider.Settings$System");
  const getString = assertOverload(settings, "getString", [
    "android.content.ContentResolver", "java.lang.String",
  ]);
  const raw = getString.call(settings, application.getContentResolver(), key);
  return raw === null ? null : assertRange(key, Number(String(raw)), min, max);
}

function settingsCommand(operation: "put" | "delete", key: string, value?: number): void {
  const runtime = Java.use("java.lang.Runtime").getRuntime();
  const parts = ["settings", operation, "system", key];
  if (value !== undefined) parts.push(String(value));
  const command = Java.array("java.lang.String", parts);
  const exec = assertOverload(runtime, "exec", ["[Ljava.lang.String;"]);
  const process = exec.call(runtime, command);
  const waitFor = assertOverload(process, "waitFor", []);
  const exitCode = Number(waitFor.call(process));
  log(`settings_${operation} key=${key} exit=${exitCode}`);
  if (exitCode !== 0) throw new Error(`settings_${operation}_${key}`);
}

function putInt(_application: any, key: string, value: number): void {
  settingsCommand("put", key, value);
}

function deleteInt(_application: any, key: string): void {
  settingsCommand("delete", key);
}

function actual(application: any): Actual {
  return {
    eq: assertRange("actual_eq", readInt(application, EQ_KEY), 0, 7),
    akm: readOptionalInt(application, AKM_KEY, 0, 3),
    fader: assertRange("actual_fader", readInt(application, FADER_KEY), -7, 7),
    balance: assertRange("actual_balance", readInt(application, BALANCE_KEY), -7, 7),
  };
}

function effectiveAkm(current: Actual): number {
  return current.akm === null ? DEFAULT_AKM_POSITION : current.akm;
}

function matching(mode: string, current: Actual, restore: Restore): boolean {
  const restoreAkmMatches = restore.akmPresent
    ? current.akm === restore.akm : current.akm === null;
  return mode === "akm_3d"
    ? current.eq === 7 && effectiveAkm(current) === VERIFIED_AKM_POSITION
    : current.eq === restore.eq && restoreAkmMatches
      && current.fader === restore.fader && current.balance === restore.balance;
}

function validatePlatform(): void {
  if (Number(Java.use("android.os.Build$VERSION").SDK_INT.value) !== 28) throw new Error("sdk_not_28");
  const config = classBySimpleName("ConfigUtil");
  assertOverload(config, "getCarModel", []);
  assertOverload(config, "getSpeakType", []);
  if (Number(config.getCarModel()) !== 5) throw new Error("car_model_not_5");
  if (Number(config.getSpeakType()) !== 0) throw new Error("speak_type_not_0");
}

function effectModelKey(manager: any, expectedId: number): number {
  const field = manager.getClass().getDeclaredField("mEffects");
  field.setAccessible(true);
  const rawEffects = field.get(manager);
  if (rawEffects === null) throw new Error("effects_missing");
  const map = Java.cast(rawEffects, Java.use("java.util.Map"));
  const size = assertOverload(map, "size", []);
  const entrySet = assertOverload(map, "entrySet", []);
  const entries = entrySet.call(map);
  const iterator = assertOverload(entries, "iterator", []);
  const cursor = iterator.call(entries);
  const hasNext = assertOverload(cursor, "hasNext", []);
  const next = assertOverload(cursor, "next", []);
  const entryType = Java.use("java.util.Map$Entry");
  const effectBeanType = classBySimpleName("EffectBean");
  const count = Number(size.call(map));
  log(`effects_type=${rawEffects.$className} count=${count}`);
  while (Boolean(hasNext.call(cursor))) {
    const entry = Java.cast(next.call(cursor), entryType);
    const bean = Java.cast(entry.getValue(), effectBeanType);
    const getId = assertOverload(bean, "getId", []);
    if (Number(getId.call(bean)) === expectedId) return Number(entry.getKey());
  }
  throw new Error(`effect_id_missing_${expectedId}`);
}

type HidlObserver = { count: () => number; matched: () => boolean; dispose: () => void };

function installHidlObserver(): HidlObserver {
  log("hidl_observer_begin");
  const proxy = Java.use("android.hardware.automotive.audiocontrol.V1_0.IAudioControl$Proxy");
  const call = assertOverload(proxy, "setAudioEffect", ["int", "int", "int"]);
  log("hidl_observer_method_ready");
  let calls = 0;
  let targetMatched = false;
  let active = true;
  call.implementation = function (first: number, second: number, third: number): any {
    calls += 1;
    if (Number(first) === 0 && Number(third) === 3
        && Number(second) === VERIFIED_AKM_POSITION) {
      targetMatched = true;
    }
    log(`hidl_call first=${first} second=${second} third=${third}`);
    return call.call(this, first, second, third);
  };
  return {
    count: () => calls,
    matched: () => targetMatched,
    dispose: () => {
      if (!active) return;
      active = false;
      call.implementation = null;
      log("hidl_observer_removed");
    },
  };
}

function isAkm3dChain(current: Actual): boolean {
  const akm = effectiveAkm(current);
  return current.eq === 7 && akm >= 1 && akm <= 3;
}

function markerId(application: any): number {
  const id = Number(application.getResources().getIdentifier(
    MARKER_RESOURCE_NAME, "id", application.getPackageName(),
  ));
  if (id <= 0) throw new Error("iv_dts_missing");
  return id;
}

function setMarkerContentDescription(view: any, text: string | null): void {
  const setter = assertOverload(view, "setContentDescription", ["java.lang.CharSequence"]);
  const value = text === null ? null : Java.use("java.lang.String").$new(text);
  setter.call(view, value);
}

function drawAkmMarker(view: any, application: any): void {
  const metrics = application.getResources().getDisplayMetrics();
  const density = Number(metrics.density.value) || 1;
  const width = Math.max(1, Number(view.getWidth()) || Math.round(101 * density));
  const height = Math.max(1, Number(view.getHeight()) || Math.round(38 * density));
  const bitmapType = Java.use("android.graphics.Bitmap");
  const createBitmap = assertOverload(bitmapType, "createBitmap", [
    "int", "int", "android.graphics.Bitmap$Config",
  ]);
  const config = Java.use("android.graphics.Bitmap$Config").ARGB_8888.value;
  const bitmap = createBitmap.call(bitmapType, width, height, config);
  const canvas = Java.use("android.graphics.Canvas").$new(bitmap);
  const paint = Java.use("android.graphics.Paint").$new(1);
  const colorId = Number(application.getResources().getIdentifier(
    "text_normal", "color", application.getPackageName(),
  ));
  if (colorId <= 0) throw new Error("text_normal_missing");
  paint.setColor(application.getResources().getColor(colorId));
  const typeface = Java.use("android.graphics.Typeface");
  paint.setTypeface(typeface.create("sans-serif", typeface.BOLD.value));
  paint.setTextAlign(Java.use("android.graphics.Paint$Align").CENTER.value);
  let textSize = height * 0.52;
  paint.setTextSize(textSize);
  while (paint.measureText(MARKER_TEXT) > width * 0.94 && textSize > 8) {
    textSize -= 1;
    paint.setTextSize(textSize);
  }
  const fontMetrics = paint.getFontMetrics();
  const baseline = height / 2
    - (Number(fontMetrics.ascent.value) + Number(fontMetrics.descent.value)) / 2;
  canvas.drawText(MARKER_TEXT, width / 2, baseline, paint);
  view.setBackground(null);
  view.setImageBitmap(bitmap);
  setMarkerContentDescription(view, MARKER_TEXT);
  view.setVisibility(0);
}

function refreshUiMarker(application: any, verified?: Actual, visibleOverride?: boolean): boolean {
  try {
    let visible = false;
    let readback = "unknown";
    if (visibleOverride !== undefined) {
      visible = visibleOverride;
      readback = visible ? "verified" : "forced_hidden";
    } else {
      const current = verified === undefined ? actual(application) : verified;
      visible = isAkm3dChain(current);
      readback = `eq=${current.eq},akm=${current.akm}`;
    }
    const id = markerId(application);
    let completed = false;
    let result = false;
    const update = (): void => {
      let matched = 0;
      let updated = 0;
      let failed = 0;
      Java.choose("android.widget.ImageView", {
        onMatch(view: any): void {
          if (Number(view.getId()) !== id) return;
          matched += 1;
          try {
            if (visible) {
              drawAkmMarker(view, application);
            } else {
              setMarkerContentDescription(view, null);
              view.setVisibility(8);
            }
            updated += 1;
          } catch (error) {
            failed += 1;
            log(`ui_refresh_item_failed error=${error}`);
          }
        },
        onComplete(): void { /* synchronous in Java.perform */ },
      });
      log(`ui_refresh visible=${visible} readback=${readback} matched=${matched}`
        + ` updated=${updated} failed=${failed}`);
      result = failed === 0 && (matched === 0 || updated === matched);
      completed = true;
    };
    const threadType = Java.use("java.lang.Thread");
    const currentThread = threadType.currentThread();
    const mainThread = Java.use("android.os.Looper").getMainLooper().getThread();
    if (Number(currentThread.getId()) === Number(mainThread.getId())) {
      update();
    } else {
      Java.scheduleOnMainThread(update);
      for (let attempt = 0; attempt < 40 && !completed; attempt += 1) {
        threadType.sleep(50);
      }
    }
    if (!completed) log(`ui_refresh failed error=main_thread_timeout visible=${visible}`);
    return completed && result;
  } catch (error) {
    log(`ui_refresh failed error=${error}`);
    return false;
  }
}

function hideUiMarker(application: any): void {
  refreshUiMarker(application, undefined, false);
}

function setAkm3d(application: any, manager: any, setEffectModel: any): void {
  putInt(application, AKM_KEY, VERIFIED_AKM_POSITION);
  Java.use("java.lang.Thread").sleep(250);
  log(`audio_write=set_effect_model_akm_3d key=${VERIFIED_AKM_EFFECT_MODEL_KEY}`);
  setEffectModel.call(manager, VERIFIED_AKM_EFFECT_MODEL_KEY);
}

function waitForWriteEvidence(application: any, request: Request, observer: HidlObserver): Actual {
  const thread = Java.use("java.lang.Thread");
  let lastError: unknown;
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const current = actual(application);
      const hidlObserved = observer.count() > 0
        && (request.mode !== "akm_3d" || observer.matched());
      if (matching(request.mode, current, request.restore) && hidlObserved) return current;
    } catch (error) {
      lastError = error;
    }
    thread.sleep(100);
  }
  if (lastError !== undefined) throw lastError;
  throw new Error(observer.count() === 0 ? "hidl_call_not_observed" : "hidl_target_not_observed");
}

function waitForHidlCall(observer: HidlObserver): void {
  const thread = Java.use("java.lang.Thread");
  for (let attempt = 0; attempt < 20; attempt += 1) {
    if (observer.count() > 0) return;
    thread.sleep(100);
  }
  throw new Error("hidl_call_not_observed");
}

function hookAfter(overload: any, application: any): void {
  overload.implementation = function (...values: any[]): any {
    const result = overload.call(this, ...values);
    refreshUiMarker(application);
    return result;
  };
}

function installUiHooks(application: any): void {
  const properties = Java.use("android.os.SystemProperties");
  const pid = String(Java.use("android.os.Process").myPid());
  const uiPidKey = `${PROP}${UI_PID_SUFFIX}`;
  const uiVersionKey = `${PROP}${UI_VERSION_SUFFIX}`;
  if (String(properties.get(uiPidKey, "")) === pid
      && String(properties.get(uiVersionKey, "")) === HOOK_VERSION) {
    log("ui_hooks=installed reused_same_pid=true");
    return;
  }
  const fragment = classBySimpleName("SoundSettingFragment");
  const dialog = classBySimpleName("SoundEffectDialog");
  const effectBean = classBySimpleName("EffectBean").$className;
  const threeDEffectBean = classBySimpleName("ThreeDEffectBean").$className;
  const hooks = [
    assertOverload(fragment, "onViewCreated", ["android.view.View", "android.os.Bundle"]),
    assertOverload(fragment, "updateEffectSeekBar", [effectBean]),
    assertOverload(fragment, "update3dEffectRes", [threeDEffectBean]),
    assertOverload(fragment, "onResume", []),
    assertOverload(fragment, "onThemeUpdate", ["java.lang.String"]),
    assertOverload(dialog, "updateEffectSeekBar", [effectBean]),
    assertOverload(dialog, "update3dEffectRes", [threeDEffectBean]),
    assertOverload(dialog, "onThemeUpdate", ["java.lang.String"]),
    assertOverload(dialog, "show", []),
    assertOverload(dialog, "show", ["int"]),
  ];
  hooks.forEach((overload: any) => hookAfter(overload, application));
  properties.set(uiPidKey, pid);
  properties.set(uiVersionKey, HOOK_VERSION);
  log(`ui_hooks=installed methods=${hooks.length}`);
}

function apply(): void {
  const request = readConfig();
  validatePlatform();
  const application = settingsContext();
  const managerType = classBySimpleName("SoundManagerImpl");
  const manager = singleton(managerType);
  const setEffectModel = assertOverload(managerType, "setEffectModel", ["int"]);
  const setEffectFiled = assertOverload(managerType, "setEffectFiled", ["int", "int"]);
  const pid = String(Java.use("android.os.Process").myPid());

  hideUiMarker(application);
  const before = actual(application);
  log(`audio_before eq=${before.eq} akm=${before.akm} fader=${before.fader} balance=${before.balance}`);
  if (matching(request.mode, before, request.restore)) {
    log("audio_write=skipped_already_matching");
  } else {
    const hidl = installHidlObserver();
    try {
      log("hidl_observer_installed");
      if (request.mode === "akm_3d") {
        setAkm3d(application, manager, setEffectModel);
      } else {
        if (request.restore.eq === 7 && request.restore.akm >= 1 && request.restore.akm <= 3) {
          log(`audio_write=restore_akm_3d position=${VERIFIED_AKM_POSITION}`);
          setAkm3d(application, manager, setEffectModel);
          log("audio_write=restore_effect_field");
          setEffectFiled.call(manager, request.restore.fader, request.restore.balance);
        } else {
          if (request.restore.akmPresent) {
            log("audio_write=put_akm_restore");
            putInt(application, AKM_KEY, request.restore.akm);
          } else {
            log("audio_write=restore_akm_missing");
          }
          const restoreEffectKey = effectModelKey(manager, request.restore.eq);
          log(`audio_write=set_effect_model_off key=${restoreEffectKey}`);
          setEffectModel.call(manager, restoreEffectKey);
          Java.use("java.lang.Thread").sleep(250);
          log("audio_write=set_effect_field");
          setEffectFiled.call(manager, request.restore.fader, request.restore.balance);
        }
        if (!request.restore.akmPresent) {
          waitForHidlCall(hidl);
          deleteInt(application, AKM_KEY);
        }
      }
      const afterWrite = waitForWriteEvidence(application, request, hidl);
      if (hidl.count() === 0 || (request.mode === "akm_3d" && !hidl.matched())) {
        throw new Error("hidl_call_not_observed");
      }
      log(`hidl_evidence calls=${hidl.count()} target_matched=${hidl.matched()} oneway=submitted`);
      log(`write_readback=matched eq=${afterWrite.eq} akm=${afterWrite.akm} fader=${afterWrite.fader} balance=${afterWrite.balance}`);
    } finally {
      hidl.dispose();
    }
  }
  const after = actual(application);
  if (!matching(request.mode, after, request.restore)) throw new Error("final_readback_mismatch");
  installUiHooks(application);
  if (!refreshUiMarker(application, after)) throw new Error("ui_refresh_failed");
  status("running", pid, request.mode);
  log(`final_readback=matched eq=${after.eq} akm=${after.akm} fader=${after.fader} balance=${after.balance}`);
  log(`f510s_advanced_audio_result success version=${HOOK_VERSION} mode=${request.mode}`);
}

if (!Java.available) fail("java_bridge_loaded_but_vm_unavailable");
else Java.perform(() => {
  log(`java_available android=9 version=${HOOK_VERSION}`);
  try { apply(); } catch (error) { fail("exception", error); }
});

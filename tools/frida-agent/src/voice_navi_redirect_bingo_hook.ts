import Java from "frida-java-bridge";

/**
 * BINGO/E260MCE 小菱语音导航 -> 第三方高德车机版（v2）。
 *
 * 关键链路（2026-12-08 实测）：
 *   云端 NLU 返回 naviPoi 列表
 *   -> AiSpeechDispatchNavi 调 VrNaviManager.voiceNaviUiConnect("MSG_NAVI_POI_AMAP", 列表JSON)
 *   -> 原车 psmap 弹出 POI 选择页
 *   -> 用户选择后 voiceNaviUiConnect("MSG_NAVI_POI_AMAP_SELECT", 单个POI)
 *   -> startNaviRoute(name, slon, slat, dlon, dlat) -> 原车地图导航
 *
 * v2 直接在 POI 列表/选中 POI 阶段拿经纬度，发高德广播，不再打开原车地图。
 */

const TAG = "LF_VOICE_NAVI_BINGO";
const VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROP_PREFIX = "debug.lf.voice_navi_bingo_";
const PROP_ENABLED = PROP_PREFIX + "enabled";
const PROP_STATE = PROP_PREFIX + "state";
const PROP_PID = PROP_PREFIX + "pid";
const PROP_VERSION = PROP_PREFIX + "version";
const PROP_MODE = PROP_PREFIX + "mode";
const PROP_COUNT = PROP_PREFIX + "redirect_count";
const PROP_LAST = PROP_PREFIX + "last_dest";
const PROP_ERROR = PROP_PREFIX + "last_error";
const PROP_SUPPRESS_PSMAP = PROP_PREFIX + "suppress_psmap";

// 默认官方高德车机版；可在插件里选择其他已安装的魔改包名。
const AMAP_PACKAGE = "com.autonavi.amapauto";
const PROP_AMAP_PACKAGE = PROP_PREFIX + "amap_package";
const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_KEY_START_NAVI = 10038;
const FLAG_ACTIVITY_NEW_TASK = 0x10000000;

const NAV_TYPES = new Set<string>([
  "dsv.focus.navi.start.route",
  "dsv.focus.navi.start.dest",
  "dsv.focus.navi.start.dest.strategy",
  "dsv.focus.navi.start.destpass.search.latlon",
  "sgmw.focus.navi.start.route",
  "sgmw.focus.navi.start.dest",
  "sgmw.focus.navi.start.dest.strategy",
  "sgmw.focus.navi.start.destpass.search.latlon",
]);
const QUERY_TYPES = new Set<string>([
  "dsv.focus.navi.query.dest",
  "sgmw.focus.navi.query.dest",
]);

type Dest = { name: string; lat: number; lon: number };

let serviceInstance: any = null;
let lastRedirectAt = 0;
let lastDestKey = "";
let redirectCount = 0;
let suppressChoicePromptUntil = 0;

function log(message: string): void {
  console.log(TAG + " " + message);
  try {
    (Java.use("android.util.Log") as any).i(TAG, message);
  } catch (e) {
    // console only
  }
}

function prop(name: string, fallback: string): string {
  try {
    return String((Java.use("android.os.SystemProperties") as any).get(name, fallback));
  } catch (e) {
    return fallback;
  }
}

function setProp(name: string, value: string): void {
  try {
    (Java.use("android.os.SystemProperties") as any).set(name, value);
  } catch (e) {
    // ignore
  }
}

function short(value: unknown, max = 120): string {
  return String(value === null || value === undefined ? "" : value)
    .replace(/[\r\n]+/g, " ").slice(0, max);
}

function fail(message: unknown): void {
  setProp(PROP_ERROR, short(message));
  log("error: " + short(message));
}

function isEnabled(): boolean {
  return prop(PROP_ENABLED, "1") !== "0";
}

function mark(): void {
  setProp(PROP_STATE, "installed");
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, VERSION);
  setProp(PROP_MODE, "bingo");
}

function resolveContext(): any {
  if (serviceInstance !== null) return serviceInstance;
  try {
    Java.choose("com.sgmw.voice_engine.StartUpService", {
      onMatch(instance: any): void {
        if (serviceInstance === null) serviceInstance = instance;
      },
      onComplete(): void {},
    });
  } catch (e) {
    log("choose_service_failed: " + e);
  }
  if (serviceInstance !== null) return serviceInstance;
  try {
    const ActivityThread: any = Java.use("android.app.ActivityThread");
    const app = ActivityThread.currentApplication();
    if (app !== null) return app;
  } catch (e) {
    log("current_application_failed: " + e);
  }
  try {
    const ActivityThread: any = Java.use("android.app.ActivityThread");
    const at = ActivityThread.currentActivityThread();
    if (at !== null) {
      const ctx = at.getSystemContext();
      if (ctx !== null) return ctx;
    }
  } catch (e) {
    log("system_context_failed: " + e);
  }
  throw new Error("context_unavailable");
}

function speakOkay(): void {
  try {
    const Tts: any = Java.use("com.sgmw.voice_engine.impl.TtsEngineImpl");
    Tts.getInstance().playTtsForVoice("好的");
    log("tts_ok");
  } catch (e) {
    log("tts_failed: " + e);
  }
}

function resolveAmapPackage(): string {
  const value = prop(PROP_AMAP_PACKAGE, AMAP_PACKAGE).trim();
  return PACKAGE_PATTERN.test(value) ? value : AMAP_PACKAGE;
}

function isAmapRunning(context: any): boolean {
  try {
    const ActivityManager: any = Java.use("android.app.ActivityManager");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    const processes = manager.getRunningAppProcesses();
    if (processes !== null) {
      for (let i = 0; i < processes.size(); i += 1) {
        const name = String(processes.get(i).processName);
        if (name === resolveAmapPackage()) return true;
      }
    }
  } catch (e) {
    log("amap_running_api_failed: " + e);
  }
  try {
    const Runtime: any = Java.use("java.lang.Runtime");
    const process = Runtime.getRuntime().exec(["sh", "-c", "pidof " + resolveAmapPackage()]);
    const BufferedReader: any = Java.use("java.io.BufferedReader");
    const InputStreamReader: any = Java.use("java.io.InputStreamReader");
    const reader = BufferedReader.$new(InputStreamReader.$new(process.getInputStream()));
    const line = reader.readLine();
    return line !== null && String(line).trim().length > 0;
  } catch (e) {
    log("amap_running_pidof_failed: " + e);
    return false;
  }
}

function launchAmap(context: any): void {
  try {
    const launch = context.getPackageManager().getLaunchIntentForPackage(resolveAmapPackage());
    if (launch === null) {
      fail("amap_launch_intent_missing");
      return;
    }
    launch.addFlags(FLAG_ACTIVITY_NEW_TASK);
    context.startActivity(launch);
    log("amap_launch_requested");
  } catch (e) {
    log("amap_launch_failed: " + e);
  }
}

function sendAmapNavigation(context: any, dest: Dest): void {
  const Intent: any = Java.use("android.content.Intent");
  const intent = Intent.$new();
  intent.setAction(AMAP_ACTION);
  intent.setPackage(resolveAmapPackage());
  intent.putExtra.overload("java.lang.String", "int").call(intent, "KEY_TYPE", AMAP_KEY_START_NAVI);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "POINAME", dest.name);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LAT", dest.lat);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LON", dest.lon);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "DEV", 0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "STYLE", -1);
  intent.putExtra.overload("java.lang.String", "java.lang.String")
    .call(intent, "SOURCE_APP", "小菱");
  context.sendBroadcast(intent);
  log("amap_broadcast_sent name=" + dest.name + " lat=" + dest.lat + " lon=" + dest.lon);
}

function validDest(name: string, lat: number, lon: number): boolean {
  return name.length > 0 && Number.isFinite(lat) && lat >= -90 && lat <= 90
    && Number.isFinite(lon) && lon >= -180 && lon <= 180;
}

function forceStopPsmap(): void {
  try {
    const context = resolveContext();
    const ActivityManager: any = Java.use("android.app.ActivityManager");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    manager.forceStopPackage("com.desaysv.psmap");
    log("psmap_force_stopped_api");
    return;
  } catch (e) {
    log("psmap_force_stop_api_failed: " + e);
  }
  try {
    const Runtime: any = Java.use("java.lang.Runtime");
    Runtime.getRuntime().exec(["sh", "-c", "am force-stop --user 0 com.desaysv.psmap"]);
    log("psmap_force_stopped_shell");
  } catch (e) {
    log("psmap_force_stop_shell_failed: " + e);
  }
}

function redirect(dest: Dest, source: string, speakOk: boolean = true): boolean {
  try {
    const key = dest.name + "|" + dest.lat + "|" + dest.lon;
    if (key === lastDestKey && Date.now() - lastRedirectAt < 10000) {
      log("duplicate_redirect_skipped source=" + source);
      return true;
    }
    lastDestKey = key;
    const context = resolveContext();
    const running = isAmapRunning(context);
    log("amap_running=" + running);
    if (running) {
      // 已在运行（包括画中画）时只发一次，绝不重复拉导航。
      sendAmapNavigation(context, dest);
    } else {
      launchAmap(context);
      // 冷启动只补一次，3 秒足够进程就绪；多次补发会导致高德重复导航。
      setTimeout(() => {
        try {
          sendAmapNavigation(context, dest);
        } catch (e) {
          fail("delayed_broadcast_failed: " + e);
        }
      }, 3000);
    }
    // psmap 侧已注入隐藏脚本，这里不再 force-stop，避免把隐藏脚本一起杀掉。
    lastRedirectAt = Date.now();
    suppressChoicePromptUntil = Date.now() + 8000;
    redirectCount += 1;
    setProp(PROP_COUNT, String(redirectCount));
    setProp(PROP_LAST, source + "|" + dest.name + "|" + dest.lat + "|" + dest.lon);
    setProp(PROP_ERROR, "");
    log("redirected source=" + source + " name=" + dest.name
      + " lat=" + dest.lat + " lon=" + dest.lon);
    if (speakOk) speakOkay();
    try {
      const FrontDisplay: any = Java.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager");
      FrontDisplay.getInstance().addActionEvent(true, true);
      FrontDisplay.getInstance().sessionEndCleanUI();
      log("front_display_closed");
    } catch (e) {
      log("front_display_close_failed: " + e);
    }
    setTimeout(() => {
      try {
        const VoiceEngine: any = Java.use("com.sgmw.voice_engine.impl.VoiceEngineImpl");
        VoiceEngine.getInstance().stopSrForVoiceSkill();
        log("stop_sr_for_voice_skill");
      } catch (e) {
        log("stop_sr_failed: " + e);
      }
    }, 1500);
    return true;
  } catch (e) {
    fail("redirect_failed: " + e);
    return false;
  }
}

function parsePoiObject(obj: any): Dest | null {
  try {
    const name = String(obj.optString("naviPoiName", "")).trim();
    const lat = Number(obj.optDouble("naviLatitude", Number.NaN));
    const lon = Number(obj.optDouble("naviLongitude", Number.NaN));
    if (!validDest(name, lat, lon)) return null;
    return { name: name, lat: lat, lon: lon };
  } catch (e) {
    fail("parse_poi_failed: " + e);
    return null;
  }
}

function parsePoiList(content: string): Dest | null {
  try {
    const JSONArray: any = Java.use("org.json.JSONArray");
    const JSONTokener: any = Java.use("org.json.JSONTokener");
    // Android 没有 JSONArray(String) 构造；用 JSONTokener.nextValue() 解析后 cast。
    const tokener = JSONTokener.$new(content);
    const value = tokener.nextValue();
    const arr = Java.cast(value, JSONArray);
    // psmap/高德返回的列表按相关度排序，第一条通常就是用户说的目的地；
    // 不要按距离挑，否则目的地可能被更近的停车场顶掉。
    for (let i = 0; i < arr.length(); i += 1) {
      const obj = arr.optJSONObject(i);
      if (obj === null) continue;
      const dest = parsePoiObject(obj);
      if (dest !== null) return dest;
    }
    return null;
  } catch (e) {
    fail("parse_poi_list_failed: " + e);
    return null;
  }
}

function parseDestPayload(data: string): Dest | null {
  try {
    const JSONObject: any = Java.use("org.json.JSONObject");
    const payload = JSONObject.$new(data);
    const name = String(payload.optString("e_dest_name", "")).trim();
    const lat = Number(payload.optDouble("e_dest_latitude", Number.NaN));
    const lon = Number(payload.optDouble("e_dest_longitude", Number.NaN));
    return validDest(name, lat, lon) ? { name: name, lat: lat, lon: lon } : null;
  } catch (e) {
    fail("parse_dest_failed: " + e);
    return null;
  }
}


function javaToJson(obj: any): string {
  try {
    const Gson: any = Java.use("com.google.gson.Gson");
    return String(new Gson().toJson(obj));
  } catch (e) {
    fail("gson_failed: " + e);
    return "";
  }
}

function handlePoiPayload(json: string, source: string): boolean {
  if (!json) return false;
  const trimmed = json.trim();
  if (trimmed.startsWith("[")) {
    const dest = parsePoiList(trimmed);
    if (dest !== null) {
      log("poi_list source=" + source + " name=" + dest.name);
      redirect(dest, source);
      return true;
    }
    return false;
  }
  if (trimmed.startsWith("{")) {
    try {
      const JSONObject: any = Java.use("org.json.JSONObject");
      const dest = parsePoiObject(JSONObject.$new(trimmed));
      if (dest !== null) {
        log("poi_select source=" + source + " name=" + dest.name);
        redirect(dest, source);
        return true;
      }
    } catch (e) {
      fail("handle_poi_payload_failed: " + e);
    }
  }
  return false;
}

// 高德自己有家/公司入口：AutoWidgetReceiver 的
// AUTO_WIDGET_GO_HOME / AUTO_WIDGET_GO_COMPANY。
// 直接让高德用它自己账号同步的家/公司，不依赖原车 psmap 是否设置过。
const AMAP_GO_HOME_ACTION = "com.autonavi.amapauto.AUTO_WIDGET_GO_HOME";
const AMAP_GO_COMPANY_ACTION = "com.autonavi.amapauto.AUTO_WIDGET_GO_COMPANY";
const AMAP_WIDGET_RECEIVER = "com.autonavi.amapauto.widget.framework.AutoWidgetReceiver";

function sendAmapHomeCompany(kind: string, source: string): boolean {
  try {
    const context = resolveContext();
    const amapPackage = resolveAmapPackage();
    const action = kind === "家" ? AMAP_GO_HOME_ACTION : AMAP_GO_COMPANY_ACTION;
    const Intent: any = Java.use("android.content.Intent");
    const ComponentName: any = Java.use("android.content.ComponentName");
    const intent = Intent.$new(action);
    intent.setPackage(amapPackage);
    try {
      intent.setComponent(ComponentName.$new(amapPackage, AMAP_WIDGET_RECEIVER));
    } catch (e) {
      log("amap_widget_component_failed: " + e);
    }
    const running = isAmapRunning(context);
    log("amap_home_company_action source=" + source + " kind=" + kind
      + " pkg=" + amapPackage + " running=" + running);
    if (!running) launchAmap(context);
    const send = () => {
      try {
        context.sendBroadcast(intent);
        log("amap_home_company_sent kind=" + kind + " pkg=" + amapPackage);
      } catch (e) {
        fail("amap_home_company_send_failed: " + e);
      }
    };
    if (running) send();
    else setTimeout(send, 1500);
    redirectCount += 1;
    setProp(PROP_COUNT, String(redirectCount));
    setProp(PROP_LAST, "home_company|" + kind);
    setProp(PROP_ERROR, "");
    try {
      const FrontDisplay: any = Java.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager");
      FrontDisplay.getInstance().addActionEvent(true, true);
      FrontDisplay.getInstance().sessionEndCleanUI();
      log("front_display_closed");
    } catch (e) {
      log("front_display_close_failed: " + e);
    }
    setTimeout(() => {
      try {
        const VoiceEngine: any = Java.use("com.sgmw.voice_engine.impl.VoiceEngineImpl");
        VoiceEngine.getInstance().stopSrForVoiceSkill();
        log("stop_sr_for_voice_skill");
      } catch (e) {
        log("stop_sr_failed: " + e);
      }
    }, 1500);
    return true;
  } catch (e) {
    fail("amap_home_company_failed: " + e);
    return false;
  }
}

function installHomeCompanyHook(): void {
  try {
    const Dispatcher: any = Java.use("com.sgmw.voice_engine.scenehandle.aispeech.AiSpeechDispatchNavi");
    const nlu = Dispatcher.nluJson.overload("boolean", "boolean", "boolean",
        "java.lang.String", "java.lang.String");
    nlu.implementation = function (z: boolean, z2: boolean, z3: boolean,
                                   data: string, extra: string): void {
      if (isEnabled()) {
        try {
          const JSONObject: any = Java.use("org.json.JSONObject");
          const root: any = JSONObject.$new(data);
          const dm: any = root.optJSONObject("dm");
          if (dm !== null) {
            let kind = "";
            const command: any = dm.optJSONObject("command");
            if (command !== null) {
              const param: any = command.optJSONObject("param");
              if (param !== null) kind = String(param.optString("address_type", "")).trim();
            }
            if (kind.length === 0) {
              const param: any = dm.optJSONObject("param");
              if (param !== null) kind = String(param.optString("addr_type", "")).trim();
            }
            if (kind === "家" || kind === "公司") {
              sendAmapHomeCompany(kind, "nlu");
              return;
            }
          }
        } catch (e) {
          log("home_company_nlu_parse_failed: " + e);
        }
      }
      return nlu.call(this, z, z2, z3, data, extra);
    };
    log("hooked AiSpeechDispatchNavi.nluJson");
  } catch (e) {
    fail("home_company_hook_failed: " + e);
  }

  try {
    const Vr: any = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager");
    const home = Vr.naviToHome.overload();
    home.implementation = function (): void {
      if (isEnabled() && sendAmapHomeCompany("家", "vr_home")) return;
      return home.call(this);
    };
    const work = Vr.naviToWork.overload();
    work.implementation = function (): void {
      if (isEnabled() && sendAmapHomeCompany("公司", "vr_work")) return;
      return work.call(this);
    };
    log("hooked VrNaviManager.naviToHome/naviToWork");
  } catch (e) {
    fail("home_company_vr_hook_failed: " + e);
  }
}

function installSessionHooks(): void {
  try {
    const VoiceEngine: any = Java.use("com.sgmw.voice_engine.impl.VoiceEngineImpl");
    const startSr = VoiceEngine.startSrForNavi.overload();
    startSr.implementation = function (): void {
      if (Date.now() < suppressChoicePromptUntil) {
        log("suppress_startSrForNavi");
        return;
      }
      return startSr.call(this);
    };
    log("hooked VoiceEngineImpl.startSrForNavi");
  } catch (e) {
    fail("start_sr_hook_failed: " + e);
  }
  try {
    const SceneDispatch: any = Java.use("com.sgmw.voice_engine.scenehandle.SceneDispatch");
    const updateListening = SceneDispatch.updateUiListeningStatus.overload();
    updateListening.implementation = function (): void {
      if (Date.now() < suppressChoicePromptUntil) {
        log("suppress_updateUiListeningStatus");
        return;
      }
      return updateListening.call(this);
    };
    log("hooked SceneDispatch.updateUiListeningStatus");
  } catch (e) {
    fail("listening_ui_hook_failed: " + e);
  }
}

function installTtsHook(): void {
  try {
    const Tts: any = Java.use("com.sgmw.voice_engine.impl.TtsEngineImpl");
    const play = Tts.playTtsForVoice.overload("java.lang.String");
    play.implementation = function (textValue: any): number {
      const text = String(textValue === null || textValue === undefined ? "" : textValue);
      if (Date.now() < suppressChoicePromptUntil
          && (text.indexOf("第几个") >= 0
            || text.indexOf("第几") >= 0
            || (text.indexOf("条路线") >= 0 && text.indexOf("请选择") >= 0))) {
        log("suppress_choice_prompt text=" + text);
        return 0;
      }
      return play.call(this, textValue);
    };
    log("hooked TtsEngineImpl.playTtsForVoice");
  } catch (e) {
    fail("tts_hook_failed: " + e);
  }
}

function installFrontDisplayHook(): void {
  try {
    const FDM: any = Java.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager");
    const update = FDM.updateDataToUI.overload("int", "java.lang.Object");
    update.implementation = function (type: number, obj: any): void {
      if (!isEnabled()) return update.call(this, type, obj);
      if (type === 107 || type === 112) {
        const json = javaToJson(obj);
        if (handlePoiPayload(json, "fdm_" + type)) return;
      }
      return update.call(this, type, obj);
    };
    log("hooked FrontDisplayManager.updateDataToUI(int,Object)");
    try {
      const updateStr = FDM.updateDataToUI.overload("int", "java.lang.String");
      updateStr.implementation = function (type: number, text: any): void {
        if (isEnabled() && (type === 107 || type === 112)) {
          const value = String(text === null || text === undefined ? "" : text);
          if (handlePoiPayload(value, "fdm_str_" + type)) return;
        }
        return updateStr.call(this, type, text);
      };
      log("hooked FrontDisplayManager.updateDataToUI(int,String)");
    } catch (e) {
      log("fdm_string_overload_missing: " + e);
    }
  } catch (e) {
    fail("fdm_hook_failed: " + e);
  }
}

function installDispatchHook(): void {
  try {
    const Dispatch: any = Java.use("com.sgmw.voice_engine.msg.DispatchManager");
    const dispatch = Dispatch.dispatchMsgToHMI.overload("int", "java.lang.Object");
    dispatch.implementation = function (msgId: number, obj: any): void {
      if (!isEnabled()) return dispatch.call(this, msgId, obj);
      if (msgId === 107 || msgId === 112) {
        const json = javaToJson(obj);
        if (handlePoiPayload(json, "dispatch_" + msgId)) return;
      }
      return dispatch.call(this, msgId, obj);
    };
    log("hooked DispatchManager.dispatchMsgToHMI(int,Object)");
    // 所有重载最终都汇聚到 8 参数版本，这里兜住真正的 HMI 投递。
    const full = Dispatch.dispatchMsgToHMI.overload(
      "boolean", "int", "boolean", "int", "long", "double",
      "java.lang.String", "java.lang.Object");
    full.implementation = function (sticky: boolean, msgId: number, flag: boolean,
                                   argInt: number, argLong: number, argDouble: number,
                                   argStr: any, obj: any): void {
      if (!isEnabled()) {
        return full.call(this, sticky, msgId, flag, argInt, argLong, argDouble, argStr, obj);
      }
      if (msgId === 107 || msgId === 112) {
        let json = javaToJson(obj);
        if (!json || json === "null" || json === "\"\"") {
          json = String(argStr === null || argStr === undefined ? "" : argStr);
        }
        if (handlePoiPayload(json, "dispatch_full_" + msgId)) return;
      }
      return full.call(this, sticky, msgId, flag, argInt, argLong, argDouble, argStr, obj);
    };
    log("hooked DispatchManager.dispatchMsgToHMI(full)");
  } catch (e) {
    fail("dispatch_hook_failed: " + e);
  }
}

function installVoiceUiHook(): void {
  try {
    const Manager: any = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager");
    const ui = Manager.voiceNaviUiConnect.overload("java.lang.String", "java.lang.String");
    ui.implementation = function (msgIdValue: unknown, contentValue: unknown): void {
      if (!isEnabled()) return ui.call(this, msgIdValue, contentValue);
      const msgId = String(msgIdValue === null || msgIdValue === undefined ? "" : msgIdValue);
      const content = String(contentValue === null || contentValue === undefined ? "" : contentValue);
      if (msgId === "MSG_NAVI_POI_AMAP") {
        const dest = parsePoiList(content);
        if (dest !== null) {
          log("poi_list size_parsed=1 name=" + dest.name);
          redirect(dest, "poi_list");
          return; // 不调用原方法，阻止原车 POI 选择页
        }
        log("poi_list_no_valid_dest");
        return ui.call(this, msgIdValue, contentValue);
      }
      if (msgId === "MSG_NAVI_POI_AMAP_SELECT") {
        const JSONObject: any = Java.use("org.json.JSONObject");
        const dest = parsePoiObject(JSONObject.$new(content));
        if (dest !== null) {
          log("poi_select name=" + dest.name);
          redirect(dest, "poi_select");
          return;
        }
        return ui.call(this, msgIdValue, contentValue);
      }
      return ui.call(this, msgIdValue, contentValue);
    };
    log("hooked VrNaviManager.voiceNaviUiConnect");
  } catch (e) {
    fail("voice_ui_hook_failed: " + e);
  }
}

function installRouteHook(): void {
  try {
    const Manager: any = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager");
    const route = Manager.startNaviRoute.overload(
      "java.lang.String", "double", "double", "double", "double");
    route.implementation = function (
      nameValue: unknown, slon: number, slat: number, dlon: number, dlat: number): void {
      if (!isEnabled()) return route.call(this, nameValue, slon, slat, dlon, dlat);
      const name = String(nameValue === null || nameValue === undefined ? "" : nameValue).trim();
      if (!validDest(name, dlat, dlon)) {
        return route.call(this, nameValue, slon, slat, dlon, dlat);
      }
      redirect({ name: name, lat: dlat, lon: dlon }, "startNaviRoute");
      // 不调用原方法：阻止原厂地图导航
    };
    log("hooked VrNaviManager.startNaviRoute");
  } catch (e) {
    fail("route_hook_failed: " + e);
  }
}

function installCallbackHook(): void {
  try {
    const Service: any = Java.use("com.sgmw.voice_engine.StartUpService");
    const callback = Service.callBackVRFunc.overload("java.lang.String", "java.lang.String");
    callback.implementation = function (typeValue: unknown, dataValue: unknown): void {
      const type = String(typeValue === null || typeValue === undefined ? "" : typeValue);
      const data = String(dataValue === null || dataValue === undefined ? "" : dataValue);
      if (!isEnabled()) return callback.call(this, typeValue, dataValue);

      if (QUERY_TYPES.has(type)) {
        // 原车 psmap 需要这条 query 才会真正去搜 POI 并回传列表；
        // 不能拦，只记录。随后在 voiceNaviUiConnect 的 POI 列表阶段接管。
        setProp(PROP_SUPPRESS_PSMAP, "1");
        setTimeout(() => setProp(PROP_SUPPRESS_PSMAP, "0"), 12000);
        log("query_passthrough type=" + type + " data=" + short(data, 160));
        return callback.call(this, typeValue, dataValue);
      }

      if (NAV_TYPES.has(type)) {
        if (Date.now() - lastRedirectAt < 3000) {
          log("callback_after_route type=" + type);
          return callback.call(this, typeValue, dataValue);
        }
        const dest = parseDestPayload(data);
        if (dest !== null) {
          redirect(dest, "callback");
          return callback.call(this, typeValue, dataValue);
        }
        return callback.call(this, typeValue, dataValue);
      }

      if (type === "dsv.focus.navi.voice.ui") {
        try {
          const JSONObject: any = Java.use("org.json.JSONObject");
          const payload = JSONObject.$new(data);
          const msgId = String(payload.optString("e_ui_msg_id", ""));
          const content = String(payload.optString("e_ui_msg_content", ""));
          if (msgId === "MSG_NAVI_POI_AMAP") {
            const dest = parsePoiList(content);
            if (dest !== null) {
              redirect(dest, "ui_list_callback");
              return;
            }
          }
          if (msgId === "MSG_NAVI_POI_AMAP_SELECT") {
            const dest = parsePoiObject(JSONObject.$new(content));
            if (dest !== null) {
              redirect(dest, "ui_select_callback");
              return;
            }
          }
        } catch (e) {
          log("voice_ui_callback_parse_failed: " + e);
        }
      }

      return callback.call(this, typeValue, dataValue);
    };
    log("hooked StartUpService.callBackVRFunc");
  } catch (e) {
    fail("callback_hook_failed: " + e);
  }
}

Java.perform(() => {
  log("begin version=" + VERSION + " android=" + Java.androidVersion + " pid=" + Process.id);
  if (prop(PROP_ENABLED, "") === "") setProp(PROP_ENABLED, "1");
  installSessionHooks();
  installHomeCompanyHook();
  installTtsHook();
  installFrontDisplayHook();
  installDispatchHook();
  installVoiceUiHook();
  installRouteHook();
  installCallbackHook();
  mark();
  log("hooks_installed version=" + VERSION + " mode=bingo enabled=" + isEnabled());
});

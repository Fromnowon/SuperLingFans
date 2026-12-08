import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_NAVI_F510C]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__LINGFANS_VOICE_NAVI_REDIRECT_F510C_VERSION__";

const PROP_STATE = "debug.lf.voice_navi_f510c_state";
const PROP_PID = "debug.lf.voice_navi_f510c_pid";
const PROP_VERSION = "debug.lf.voice_navi_f510c_version";
const PROP_ENABLED = "debug.lf.voice_navi_f510c_enabled";
const PROP_REDIRECT_COUNT = "debug.lf.voice_navi_f510c_redirect_count";
const PROP_BLOCK_COUNT = "debug.lf.voice_navi_f510c_block_count";
const PROP_ACK_COUNT = "debug.lf.voice_navi_f510c_ack_count";
const PROP_DIALOG_END_COUNT = "debug.lf.voice_navi_f510c_dialog_end_count";
const PROP_LAST_DEST = "debug.lf.voice_navi_f510c_last_dest";
const PROP_LAST_ACK = "debug.lf.voice_navi_f510c_last_ack";
const PROP_LAST_DIALOG_END = "debug.lf.voice_navi_f510c_last_dialog_end";
const PROP_LAST_ERROR = "debug.lf.voice_navi_f510c_last_error";

const AMAP_PACKAGE = "com.autonavi.amapauto";
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_KEY_START_NAVI = 10038;
const AMAP_LAUNCH_SETTLE_MS = 1000;
const ACK_TEXT = "好的";
const DIALOG_END_DELAY_MS = 900;
const FLAG_ACTIVITY_NEW_TASK = 268435456;
const QUERY_TYPE = "dsv.focus.navi.query.dest";
const REDIRECT_TYPES = new Set([
  "dsv.focus.navi.start.dest",
  "dsv.focus.navi.start.dest.strategy",
  "dsv.focus.navi.start.route",
  "dsv.focus.navi.start.destpass.search.latlon",
]);

function log(message: string): void { console.log(`${TAG} ${message}`); }
function text(value: unknown): string {
  try { return value === null || value === undefined ? "" : String(value); } catch (_) { return ""; }
}
function readProp(SystemProperties: any, name: string, fallback: string): string {
  try { return String(SystemProperties.get(name, fallback)); } catch (_) { return fallback; }
}
function writeProp(SystemProperties: any, name: string, value: string): void {
  try { SystemProperties.set(name, value); } catch (error) { log(`property_write_failed name=${name} error=${error}`); }
}
function errorText(error: unknown): string {
  return text(error).replace(/\s+/g, " ").slice(0, 72);
}
function writeLastError(SystemProperties: any, prefix: string, error: unknown): void {
  writeProp(SystemProperties, PROP_LAST_ERROR, `${prefix}:${errorText(error)}`.slice(0, 90));
}
function increment(SystemProperties: any, name: string): void {
  const current = Number.parseInt(readProp(SystemProperties, name, "0"), 10);
  writeProp(SystemProperties, name, String(Number.isFinite(current) ? current + 1 : 1));
}
function enabled(SystemProperties: any): boolean { return readProp(SystemProperties, PROP_ENABLED, "1") !== "0"; }
function context(): any {
  try {
    const BaseApplication = Java.use("com.desay_svautomotive.voice_engine.BaseApplication") as any;
    return BaseApplication.getContext();
  } catch (_) {
    const ActivityThread = Java.use("android.app.ActivityThread") as any;
    const application = ActivityThread.currentApplication();
    if (application === null) throw new Error("application_context_unavailable");
    return application;
  }
}
function payload(data: string): any {
  const JSONObject = Java.use("org.json.JSONObject") as any;
  return JSONObject.$new(data);
}
function destination(data: string): { name: string; latitude: number; longitude: number } {
  const value = payload(data);
  const name = text(value.optString("e_dest_name", "")).trim();
  const latitude = Number(value.optDouble("e_dest_latitude", Number.NaN));
  const longitude = Number(value.optDouble("e_dest_longitude", Number.NaN));
  if (!name) throw new Error("destination_name_empty");
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) throw new Error("destination_latitude_invalid");
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) throw new Error("destination_longitude_invalid");
  return { name, latitude, longitude };
}
function queryName(data: string): string {
  const name = text(payload(data).optString("e_query_name", "")).trim();
  if (!name) throw new Error("query_destination_name_empty");
  return name;
}
function sleepMillis(ms: number): void {
  const Thread = Java.use("java.lang.Thread") as any;
  Thread.sleep.overload("long").call(Thread, ms);
}
function ensureAmapReadyForCommand(SystemProperties: any): boolean {
  try {
    const ctx = context();
    const launchIntent = ctx.getPackageManager().getLaunchIntentForPackage(AMAP_PACKAGE);
    if (launchIntent !== null) {
      launchIntent.addFlags(FLAG_ACTIVITY_NEW_TASK);
      ctx.startActivity(launchIntent);
      log("amap_launch_requested");
      sleepMillis(AMAP_LAUNCH_SETTLE_MS);
      log("amap_launch_settled");
      return true;
    } else {
      log("amap_launch_intent_missing");
      writeProp(SystemProperties, PROP_LAST_ERROR, "amap_launch_intent_missing");
      return false;
    }
  } catch (error) {
    writeProp(SystemProperties, PROP_LAST_ERROR, `amap_launch_failed:${text(error)}`);
    log(`amap_launch_failed error=${error}`);
    return false;
  }
}
function startAmap(name: string, latitude: number, longitude: number): void {
  const Intent = Java.use("android.content.Intent") as any;
  const intent = Intent.$new();
  intent.setAction(AMAP_ACTION);
  intent.setPackage(AMAP_PACKAGE);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "KEY_TYPE", AMAP_KEY_START_NAVI);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "POINAME", name);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LAT", latitude);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LON", longitude);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "DEV", 0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "STYLE", -1);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "SOURCE_APP", "小菱");
  context().sendBroadcast(intent);
}
function openAmapKeywordNavigation(name: string): void {
  const Intent = Java.use("android.content.Intent") as any;
  const UriBuilder = Java.use("android.net.Uri$Builder") as any;
  const uri = UriBuilder.$new()
    .scheme("androidauto")
    .authority("keywordNavi")
    .appendQueryParameter("sourceApplication", "小菱")
    .appendQueryParameter("keywords", name)
    .appendQueryParameter("style", "-1")
    .appendQueryParameter("dev", "0")
    .build();
  const intent = Intent.$new("android.intent.action.VIEW", uri);
  intent.setPackage(AMAP_PACKAGE);
  intent.addFlags(FLAG_ACTIVITY_NEW_TASK);
  context().startActivity(intent);
}
function sayOkay(SystemProperties: any, phase: string): void {
  try {
    const TtsEngineImpl = Java.use("com.desay_svautomotive.voice_engine.impl.TtsEngineImpl") as any;
    const checksum = TtsEngineImpl.getInstance().playTtsForVoice(ACK_TEXT);
    increment(SystemProperties, PROP_ACK_COUNT);
    writeProp(SystemProperties, PROP_LAST_ACK, `${phase}|${checksum}`);
    log(`ack_spoken phase=${phase} checksum=${checksum}`);
  } catch (error) {
    writeLastError(SystemProperties, "ack_failed", error);
    log(`ack_failed phase=${phase} error=${error}`);
  }
}
function endVoiceConversation(phase: string): void {
  try {
    Java.perform(() => {
      const SystemProperties = Java.use("android.os.SystemProperties") as any;
      let stopped = false;
      try {
        const VoiceEngineImpl = Java.use("com.desay_svautomotive.voice_engine.impl.VoiceEngineImpl") as any;
        VoiceEngineImpl.getInstance().stopSr();
        stopped = true;
      } catch (error) {
        log(`voice_stop_sr_failed phase=${phase} error=${error}`);
      }
      if (!stopped) {
        try {
          const RecorderImpl = Java.use("com.desay_svautomotive.voice_engine.impl.RecorderImpl") as any;
          RecorderImpl.getInstance().setNotifyDialogEnd();
          stopped = true;
        } catch (error) {
          writeLastError(SystemProperties, "dialog_end_failed", error);
          log(`notify_dialog_end_failed phase=${phase} error=${error}`);
        }
      }
      try {
        const DispatchManager = Java.use("com.desay_svautomotive.voice_engine.msg.DispatchManager") as any;
        DispatchManager.dispatchMsgToHMI.overload("int", "java.lang.String").call(DispatchManager, 8, "");
      } catch (error) {
        log(`hide_voice_window_failed phase=${phase} error=${error}`);
      }
      try {
        const VrAsrManager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrAsrManager") as any;
        VrAsrManager.asrTopStateOff();
      } catch (error) {
        log(`asr_top_state_off_failed phase=${phase} error=${error}`);
      }
      if (stopped) {
        increment(SystemProperties, PROP_DIALOG_END_COUNT);
        writeProp(SystemProperties, PROP_LAST_DIALOG_END, phase);
        log(`dialog_end_requested phase=${phase}`);
      }
    });
  } catch (error) {
    log(`dialog_end_perform_failed phase=${phase} error=${error}`);
  }
}
function acknowledgeAndEndConversation(SystemProperties: any, phase: string): void {
  sayOkay(SystemProperties, phase);
  setTimeout(() => endVoiceConversation(phase), DIALOG_END_DELAY_MS);
}
function installRouteRedirect(SystemProperties: any): void {
  try {
    const Manager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrNaviManager") as any;
    const startNaviDest = Manager.startNaviDest.overload("java.lang.String", "double", "double");
    startNaviDest.implementation = function (
      nameValue: unknown,
      destinationLongitude: number,
      destinationLatitude: number,
    ): void {
      if (!enabled(SystemProperties)) {
        return startNaviDest.call(this, nameValue, destinationLongitude, destinationLatitude);
      }
      const name = text(nameValue).trim();
      try {
        if (!name) throw new Error("route_destination_name_empty");
        if (!Number.isFinite(destinationLatitude) || destinationLatitude < -90 || destinationLatitude > 90) {
          throw new Error(`route_destination_latitude_invalid:${destinationLatitude}`);
        }
        if (!Number.isFinite(destinationLongitude) || destinationLongitude < -180 || destinationLongitude > 180) {
          throw new Error(`route_destination_longitude_invalid:${destinationLongitude}`);
        }
        const amapReady = ensureAmapReadyForCommand(SystemProperties);
        startAmap(name, destinationLatitude, destinationLongitude);
        acknowledgeAndEndConversation(SystemProperties, "route_api");
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST, `${name}|${destinationLatitude}|${destinationLongitude}|route_api`);
        if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_route_api name=${name} lon=${destinationLongitude} lat=${destinationLatitude}`);
      } catch (error) {
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeLastError(SystemProperties, "route_invalid", error);
        log(`blocked_invalid_route_api name=${name} error=${error}`);
      }
      return;
    };
    log("hooked VrNaviManager.startNaviDest");
  } catch (error) {
    log(`route_redirect_unavailable error=${error}`);
  }
}
function installKeywordRedirect(SystemProperties: any): void {
  try {
    const Manager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrNaviManager") as any;
    const searchPoiDest = Manager.searchPoiDest.overload("java.lang.String");
    searchPoiDest.implementation = function (nameValue: unknown): void {
      if (!enabled(SystemProperties)) return searchPoiDest.call(this, nameValue);
      const name = text(nameValue).trim();
      try {
        if (!name) throw new Error("query_destination_name_empty");
        openAmapKeywordNavigation(name);
        acknowledgeAndEndConversation(SystemProperties, "keyword_api");
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST, `${name}|keyword`);
        writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_keyword_api name=${name}`);
      } catch (error) {
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeLastError(SystemProperties, "keyword_invalid", error);
        log(`blocked_invalid_keyword_api name=${name} error=${error}`);
      }
      return;
    };
    log("hooked VrNaviManager.searchPoiDest");
  } catch (error) {
    log(`keyword_redirect_unavailable error=${error}`);
  }
}
function install(SystemProperties: any): void {
  const Service = Java.use("com.desay_svautomotive.voice_engine.StartUpService") as any;
  const callback = Service.callBackVRFunc.overload("java.lang.String", "java.lang.String");
  callback.implementation = function (typeValue: unknown, dataValue: unknown): void {
    const type = text(typeValue);
    if (!enabled(SystemProperties)) return callback.call(this, typeValue, dataValue);
    try {
      if (type === QUERY_TYPE) {
        const name = queryName(text(dataValue));
        openAmapKeywordNavigation(name);
        acknowledgeAndEndConversation(SystemProperties, "keyword_callback");
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST, `${name}|keyword`);
        writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_keyword type=${type} name=${name}`);
        return;
      }
      if (!REDIRECT_TYPES.has(type)) return callback.call(this, typeValue, dataValue);
      const value = destination(text(dataValue));
      const amapReady = ensureAmapReadyForCommand(SystemProperties);
      startAmap(value.name, value.latitude, value.longitude);
      acknowledgeAndEndConversation(SystemProperties, "callback");
      increment(SystemProperties, PROP_REDIRECT_COUNT);
      increment(SystemProperties, PROP_BLOCK_COUNT);
      writeProp(SystemProperties, PROP_LAST_DEST, `${value.name}|${value.latitude}|${value.longitude}`);
      if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
      log(`redirected type=${type} name=${value.name} lat=${value.latitude} lon=${value.longitude}`);
    } catch (error) {
      increment(SystemProperties, PROP_BLOCK_COUNT);
      writeLastError(SystemProperties, "callback_invalid", error);
      log(`blocked_invalid_navigation type=${type} error=${error}`);
    }
  };
  log("hooked StartUpService.callBackVRFunc");
}

Java.perform(() => {
  log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
  log(`runtime_version=${HOOK_VERSION}`);
  const globals = globalThis as Record<string, unknown>;
  const SystemProperties = Java.use("android.os.SystemProperties") as any;
  if (globals[INSTALL_MARK] === HOOK_VERSION) { log("already_installed"); return; }
  install(SystemProperties);
  installRouteRedirect(SystemProperties);
  installKeywordRedirect(SystemProperties);
  globals[INSTALL_MARK] = HOOK_VERSION;
  writeProp(SystemProperties, PROP_STATE, "installed");
  writeProp(SystemProperties, PROP_PID, String(Process.id));
  writeProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeProp(SystemProperties, PROP_LAST_ERROR, "");
  if (readProp(SystemProperties, PROP_ENABLED, "") === "") writeProp(SystemProperties, PROP_ENABLED, "1");
  log(`installed version=${HOOK_VERSION} enabled=${enabled(SystemProperties)}`);
});

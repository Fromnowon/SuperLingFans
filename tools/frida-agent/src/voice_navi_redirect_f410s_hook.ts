import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_NAVI_F410S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__LINGFANS_VOICE_NAVI_REDIRECT_F410S_VERSION__";

const PROP_STATE = "debug.lf.voice_navi_f410s_state";
const PROP_PID = "debug.lf.voice_navi_f410s_pid";
const PROP_VERSION = "debug.lf.voice_navi_f410s_version";
const PROP_ENABLED = "debug.lf.voice_navi_f410s_enabled";
const PROP_REDIRECT_COUNT = "debug.lf.voice_navi_f410s_redirect_count";
const PROP_LAST_DEST = "debug.lf.voice_navi_f410s_last_dest";
const PROP_LAST_ERROR = "debug.lf.voice_navi_f410s_last_error";

const AMAP_PACKAGE = "com.autonavi.amapauto";
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_KEY_START_NAVI = 10038;
const AMAP_LAUNCH_SETTLE_MS = 1000;
const FLAG_ACTIVITY_NEW_TASK = 268435456;
const QUERY_DESTINATION_TYPES = new Set([
  "sgmw.focus.navi.query.dest",
  "dsv.focus.navi.query.dest",
]);
const REDIRECT_TYPES = new Set([
  "sgmw.focus.navi.start.route",
  "sgmw.focus.navi.start.dest",
  "sgmw.focus.navi.start.dest.strategy",
  "sgmw.focus.navi.start.destpass.search.latlon",
  "dsv.focus.navi.start.route",
  "dsv.focus.navi.start.dest",
  "dsv.focus.navi.start.dest.strategy",
  "dsv.focus.navi.start.destpass.search.latlon",
]);

type Destination = { name: string; latitude: number; longitude: number };

function log(message: string): void { console.log(`${TAG} ${message}`); }

function text(value: unknown): string {
  try { return value === null || value === undefined ? "" : String(value); }
  catch (_error) { return ""; }
}

function prop(SystemProperties: any, name: string, fallback: string): string {
  try { return String(SystemProperties.get(name, fallback)); } catch (_error) { return fallback; }
}

function setProp(SystemProperties: any, name: string, value: string): void {
  try { SystemProperties.set(name, value); } catch (error) { log(`property_write_failed name=${name} error=${error}`); }
}

function increment(SystemProperties: any, name: string): void {
  const current = Number.parseInt(prop(SystemProperties, name, "0"), 10);
  setProp(SystemProperties, name, String(Number.isFinite(current) ? current + 1 : 1));
}

function enabled(SystemProperties: any): boolean { return prop(SystemProperties, PROP_ENABLED, "1") !== "0"; }

function context(): any {
  try {
    const AiLitContext = Java.use("com.aispeech.integrate.api.AiLitContext") as any;
    const value = AiLitContext.getContext();
    if (value !== null) return value;
  } catch (_error) { /* application context is the fallback */ }
  const ActivityThread = Java.use("android.app.ActivityThread") as any;
  const app = ActivityThread.currentApplication();
  if (app === null) throw new Error("application_context_unavailable");
  return app;
}

function parseDestination(data: string): Destination {
  const JSONObject = Java.use("org.json.JSONObject") as any;
  const payload = JSONObject.$new(data);
  const name = text(payload.optString("e_dest_name", "")).trim();
  const latitude = Number(payload.optDouble("e_dest_latitude", Number.NaN));
  const longitude = Number(payload.optDouble("e_dest_longitude", Number.NaN));
  if (!name) throw new Error("destination_name_empty");
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) throw new Error("destination_latitude_invalid");
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) throw new Error("destination_longitude_invalid");
  return { name, latitude, longitude };
}

function parseQuery(data: string): string {
  const JSONObject = Java.use("org.json.JSONObject") as any;
  const name = text(JSONObject.$new(data).optString("e_query_name", "")).trim();
  if (!name) throw new Error("query_destination_name_empty");
  return name;
}

function readyForNavigation(): boolean {
  const launchIntent = context().getPackageManager().getLaunchIntentForPackage(AMAP_PACKAGE);
  if (launchIntent === null) return false;
  launchIntent.addFlags(FLAG_ACTIVITY_NEW_TASK);
  context().startActivity(launchIntent);
  const Thread = Java.use("java.lang.Thread") as any;
  Thread.sleep.overload("long").call(Thread, AMAP_LAUNCH_SETTLE_MS);
  return true;
}

function sendRoute(destination: Destination): void {
  const Intent = Java.use("android.content.Intent") as any;
  const intent = Intent.$new();
  intent.setAction(AMAP_ACTION);
  intent.setPackage(AMAP_PACKAGE);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "KEY_TYPE", AMAP_KEY_START_NAVI);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "POINAME", destination.name);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LAT", destination.latitude);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LON", destination.longitude);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "DEV", 0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "STYLE", -1);
  context().sendBroadcast(intent);
}

function sendKeyword(name: string): void {
  const Intent = Java.use("android.content.Intent") as any;
  const Builder = Java.use("android.net.Uri$Builder") as any;
  const uri = Builder.$new().scheme("androidauto").authority("keywordNavi")
    .appendQueryParameter("sourceApplication", "Xiaoling")
    .appendQueryParameter("keywords", name).appendQueryParameter("style", "-1")
    .appendQueryParameter("dev", "0").build();
  const intent = Intent.$new("android.intent.action.VIEW", uri);
  intent.setPackage(AMAP_PACKAGE);
  intent.addFlags(FLAG_ACTIVITY_NEW_TASK);
  context().startActivity(intent);
}

function finishConversation(): void {
  try {
    const manager = Java.use("com.aispeech.integrate.api.professional.speech.AiSpeechManagerProfessional") as any;
    manager.getInstance().stopAsr("lingfans_voice_navi_f410s");
    return;
  } catch (_error) { /* use the standard manager below */ }
  try {
    const manager = Java.use("com.aispeech.integrate.api.speech.AiSpeechManager") as any;
    manager.getInstance().stopAsr("lingfans_voice_navi_f410s");
  } catch (error) { log(`stop_asr_failed error=${error}`); }
}

function redirect(SystemProperties: any, destination: Destination, source: string): void {
  if (!destination.name.trim()) throw new Error("destination_name_empty");
  if (!Number.isFinite(destination.latitude) || destination.latitude < -90 || destination.latitude > 90) {
    throw new Error("destination_latitude_invalid");
  }
  if (!Number.isFinite(destination.longitude) || destination.longitude < -180 || destination.longitude > 180) {
    throw new Error("destination_longitude_invalid");
  }
  readyForNavigation();
  sendRoute(destination);
  increment(SystemProperties, PROP_REDIRECT_COUNT);
  setProp(SystemProperties, PROP_LAST_DEST, `${destination.name}|${destination.latitude}|${destination.longitude}|${source}`);
  setProp(SystemProperties, PROP_LAST_ERROR, "");
  finishConversation();
  log(`redirected source=${source} name=${destination.name} lat=${destination.latitude} lon=${destination.longitude}`);
}

Java.perform(() => {
  log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
  const globals = globalThis as Record<string, unknown>;
  const SystemProperties = Java.use("android.os.SystemProperties") as any;
  if (globals[INSTALL_MARK] === HOOK_VERSION) { log("already_installed"); return; }
  const Manager = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager") as any;
  try {
    const route = Manager.startNaviRoute.overload("java.lang.String", "double", "double", "double", "double");
    route.implementation = function (name: unknown, _startLon: number, _startLat: number, lon: number, lat: number): void {
      if (!enabled(SystemProperties)) return route.call(this, name, _startLon, _startLat, lon, lat);
      try { redirect(SystemProperties, { name: text(name).trim(), latitude: lat, longitude: lon }, "route_api"); }
      catch (error) { setProp(SystemProperties, PROP_LAST_ERROR, text(error)); log(`route_failed error=${error}`); }
    };
    log("hooked VrNaviManager.startNaviRoute");
  } catch (error) { log(`route_hook_unavailable error=${error}`); }
  const StartUpService = Java.use("com.sgmw.voice_engine.StartUpService") as any;
  const callback = StartUpService.callBackVRFunc.overload("java.lang.String", "java.lang.String");
  callback.implementation = function (type: unknown, data: unknown): void {
    const typeName = text(type);
    if (!enabled(SystemProperties)) return callback.call(this, type, data);
    try {
      if (QUERY_DESTINATION_TYPES.has(typeName)) {
        const name = parseQuery(text(data));
        readyForNavigation();
        sendKeyword(name);
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        setProp(SystemProperties, PROP_LAST_DEST, `${name}|keyword`);
        setProp(SystemProperties, PROP_LAST_ERROR, "");
        finishConversation();
        log(`redirected_keyword name=${name}`);
        return;
      }
      if (!REDIRECT_TYPES.has(typeName)) return callback.call(this, type, data);
      redirect(SystemProperties, parseDestination(text(data)), typeName);
    } catch (error) {
      setProp(SystemProperties, PROP_LAST_ERROR, text(error));
      log(`navigation_failed type=${typeName} error=${error}`);
    }
  };
  log("hooked StartUpService.callBackVRFunc");
  globals[INSTALL_MARK] = HOOK_VERSION;
  setProp(SystemProperties, PROP_STATE, "installed");
  setProp(SystemProperties, PROP_PID, String(Process.id));
  setProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  if (prop(SystemProperties, PROP_ENABLED, "") === "") setProp(SystemProperties, PROP_ENABLED, "1");
  log(`installed version=${HOOK_VERSION} enabled=${enabled(SystemProperties)}`);
});

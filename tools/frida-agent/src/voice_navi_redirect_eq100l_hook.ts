import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_NAVI_EQ100L]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__LINGFANS_VOICE_NAVI_REDIRECT_EQ100L_VERSION__";

const PROP_STATE = "debug.lf.VOICE_NAVI_EQ100L_state";
const PROP_PID = "debug.lf.VOICE_NAVI_EQ100L_pid";
const PROP_VERSION = "debug.lf.VOICE_NAVI_EQ100L_version";
const PROP_ENABLED = "debug.lf.VOICE_NAVI_EQ100L_enabled";
const PROP_REDIRECT_COUNT = "debug.lf.VOICE_NAVI_EQ100L_redirect_count";
const PROP_BLOCK_COUNT = "debug.lf.VOICE_NAVI_EQ100L_block_count";
const PROP_LAST_DEST = "debug.lf.VOICE_NAVI_EQ100L_last_dest";
const PROP_LAST_ERROR = "debug.lf.VOICE_NAVI_EQ100L_last_error";

const AMAP_PACKAGE = "com.autonavi.amapauto";
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_KEY_START_NAVI = 10038;
const AMAP_KEY_KEYWORD_SEARCH = 10023;
const PROP_AMAP_RUNNING = "debug.lf.process.com_autonavi_amapauto.running";
const AMAP_COLD_START_WAIT_MS = 5000;
const AMAP_AFTER_RUNNING_SETTLE_MS = 700;
const AMAP_POLL_INTERVAL_MS = 100;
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
  if (readProp(SystemProperties, PROP_AMAP_RUNNING, "0") === "1") {
    log("amap_running_skip_launch");
    return true;
  }
  try {
    const ctx = context();
    const launchIntent = ctx.getPackageManager().getLaunchIntentForPackage(AMAP_PACKAGE);
    if (launchIntent !== null) {
      launchIntent.addFlags(FLAG_ACTIVITY_NEW_TASK);
      ctx.startActivity(launchIntent);
      log("amap_launch_requested");
    } else {
      log("amap_launch_intent_missing");
    }
  } catch (error) {
    writeProp(SystemProperties, PROP_LAST_ERROR, `amap_launch_failed:${text(error)}`);
    log(`amap_launch_failed error=${error}`);
  }
  const startedAt = Date.now();
  while (Date.now() - startedAt < AMAP_COLD_START_WAIT_MS) {
    if (readProp(SystemProperties, PROP_AMAP_RUNNING, "0") === "1") {
      sleepMillis(AMAP_AFTER_RUNNING_SETTLE_MS);
      log("amap_running_after_launch");
      return true;
    }
    sleepMillis(AMAP_POLL_INTERVAL_MS);
  }
  writeProp(SystemProperties, PROP_LAST_ERROR, "amap_launch_wait_timeout");
  log("amap_launch_wait_timeout");
  return false;
}
function startAmap(name: string, latitude: number, longitude: number): void {
  const Intent = Java.use("android.content.Intent") as any;
  const intent = Intent.$new();
  intent.setAction(AMAP_ACTION);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "KEY_TYPE", AMAP_KEY_START_NAVI);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "POINAME", name);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LAT", latitude);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LON", longitude);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "DEV", 0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "STYLE", -1);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "SOURCE_APP", "小菱");
  context().sendBroadcast(intent);
}
function sendAmapKeywordSearch(name: string): void {
  const Intent = Java.use("android.content.Intent") as any;
  const intent = Intent.$new();
  intent.setAction(AMAP_ACTION);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "KEY_TYPE", AMAP_KEY_KEYWORD_SEARCH);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "EXTRA_KEYWORD", name);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "EXTRA_MYLOCLAT", 0.0);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "EXTRA_MYLOCLON", 0.0);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "EXTRA_CENTERLAT", 0.0);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "EXTRA_CENTERLON", 0.0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "EXTRA_DEV", 0);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "EXTRA_CITY", "");
  intent.putExtra.overload("java.lang.String", "int").call(intent, "EXTRA_MAXCOUNT", 10);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "EXTRA_RANGE", 0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "EXTRA_SORTORDER", 0);
  intent.putExtra.overload("java.lang.String", "boolean").call(intent, "EXTRA_RECOMMEND", false);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "SOURCE_APP", "小菱");
  context().sendBroadcast(intent);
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
        const amapReady = ensureAmapReadyForCommand(SystemProperties);
        sendAmapKeywordSearch(name);
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST, `${name}|keyword`);
        if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_keyword type=${type} name=${name}`);
        return;
      }
      if (!REDIRECT_TYPES.has(type)) return callback.call(this, typeValue, dataValue);
      const value = destination(text(dataValue));
      const amapReady = ensureAmapReadyForCommand(SystemProperties);
      startAmap(value.name, value.latitude, value.longitude);
      increment(SystemProperties, PROP_REDIRECT_COUNT);
      increment(SystemProperties, PROP_BLOCK_COUNT);
      writeProp(SystemProperties, PROP_LAST_DEST, `${value.name}|${value.latitude}|${value.longitude}`);
      if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
      log(`redirected type=${type} name=${value.name} lat=${value.latitude} lon=${value.longitude}`);
    } catch (error) {
      increment(SystemProperties, PROP_BLOCK_COUNT);
      writeProp(SystemProperties, PROP_LAST_ERROR, text(error).replace(/\s+/g, " ").slice(0, 90));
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
  globals[INSTALL_MARK] = HOOK_VERSION;
  writeProp(SystemProperties, PROP_STATE, "installed");
  writeProp(SystemProperties, PROP_PID, String(Process.id));
  writeProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeProp(SystemProperties, PROP_LAST_ERROR, "");
  if (readProp(SystemProperties, PROP_ENABLED, "") === "") writeProp(SystemProperties, PROP_ENABLED, "1");
  log(`installed version=${HOOK_VERSION} enabled=${enabled(SystemProperties)}`);
});

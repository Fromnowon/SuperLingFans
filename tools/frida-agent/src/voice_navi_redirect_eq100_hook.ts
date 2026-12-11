import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_NAVI_EQ100]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__LINGFANS_VOICE_NAVI_REDIRECT_EQ100_VERSION__";

const PROP_STATE = "debug.lf.voice_navi_eq100_state";
const PROP_PID = "debug.lf.voice_navi_eq100_pid";
const PROP_VERSION = "debug.lf.voice_navi_eq100_version";
const PROP_ENABLED = "debug.lf.voice_navi_eq100_enabled";
const PROP_REDIRECT_COUNT = "debug.lf.voice_navi_eq100_redirect_count";
const PROP_BLOCK_COUNT = "debug.lf.voice_navi_eq100_block_count";
const PROP_ACK_COUNT = "debug.lf.voice_navi_eq100_ack_count";
const PROP_DIALOG_END_COUNT = "debug.lf.voice_navi_eq100_dialog_end_count";
const PROP_LAST_DEST = "debug.lf.voice_navi_eq100_last_dest";
const PROP_LAST_ACK = "debug.lf.voice_navi_eq100_last_ack";
const PROP_LAST_DIALOG_END = "debug.lf.voice_navi_eq100_last_dialog_end";
const PROP_LAST_ERROR = "debug.lf.voice_navi_eq100_last_error";
const PROP_AMAP_WEB_KEY = "debug.lf.voice_navi_eq100_amap_web_key";
const PROP_AMAP_WEB_KEY_PERSIST = "persist.lf.voice_navi_amap_web_key";

const AMAP_PACKAGE = "com.autonavi.amapauto";
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_BROADCAST_RECEIVER =
  "com.autonavi.amapauto.adapter.internal.AmapAutoBroadcastReceiver";
const AMAP_KEY_START_NAVI = 10038;
const AMAP_KEY_KEYWORD_SEARCH = 10023;
const PROP_AMAP_RUNNING = "debug.lf.process.com_autonavi_amapauto.running";
const AMAP_COLD_START_WAIT_MS = 5000;
const AMAP_AFTER_RUNNING_SETTLE_MS = 700;
const AMAP_POLL_INTERVAL_MS = 100;
const FLAG_ACTIVITY_NEW_TASK = 268435456;
const ACK_TEXT = "好的";
const DIALOG_END_DELAY_MS = 900;
const DIALOG_END_REASON = "lingfans_voice_navi_redirect";
const QUERY_TYPE = "dsv.focus.navi.query.dest";
const REDIRECT_TYPES = new Set([
  "dsv.focus.navi.start.dest",
  "dsv.focus.navi.start.dest.strategy",
  "dsv.focus.navi.start.route",
  "dsv.focus.navi.start.destpass.search.latlon",
]);

const POI_SUFFIX_EXCLUSIONS = [
  "开发区", "高新区", "经开区", "工业区", "服务区", "停车区", "商业区",
  "超市", "夜市", "集市", "菜市", "小区", "社区", "景区", "园区", "校区",
  "厂区", "新区",
];

const ADMINISTRATIVE_INSTITUTIONS = [
  { suffix: "特别行政区", institutionSuffix: "政府", kind: "government" },
  { suffix: "自治区", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "自治州", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "自治县", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "自治旗", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "地区", institutionSuffix: "行政公署", kind: "administrative_office" },
  { suffix: "街道", institutionSuffix: "办事处", kind: "subdistrict_office" },
  { suffix: "省", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "市", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "区", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "县", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "旗", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "盟", institutionSuffix: "行政公署", kind: "administrative_office" },
  { suffix: "镇", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "乡", institutionSuffix: "人民政府", kind: "people_government" },
  { suffix: "村", institutionSuffix: "村民委员会", kind: "village_committee" },
] as const;

type AdministrativeInstitution = {
  originalName: string;
  searchKeyword: string;
  institutionKind: typeof ADMINISTRATIVE_INSTITUTIONS[number]["kind"];
};

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    const Log = Java.use("android.util.Log");
    Log.i("LINGFANS_VOICE_NAVI_EQ100", message);
  } catch {
    // Java 不可用或 Log 类未加载时忽略，仍保留 console.log。
  }
}
function text(value: unknown): string {
  try { return value === null || value === undefined ? "" : String(value); } catch (_) { return ""; }
}
function readProp(SystemProperties: any, name: string, fallback: string): string {
  try { return String(SystemProperties.get(name, fallback)); } catch (_) { return fallback; }
}
function writeProp(SystemProperties: any, name: string, value: string): void {
  try { SystemProperties.set(name, value); } catch (error) { log(`property_write_failed name=${name} error=${error}`); }
}
function truncateUtf8(value: string, maxBytes: number): string {
  let result = "";
  let byteCount = 0;
  for (const character of value) {
    const codePoint = character.codePointAt(0) ?? 0;
    const characterBytes = codePoint <= 0x7f ? 1
      : codePoint <= 0x7ff ? 2 : codePoint <= 0xffff ? 3 : 4;
    if (byteCount + characterBytes > maxBytes) break;
    result += character;
    byteCount += characterBytes;
  }
  return result;
}
function writeLastError(SystemProperties: any, prefix: string, error: unknown): void {
  writeProp(SystemProperties, PROP_LAST_ERROR,
    `${prefix}:${text(error).replace(/\s+/g, " ")}`.slice(0, 90));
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
function mapAdministrativeInstitution(name: string): AdministrativeInstitution | null {
  const compactName = name.replace(/\s+/g, "");
  if (!compactName) return null;
  if (POI_SUFFIX_EXCLUSIONS.some((suffix) => compactName.endsWith(suffix))) return null;
  const mapping = ADMINISTRATIVE_INSTITUTIONS.find(({ suffix }) => compactName.endsWith(suffix));
  if (!mapping) return null;
  return {
    originalName: compactName,
    searchKeyword: compactName + mapping.institutionSuffix,
    institutionKind: mapping.kind,
  };
}

/**
 * 用高德 Web 服务把地址名称解析成坐标（GCJ-02）。
 * Key 通过系统属性 debug.lf.voice_navi_eq100_amap_web_key 配置；
 * 未配置时返回 null，调用方回退到关键词搜索。
 */
/**
 * 按优先级依次尝试多个关键词，返回第一个有结果的 POI 坐标。
 * 高德 POI 库里「XX路78号楼」这类带门牌/楼栋的地址常常搜不到，
 * 但去掉门牌号后的「XX小区/XX路」能搜到，因此需要逐级降级重试。
 */
function geocodeByAmapWeb(name: string, SystemProperties: any): { lat: number; lon: number } | null {
  const apiKey = readProp(SystemProperties, PROP_AMAP_WEB_KEY_PERSIST, "")
    || readProp(SystemProperties, PROP_AMAP_WEB_KEY, "");
  if (!apiKey) {
    log("geocode_skip reason=web_key_missing");
    return null;
  }
  const candidates = buildGeocodeCandidates(name);
  for (const keyword of candidates) {
    const point = queryAmapPlaceText(keyword, apiKey, name);
    if (point !== null) {
      if (keyword !== name) log(`geocode_relaxed original=${name} matched_keyword=${keyword}`);
      return point;
    }
  }
  log(`geocode_all_candidates_failed name=${name} candidates=${candidates.join("|")}`);
  return null;
}

/** 生成从精确到宽松的关键词候选列表（去重、保序）。 */
function buildGeocodeCandidates(name: string): string[] {
  const result: string[] = [];
  const push = (value: string): void => {
    const trimmed = value.trim();
    if (trimmed.length >= 2 && !result.includes(trimmed)) result.push(trimmed);
  };
  push(name);
  // 去掉楼栋/单元/门牌：「同盛东区78号楼」→「同盛东区」
  push(name.replace(/\d+\s*[号栋幢单元座楼层室]+.*$/, ""));
  // 去掉「号楼」「小区」等尾缀残留的纯数字
  push(name.replace(/[\d]+\s*[号栋幢单元座楼层室]+/g, ""));
  // 去掉括号补充说明
  push(name.replace(/[（(].*?[)）]/g, ""));
  return result;
}

function queryAmapPlaceText(
  keyword: string, apiKey: string, originalName: string,
): { lat: number; lon: number } | null {
  try {
    const URL = Java.use("java.net.URL");
    const HttpURLConnection = Java.use("java.net.HttpURLConnection");
    const url = URL.$new(`https://restapi.amap.com/v3/place/text?key=${apiKey}`
      + `&keywords=${encodeURIComponent(keyword)}&offset=1&page=1&extensions=base`);
    // openConnection 返回 URLConnection，getResponseCode/setConnectTimeout 是
    // HttpURLConnection 的方法，必须显式 cast，否则报 "not a function"。
    const connection = Java.cast(url.openConnection(), HttpURLConnection);
    connection.setConnectTimeout(4000);
    connection.setReadTimeout(4000);
    connection.setRequestProperty("User-Agent", "SuperLingFans/voice-navi");
    const code = Number(connection.getResponseCode());
    if (code !== 200) {
      log(`geocode_http_failed keyword=${keyword} code=${code}`);
      connection.disconnect();
      return null;
    }
    const BufferedReader = Java.use("java.io.BufferedReader");
    const InputStreamReader = Java.use("java.io.InputStreamReader");
    const reader = BufferedReader.$new(InputStreamReader.$new(connection.getInputStream(), "UTF-8"));
    let body = "";
    while (true) {
      const line = reader.readLine();
      if (line === null) break;
      body += String(line);
    }
    reader.close();
    connection.disconnect();
    const JSONObject = Java.use("org.json.JSONObject");
    const root = JSONObject.$new(body);
    if (String(root.optString("status", "")) !== "1") {
      log(`geocode_status_failed keyword=${keyword} status=${root.optString("status", "")}`
        + ` info=${root.optString("info", "")}`);
      return null;
    }
    const pois = root.optJSONArray("pois");
    if (pois === null || Number(pois.length()) === 0) {
      log(`geocode_no_result keyword=${keyword}`);
      return null;
    }
    const location = String(pois.getJSONObject(0).optString("location", ""));
    const parts = location.split(",");
    if (parts.length !== 2) {
      log(`geocode_bad_location keyword=${keyword} location=${location}`);
      return null;
    }
    const lon = Number(parts[0]);
    const lat = Number(parts[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      log(`geocode_non_finite keyword=${keyword} location=${location}`);
      return null;
    }
    log(`geocode_ok name=${originalName} keyword=${keyword} lat=${lat} lon=${lon}`);
    return { lat, lon };
  } catch (error) {
    log(`geocode_failed keyword=${keyword} error=${error}`);
    return null;
  }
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
    writeLastError(SystemProperties, "amap_launch_failed", error);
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
  writeLastError(SystemProperties, "amap_launch_wait_timeout", "");
  log("amap_launch_wait_timeout");
  return false;
}

function startAmap(name: string, latitude: number, longitude: number): void {
  const Intent = Java.use("android.content.Intent") as any;
  const intent = Intent.$new();
  // 高德 10038「直接导航」协议：POINAME + LAT + LON + DEV + STYLE。
  // 注意：ENTRY_LAT/ENTRY_LON 属于 10007（设置起终点）协议，10038 不认，必须用 LAT/LON。
  // 必须 setPackage 限定到高德，否则语音引擎（普通应用）发的隐式广播会被系统拦截。
  intent.setAction(AMAP_ACTION);
  intent.setPackage(AMAP_PACKAGE);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "KEY_TYPE", AMAP_KEY_START_NAVI);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "POINAME", name);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LAT", latitude);
  intent.putExtra.overload("java.lang.String", "double").call(intent, "LON", longitude);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "DEV", 0);
  intent.putExtra.overload("java.lang.String", "int").call(intent, "STYLE", 0);
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "SOURCE_APP", "小菱");
  intent.addFlags(0x00000020); // FLAG_INCLUDE_STOPPED_PACKAGES：高德被强停后仍能唤醒
  context().sendBroadcast(intent);
  log(`amap_broadcast_sent name=${name} lat=${latitude} lon=${longitude}`);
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

function speakPrompt(message: string): void {
  try {
    const TtsEngineImpl = Java.use("com.desay_svautomotive.voice_engine.impl.TtsEngineImpl") as any;
    TtsEngineImpl.getInstance().playTtsForVoice(message);
    return;
  } catch (error) {
    log(`tts_prompt_failed message=${message} error=${error}`);
  }
  try {
    const Toast = Java.use("android.widget.Toast") as any;
    Toast.makeText(context(), message, 1).show();
  } catch (error) {
    log(`toast_prompt_failed message=${message} error=${error}`);
  }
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

/**
 * 只有名称、没有坐标时的统一处理：
 * 1) 能用高德 Web 服务解析出坐标 → 直接 10038 导航（自动规划并开始）；
 * 2) 解析失败（未配 Key / 无结果 / 网络异常）→ 回退高德关键词搜索（用户点选）。
 * 返回 true 表示已处理。
 */
function navigateByName(
  name: string, SystemProperties: any, phase: string,
): boolean {
  if (!name) return false;
  const point = geocodeByAmapWeb(name, SystemProperties);
  if (point !== null) {
    ensureAmapReadyForCommand(SystemProperties);
    startAmap(name, point.lat, point.lon);
    acknowledgeAndEndConversation(SystemProperties, `${phase}_geocode`);
    increment(SystemProperties, PROP_REDIRECT_COUNT);
    increment(SystemProperties, PROP_BLOCK_COUNT);
    writeProp(SystemProperties, PROP_LAST_DEST, `${name}|${point.lat}|${point.lon}|${phase}_geocode`);
    writeProp(SystemProperties, PROP_LAST_ERROR, "");
    log(`redirected_geocode phase=${phase} name=${name} lat=${point.lat} lon=${point.lon}`);
    return true;
  }
  openAmapKeywordNavigation(name);
  acknowledgeAndEndConversation(SystemProperties, `${phase}_keyword`);
  increment(SystemProperties, PROP_REDIRECT_COUNT);
  increment(SystemProperties, PROP_BLOCK_COUNT);
  writeProp(SystemProperties, PROP_LAST_DEST, `${name}|${phase}_keyword`);
  writeProp(SystemProperties, PROP_LAST_ERROR, "");
  log(`redirected_keyword_fallback phase=${phase} name=${name}`);
  return true;
}

function installCallBackRedirect(SystemProperties: any): void {
  const Service = Java.use("com.desay_svautomotive.voice_engine.StartUpService") as any;
  const callback = Service.callBackVRFunc.overload("java.lang.String", "java.lang.String");
  callback.implementation = function (typeValue: unknown, dataValue: unknown): void {
    const type = text(typeValue);
    if (!enabled(SystemProperties)) return callback.call(this, typeValue, dataValue);
    try {
      if (type === QUERY_TYPE) {
        // 查询目的地（只有名称，无坐标）：拦截原厂分发，改为打开高德关键词搜索。
        // 若放行，原车导航 com.desaysv.psmap 会通过 CallbackVRUi 抢走该请求。
        const name = queryName(text(dataValue));
        const administrativeInstitution = mapAdministrativeInstitution(name);
        if (administrativeInstitution !== null) {
          speakPrompt(`已为你搜索${administrativeInstitution.searchKeyword}，请选择具体地点`);
          openAmapKeywordNavigation(administrativeInstitution.searchKeyword);
          increment(SystemProperties, PROP_REDIRECT_COUNT);
          increment(SystemProperties, PROP_BLOCK_COUNT);
          writeProp(SystemProperties, PROP_LAST_DEST,
            `${administrativeInstitution.originalName}|administrative_fallback|${administrativeInstitution.searchKeyword}`);
          writeProp(SystemProperties, PROP_LAST_ERROR, "");
          log(`redirected_administrative_fallback type=${type}`
            + ` name=${administrativeInstitution.originalName}`
            + ` keyword=${administrativeInstitution.searchKeyword}`
            + ` institution=${administrativeInstitution.institutionKind}`);
        } else {
          navigateByName(name, SystemProperties, "callback_query");
        }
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

function installKeywordRedirect(SystemProperties: any): void {
  try {
    const Manager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrNaviManager") as any;
    const searchPoiDest = Manager.searchPoiDest.overload("java.lang.String");
    searchPoiDest.implementation = function (nameValue: unknown): void {
      // 只有名称、无坐标：拦截原厂分发，改为打开高德关键词搜索。
      // 若 passthrough，原厂的 callBackFunc 会被原车导航接收。
      if (!enabled(SystemProperties)) return searchPoiDest.call(this, nameValue);
      const name = text(nameValue).trim();
      try {
        if (!name) throw new Error("query_destination_name_empty");
        navigateByName(name, SystemProperties, "keyword_api");
      } catch (error) {
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeLastError(SystemProperties, "keyword_invalid", error);
        log(`blocked_invalid_keyword_api name=${name} error=${error}`);
      }
    };
    log("hooked VrNaviManager.searchPoiDest");
  } catch (error) {
    log(`keyword_redirect_unavailable error=${error}`);
  }
}

function installStartNaviDestRedirect(SystemProperties: any): void {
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
    log(`start_dest_redirect_unavailable error=${error}`);
  }
}

function installStartNaviDestStrategyRedirect(SystemProperties: any): void {
  try {
    const Manager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrNaviManager") as any;
    const startNaviDestStrategy = Manager.startNaviDestStrategy.overload(
      "java.lang.String", "double", "double", "java.lang.String");
    startNaviDestStrategy.implementation = function (
      nameValue: unknown,
      destinationLongitude: number,
      destinationLatitude: number,
      strategyValue: unknown,
    ): void {
      if (!enabled(SystemProperties)) {
        return startNaviDestStrategy.call(this, nameValue, destinationLongitude,
          destinationLatitude, strategyValue);
      }
      const name = text(nameValue).trim();
      try {
        if (!name) throw new Error("route_destination_name_empty");
        if (!Number.isFinite(destinationLatitude) || destinationLatitude < -90 || destinationLatitude > 90) {
          throw new Error(`strategy_destination_latitude_invalid:${destinationLatitude}`);
        }
        if (!Number.isFinite(destinationLongitude) || destinationLongitude < -180 || destinationLongitude > 180) {
          throw new Error(`strategy_destination_longitude_invalid:${destinationLongitude}`);
        }
        const amapReady = ensureAmapReadyForCommand(SystemProperties);
        startAmap(name, destinationLatitude, destinationLongitude);
        acknowledgeAndEndConversation(SystemProperties, "route_api");
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST,
          `${name}|${destinationLatitude}|${destinationLongitude}|strategy`);
        if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_route_api_strategy name=${name} lon=${destinationLongitude}`
          + ` lat=${destinationLatitude} strategy=${text(strategyValue)}`);
      } catch (error) {
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeLastError(SystemProperties, "strategy_invalid", error);
        log(`blocked_invalid_route_api_strategy name=${name} error=${error}`);
      }
      return;
    };
    log("hooked VrNaviManager.startNaviDestStrategy");
  } catch (error) {
    log(`start_dest_strategy_redirect_unavailable error=${error}`);
  }
}

function installPassbyDestSearchRedirect(SystemProperties: any): void {
  try {
    const Manager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrNaviManager") as any;
    const passbyDestSearchByLonLat = Manager.passbyDestSearchByLonLat.overload(
      "java.lang.String", "double", "double", "java.lang.String", "double", "double");
    passbyDestSearchByLonLat.implementation = function (
      passNameValue: unknown,
      passLongitude: number,
      passLatitude: number,
      destinationNameValue: unknown,
      destinationLongitude: number,
      destinationLatitude: number,
    ): void {
      if (!enabled(SystemProperties)) {
        return passbyDestSearchByLonLat.call(this, passNameValue, passLongitude, passLatitude,
          destinationNameValue, destinationLongitude, destinationLatitude);
      }
      const name = text(destinationNameValue).trim();
      try {
        if (!name) throw new Error("route_destination_name_empty");
        if (!Number.isFinite(destinationLatitude) || destinationLatitude < -90 || destinationLatitude > 90) {
          throw new Error(`passby_destination_latitude_invalid:${destinationLatitude}`);
        }
        if (!Number.isFinite(destinationLongitude) || destinationLongitude < -180 || destinationLongitude > 180) {
          throw new Error(`passby_destination_longitude_invalid:${destinationLongitude}`);
        }
        const amapReady = ensureAmapReadyForCommand(SystemProperties);
        startAmap(name, destinationLatitude, destinationLongitude);
        acknowledgeAndEndConversation(SystemProperties, "route_api");
        increment(SystemProperties, PROP_REDIRECT_COUNT);
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST,
          `${name}|${destinationLatitude}|${destinationLongitude}|passby`);
        if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_route_api_passby passName=${text(passNameValue)}`
          + ` passLon=${passLongitude} passLat=${passLatitude}`
          + ` destName=${name} destLon=${destinationLongitude} destLat=${destinationLatitude}`);
      } catch (error) {
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeLastError(SystemProperties, "passby_invalid", error);
        log(`blocked_invalid_route_api_passby name=${name} error=${error}`);
      }
      return;
    };
    log("hooked VrNaviManager.passbyDestSearchByLonLat");
  } catch (error) {
    log(`passby_dest_search_lonlat_unavailable error=${error}`);
  }
}

function installRouteRedirect(SystemProperties: any): void {
  try {
    const Manager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrNaviManager") as any;
    const startNaviRoute = Manager.startNaviRoute.overload(
      "java.lang.String", "double", "double", "double", "double");
    startNaviRoute.implementation = function (
      nameValue: unknown,
      startLongitude: number,
      startLatitude: number,
      destinationLongitude: number,
      destinationLatitude: number,
    ): void {
      if (!enabled(SystemProperties)) {
        return startNaviRoute.call(this, nameValue, startLongitude, startLatitude,
          destinationLongitude, destinationLatitude);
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
        writeProp(SystemProperties, PROP_LAST_DEST,
          `${name}|${destinationLatitude}|${destinationLongitude}|route_api`);
        if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_route_api name=${name}`
          + ` startLon=${startLongitude} startLat=${startLatitude}`
          + ` destLon=${destinationLongitude} destLat=${destinationLatitude}`);
      } catch (error) {
        increment(SystemProperties, PROP_BLOCK_COUNT);
        writeLastError(SystemProperties, "route_invalid", error);
        log(`blocked_invalid_route_api name=${name} error=${error}`);
      }
      return;
    };
    log("hooked VrNaviManager.startNaviRoute");
  } catch (error) {
    log(`route_redirect_unavailable error=${error}`);
  }
}

/**
 * 原厂语音导航真正的入口是 ControlNaviManager（AiSpeechDispatchNavi.nluJson 直接调用），
 * 而不是底层的 VrNaviManager。ControlNaviManager 再转发给 VrNaviManager 发广播。
 * 这里 hook ControlNaviManager 的带坐标方法，拿到名称+经纬度后直接用高德 10038 导航，
 * 阻止原车导航接管。
 */
function installControlNaviRedirect(SystemProperties: any): void {
  const Control = Java.use(
    "com.desay_svautomotive.voice_engine.navi.manage.ControlNaviManager") as any;

  // startNaviDest(String name, double lon, double lat, String strategy)
  try {
    const startNaviDest = Control.startNaviDest.overload(
      "java.lang.String", "double", "double", "java.lang.String");
    startNaviDest.implementation = function (
      nameValue: unknown, lon: number, lat: number, strategy: unknown,
    ): void {
      if (!enabled(SystemProperties)) {
        return startNaviDest.call(this, nameValue, lon, lat, strategy);
      }
      const name = text(nameValue).trim();
      if (handleControlNavi("startNaviDest", name, lon, lat, strategy)) return;
      return startNaviDest.call(this, nameValue, lon, lat, strategy);
    };
    log("hooked ControlNaviManager.startNaviDest");
  } catch (error) {
    log(`control_start_dest_unavailable error=${error}`);
  }

  // viaNaviDest(String name, double lon, double lat, String strategy) —— 途经点/直接导航
  try {
    const viaNaviDest = Control.viaNaviDest.overload(
      "java.lang.String", "double", "double", "java.lang.String");
    viaNaviDest.implementation = function (
      nameValue: unknown, lon: number, lat: number, strategy: unknown,
    ): void {
      if (!enabled(SystemProperties)) {
        return viaNaviDest.call(this, nameValue, lon, lat, strategy);
      }
      const name = text(nameValue).trim();
      if (handleControlNavi("viaNaviDest", name, lon, lat, strategy)) return;
      return viaNaviDest.call(this, nameValue, lon, lat, strategy);
    };
    log("hooked ControlNaviManager.viaNaviDest");
  } catch (error) {
    log(`control_via_dest_unavailable error=${error}`);
  }

  // searchPoiDest(String name) —— 只有名称：优先 geocode 自动导航，失败回退关键词搜索。
  // 不能 passthrough，否则原厂 callBackFunc 会被原车导航 com.desaysv.psmap 抢走。
  try {
    const searchPoiDest = Control.searchPoiDest.overload("java.lang.String");
    searchPoiDest.implementation = function (nameValue: unknown): void {
      if (!enabled(SystemProperties)) {
        return searchPoiDest.call(this, nameValue);
      }
      const name = text(nameValue).trim();
      log(`control_search_poi name="${name}"`);
      if (!name) return searchPoiDest.call(this, nameValue);
      navigateByName(name, SystemProperties, "control_search_poi");
    };
    log("hooked ControlNaviManager.searchPoiDest");
  } catch (error) {
    log(`control_search_poi_unavailable error=${error}`);
  }
}

/** 统一的 ControlNaviManager 接管逻辑；返回 true 表示已接管、不再走原厂。 */
function handleControlNavi(
  source: string, name: string, lon: number, lat: number, strategy: unknown,
): boolean {
  if (!name) return false;
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) return false;
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) return false;
  try {
    const SystemProperties = Java.use("android.os.SystemProperties") as any;
    ensureAmapReadyForCommand(SystemProperties);
    startAmap(name, lat, lon);
    acknowledgeAndEndConversation(SystemProperties, `control_${source}`);
    increment(SystemProperties, PROP_REDIRECT_COUNT);
    increment(SystemProperties, PROP_BLOCK_COUNT);
    writeProp(SystemProperties, PROP_LAST_DEST, `${name}|${lat}|${lon}|control_${source}`);
    writeProp(SystemProperties, PROP_LAST_ERROR, "");
    log(`redirected_control_${source} name=${name} lat=${lat} lon=${lon}`
      + ` strategy=${text(strategy)}`);
    return true;
  } catch (error) {
    log(`redirected_control_${source}_failed name=${name} error=${error}`);
    return false;
  }
}

function install(SystemProperties: any): void {
  installCallBackRedirect(SystemProperties);
  installKeywordRedirect(SystemProperties);
  installStartNaviDestRedirect(SystemProperties);
  installStartNaviDestStrategyRedirect(SystemProperties);
  installPassbyDestSearchRedirect(SystemProperties);
  installRouteRedirect(SystemProperties);
  installControlNaviRedirect(SystemProperties);
}

/**
 * 安装后在子线程做一次 geocode 自测：验证 Key、网络、线程、JSON 解析全链路，
 * 便于从日志直接判定 geocode 是否可用（不依赖用户实际说指令）。
 */
function selfTestGeocode(SystemProperties: any): void {
  try {
    log("geocode_selftest_start");
    const point = geocodeByAmapWeb("同盛东区78号楼", SystemProperties);
    if (point === null) log("geocode_selftest_result=null");
    else log(`geocode_selftest_result=ok lat=${point.lat} lon=${point.lon}`);
  } catch (error) {
    log(`geocode_selftest_failed error=${error}`);
  }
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
  selfTestGeocode(SystemProperties);
});

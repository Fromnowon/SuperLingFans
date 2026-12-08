import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_NAVI_F510S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__LINGFANS_VOICE_NAVI_REDIRECT_F510S_VERSION__";

const PROP_STATE = "debug.lf.voice_navi_state";
const PROP_PID = "debug.lf.voice_navi_pid";
const PROP_VERSION = "debug.lf.voice_navi_version";
const PROP_ENABLED = "debug.lf.voice_navi_enabled";
const PROP_REDIRECT_COUNT = "debug.lf.voice_navi_redirect_count";
const PROP_BLOCK_COUNT = "debug.lf.voice_navi_original_block_count";
const PROP_ACK_COUNT = "debug.lf.voice_navi_ack_count";
const PROP_DIALOG_END_COUNT = "debug.lf.voice_navi_dialog_end_count";
const PROP_LAST_DEST = "debug.lf.voice_navi_last_dest";
const PROP_LAST_ACK = "debug.lf.voice_navi_last_ack";
const PROP_LAST_DIALOG_END = "debug.lf.voice_navi_last_dialog_end";
const PROP_LAST_ERROR = "debug.lf.voice_navi_last_error";

const AMAP_PACKAGE = "com.autonavi.amapauto";
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_KEY_START_NAVI = 10038;
const AMAP_LAUNCH_SETTLE_MS = 1000;
const FLAG_ACTIVITY_NEW_TASK = 268435456;
const QUERY_DESTINATION_TYPE = "sgmw.focus.navi.query.dest";
const AMAP_OPEN_FAILED_PROMPT = "高德地图暂时无法打开，请稍后再试";
const ACK_TEXT = "好的";
const DIALOG_END_DELAY_MS = 900;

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

const REDIRECT_TYPES = new Set([
  "sgmw.focus.navi.start.route",
  "sgmw.focus.navi.start.dest",
  "sgmw.focus.navi.start.dest.strategy",
  "sgmw.focus.navi.start.destpass.search.latlon",
]);

type Destination = {
  name: string;
  latitude: number;
  longitude: number;
};

type QueryDestination = {
  name: string;
  setHomeWork: boolean;
};

type AdministrativeInstitution = {
  originalName: string;
  searchKeyword: string;
  institutionKind: typeof ADMINISTRATIVE_INSTITUTIONS[number]["kind"];
};

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safeString(value: unknown): string {
  try {
    if (value === null || value === undefined) {
      return "";
    }
    return String(value);
  } catch (_error) {
    return "";
  }
}

function readProp(SystemProperties: any, name: string, fallback: string): string {
  try {
    return String(SystemProperties.get(name, fallback));
  } catch (_error) {
    return fallback;
  }
}

function writeProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`property_write_failed name=${name} error=${error}`);
  }
}

function truncateUtf8(value: string, maxBytes: number): string {
  let result = "";
  let byteCount = 0;
  for (const character of value) {
    const codePoint = character.codePointAt(0) ?? 0;
    const characterBytes = codePoint <= 0x7f ? 1
      : codePoint <= 0x7ff ? 2 : codePoint <= 0xffff ? 3 : 4;
    if (byteCount + characterBytes > maxBytes) {
      break;
    }
    result += character;
    byteCount += characterBytes;
  }
  return result;
}

function writeLastError(SystemProperties: any, error: unknown): void {
  writeProp(SystemProperties, PROP_LAST_ERROR,
    truncateUtf8(safeString(error).replace(/\s+/g, " "), 90));
}

function incrementProp(SystemProperties: any, name: string): void {
  const current = Number.parseInt(readProp(SystemProperties, name, "0"), 10);
  writeProp(SystemProperties, name, String(Number.isFinite(current) ? current + 1 : 1));
}

function isEnabled(SystemProperties: any): boolean {
  return readProp(SystemProperties, PROP_ENABLED, "1") !== "0";
}

function mapAdministrativeInstitution(name: string): AdministrativeInstitution | null {
  const compactName = name.replace(/\s+/g, "");
  if (!compactName) {
    return null;
  }
  if (POI_SUFFIX_EXCLUSIONS.some((suffix) => compactName.endsWith(suffix))) {
    return null;
  }
  const mapping = ADMINISTRATIVE_INSTITUTIONS.find(
    ({ suffix }) => compactName.endsWith(suffix));
  if (!mapping) {
    return null;
  }
  return {
    originalName: compactName,
    searchKeyword: compactName + mapping.institutionSuffix,
    institutionKind: mapping.kind,
  };
}

function getContext(): any {
  try {
    const AiLitContext = Java.use("com.aispeech.integrate.api.AiLitContext") as any;
    const context = AiLitContext.getContext();
    if (context !== null) {
      return context;
    }
  } catch (_error) {
    // Fall through to the process application.
  }
  const ActivityThread = Java.use("android.app.ActivityThread") as any;
  const application = ActivityThread.currentApplication();
  if (application === null) {
    throw new Error("application_context_unavailable");
  }
  return application;
}

function parseDestination(data: string): Destination {
  const JSONObject = Java.use("org.json.JSONObject") as any;
  const payload = JSONObject.$new(data);
  const name = safeString(payload.optString("e_dest_name", "")).trim();
  const latitude = Number(payload.optDouble("e_dest_latitude", Number.NaN));
  const longitude = Number(payload.optDouble("e_dest_longitude", Number.NaN));
  if (!name) {
    throw new Error("destination_name_empty");
  }
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    throw new Error(`destination_latitude_invalid:${latitude}`);
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new Error(`destination_longitude_invalid:${longitude}`);
  }
  return { name, latitude, longitude };
}

function parseQueryDestination(data: string): QueryDestination {
  const JSONObject = Java.use("org.json.JSONObject") as any;
  const payload = JSONObject.$new(data);
  const name = safeString(payload.optString("e_query_name", "")).trim();
  if (!name) {
    throw new Error("query_destination_name_empty");
  }
  return {
    name,
    setHomeWork: Boolean(payload.optBoolean("e_set_home_work", false)),
  };
}

function sleepMillis(ms: number): void {
  const Thread = Java.use("java.lang.Thread") as any;
  Thread.sleep.overload("long").call(Thread, ms);
}

function ensureAmapReadyForCommand(SystemProperties: any): boolean {
  try {
    const context = getContext();
    const launchIntent = context.getPackageManager().getLaunchIntentForPackage(AMAP_PACKAGE);
    if (launchIntent !== null) {
      launchIntent.addFlags(FLAG_ACTIVITY_NEW_TASK);
      context.startActivity(launchIntent);
      log("amap_launch_requested");
      sleepMillis(AMAP_LAUNCH_SETTLE_MS);
      log("amap_launch_settled");
    } else {
      log("amap_launch_intent_missing");
      writeProp(SystemProperties, PROP_LAST_ERROR, "amap_launch_intent_missing");
      return false;
    }
  } catch (error) {
    writeProp(SystemProperties, PROP_LAST_ERROR, `amap_launch_failed:${safeString(error)}`);
    log(`amap_launch_failed error=${error}`);
    return false;
  }
  return true;
}

function sendAmapNavigation(destination: Destination): void {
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
  intent.putExtra.overload("java.lang.String", "java.lang.String").call(intent, "SOURCE_APP", "小菱");
  getContext().sendBroadcast(intent);
}

function openAmapKeywordNavigation(query: QueryDestination): void {
  const Intent = Java.use("android.content.Intent") as any;
  const UriBuilder = Java.use("android.net.Uri$Builder") as any;
  const uri = UriBuilder.$new()
    .scheme("androidauto")
    .authority("keywordNavi")
    .appendQueryParameter("sourceApplication", "小菱")
    .appendQueryParameter("keywords", query.name)
    .appendQueryParameter("style", "-1")
    .appendQueryParameter("dev", "0")
    .build();
  const intent = Intent.$new("android.intent.action.VIEW", uri);
  intent.setPackage(AMAP_PACKAGE);
  intent.addFlags(FLAG_ACTIVITY_NEW_TASK);
  getContext().startActivity(intent);
}

function speakPrompt(message: string): boolean {
  try {
    const AiSpeechManagerProfessional = Java.use(
      "com.aispeech.integrate.api.professional.speech.AiSpeechManagerProfessional") as any;
    AiSpeechManagerProfessional.getInstance().readTextNoWakeUp(message);
    return true;
  } catch (error) {
    log(`professional_tts_failed message=${message} error=${error}`);
  }
  try {
    const TTSUtils = Java.use("com.aispeech.lyra.adapter.utils.TTSUtils") as any;
    TTSUtils.speak.overload("java.lang.String").call(TTSUtils, message);
    return true;
  } catch (error) {
    log(`tts_failed message=${message} error=${error}`);
  }
  try {
    const Toast = Java.use("android.widget.Toast") as any;
    Toast.makeText(getContext(), message, 1).show();
    return true;
  } catch (error) {
    log(`toast_failed message=${message} error=${error}`);
  }
  return false;
}

function sayOkay(SystemProperties: any, phase: string): void {
  if (speakPrompt(ACK_TEXT)) {
    incrementProp(SystemProperties, PROP_ACK_COUNT);
    writeProp(SystemProperties, PROP_LAST_ACK, phase);
    log(`ack_spoken phase=${phase}`);
  } else {
    writeLastError(SystemProperties, new Error("ack_failed"));
    log(`ack_failed phase=${phase}`);
  }
}

function endVoiceConversation(phase: string): void {
  try {
    Java.perform(() => {
      let stopped = false;
      try {
        const AiSpeechManagerProfessional = Java.use(
          "com.aispeech.integrate.api.professional.speech.AiSpeechManagerProfessional") as any;
        AiSpeechManagerProfessional.getInstance().stopAsr("lingfans_voice_navi_redirect");
        stopped = true;
      } catch (error) {
        log(`professional_stop_asr_failed phase=${phase} error=${error}`);
      }
      if (!stopped) {
        try {
          const AiSpeechManager = Java.use("com.aispeech.integrate.api.speech.AiSpeechManager") as any;
          AiSpeechManager.getInstance().stopAsr("lingfans_voice_navi_redirect");
          stopped = true;
        } catch (error) {
          log(`stop_asr_failed phase=${phase} error=${error}`);
        }
      }
      if (stopped) {
        const SystemProperties = Java.use("android.os.SystemProperties") as any;
        incrementProp(SystemProperties, PROP_DIALOG_END_COUNT);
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
    const Manager = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager") as any;
    const startNaviRoute = Manager.startNaviRoute.overload(
      "java.lang.String", "double", "double", "double", "double");
    startNaviRoute.implementation = function (
      nameValue: unknown,
      startLongitude: number,
      startLatitude: number,
      destinationLongitude: number,
      destinationLatitude: number,
    ): void {
      if (!isEnabled(SystemProperties)) {
        return startNaviRoute.call(this, nameValue, startLongitude, startLatitude,
          destinationLongitude, destinationLatitude);
      }
      const name = safeString(nameValue).trim();
      try {
        if (!name) {
          throw new Error("route_destination_name_empty");
        }
        if (!Number.isFinite(destinationLatitude)
          || destinationLatitude < -90 || destinationLatitude > 90) {
          throw new Error(`route_destination_latitude_invalid:${destinationLatitude}`);
        }
        if (!Number.isFinite(destinationLongitude)
          || destinationLongitude < -180 || destinationLongitude > 180) {
          throw new Error(`route_destination_longitude_invalid:${destinationLongitude}`);
        }
        const amapReady = ensureAmapReadyForCommand(SystemProperties);
        sendAmapNavigation({
          name,
          latitude: destinationLatitude,
          longitude: destinationLongitude,
        });
        acknowledgeAndEndConversation(SystemProperties, "route_api");
        incrementProp(SystemProperties, PROP_REDIRECT_COUNT);
        incrementProp(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST,
          `${name}|${destinationLatitude}|${destinationLongitude}|route_api`);
        if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_route_api name=${name}`
          + ` startLon=${startLongitude} startLat=${startLatitude}`
          + ` destLon=${destinationLongitude} destLat=${destinationLatitude}`);
      } catch (error) {
        writeLastError(SystemProperties, error);
        incrementProp(SystemProperties, PROP_BLOCK_COUNT);
        log(`blocked_invalid_route_api name=${name} error=${error}`);
      }
      return;
    };
    log("hooked VrNaviManager.startNaviRoute");
  } catch (error) {
    log(`route_redirect_unavailable error=${error}`);
  }
}

function installRedirect(SystemProperties: any): void {
  const StartUpService = Java.use("com.sgmw.voice_engine.StartUpService") as any;
  const callback = StartUpService.callBackVRFunc.overload("java.lang.String", "java.lang.String");
  callback.implementation = function (typeValue: unknown, dataValue: unknown): void {
    const type = safeString(typeValue);
    if (!isEnabled(SystemProperties)) {
      return callback.call(this, typeValue, dataValue);
    }

    if (type === QUERY_DESTINATION_TYPE) {
      try {
        const query = parseQueryDestination(safeString(dataValue));
        if (query.setHomeWork) {
          log(`query_destination_passthrough_set_home_work name=${query.name}`);
          return callback.call(this, typeValue, dataValue);
        }
        const administrativeInstitution = mapAdministrativeInstitution(query.name);
        if (administrativeInstitution !== null) {
          const candidateQuery = {
            name: administrativeInstitution.searchKeyword,
            setHomeWork: false,
          };
          speakPrompt(`已为你搜索${administrativeInstitution.searchKeyword}，请选择具体地点`);
          try {
            openAmapKeywordNavigation(candidateQuery);
            acknowledgeAndEndConversation(SystemProperties, "administrative_fallback");
            incrementProp(SystemProperties, PROP_REDIRECT_COUNT);
            incrementProp(SystemProperties, PROP_BLOCK_COUNT);
            writeProp(SystemProperties, PROP_LAST_DEST,
              `${administrativeInstitution.originalName}|administrative_fallback|`
              + administrativeInstitution.searchKeyword);
            writeProp(SystemProperties, PROP_LAST_ERROR, "");
            log(`redirected_administrative_fallback type=${type}`
              + ` name=${administrativeInstitution.originalName}`
              + ` keyword=${administrativeInstitution.searchKeyword}`
              + ` institution=${administrativeInstitution.institutionKind}`);
          } catch (error) {
            writeLastError(SystemProperties, error);
            incrementProp(SystemProperties, PROP_BLOCK_COUNT);
            speakPrompt(AMAP_OPEN_FAILED_PROMPT);
            log(`blocked_administrative_fallback_open_failed type=${type}`
              + ` name=${administrativeInstitution.originalName}`
              + ` keyword=${administrativeInstitution.searchKeyword} error=${error}`);
          }
          return;
        }
        openAmapKeywordNavigation(query);
        acknowledgeAndEndConversation(SystemProperties, "keyword_callback");
        incrementProp(SystemProperties, PROP_REDIRECT_COUNT);
        incrementProp(SystemProperties, PROP_BLOCK_COUNT);
        writeProp(SystemProperties, PROP_LAST_DEST, `${query.name}|keyword`);
        writeProp(SystemProperties, PROP_LAST_ERROR, "");
        log(`redirected_keyword type=${type} name=${query.name}`);
      } catch (error) {
        writeLastError(SystemProperties, error);
        incrementProp(SystemProperties, PROP_BLOCK_COUNT);
        log(`blocked_invalid_query_destination type=${type} error=${error}`);
      }
      return;
    }

    if (!REDIRECT_TYPES.has(type)) {
      return callback.call(this, typeValue, dataValue);
    }

    try {
      const destination = parseDestination(safeString(dataValue));
      const amapReady = ensureAmapReadyForCommand(SystemProperties);
      sendAmapNavigation(destination);
      acknowledgeAndEndConversation(SystemProperties, "callback");
      incrementProp(SystemProperties, PROP_REDIRECT_COUNT);
      incrementProp(SystemProperties, PROP_BLOCK_COUNT);
      writeProp(SystemProperties, PROP_LAST_DEST,
        `${destination.name}|${destination.latitude}|${destination.longitude}`);
      if (amapReady) writeProp(SystemProperties, PROP_LAST_ERROR, "");
      log(`redirected type=${type} name=${destination.name} lat=${destination.latitude} lon=${destination.longitude}`);
    } catch (error) {
      writeLastError(SystemProperties, error);
      incrementProp(SystemProperties, PROP_BLOCK_COUNT);
      log(`blocked_invalid_navigation type=${type} error=${error}`);
    }
    return;
  };
  log("hooked StartUpService.callBackVRFunc");
}

Java.perform(() => {
  log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
  log(`runtime_version=${HOOK_VERSION}`);
  const globals = globalThis as Record<string, unknown>;
  const SystemProperties = Java.use("android.os.SystemProperties") as any;
  if (globals[INSTALL_MARK] === HOOK_VERSION) {
    log("already_installed");
    return;
  }
  installRedirect(SystemProperties);
  installRouteRedirect(SystemProperties);
  globals[INSTALL_MARK] = HOOK_VERSION;
  writeProp(SystemProperties, PROP_STATE, "installed");
  writeProp(SystemProperties, PROP_PID, String(Process.id));
  writeProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeProp(SystemProperties, PROP_LAST_ERROR, "");
  if (readProp(SystemProperties, PROP_ENABLED, "") === "") {
    writeProp(SystemProperties, PROP_ENABLED, "1");
  }
  log(`installed version=${HOOK_VERSION} enabled=${isEnabled(SystemProperties)}`);
});

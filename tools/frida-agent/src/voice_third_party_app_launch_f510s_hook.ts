import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_APP_LAUNCH]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
// 用户叫法（归一化后）与 launcher label 不一致时的兜底映射，值为包名。
// 实测：原车系统上百度地图 label 为“百度地图汽车版”，
// 用户说“百度地图车机版”时 exact/partial 均不命中，落回原厂 openMusic 跳媒体界面。
const NAME_ALIASES: Record<string, string> = {
  "百度地图车机版": "com.baidu.naviauto",
  // 2026-11-05 实测：com.V2.blb5 的 launcher 标签是 "BBLL5.2"；
  // 云视听小电视是独立包 com.xiaodianshi.tv.yst，两者不能混。
  "云听小电视": "com.xiaodianshi.tv.yst",
  "云视听小电视": "com.xiaodianshi.tv.yst",
  "小电视": "com.xiaodianshi.tv.yst",
  "哔哩哔哩": "com.V2.blb5",
  "b站": "com.V2.blb5",
};
const PROP_STATE = "debug.lf.voice_app_hook_state";
const PROP_PID = "debug.lf.voice_app_hook_pid";
const PROP_VERSION = "debug.lf.voice_app_hook_version";
const PROP_ENABLED = "debug.lf.voice_app_hook_enabled";
const PROP_VERBOSE = "debug.lf.voice_app_hook_verbose";
const PROP_FORCE = "debug.lf.voice_app_hook_force";
const HOOK_INSTALLED = "installed";
// 包含匹配的最小长度与允许的长度差：避免「地图」「音乐」这类 2 字通用词选错应用。
const MIN_PARTIAL_LEN = 3;
const PARTIAL_LEN_DELTA = 4;
// 应用列表缓存时长（毫秒）：miss 后节流重建，兼容用户新装应用。
const SCAN_TTL_MS = 60000;
// 云端没派发时，本地兜底打开应用的等待时长（毫秒）。
const FALLBACK_DELAY_MS = 900;

// 两条钩子一触发就记录时间，供兜底逻辑判断“云端是否已接管本次请求”。
let dispatchSeenAt = 0;
let pendingPhrase = "";
let pendingAt = 0;
let pendingHandled = false;

type LaunchableApp = {
  label: string;
  normalizedLabel: string;
  packageName: string;
  className: string;
  system: boolean;
};

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function normalizeName(value: string): string {
  return String(value || "")
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]/g, "");
}

function stripOpenVerb(value: string): string {
  return String(value || "")
    .replace(/^(帮我|请|我要|我想)?(打开|启动|进入|运行)/, "")
    .replace(/(应用|软件|app)$/i, "")
    .trim();
}

function safeString(callback: () => unknown, fallback = ""): string {
  try {
    const value = callback();
    if (value === null || value === undefined) {
      return fallback;
    }
    return String(value);
  } catch (_error) {
    return fallback;
  }
}

function readJavaField(instance: any, fieldName: string): any {
  if (instance === null || instance === undefined) {
    return null;
  }
  try {
    const field = instance[fieldName];
    if (field === null || field === undefined) {
      return null;
    }
    if (field.value !== undefined) {
      return field.value;
    }
    return field;
  } catch (_reflectionError) {
    try {
      if (typeof instance.getClass === "function") {
        const javaClass = instance.getClass();
        if (javaClass !== null && javaClass !== undefined && typeof javaClass.getField === "function") {
          const reflectedField = javaClass.getField(fieldName);
          return reflectedField.get(instance);
        }
      }
    } catch (_fieldError) {
      // Ignore and fall through to null.
    }
    return null;
  }
}

function readProp(name: string, fallback: string): string {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    return String(SystemProperties.get(name, fallback));
  } catch (_error) {
    return fallback;
  }
}

function writeProp(name: string, value: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(name, value);
  } catch (error) {
    log(`property_write_failed name=${name} value=${value} error=${error}`);
  }
}

function isPatchEnabled(): boolean {
  return readProp(PROP_ENABLED, "1") !== "0";
}

function isAlreadyInstalled(): boolean {
  const globalObject = globalThis as Record<string, unknown>;
  return globalObject[INSTALL_MARK_KEY] === HOOK_VERSION;
}

// 跨脚本实例幂等：SuperHook 重新注入是新的脚本实例，globalThis 标记看不到，
// 但进程内钩子仍然存在，据此避免链式重复包装。
// 注意：手动重注入时旧会话已卸载、钩子也已消失，但属性还在，故留强制重装开关。
function installedThisProcess(): boolean {
  if (readProp(PROP_FORCE, "0") === "1") {
    return false;
  }
  return readProp(PROP_STATE, "") === HOOK_INSTALLED
    && readProp(PROP_PID, "") === String(Process.id)
    && readProp(PROP_VERSION, "") === HOOK_VERSION;
}

const INSTALL_MARK_KEY = "__LINGFANS_VOICE_THIRD_PARTY_APP_LAUNCH_HOOK_VERSION__";

function markInstalled(): void {
  const globalObject = globalThis as Record<string, unknown>;
  globalObject[INSTALL_MARK_KEY] = HOOK_VERSION;
  writeProp(PROP_STATE, HOOK_INSTALLED);
  writeProp(PROP_PID, String(Process.id));
  writeProp(PROP_VERSION, HOOK_VERSION);
  if (readProp(PROP_ENABLED, "") === "") {
    writeProp(PROP_ENABLED, "1");
  }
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

function describeIntent(intent: any): string {
  if (intent === null || intent === undefined) {
    return "null";
  }
  return safeString(() => intent.toUri(0), safeString(() => intent.toString(), "intent_error"));
}

function buildLaunchableApps(): LaunchableApp[] {
  const context = getContext();
  const packageManager = context.getPackageManager();
  const Intent = Java.use("android.content.Intent");
  const ResolveInfo = Java.use("android.content.pm.ResolveInfo");
  const ActivityInfo = Java.use("android.content.pm.ActivityInfo");
  const ApplicationInfo = Java.use("android.content.pm.ApplicationInfo");
  const queryIntent = Intent.$new("android.intent.action.MAIN");
  queryIntent.addCategory("android.intent.category.LAUNCHER");
  const activities = packageManager.queryIntentActivities(queryIntent, 0);
  const apps: LaunchableApp[] = [];
  const seen: Record<string, boolean> = {};
  const count = Number(activities.size());
  for (let index = 0; index < count; index++) {
    try {
      const resolveInfo = Java.cast(activities.get(index), ResolveInfo);
      const activityInfo = readJavaField(resolveInfo, "activityInfo");
      if (activityInfo === null) {
        log(`launchable_scan_skip index=${index} reason=activityInfo_null`);
        continue;
      }
      const typedActivityInfo = Java.cast(activityInfo, ActivityInfo);
      const applicationInfo = readJavaField(typedActivityInfo, "applicationInfo");
      const typedApplicationInfo = applicationInfo === null ? null : Java.cast(applicationInfo, ApplicationInfo);
      const packageName = String(readJavaField(typedActivityInfo, "packageName"));
      const className = String(readJavaField(typedActivityInfo, "name"));
      const label = String(resolveInfo.loadLabel(packageManager));
      const normalizedLabel = normalizeName(label);
      if (packageName.length === 0 || packageName === "null" || className.length === 0 || className === "null") {
        log(`launchable_scan_skip index=${index} reason=component_empty package=${packageName} class=${className}`);
        continue;
      }
      if (normalizedLabel.length === 0 || seen[`${packageName}/${className}`]) {
        continue;
      }
      seen[`${packageName}/${className}`] = true;
      const flags = typedApplicationInfo === null ? 0 : Number(readJavaField(typedApplicationInfo, "flags"));
      const system = (flags & 1) !== 0;
      apps.push({ label, normalizedLabel, packageName, className, system });
    } catch (error) {
      log(`launchable_scan_item_failed index=${index} error=${error}`);
    }
  }
  apps.sort((left, right) => left.label.localeCompare(right.label));
  log(`launchable_count=${apps.length}`);
  if (readProp(PROP_VERBOSE, "0") === "1") {
    apps.forEach((app) => {
      log(`launchable label="${app.label}" package=${app.packageName} class=${app.className} system=${app.system}`);
    });
  }
  return apps;
}

function extractRequestedNames(payload: string): string[] {
  const names: string[] = [];
  const add = (value: unknown): void => {
    if (typeof value !== "string") {
      return;
    }
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return;
    }
    names.push(trimmed);
    const stripped = stripOpenVerb(trimmed);
    if (stripped.length > 0 && stripped !== trimmed) {
      names.push(stripped);
    }
  };

  try {
    const root = JSON.parse(payload);
    add(root?.dm?.command?.param?.apps);
    add(root?.dm?.command?.param?.object);
    add(root?.dm?.command?.param?.obj);
    add(root?.dm?.input);
    add(root?.nlu?.input);
    add(root?.input);
  } catch (_error) {
    // Raw local semantic strings are not always strict JSON.
    add(payload);
  }
  return names;
}

function resolveRequestedApp(payload: string, apps: LaunchableApp[]): LaunchableApp | null {
  const requestedNames = extractRequestedNames(payload);
  for (const requestedName of requestedNames) {
    const byPackage = apps.find((app) => app.packageName === requestedName);
    if (byPackage !== undefined) {
      log(`resolve_package requested="${requestedName}" package=${byPackage.packageName}`);
      return byPackage;
    }
    const normalized = normalizeName(requestedName);
    if (normalized.length === 0) {
      continue;
    }
    const aliasPackage = NAME_ALIASES[normalized];
    if (aliasPackage !== undefined) {
      const byAlias = apps.find((app) => app.packageName === aliasPackage);
      if (byAlias !== undefined) {
        log(`resolve_alias requested="${requestedName}" package=${byAlias.packageName}`);
        return byAlias;
      }
    }
    const exact = apps.find((app) => app.normalizedLabel === normalized);
    if (exact !== undefined) {
      log(`resolve_exact requested="${requestedName}" package=${exact.packageName}`);
      return exact;
    }
    // 包含匹配收紧：最短 3 字，优先“长度最接近”的候选；反向包含仅限“打开X”句式
    if (normalized.length >= MIN_PARTIAL_LEN) {
      const labelContainsRequested = apps
        .filter((app) => app.normalizedLabel.includes(normalized)
          && (app.normalizedLabel.length - normalized.length) <= PARTIAL_LEN_DELTA)
        .sort((left, right) => Math.abs(left.normalizedLabel.length - normalized.length)
          - Math.abs(right.normalizedLabel.length - normalized.length))[0];
      if (labelContainsRequested !== undefined) {
        log(`resolve_partial requested="${requestedName}" package=${labelContainsRequested.packageName}`);
        return labelContainsRequested;
      }
      const startsWithOpenVerb = /^(帮我|请|我要|我想)?(打开|启动|进入|运行)/.test(requestedName);
      if (startsWithOpenVerb) {
        const requestedContainsLabel = apps
          .filter((app) => app.normalizedLabel.length >= MIN_PARTIAL_LEN
            && normalized.includes(app.normalizedLabel))
          .sort((left, right) => right.normalizedLabel.length - left.normalizedLabel.length)[0];
        if (requestedContainsLabel !== undefined) {
          log(`resolve_partial requested="${requestedName}" package=${requestedContainsLabel.packageName} mode=open_verb`);
          return requestedContainsLabel;
        }
      }
    }
  }

  const openText = requestedNames.find((name) => /^(帮我|请|我要|我想)?(打开|启动|进入|运行)/.test(name));
  if (openText !== undefined) {
    const normalizedOpenText = normalizeName(openText);
    const contains = apps
      .filter((app) => app.normalizedLabel.length > 0 && normalizedOpenText.includes(app.normalizedLabel))
      .sort((left, right) => right.normalizedLabel.length - left.normalizedLabel.length)[0];
    if (contains !== undefined) {
      log(`resolve_contains requested="${openText}" package=${contains.packageName}`);
      return contains;
    }
  }
  log(`resolve_miss names=${JSON.stringify(requestedNames)}`);
  return null;
}

function isOriginalHandledName(appLabel: string): boolean {
  // 原厂自己会处理的名字：命中就不接管，避免绕过原厂行为（收音机、导航等不只是开界面）。
  // 网易云音乐是原厂白名单外的三方应用，必须放行给我们接管；先判它，避免被「音乐」误判。
  const handled = [
    "QQ音乐",
    "酷我",
    "酷我音乐",
    "音乐",
    "在线音乐界面",
    "本地音乐界面",
    "收音机",
    "设置",
    "系统设置",
    "导航",
    "空调界面",
    "蓝牙电话",
    "应用中心",
  ];
  const normalized = normalizeName(appLabel);
  if (normalized.length === 0) {
    return false;
  }
  if (normalized.includes("网易云")) {
    return false;
  }
  return handled.some((label) => {
    const normalizedLabel = normalizeName(label);
    return normalizedLabel.length > 0 && normalized.includes(normalizedLabel);
  });
}

// 走原厂的会话收尾：feedBackNative 会把话术回灌给云端 DM，由 DM 播报并下发 endSkillDm。
// 只调 stopAsr 会留下“还在听”的状态（2026-11-05 实测）。
function endSessionWithFeedback(command: string, payload: string, text: string): boolean {
  try {
    const MultiFlowProcess = Java.use("com.aispeech.lyra.adapter.speech.MultiFlowProcess") as any;
    const nlg = JSON.stringify({ text, audio_path: "" });
    MultiFlowProcess.getInstance().feedBackNative(command, payload, nlg, "");
    log(`feedback_sent command=${command} text="${text}"`);
    return true;
  } catch (error) {
    log(`feedback_failed error=${error}`);
    return false;
  }
}

function launchApp(app: LaunchableApp, reason: string, feedback?: { command: string; payload: string }): boolean {
  try {
    const context = getContext();
    const packageManager = context.getPackageManager();
    const launchIntent = packageManager.getLaunchIntentForPackage(app.packageName);
    if (launchIntent === null) {
      log(`launch_failed_no_intent reason=${reason} label="${app.label}" package=${app.packageName}`);
      return false;
    }
    launchIntent.addFlags(0x10000000);
    launchIntent.putExtra("from", "voiceEngine");
    context.startActivity(launchIntent);
    log(`launch_dispatched reason=${reason} label="${app.label}" package=${app.packageName} intent=${describeIntent(launchIntent)}`);
    const prompt = `正在打开${app.label}`;
    if (feedback !== undefined && endSessionWithFeedback(feedback.command, feedback.payload, prompt)) {
      return true;
    }
    try {
      const TTSUtils = Java.use("com.aispeech.lyra.adapter.utils.TTSUtils") as any;
      TTSUtils.speak(prompt);
    } catch (error) {
      log(`tts_after_launch_failed error=${error}`);
    }
    try {
      const AiSpeechManager = Java.use("com.aispeech.integrate.api.speech.AiSpeechManager") as any;
      AiSpeechManager.getInstance().stopInteraction("lingfans_voice_app_launch");
    } catch (error) {
      log(`stop_interaction_after_launch_failed error=${error}`);
    }
    try {
      const AiSpeechManagerProfessional = Java.use(
        "com.aispeech.integrate.api.professional.speech.AiSpeechManagerProfessional") as any;
      AiSpeechManagerProfessional.getInstance().stopAsr("lingfans_voice_app_launch");
    } catch (error) {
      log(`stop_asr_after_launch_failed error=${error}`);
    }
    return true;
  } catch (error) {
    log(`launch_failed_exception reason=${reason} label="${app.label}" package=${app.packageName} error=${error}`);
    return false;
  }
}

let cachedApps: LaunchableApp[] = [];
let lastScanAt = 0;

// 应用列表带缓存：命中时直接用，miss 时强制重建（节流除外），兼容用户新装应用。
function scanApps(force: boolean): LaunchableApp[] {
  if (!force && cachedApps.length > 0 && (Date.now() - lastScanAt) < SCAN_TTL_MS) {
    return cachedApps;
  }
  try {
    cachedApps = buildLaunchableApps();
    lastScanAt = Date.now();
  } catch (error) {
    log(`launchable_scan_failed error=${error}`);
  }
  return cachedApps;
}

function hookVrMediaControl(): void {
  try {
    const VrMediaControlManager = Java.use("com.sgmw.voice_engine.vradapter.VrMediaControlManager");
    const openMusic = VrMediaControlManager.openMusic.overload(
      "java.lang.String", "com.aispeech.lyra.adapter.sgmw.bean.MediaCallFuncResponse");
    openMusic.implementation = function (name: string, response: any): void {
      dispatchSeenAt = Date.now();
      const patchEnabled = isPatchEnabled();
      const requestedName = String(name);
      log(`VrMediaControlManager.openMusic name="${requestedName}" enabled=${patchEnabled}`);
      if (patchEnabled
          && requestedName !== ""
          && requestedName !== "QQ音乐"
          && !isOriginalHandledName(requestedName)) {
        let app = resolveRequestedApp(requestedName, scanApps(false));
        if (app === null) {
          app = resolveRequestedApp(requestedName, scanApps(true));
        }
        if (app !== null && !isOriginalHandledName(app.label) && launchApp(app, "openMusic")) {
          return;
        }
      }
      return openMusic.call(this, name, response);
    };
    log("hooked VrMediaControlManager.openMusic");
  } catch (error) {
    log(`hook_vr_media_failed error=${error}`);
  }
}

// 510S 上「打开 XX 应用」实际走 sys.car.crl + object=屏幕 + feature=系统应用，
// 原厂对这一支使用硬编码白名单，名单外一律回「不支持该功能」，因此要在执行前补齐。
// 名单来自反编译 WulingVehicleProcess.onNativeCommandAsync 的 app 分支（2026-11-05 核对）。
const ORIGINAL_SCREEN_APPS = [
  "360环视", "QQ音乐", "USB音乐", "个人中心", "主题商店", "全民K歌", "喜马拉雅", "天气",
  "应用中心", "应用商店", "控制中心", "收音", "收音机", "智能行车", "本地收音机", "本地电台",
  "本地视频", "本地音乐", "消息盒子", "爱奇艺", "电话", "空调应用", "系统设置", "网络电台",
  "蓝牙音乐", "行车记录仪", "车辆控制", "车辆设置", "辅助泊车", "酷我音乐", "音乐", "高德地图",
];

function isOpenAction(action: string): boolean {
  if (action === "") {
    return true;
  }
  return action.includes("开") || action === "启动" || action === "进入" || action === "运行"
    || action === "收听" || action === "切换";
}

function hookScreenAppLaunch(): void {
  try {
    const WulingVehicleProcess = Java.use("com.aispeech.lyra.adapter.speech.WulingVehicleProcess") as any;
    const original = WulingVehicleProcess.onNativeCommandAsync.overload(
      "java.lang.String", "java.lang.String");
    original.implementation = function (command: any, payload: any): void {
      dispatchSeenAt = Date.now();
      if (isPatchEnabled()) {
        try {
          const parsed = JSON.parse(String(payload || ""));
          const target = String(parsed.object || "");
          const feature = String(parsed.feature || "");
          const action = String(parsed.action || "");
          const appName = String(parsed.app || parsed.apps || "").trim();
          if (target === "屏幕" && feature === "系统应用" && appName !== ""
              && isOpenAction(action)
              && !ORIGINAL_SCREEN_APPS.includes(appName)
              && !isOriginalHandledName(appName)) {
            let resolved = resolveRequestedApp(appName, scanApps(false));
            if (resolved === null) {
              resolved = resolveRequestedApp(appName, scanApps(true));
            }
            if (resolved === null) {
              log(`screen_app_unresolved app="${appName}"`);
            } else {
              log(`screen_app_launch app="${appName}" package=${resolved.packageName} action="${action}"`);
              if (launchApp(resolved, "screenApp", { command: String(command || ""), payload: String(payload || "") })) {
                return;
              }
            }
          }
        } catch (error) {
          log(`screen_app_error ${error}`);
        }
      }
      return original.call(this, command, payload);
    };
    log("hooked WulingVehicleProcess.onNativeCommandAsync");
  } catch (error) {
    log(`hook_screen_app_failed error=${error}`);
  }
}

function isAppOpenPhrase(text: string): boolean {
  return /^(帮我|请|我要|我想)?(打开|启动|进入|运行)/.test(text) && text.length >= 3;
}

// 兜底：云端 NLU 没命中时（实测「打开云听小电视」连派发都没有），
// 本地按“打开 + 应用名”自行解析并拉起，否则用户侧表现为“完全没反应”。
function hookAppOpenFallback(): void {
  try {
    const Cb = Java.use("com.aispeech.integrate.api.speech.callback.SpeechStateCallback") as any;
    const onContextInput = Cb.onContextInput.overload("java.lang.String");
    onContextInput.implementation = function (context: any): any {
      try {
        const text = String(context || "").trim();
        if (text !== "" && isAppOpenPhrase(text)) {
          pendingPhrase = text;
          pendingAt = Date.now();
          pendingHandled = false;
          log(`open_phrase_pending text="${text}"`);
        }
      } catch (error) {
        log(`open_phrase_error ${error}`);
      }
      return onContextInput.call(this, context);
    };
    log("hooked SpeechStateCallback.onContextInput (app-open fallback)");
  } catch (error) {
    log(`hook_open_phrase_failed error=${error}`);
  }

  setInterval(() => {
    if (pendingPhrase === "" || pendingHandled) {
      return;
    }
    if (!isPatchEnabled()) {
      pendingHandled = true;
      return;
    }
    if (dispatchSeenAt >= pendingAt) {
      pendingHandled = true;
      return;
    }
    if (Date.now() - pendingAt < FALLBACK_DELAY_MS) {
      return;
    }
    pendingHandled = true;
    try {
      const name = stripOpenVerb(pendingPhrase);
      let app = resolveRequestedApp(name, scanApps(false));
      if (app === null) {
        app = resolveRequestedApp(name, scanApps(true));
      }
      if (app === null) {
        log(`fallback_unresolved text="${pendingPhrase}" name="${name}"`);
        return;
      }
      if (isOriginalHandledName(name) || ORIGINAL_SCREEN_APPS.includes(name)) {
        log(`fallback_skipped_original name="${name}"`);
        return;
      }
      log(`fallback_launch text="${pendingPhrase}" name="${name}" package=${app.packageName}`);
      launchApp(app, "fallback");
    } catch (error) {
      log(`fallback_error ${error}`);
    }
  }, 200);
}

Java.perform(() => {
  try {
    log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
    if (isAlreadyInstalled() || installedThisProcess()) {
      markInstalled();
      log(`hooks_already_installed version=${HOOK_VERSION} enabled=${isPatchEnabled()}`);
      return;
    }
    log(`config enabled=${isPatchEnabled()}`);

    // 首次扫描失败不应导致整个插件装不上：scanApps 内部已兜住，钩子照常安装。
    scanApps(true);
    hookVrMediaControl();
    hookScreenAppLaunch();
    hookAppOpenFallback();
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} enabled=${isPatchEnabled()}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

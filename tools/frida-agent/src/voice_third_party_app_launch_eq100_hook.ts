import Java from "frida-java-bridge";

const TAG = "[LINGFANS_VOICE_APP_LAUNCH]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
// 用户叫法（归一化后）与 launcher label 不一致时的兜底映射，值为包名。
// 实测：原车系统上百度地图 label 为“百度地图汽车版”，
// 用户说“百度地图车机版”时 exact/partial 均不命中，落回原厂 openMusic 跳媒体界面。
const NAME_ALIASES: Record<string, string> = {
  "百度地图车机版": "com.baidu.naviauto",
};
const INSTALL_MARK = "__LINGFANS_VOICE_THIRD_PARTY_APP_LAUNCH_HOOK_VERSION__";
const PROP_STATE = "debug.lf.voice_app_eq100_hook_state";
const PROP_PID = "debug.lf.voice_app_eq100_hook_pid";
const PROP_VERSION = "debug.lf.voice_app_eq100_hook_version";
const PROP_ENABLED = "debug.lf.voice_app_eq100_hook_enabled";
const HOOK_INSTALLED = "installed";

type LaunchableApp = {
  label: string;
  normalizedLabel: string;
  packageName: string;
  className: string;
  system: boolean;
};

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    const Log = Java.use("android.util.Log");
    Log.i("LINGFANS_VOICE_APP_LAUNCH", message);
  } catch {
    // Java 不可用或 Log 类未加载时忽略，仍保留 console.log。
  }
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

function safeBool(callback: () => boolean, fallback = false): boolean {
  try {
    return callback();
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
  return globalObject[INSTALL_MARK] === HOOK_VERSION;
}

function markInstalled(): void {
  const globalObject = globalThis as Record<string, unknown>;
  globalObject[INSTALL_MARK] = HOOK_VERSION;
  writeProp(PROP_STATE, HOOK_INSTALLED);
  writeProp(PROP_PID, String(Process.id));
  writeProp(PROP_VERSION, HOOK_VERSION);
  if (readProp(PROP_ENABLED, "") === "") {
    writeProp(PROP_ENABLED, "1");
  }
}

function getContext(): any {
  const BaseApplication = Java.use("com.desay_svautomotive.voice_engine.BaseApplication");
  return BaseApplication.getContext();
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
  apps.forEach((app) => {
    log(`launchable label="${app.label}" package=${app.packageName} class=${app.className} system=${app.system}`);
  });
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
    if (normalized.length >= 2) {
      const labelContainsRequested = apps
        .filter((app) => app.normalizedLabel.includes(normalized))
        .sort((left, right) => left.normalizedLabel.length - right.normalizedLabel.length)[0];
      if (labelContainsRequested !== undefined) {
        log(`resolve_partial requested="${requestedName}" package=${labelContainsRequested.packageName}`);
        return labelContainsRequested;
      }
      const requestedContainsLabel = apps
        .filter((app) => app.normalizedLabel.length >= 2 && normalized.includes(app.normalizedLabel))
        .sort((left, right) => right.normalizedLabel.length - left.normalizedLabel.length)[0];
      if (requestedContainsLabel !== undefined) {
        log(`resolve_partial requested="${requestedName}" package=${requestedContainsLabel.packageName}`);
        return requestedContainsLabel;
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
  if (appLabel === "网易云音乐") {
    return false;
  }
  return handled.includes(appLabel);
}

function launchApp(app: LaunchableApp, reason: string): boolean {
  try {
    const context = getContext();
    const packageManager = context.getPackageManager();
    const Intent = Java.use("android.content.Intent");
    const ComponentName = Java.use("android.content.ComponentName");
    const launchIntent = Intent.$new("android.intent.action.MAIN");
    launchIntent.setComponent(ComponentName.$new(app.packageName, app.className));
    launchIntent.addCategory("android.intent.category.LAUNCHER");
    launchIntent.addFlags(0x10000000 | 0x20000000 | 0x20);
    launchIntent.putExtra("from", "voiceEngine");
    context.startActivity(launchIntent);
    log(`launch_success reason=${reason} label="${app.label}" package=${app.packageName} intent=${describeIntent(launchIntent)}`);
    try {
      const TtsEngineImpl = Java.use("com.desay_svautomotive.voice_engine.impl.TtsEngineImpl");
      TtsEngineImpl.getInstance().playTtsForVoice(`正在打开${app.label}`);
    } catch (error) {
      log(`tts_after_launch_failed error=${error}`);
    }
    try {
      const VoiceEngineImpl = Java.use("com.desay_svautomotive.voice_engine.impl.VoiceEngineImpl");
      VoiceEngineImpl.getInstance().stopSr();
    } catch (error) {
      log(`stop_sr_after_launch_failed error=${error}`);
    }
    try {
      const FrontDisplayManager = Java.use("com.desay_svautomotive.voice_engine.scenehandle.FrontDisplayManager");
      FrontDisplayManager.getInstance().addActionEvent(true, true);
    } catch (error) {
      log(`action_event_after_launch_failed error=${error}`);
    }
    return true;
  } catch (error) {
    log(`launch_failed_exception reason=${reason} label="${app.label}" package=${app.packageName} error=${error}`);
    return false;
  }
}

function hookVrMediaControl(apps: LaunchableApp[]): void {
  try {
    const VrMediaControlManager = Java.use("com.desay_svautomotive.voice_engine.vradapter.VrMediaControlManager");
    const openMusic = VrMediaControlManager.openMusic.overload("java.lang.String");
    openMusic.implementation = function (name: string): void {
      const patchEnabled = isPatchEnabled();
      log(`VrMediaControlManager.openMusic name="${name}" enabled=${patchEnabled}`);
      if (patchEnabled && String(name) !== "" && String(name) !== "QQ音乐") {
        const app = resolveRequestedApp(String(name), apps);
        if (app !== null && launchApp(app, "openMusic")) {
          return;
        }
      }
      return openMusic.call(this, name);
    };
    log("hooked VrMediaControlManager.openMusic");
  } catch (error) {
    log(`hook_vr_media_failed error=${error}`);
  }
}

function hookSettingDispatch(apps: LaunchableApp[]): void {
  const AiSpeechDispatchSetting = Java.use("com.desay_svautomotive.voice_engine.scenehandle.aispeech.AiSpeechDispatchSetting");
  const nluJson = AiSpeechDispatchSetting.nluJson.overload("boolean", "boolean", "boolean", "java.lang.String");
  nluJson.implementation = function (isParam: boolean, isCommand: boolean, isWidget: boolean, payload: string): void {
    const patchEnabled = isPatchEnabled();
    log(`AiSpeechDispatchSetting.nluJson isParam=${isParam} isCommand=${isCommand} isWidget=${isWidget} enabled=${patchEnabled} payload=${payload}`);
    if (patchEnabled) {
      const app = resolveRequestedApp(String(payload), apps);
      if (app !== null && (!isOriginalHandledName(app.label) || app.label === "网易云音乐")) {
        if (launchApp(app, "nluJson")) {
          return;
        }
      }
    }
    return nluJson.call(this, isParam, isCommand, isWidget, payload);
  };

  const localNluJson = AiSpeechDispatchSetting.localNluJson.overload(
    "java.lang.String",
    "com.desay_svautomotive.voice_engine.scenehandle.aispeech.AiSpeechDispatchNavi",
  );
  localNluJson.implementation = function (payload: string, naviDispatch: any): void {
    const patchEnabled = isPatchEnabled();
    log(`AiSpeechDispatchSetting.localNluJson enabled=${patchEnabled} payload=${payload}`);
    if (patchEnabled) {
      const app = resolveRequestedApp(String(payload), apps);
      if (app !== null && (!isOriginalHandledName(app.label) || app.label === "网易云音乐")) {
        if (launchApp(app, "localNluJson")) {
          return;
        }
      }
    }
    return localNluJson.call(this, payload, naviDispatch);
  };
  log("hooked AiSpeechDispatchSetting.nluJson/localNluJson");
}

/**
 * 判断一条 NLU 结果是否属于「打开某个应用」的意图。
 * 原厂对名单外应用没有分支（表现为「语音回好的但不启动」），
 * 这里识别后由插件接管启动。
 */
function isOpenAppIntent(intentName: string, input: string, apps: LaunchableApp[]): boolean {
  const text = `${intentName} ${input}`;
  if (!/(打开|启动|进入|运行)/.test(text)) return false;
  // 排除车控/导航/媒体等原厂已能处理的意图，避免误接管。
  const originalDomain = /车控|导航|地图|空调|车窗|车门|天窗|座椅|车灯|音量|收音机|蓝牙|电话|设置|壁纸|主题|天气|媒体|音乐|播放/;
  if (originalDomain.test(intentName)) return false;
  const requested = stripOpenVerb(input.trim());
  if (!requested || isOriginalHandledName(requested)) return false;
  if (!originalDomain.test(input)) return true;
  // 原话涉及系统功能时，不能用包含关系猜应用；允许明确点名的第三方应用。
  const name = normalizeName(requested);
  if (/^(车辆|系统|车载|本地|在线)?(车控|导航|地图|空调|车窗|车门|天窗|座椅|车灯|音量|收音机|蓝牙|电话|设置|壁纸|主题|天气|媒体|音乐|播放)(界面|功能|设置|模式)?$/.test(name)) return false;
  return apps.some((app) => !isOriginalHandledName(app.label)
    && (app.normalizedLabel === name || app.packageName === requested
      || app.packageName === NAME_ALIASES[name]));
}

/**
 * 原厂所有应用启动最终都会走 SceneDispatch.openApp(Intent)（public static），
 * 这里只做观测：记录每次应用启动的组件与来源，用于定位「语音说打开 XX 但没启动」
 * 是卡在意图匹配还是启动环节。
 */
function hookSceneDispatchOpenApp(): void {
  try {
    const SceneDispatch = Java.use("com.desay_svautomotive.voice_engine.scenehandle.SceneDispatch");
    const openApp = SceneDispatch.openApp.overload("android.content.Intent");
    openApp.implementation = function (intent: any): void {
      try {
        const component = intent === null ? null : intent.getComponent();
        const pkg = component === null ? "" : String(component.getPackageName());
        const cls = component === null ? "" : String(component.getClassName());
        const from = safeString(() => String(intent.getStringExtra("from")));
        log(`scene_open_app package=${pkg} class=${cls} from=${from}`
          + ` action=${safeString(() => String(intent.getAction()))}`);
      } catch (error) {
        log(`scene_open_app_inspect_failed error=${error}`);
      }
      return openApp.call(this, intent);
    };
    log("hooked SceneDispatch.openApp");
  } catch (error) {
    log(`hook_scene_open_app_failed error=${error}`);
  }
}

/**
 * 意图分发总入口：SceneDispatch$10.run() 持有原始 NLU JSON（val$sJson）。
 * 在这里读出「技能名 / 意图名 / 用户原话」，用于确认「打开哔哩哔哩」实际走了
 * 哪个意图；同时当意图属于「打开应用」类而原厂无对应分支时，直接接管启动。
 */
function hookDispatchEntry(apps: LaunchableApp[]): void {
  try {
    const DispatchRunnable = Java.use(
      "com.desay_svautomotive.voice_engine.scenehandle.SceneDispatch$10");
    const run = DispatchRunnable.run.overload();
    run.implementation = function (): void {
      try {
        const rawJson = String(this.val$sJson.value);
        if (rawJson.length > 0) {
          const JSONObject = Java.use("org.json.JSONObject");
          const root = JSONObject.$new(rawJson);
          const dm = root.optJSONObject("dm");
          const intentName = dm === null ? "" : String(dm.optString("intentName", ""));
          const input = dm === null ? "" : String(dm.optString("input", ""));
          const skill = String(root.optString("skill", ""));
          if (intentName.length > 0 || input.length > 0) {
            log(`dispatch_intent skill="${skill}" intent="${intentName}" input="${input}"`);
            if (isPatchEnabled() && isOpenAppIntent(intentName, input, apps)) {
              const requested = stripOpenVerb(input);
              const app = resolveRequestedApp(requested, apps);
              if (app !== null && !isOriginalHandledName(app.label)) {
                log(`dispatch_takeover intent="${intentName}" input="${input}"`
                  + ` -> ${app.packageName}/${app.className}`);
                if (launchApp(app, "dispatch_takeover")) {
                  return; // 已接管，跳过原厂分发（原厂对该意图无处理）
                }
              } else if (app === null) {
                log(`dispatch_takeover_miss input="${input}"`);
              }
            }
          }
        }
      } catch (error) {
        log(`dispatch_intent_inspect_failed error=${error}`);
      }
      return run.call(this);
    };
    log("hooked SceneDispatch$10.run");
  } catch (error) {
    log(`hook_dispatch_entry_failed error=${error}`);
  }
}

Java.perform(() => {
  try {
    log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
    if (isAlreadyInstalled()) {
      markInstalled();
      log(`hooks_already_installed version=${HOOK_VERSION} enabled=${isPatchEnabled()}`);
      return;
    }
    log(`config enabled=${isPatchEnabled()}`);

    const apps = buildLaunchableApps();
    hookVrMediaControl(apps);
    hookSettingDispatch(apps);
    hookSceneDispatchOpenApp();
    hookDispatchEntry(apps);
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} enabled=${isPatchEnabled()}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

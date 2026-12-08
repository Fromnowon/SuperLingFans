import Java from "frida-java-bridge";

/**
 * 华勤车机（Android 13，SGMWVoiceEngine_511S）小菱控制三方应用。
 *
 * 引擎把“打开某某”收敛到 SystemProcess.onPersonalCenterCommand（native 命令
 * com.media.apps.ctrl，{apps, ctrl}）和 SystemProcess.onAppCommand
 * （system.application.operation，{object, operation}）。原厂只认一份固定应用名单，
 * 名单外的名字一律落到“个人中心”。这里在名字被替换之前拦下来，用自建应用库匹配并
 * 直接拉起，匹配不到就原样交回原厂逻辑。
 */
const TAG = "[LINGFANS_VOICE_APP_LAUNCH_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__LINGFANS_VOICE_THIRD_PARTY_APP_LAUNCH_HUAQIN_HOOK_VERSION__";
const PROP_STATE = "debug.lf.voice_app_huaqin_hook_state";
const PROP_PID = "debug.lf.voice_app_huaqin_hook_pid";
const PROP_VERSION = "debug.lf.voice_app_huaqin_hook_version";
const PROP_ENABLED = "debug.lf.voice_app_huaqin_hook_enabled";
const HOOK_INSTALLED = "installed";
// 用户叫法与 launcher label 不一致时的兜底映射，值为包名。
const NAME_ALIASES: Record<string, string> = {
  "百度地图车机版": "com.baidu.naviauto",
};
// 原厂 onPersonalCenterCommand 已经支持的名字，命中时交回原逻辑，避免改坏既有指令。
const ORIGINAL_APP_NAMES: string[] = [
  "爱奇艺",
  "本地视频",
  "电话",
  "辅助泊车",
  "个人中心",
  "酷我音乐",
  "蓝牙电话",
  "能量中心",
  "天气",
  "喜马拉雅",
  "系统设置",
  "消息盒子",
  "行车记录仪",
  "音乐",
  "应用商店",
  "应用中心",
  "智能行车",
  "主题商店",
  "QQ音乐",
  "USB音乐",
  "wifi设置",
  "空调界面",
  "手机投屏",
  "全民K歌",
];
// 原厂 onAppCommand 已经支持的对象，命中时交回原逻辑。
const ORIGINAL_APP_COMMAND_OBJECTS: string[] = [
  "车辆设置",
  "系统设置",
  "辅助泊车",
  "驾驶辅助设置",
];

type LaunchableApp = {
  label: string;
  normalizedLabel: string;
  packageName: string;
  className: string;
  system: boolean;
};

type AppCommand = {
  name: string;
  action: string;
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
  apps.forEach((app) => {
    log(`launchable label="${app.label}" package=${app.packageName} class=${app.className} system=${app.system}`);
  });
  return apps;
}

function resolveRequestedApp(requestedName: string, apps: LaunchableApp[]): LaunchableApp | null {
  const byPackage = apps.find((app) => app.packageName === requestedName);
  if (byPackage !== undefined) {
    log(`resolve_package requested="${requestedName}" package=${byPackage.packageName}`);
    return byPackage;
  }
  const candidates = [requestedName, stripOpenVerb(requestedName)]
    .filter((name) => name.length > 0);
  for (const candidate of candidates) {
    const normalized = normalizeName(candidate);
    if (normalized.length === 0) {
      continue;
    }
    const aliasPackage = NAME_ALIASES[normalized];
    if (aliasPackage !== undefined) {
      const byAlias = apps.find((app) => app.packageName === aliasPackage);
      if (byAlias !== undefined) {
        log(`resolve_alias requested="${candidate}" package=${byAlias.packageName}`);
        return byAlias;
      }
    }
    const exact = apps.find((app) => app.normalizedLabel === normalized);
    if (exact !== undefined) {
      log(`resolve_exact requested="${candidate}" package=${exact.packageName}`);
      return exact;
    }
    if (normalized.length >= 2) {
      const labelContainsRequested = apps
        .filter((app) => app.normalizedLabel.includes(normalized))
        .sort((left, right) => left.normalizedLabel.length - right.normalizedLabel.length)[0];
      if (labelContainsRequested !== undefined) {
        log(`resolve_partial requested="${candidate}" package=${labelContainsRequested.packageName}`);
        return labelContainsRequested;
      }
      const requestedContainsLabel = apps
        .filter((app) => app.normalizedLabel.length >= 2 && normalized.includes(app.normalizedLabel))
        .sort((left, right) => right.normalizedLabel.length - left.normalizedLabel.length)[0];
      if (requestedContainsLabel !== undefined) {
        log(`resolve_partial requested="${candidate}" package=${requestedContainsLabel.packageName}`);
        return requestedContainsLabel;
      }
    }
  }
  log(`resolve_miss name="${requestedName}"`);
  return null;
}

function isOpenAction(action: string): boolean {
  const value = String(action || "");
  return value.indexOf("开") >= 0 || value.indexOf("调节") >= 0;
}

function isOriginalAppName(name: string): boolean {
  return ORIGINAL_APP_NAMES.includes(String(name || "").trim());
}

function parseAppCommand(payload: string): AppCommand | null {
  try {
    const root = JSON.parse(String(payload || ""));
    if (root === null || typeof root !== "object") {
      return null;
    }
    const name = safeString(() => root.apps, "").trim();
    const action = safeString(() => root.ctrl, "").trim();
    return name.length === 0 ? null : { name, action };
  } catch (_error) {
    return null;
  }
}

function parseSettingCommand(payload: string): AppCommand | null {
  try {
    const root = JSON.parse(String(payload || ""));
    if (root === null || typeof root !== "object") {
      return null;
    }
    const name = safeString(() => root.object, "").trim();
    const action = safeString(() => root.operation, "").trim();
    return name.length === 0 ? null : { name, action };
  } catch (_error) {
    return null;
  }
}

function launchApp(app: LaunchableApp, reason: string): boolean {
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
    log(`launch_success reason=${reason} label="${app.label}" package=${app.packageName} intent=${describeIntent(launchIntent)}`);
    try {
      const TTSUtils = Java.use("com.aispeech.lyra.adapter.utils.TTSUtils") as any;
      TTSUtils.speak.overload("java.lang.String").call(TTSUtils, `正在打开${app.label}`);
    } catch (error) {
      log(`tts_after_launch_failed error=${error}`);
    }
    return true;
  } catch (error) {
    log(`launch_failed_exception reason=${reason} label="${app.label}" package=${app.packageName} error=${error}`);
    return false;
  }
}

function tryLaunch(name: string, action: string, apps: LaunchableApp[], reason: string): boolean {
  if (!isPatchEnabled() || !isOpenAction(action)) {
    return false;
  }
  const app = resolveRequestedApp(name, apps);
  return app !== null && launchApp(app, reason);
}

function hookPersonalCenterCommand(apps: LaunchableApp[]): void {
  try {
    const SystemProcess = Java.use("com.aispeech.lyra.adapter.speech.SystemProcess") as any;
    const original = SystemProcess.onPersonalCenterCommand.overload(
      "java.lang.String", "java.lang.String");
    original.implementation = function (url: string, data: string): string {
      const command = parseAppCommand(String(data));
      log(`hit onPersonalCenterCommand name="${command === null ? "" : command.name}" action="${command === null ? "" : command.action}" enabled=${isPatchEnabled()}`);
      if (command !== null && !isOriginalAppName(command.name)
          && tryLaunch(command.name, command.action, apps, "personalCenter")) {
        return "";
      }
      return original.call(this, url, data);
    };
    log("hooked SystemProcess.onPersonalCenterCommand");
  } catch (error) {
    log(`hook_personal_center_failed error=${error}`);
  }
}

function hookAppCommand(apps: LaunchableApp[]): void {
  try {
    const SystemProcess = Java.use("com.aispeech.lyra.adapter.speech.SystemProcess") as any;
    const original = SystemProcess.onAppCommand.overload(
      "java.lang.String", "java.lang.String");
    original.implementation = function (url: string, data: string): string {
      const command = parseSettingCommand(String(data));
      log(`hit onAppCommand name="${command === null ? "" : command.name}" action="${command === null ? "" : command.action}" enabled=${isPatchEnabled()}`);
      if (command !== null && !ORIGINAL_APP_COMMAND_OBJECTS.includes(command.name)
          && tryLaunch(command.name, command.action, apps, "appCommand")) {
        return "";
      }
      return original.call(this, url, data);
    };
    log("hooked SystemProcess.onAppCommand");
  } catch (error) {
    log(`hook_app_command_failed error=${error}`);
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
    hookPersonalCenterCommand(apps);
    hookAppCommand(apps);
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} enabled=${isPatchEnabled()}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

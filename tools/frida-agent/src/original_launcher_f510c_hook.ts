import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ORIGINAL_LAUNCHER_F510C]";
const LOG_TAG = "LINGFANS_ORIGINAL_LAUNCHER_F510C";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f510c_third_app_force";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_ORIGINAL_LAUNCHER_F510C__";
const PROP_STATE = "debug.lf.original_launcher_hook_state";
const PROP_PID = "debug.lf.original_launcher_hook_pid";
const PROP_VERSION = "debug.lf.original_launcher_hook_version";
const PROP_MODE = "debug.lf.original_launcher_hook_mode";
const STATE_INSTALLED = "installed";
const SELF_PACKAGE = "com.sgmw.lingos.eq100.launcher";
const LAUNCHER_APP_CLASS = "com.sgmw.lingos.eq100.launcher.LauncherApp";
const DATABASE_CLASS = "com.sgmw.lingos.eq100.launcher.newlauncher.db.database.LauncherDataBase";
const COMPONENT_BEAN_CLASS = "com.sgmw.lingos.eq100.launcher.newlauncher.db.ComponentBean";
const SCANNER_CLASS = "com.sgmw.lingos.uiplatfrom.util.ApplicationScanner";
const APP_INFO_CLASS = "com.sgmw.lingos.uiplatfrom.beans.AppInfo";
const LIVE_DATA_BUS_CLASS = "com.sgmw.lingos.eq100.launcher.newlauncher.bus.LiveDataBusManage";
const THREAD_UTIL_CLASS = "cn.hutool.core.thread.ThreadUtil";
const APP_ITEM_TYPE = 1;
const APP_LOCATION_TYPE = 2;
const DEFAULT_LOCATION_NUM = 100;
const TARGET_PREFIXES = [
  "com.sgmw.",
  "com.android.",
  "android.",
  "com.pateo.",
  "com.qg.",
  "com.aispeech.",
  "com.carota.",
  "tianshuang.",
  "com.desaysv.",
];

let systemProperties: any = null;
let appContext: any = null;
let componentBeanClass: any = null;
let appInfoClass: any = null;
let componentNameClass: any = null;
let componentDao: any = null;
let scannerClass: any = null;
let liveDataBusClass: any = null;
let threadUtilClass: any = null;
let packageManager: any = null;
let applicationInfoClass: any = null;
let supplementing = false;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i(LOG_TAG, message);
  } catch (_error) {
    // stdout fallback.
  }
}

function safeString(value: unknown): string {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch {
    return "";
  }
}

function isAlreadyInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return safeString(systemProperties.get(PROP_STATE, "")) === STATE_INSTALLED
      && safeString(systemProperties.get(PROP_PID, "")) === String(Process.id)
      && safeString(systemProperties.get(PROP_VERSION, "")) === HOOK_VERSION;
  } catch (error) {
    log(`hook_mark_read_failed error=${safeString(error)}`);
    return false;
  }
}

function markInstalled(): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  systemProperties.set(PROP_STATE, STATE_INSTALLED);
  systemProperties.set(PROP_PID, String(Process.id));
  systemProperties.set(PROP_VERSION, HOOK_VERSION);
  systemProperties.set(PROP_MODE, HOOK_MODE);
}

function context(): any {
  if (appContext === null) {
    appContext = Java.use(LAUNCHER_APP_CLASS).getAppContext();
  }
  return appContext;
}

function componentDaoInstance(): any {
  if (componentDao === null) {
    componentDao = Java.use(DATABASE_CLASS).getInstance().componentDao();
  }
  return componentDao;
}

function readPublicField(target: any, fieldName: string): any {
  const field = target.getClass().getField(fieldName);
  return field.get(target);
}

function writePublicField(target: any, fieldName: string, value: unknown): void {
  const field = target.getClass().getField(fieldName);
  const fieldType = safeString(field.getType().getName());
  let boxed: unknown = value;
  if (fieldType === "int") {
    boxed = Java.use("java.lang.Integer").$new(Number(value));
  } else if (fieldType === "long") {
    boxed = Java.use("java.lang.Long").$new(Number(value));
  } else if (fieldType === "java.lang.String") {
    boxed = Java.use("java.lang.String").$new(safeString(value));
  }
  field.set(target, boxed);
}

function applicationFlags(packageName: string): number {
  try {
    const applicationInfo = packageManager.getApplicationInfo(packageName, 0);
    return Number(readPublicField(applicationInfo, "flags"));
  } catch (_error) {
    return 0;
  }
}

function isSystemApp(packageName: string): boolean {
  const flags = applicationFlags(packageName);
  const systemFlags = Number(applicationInfoClass.FLAG_SYSTEM.value)
    | Number(applicationInfoClass.FLAG_UPDATED_SYSTEM_APP.value);
  return (flags & systemFlags) !== 0;
}

function isLikelyThirdParty(packageName: string): boolean {
  if (packageName === SELF_PACKAGE) return false;
  return TARGET_PREFIXES.every((prefix) => !packageName.startsWith(prefix));
}

function listSize(list: any): number {
  try {
    return list ? Number(list.size()) : 0;
  } catch (_error) {
    return 0;
  }
}

function componentKey(packageName: string, className: string): string {
  return `${packageName}/${className}`;
}

function existingAppKeys(): Set<string> {
  const keys = new Set<string>();
  const rows = componentDaoInstance().loadComponentsByItemType(APP_ITEM_TYPE);
  const size = listSize(rows);
  for (let index = 0; index < size; index += 1) {
    try {
      const bean = rows.get(index);
      const packageName = safeString(readPublicField(bean, "packageName"));
      const className = safeString(readPublicField(bean, "className"));
      if (packageName.length > 0 && className.length > 0) {
        keys.add(componentKey(packageName, className));
      }
    } catch (_error) {
      // 忽略损坏行。
    }
  }
  return keys;
}

function maxLocationNumber(): number {
  let max = DEFAULT_LOCATION_NUM;
  const rows = componentDaoInstance().loadComponentsByItemType(APP_ITEM_TYPE);
  const size = listSize(rows);
  for (let index = 0; index < size; index += 1) {
    try {
      const value = Number(readPublicField(rows.get(index), "locationNum"));
      if (Number.isFinite(value) && value > max) max = value;
    } catch (_error) {
      // 忽略损坏行。
    }
  }
  return max;
}

function buildMissingComponents(installed: any, existing: Set<string>):
  { beans: any[]; keys: string[] } {
  const missing: any[] = [];
  const missingKeys: string[] = [];
  const keys = installed.keySet();
  const iterator = keys.iterator();
  let locationNum = maxLocationNumber();
  let index = 0;
  while (iterator.hasNext()) {
    try {
      const componentName = iterator.next();
      index += 1;
      const typedComponent = Java.cast(componentName, componentNameClass);
      const packageName = safeString(typedComponent.getPackageName());
      const className = safeString(typedComponent.getClassName());
      if (packageName.length === 0 || className.length === 0) continue;
      if (!isLikelyThirdParty(packageName) || isSystemApp(packageName)) continue;
      if (existing.has(componentKey(packageName, className))) continue;
      const appInfo = installed.get(typedComponent);
      if (appInfo === null) continue;
      const typedAppInfo = Java.cast(appInfo, appInfoClass);
      const appName = safeString(typedAppInfo.getAppName());
      const bean = componentBeanClass.$new();
      writePublicField(bean, "itemType", APP_ITEM_TYPE);
      writePublicField(bean, "title", appName);
      writePublicField(bean, "packageName", packageName);
      writePublicField(bean, "className", className);
      writePublicField(bean, "locationType", APP_LOCATION_TYPE);
      locationNum += 1;
      writePublicField(bean, "locationNum", locationNum);
      writePublicField(bean, "defTypeNum", locationNum);
      writePublicField(bean, "defNum", locationNum);
      missing.push(bean);
      missingKeys.push(`${packageName}:${className}`);
      existing.add(componentKey(packageName, className));
      log(`missing_app_built index=${index} package=${packageName} class=${className} name=${appName}`);
    } catch (error) {
      const stack = safeString((error as Error).stack);
      log(`missing_app_build_failed index=${index} error=${safeString(error)} stack=${stack.split("\n").slice(0, 4).join(" | ")}`);
    }
  }
  return { beans: missing, keys: missingKeys };
}

function scanInstalledApps(): any {
  return scannerClass.applicationScanner(context());
}

function postRefresh(packageName: string): void {
  try {
    liveDataBusClass.getAppInstallBus().postValue(packageName);
  } catch (error) {
    log(`refresh_bus_post_failed error=${safeString(error)}`);
  }
}

function supplementMissingApps(reason: string): void {
  if (supplementing) return;
  supplementing = true;
  const runnable = Java.registerClass({
    name: `com.lingfans.frida.OriginalLauncherF510cSupplement_${Process.id}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        try {
          const installed = scanInstalledApps();
          if (installed === null || listSize(installed.entrySet()) === 0) {
            log(`third_app_supplement_skipped reason=${reason} installed_empty`);
            return;
          }
          const existing = existingAppKeys();
          const built = buildMissingComponents(installed, existing);
          if (built.beans.length > 0) {
            const ArrayList = Java.use("java.util.ArrayList");
            const list = ArrayList.$new();
            for (const bean of built.beans) {
              list.add(bean);
            }
            componentDaoInstance().insertComponents(list);
            log(`third_app_supplemented reason=${reason} added=${built.beans.length} names=${built.keys.join("|")}`);
          } else {
            log(`third_app_supplement_ready reason=${reason} added=0`);
          }
          postRefresh(built.beans.length > 0 ? "com.lingfans.supplement" : "com.lingfans.noop");
        } catch (error) {
          log(`third_app_supplement_failed reason=${reason} error=${safeString(error)}`);
        } finally {
          supplementing = false;
        }
      },
    },
  });
  threadUtilClass.execute(runnable.$new());
}

Java.perform(() => {
  const BuildVersion = Java.use("android.os.Build$VERSION");
  systemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id}`);
  if (isAlreadyInstalled()) {
    log("hooks_already_installed");
    return;
  }
  componentBeanClass = Java.use(COMPONENT_BEAN_CLASS);
  appInfoClass = Java.use(APP_INFO_CLASS);
  componentNameClass = Java.use("android.content.ComponentName");
  scannerClass = Java.use(SCANNER_CLASS);
  liveDataBusClass = Java.use(LIVE_DATA_BUS_CLASS);
  threadUtilClass = Java.use(THREAD_UTIL_CLASS);
  packageManager = context().getPackageManager();
  applicationInfoClass = Java.use("android.content.pm.ApplicationInfo");
  supplementMissingApps("install");
  markInstalled();
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
});

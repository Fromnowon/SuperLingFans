import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ORIGINAL_LAUNCHER_BINGO]";
const LOG_TAG = "LINGFANS_ORIGINAL_LAUNCHER_BINGO";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "bingo_third_app_list";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_ORIGINAL_LAUNCHER_BINGO__";
const PROP_STATE = "debug.lf.original_launcher_hook_state";
const PROP_PID = "debug.lf.original_launcher_hook_pid";
const PROP_VERSION = "debug.lf.original_launcher_hook_version";
const PROP_MODE = "debug.lf.original_launcher_hook_mode";
const STATE_INSTALLED = "installed";
const CLASS_ALL_APP_HELPER = "com.pateo.sgmw.ui.launcher.allapp.AllAppHelper";
const CLASS_ALL_APP_FRAGMENT = "com.pateo.sgmw.ui.launcher.allapp.AllAppFragment";
const ORIGINAL_LAUNCHER_PACKAGE = "com.sgmw.lingos.launcher";
const LINGFANS_LAUNCHER_PACKAGES = new Set([
  "com.zzh.launcher50s.alpha",
]);
const SYSTEM_PACKAGE_PREFIXES = [
  "com.sgmw.",
  "com.android.",
  "android.",
  "com.pateo.",
  "com.qg.",
  "com.aispeech.",
  "com.carota.",
  "tianshuang.",
];

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i(LOG_TAG, message);
  } catch (_error) {
    // stdout fallback.
  }
}

function isAlreadyInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === STATE_INSTALLED
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  SystemProperties.set(PROP_STATE, STATE_INSTALLED);
  SystemProperties.set(PROP_PID, String(Process.id));
  SystemProperties.set(PROP_VERSION, HOOK_VERSION);
  SystemProperties.set(PROP_MODE, HOOK_MODE);
}

function listSize(list: any): number {
  return list ? Number(list.size()) : 0;
}

function getApplicationContext(): any {
  const KissAppGlobal = Java.use("com.pateo.toolkit.KissAppGlobal");
  return KissAppGlobal.getApplication() || Java.use("android.app.ActivityThread").currentApplication();
}

function readPackageName(appInfo: any, AppInfo: any): string {
  const typedAppInfo = appInfo ? Java.cast(appInfo, AppInfo) : null;
  const value = typedAppInfo ? typedAppInfo.getPackageName() : null;
  return value ? String(value) : "";
}

function isUserLaunchableThirdApp(pm: any, packageName: string): boolean {
  if (packageName.length === 0 || packageName === ORIGINAL_LAUNCHER_PACKAGE) {
    return false;
  }
  if (SYSTEM_PACKAGE_PREFIXES.some((prefix) => packageName.startsWith(prefix))) {
    return false;
  }
  try {
    const ApplicationInfo = Java.use("android.content.pm.ApplicationInfo");
    const applicationInfo = pm.getApplicationInfo(packageName, 0);
    const flags = Number(applicationInfo.flags.value);
    const systemFlags = Number(ApplicationInfo.FLAG_SYSTEM.value)
      | Number(ApplicationInfo.FLAG_UPDATED_SYSTEM_APP.value);
    const hasLaunchIntent = !!pm.getLaunchIntentForPackage(packageName);
    return hasLaunchIntent
      && (LINGFANS_LAUNCHER_PACKAGES.has(packageName) || (flags & systemFlags) === 0);
  } catch (error) {
    log(`third_app_filter_failed package=${packageName} error=${error}`);
    return false;
  }
}

function loadAppIcon(resolveInfo: any, pm: any, packageName: string): any | null {
  try {
    return resolveInfo.loadIcon(pm) || pm.getApplicationIcon(packageName);
  } catch (error) {
    log(`third_app_icon_load_failed package=${packageName} error=${error}`);
    return null;
  }
}

function appendThirdPartyApps(result: any, stage: string): number {
  const existingPackages = new Set<string>();
  const AppInfo = Java.use("com.pateo.repository.bean.launcher.AppInfo");
  for (let index = 0; index < listSize(result); index++) {
    const packageName = readPackageName(result.get(index), AppInfo);
    if (packageName.length > 0) {
      existingPackages.add(packageName);
    }
  }

  const context = getApplicationContext();
  const pm = context.getPackageManager();
  const Intent = Java.use("android.content.Intent");
  const ResolveInfo = Java.use("android.content.pm.ResolveInfo");
  const intent = Intent.$new("android.intent.action.MAIN");
  intent.addCategory("android.intent.category.LAUNCHER");
  const resolveInfos = pm.queryIntentActivities(intent, 0);
  let added = 0;
  for (let index = 0; index < listSize(resolveInfos); index++) {
    const resolveInfo = Java.cast(resolveInfos.get(index), ResolveInfo);
    const activityInfo = resolveInfo.activityInfo.value;
    const packageName = activityInfo && activityInfo.packageName.value
      ? String(activityInfo.packageName.value) : "";
    if (existingPackages.has(packageName) || !isUserLaunchableThirdApp(pm, packageName)) {
      continue;
    }
    const className = activityInfo.name.value ? String(activityInfo.name.value) : "";
    const appInfo = AppInfo.$new();
    appInfo.setAppName(String(resolveInfo.loadLabel(pm)));
    appInfo.setPackageName(packageName);
    appInfo.setClassName(className);
    const icon = loadAppIcon(resolveInfo, pm, packageName);
    if (icon) {
      appInfo.setIcon(icon);
    }
    result.add(appInfo);
    existingPackages.add(packageName);
    added++;
    log(`third_app_added package=${packageName} name=${String(appInfo.getAppName())} stage=${stage}`);
  }
  log(`third_app_list_ready stage=${stage} added=${added} total=${listSize(result)}`);
  return added;
}

function supplementCurrentAllAppCache(): { added: number; total: number } {
  const AllAppHelper = Java.use(CLASS_ALL_APP_HELPER);
  const cacheField = AllAppHelper.class.getDeclaredField("sCanShowAppInfoList");
  cacheField.setAccessible(true);
  const List = Java.use("java.util.List");
  const cacheList = Java.cast(cacheField.get(null), List);
  if (listSize(cacheList) === 0) {
    AllAppHelper.getCanShowAppInfos();
  }
  const added = appendThirdPartyApps(cacheList, "install");
  const total = listSize(cacheList);
  log(`all_app_cache_supplemented added=${added} total=${total}`);
  return { added, total };
}

function findCurrentLauncherActivity(): any | null {
  const ActivityThread = Java.use("android.app.ActivityThread");
  const Launcher = Java.use("com.sgmw.lingos.launcher.Launcher");
  const Map = Java.use("java.util.Map");
  const activityThread = ActivityThread.currentActivityThread();
  const activitiesField = ActivityThread.class.getDeclaredField("mActivities");
  activitiesField.setAccessible(true);
  const activities = Java.cast(activitiesField.get(activityThread), Map);
  const records = activities.values().toArray();
  for (let index = 0; index < records.length; index++) {
    const record = records[index];
    const activityField = record.getClass().getDeclaredField("activity");
    activityField.setAccessible(true);
    const activity = activityField.get(record);
    if (activity && String(activity.getClass().getName()) === "com.sgmw.lingos.launcher.Launcher") {
      return Java.cast(activity, Launcher);
    }
  }
  return null;
}

function refreshCurrentAllAppPage(): void {
  Java.scheduleOnMainThread(() => {
    try {
      const launcher = findCurrentLauncherActivity();
      if (!launcher) {
        log("current_page_refresh_skipped reason=launcher_activity_missing");
        return;
      }
      const Launcher = Java.use("com.sgmw.lingos.launcher.Launcher");
      const LauncherFragment = Java.use("com.pateo.sgmw.ui.LauncherFragment");
      const AllAppFragment = Java.use(CLASS_ALL_APP_FRAGMENT);
      const AllAppAdapter = Java.use("com.pateo.sgmw.ui.launcher.allapp.AllAppAdapter");
      const AppInfo = Java.use("com.pateo.repository.bean.launcher.AppInfo");
      const AppInfoExKt = Java.use("com.pateo.sgmw.ui.bean.AppInfoExKt");
      const JavaBoolean = Java.use("java.lang.Boolean");
      const ArrayList = Java.use("java.util.ArrayList");
      const List = Java.use("java.util.List");

      const launcherFragmentField = Launcher.class.getDeclaredField("fragment");
      launcherFragmentField.setAccessible(true);
      const launcherFragment = Java.cast(launcherFragmentField.get(launcher), LauncherFragment);
      const fragmentListField = LauncherFragment.class.getDeclaredField("fragmentList");
      fragmentListField.setAccessible(true);
      const fragmentList = Java.cast(fragmentListField.get(launcherFragment), List);

      let allAppFragment: any | null = null;
      for (let index = 0; index < listSize(fragmentList); index++) {
        const fragment = fragmentList.get(index);
        if (fragment && String(fragment.getClass().getName()) === CLASS_ALL_APP_FRAGMENT) {
          allAppFragment = Java.cast(fragment, AllAppFragment);
          break;
        }
      }
      if (!allAppFragment) {
        log("current_page_refresh_skipped reason=all_app_fragment_missing");
        return;
      }

      const adapterField = AllAppFragment.class.getDeclaredField("allAppAdapter");
      adapterField.setAccessible(true);
      const adapterValue = adapterField.get(allAppFragment);
      if (!adapterValue) {
        log("current_page_refresh_skipped reason=all_app_adapter_missing");
        return;
      }
      const adapter = Java.cast(adapterValue, AllAppAdapter);
      const viewModel = allAppFragment.getViewModel();
      const frequenters = viewModel.getFrequenterAppNameList();
      const cache = Java.cast(Java.use(CLASS_ALL_APP_HELPER).getCanShowAppInfos(), List);
      const displayList = ArrayList.$new();
      for (let index = 0; index < listSize(cache); index++) {
        const appInfo = Java.cast(cache.get(index), AppInfo);
        displayList.add(AppInfoExKt.toEx(appInfo, frequenters.contains(appInfo.getAppName())));
      }
      const showOptionsValue = viewModel.getShowOptions().getValue();
      const showOptions = showOptionsValue
        ? Boolean(Java.cast(showOptionsValue, JavaBoolean).booleanValue()) : false;
      adapter.update(displayList, showOptions);
      log(`current_page_refreshed total=${listSize(displayList)}`);
    } catch (error) {
      log(`current_page_refresh_failed error=${error}`);
    }
  });
}

Java.perform(() => {
  const BuildVersion = Java.use("android.os.Build$VERSION");
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id}`);
  if (isAlreadyInstalled(SystemProperties)) {
    log("hooks_already_installed");
    return;
  }
  const result = supplementCurrentAllAppCache();
  refreshCurrentAllAppPage();
  markInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} added=${result.added} total=${result.total}`);
});

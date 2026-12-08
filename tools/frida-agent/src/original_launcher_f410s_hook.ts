import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ORIGINAL_LAUNCHER_F410S]";
const LOG_TAG = "LINGFANS_ORIGINAL_LAUNCHER_F410S";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f410s_third_app_force";
const HOOK_PROFILE = "F410S";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_ORIGINAL_LAUNCHER_F410S__";
const PROP_STATE = "debug.lf.original_launcher_hook_state";
const PROP_PID = "debug.lf.original_launcher_hook_pid";
const PROP_VERSION = "debug.lf.original_launcher_hook_version";
const PROP_MODE = "debug.lf.original_launcher_hook_mode";
const PROP_PROFILE = "debug.lf.original_launcher_hook_profile";
const STATE_INSTALLED = "installed";
const ICON_DRAW_SCALE = 0.72;
const BAOJUN_PREF_NAME = "card_baojun_config";
const KEY_FIRST_LEFT = "app_list_is_first_bj";
const KEY_FIRST_RIGHT = "app_list_is_first_right_bj";
const KEY_ALL = "app_list_all_bj";
const KEY_LEFT = "app_list_left_bj";
const KEY_RIGHT = "app_list_right_bj";
const TARGET_PREFIXES = [
  "com.sgmw.",
  "com.android.",
  "android.",
  "com.pateo.",
  "com.qg.",
  "com.aispeech.",
  "com.carota.",
  "tianshuang.",
];

const thirdPackageByView = new Map<string, string>();
const thirdPackageByIconView = new Map<string, string>();
const bitmapByPackage = new Map<string, any>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i(LOG_TAG, message);
  } catch (_error) {
    // stdout fallback.
  }
}

function isAlreadyInstalled(systemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(systemProperties.get(PROP_STATE, "")) === STATE_INSTALLED
      && String(systemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(systemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(systemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markInstalled(systemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  systemProperties.set(PROP_STATE, STATE_INSTALLED);
  systemProperties.set(PROP_PID, String(Process.id));
  systemProperties.set(PROP_VERSION, HOOK_VERSION);
  systemProperties.set(PROP_MODE, HOOK_MODE);
  systemProperties.set(PROP_PROFILE, HOOK_PROFILE);
}

function viewKey(view: any): string {
  try {
    return String(view.hashCode());
  } catch (_error) {
    return String(view);
  }
}

function readPackageName(info: any, stage: string): string {
  try {
    const AppInfo = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfo");
    return String(Java.cast(info, AppInfo).getAppPackage());
  } catch (error) {
    log(`item_app_list_package_read_failed stage=${stage} error=${error}`);
    return "";
  }
}

function isThirdApp(info: any, stage: string): boolean {
  try {
    const AppInfo = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfo");
    return !!info && !!Java.cast(info, AppInfo).getThirdApp();
  } catch (error) {
    log(`item_app_list_third_read_failed stage=${stage} error=${error}`);
    return false;
  }
}

function rememberThirdPackage(view: any, info: any, stage: string): string {
  if (!isThirdApp(info, stage)) {
    return "";
  }
  const packageName = readPackageName(info, stage);
  if (packageName.length > 0) {
    thirdPackageByView.set(viewKey(view), packageName);
    rememberIconPackage(view.getIconView(), packageName, stage);
  }
  return packageName;
}

function rememberIconPackage(imageView: any, packageName: string, stage: string): void {
  try {
    thirdPackageByIconView.set(viewKey(imageView), packageName);
    const View = Java.use("android.view.View");
    Java.cast(imageView, View).invalidate();
  } catch (error) {
    log(`icon_view_remember_failed package=${packageName} stage=${stage} error=${error}`);
  }
}

function readInfoDrawable(info: any, packageName: string, stage: string): any | null {
  try {
    if (!info) {
      return null;
    }
    const AppInfo = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfo");
    const drawable = Java.cast(info, AppInfo).getAppIcon();
    return drawable || null;
  } catch (error) {
    log(`item_app_list_info_drawable_failed package=${packageName} stage=${stage} error=${error}`);
    return null;
  }
}

function renderDrawableToBitmap(drawable: any, packageName: string, stage: string): any | null {
  try {
    const Bitmap = Java.use("android.graphics.Bitmap");
    const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
    const Canvas = Java.use("android.graphics.Canvas");
    const size = 128;
    const bitmap = Bitmap.createBitmap(size, size, BitmapConfig.ARGB_8888.value);
    const canvas = Canvas.$new(bitmap);
    drawable.setBounds(0, 0, size, size);
    drawable.draw(canvas);
    return bitmap;
  } catch (error) {
    log(`third_app_icon_render_failed package=${packageName} stage=${stage} error=${error}`);
    return null;
  }
}

function loadPackageIconBitmap(context: any, packageName: string, stage: string): any | null {
  try {
    const cached = bitmapByPackage.get(packageName);
    if (cached) {
      return cached;
    }
    const pm = context.getPackageManager();
    const launchIntent = pm.getLaunchIntentForPackage(packageName);
    let drawable = null;
    if (launchIntent) {
      const component = launchIntent.getComponent();
      if (component) {
        drawable = pm.getActivityIcon(component);
      }
    }
    if (!drawable) {
      drawable = pm.getApplicationInfo(packageName, 0).loadIcon(pm);
    }
    const bitmap = drawable ? renderDrawableToBitmap(drawable, packageName, stage) : null;
    if (bitmap) {
      bitmapByPackage.set(packageName, bitmap);
    }
    return bitmap;
  } catch (error) {
    log(`third_app_icon_package_load_failed package=${packageName} stage=${stage} error=${error}`);
    return null;
  }
}

function prepareThirdIcon(view: any, packageName: string, stage: string): boolean {
  if (packageName.length === 0) {
    return false;
  }
  const bitmap = loadPackageIconBitmap(view.getContext(), packageName, stage);
  if (!bitmap) {
    log(`item_app_list_icon_failed package=${packageName} stage=${stage}:bitmap_empty`);
    return false;
  }
  rememberIconPackage(view.getIconView(), packageName, stage);
  log(`item_app_list_icon_prepared package=${packageName} stage=${stage}`);
  return true;
}

function isLikelyThirdPackage(packageName: string): boolean {
  return TARGET_PREFIXES.every((prefix) => !packageName.startsWith(prefix));
}

function readPublicField(target: any, fieldName: string): any {
  const field = target.getClass().getField(fieldName);
  return field.get(target);
}

function readApplicationPackageName(applicationInfo: any): string {
  return String(readPublicField(applicationInfo, "packageName"));
}

function readApplicationFlags(applicationInfo: any): number {
  return Number(readPublicField(applicationInfo, "flags"));
}

function isUserLaunchableThirdApp(pm: any, applicationInfo: any): boolean {
  try {
    const packageName = readApplicationPackageName(applicationInfo);
    if (!isLikelyThirdPackage(packageName)) {
      return false;
    }
    const ApplicationInfo = Java.use("android.content.pm.ApplicationInfo");
    const flags = readApplicationFlags(applicationInfo);
    const systemFlags = Number(ApplicationInfo.FLAG_SYSTEM.value) | Number(ApplicationInfo.FLAG_UPDATED_SYSTEM_APP.value);
    if ((flags & systemFlags) !== 0) {
      return false;
    }
    return !!pm.getLaunchIntentForPackage(packageName);
  } catch (error) {
    log(`third_app_filter_failed error=${error}`);
    return false;
  }
}

function listSize(list: any): number {
  try {
    return list ? Number(list.size()) : 0;
  } catch (_error) {
    return 0;
  }
}

function copyList(list: any): any {
  const ArrayList = Java.use("java.util.ArrayList");
  const copied = ArrayList.$new();
  const size = listSize(list);
  for (let index = 0; index < size; index++) {
    copied.add(list.get(index));
  }
  return copied;
}

function readCachePackage(item: any): string {
  try {
    const AppInfoBean = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfoBean");
    return item ? String(Java.cast(item, AppInfoBean).getAppPackage()) : "";
  } catch (_error) {
    return "";
  }
}

function normalizeCacheList(source: any): { list: any; removed: number } {
  const ArrayList = Java.use("java.util.ArrayList");
  const list = ArrayList.$new();
  const packages = new Set<string>();
  let removed = 0;
  const size = listSize(source);
  for (let index = 0; index < size; index++) {
    const item = source.get(index);
    const packageName = readCachePackage(item);
    if (packageName.length > 0 && packages.has(packageName)) {
      removed++;
      continue;
    }
    if (packageName.length > 0) {
      packages.add(packageName);
    }
    list.add(item);
  }
  return { list, removed };
}

function packageSetOf(list: any): Set<string> {
  const packages = new Set<string>();
  const size = listSize(list);
  for (let index = 0; index < size; index++) {
    try {
      const item = list.get(index);
      const packageName = readCachePackage(item);
      if (packageName.length > 0) {
        packages.add(packageName);
      }
    } catch (error) {
      log(`package_set_item_failed index=${index} error=${error}`);
    }
  }
  return packages;
}

function describeThirdList(list: any): string {
  const items: string[] = [];
  const size = listSize(list);
  for (let index = 0; index < size; index++) {
    try {
      const item = list.get(index);
      const packageName = readCachePackage(item);
      if (packageName.length > 0) {
        const AppInfoBean = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfoBean");
        const typedItem = Java.cast(item, AppInfoBean);
        if (typedItem.getThirdApp()) {
          items.push(`${typedItem.getAppName()}:${packageName}`);
        }
      }
    } catch (_error) {
      // Best-effort diagnostics only.
    }
  }
  return `size=${size} third=${items.length} thirdItems=${items.join("|")}`;
}

function getApplicationContext(): any {
  try {
    return Java.use("com.pateo.utils.HiAppGlobal").getApplication();
  } catch (_error) {
    return Java.use("android.app.ActivityThread").currentApplication();
  }
}

function getSharedPrefUtils(context: any): any {
  return Java.use("com.sgmw.lingos.hmi.utils.SharedPrefUtils").getInstance(context);
}

function setBaojunFirstBuildFlags(context: any): void {
  const prefs = context.getSharedPreferences(BAOJUN_PREF_NAME, 0);
  prefs.edit()
    .putBoolean(KEY_FIRST_LEFT, true)
    .putBoolean(KEY_FIRST_RIGHT, true)
    .commit();
  log("baojun_cache_first_flags_set true");
}

function supplementThirdAppsIntoCache(context: any, stage: string): { added: number; rightList: any } {
  const sharedPrefUtils = getSharedPrefUtils(context);
  const normalizedAll = normalizeCacheList(sharedPrefUtils.getAppList(KEY_ALL));
  const normalizedRight = normalizeCacheList(sharedPrefUtils.getAppList(KEY_RIGHT));
  const allList = normalizedAll.list;
  const rightList = normalizedRight.list;
  const knownPackages = packageSetOf(allList);
  const pm = context.getPackageManager();
  const installedApps = pm.getInstalledApplications(0);
  const ApplicationInfo = Java.use("android.content.pm.ApplicationInfo");
  const AppInfoBean = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfoBean");
  let added = 0;
  const size = listSize(installedApps);
  for (let index = 0; index < size; index++) {
    try {
      const applicationInfo = installedApps.get(index);
      const packageName = readApplicationPackageName(applicationInfo);
      if (knownPackages.has(packageName) || !isUserLaunchableThirdApp(pm, applicationInfo)) {
        continue;
      }
      const typedApplicationInfo = Java.cast(applicationInfo, ApplicationInfo);
      const appName = String(typedApplicationInfo.loadLabel(pm));
      const item = AppInfoBean.$new(appName, packageName, null, true);
      allList.add(item);
      rightList.add(item);
      knownPackages.add(packageName);
      added++;
      log(`third_app_cache_supplemented package=${packageName} name=${appName} stage=${stage}`);
    } catch (error) {
      log(`third_app_cache_supplement_item_failed stage=${stage} index=${index} error=${error}`);
    }
  }
  if (added > 0 || normalizedAll.removed > 0 || normalizedRight.removed > 0) {
    sharedPrefUtils.saveAppList(KEY_ALL, allList);
    sharedPrefUtils.saveAppList(KEY_RIGHT, rightList);
  }
  log(`third_app_cache_ready stage=${stage} added=${added} removedAll=${normalizedAll.removed} removedRight=${normalizedRight.removed} all=${describeThirdList(allList)} right=${describeThirdList(rightList)}`);
  return { added, rightList };
}

function rebuildBaojunAppCenterCache(stage: string): any | null {
  try {
    const context = getApplicationContext();
    if (!context) {
      log(`baojun_cache_rebuild_skipped stage=${stage} context_empty`);
      return null;
    }
    setBaojunFirstBuildFlags(context);
    const CommonRepository = Java.use("com.sgmw.lingos.hmi.biz.center.AppCenterBaoJunCommonAppRepository");
    const NormalRepository = Java.use("com.sgmw.lingos.hmi.biz.center.AppCenterBaoJunNormalAppRepository");
    const commonResult = CommonRepository.$new().getAppCenterData(null);
    log(`baojun_common_rebuilt stage=${stage} ${describeThirdList(commonResult)}`);
    const normalResult = NormalRepository.$new().getAppCenterData(null);
    log(`baojun_normal_rebuilt stage=${stage} ${describeThirdList(normalResult)}`);
    return supplementThirdAppsIntoCache(context, stage).rightList;
  } catch (error) {
    log(`baojun_cache_rebuild_failed stage=${stage} error=${error}`);
    return null;
  }
}

function refreshAdapterList(adapter: any, list: any, stage: string): boolean {
  try {
    if (!adapter || !list) {
      return false;
    }
    const BaseQuickAdapter = Java.use("com.chad.library.adapter.base.BaseQuickAdapter");
    const typedAdapter = Java.cast(adapter, BaseQuickAdapter);
    typedAdapter.setList.overload("java.util.Collection").call(typedAdapter, list);
    log(`baojun_adapter_refreshed stage=${stage} ${describeThirdList(list)}`);
    return true;
  } catch (error) {
    log(`baojun_adapter_refresh_failed stage=${stage} error=${error}`);
    return false;
  }
}

function refreshFragmentClass(className: string, leftList: any, rightList: any, stage: string): void {
  const retained: any[] = [];
  try {
    const FragmentClass = Java.use(className);
    const leftField = FragmentClass.class.getDeclaredField("mAdapterLeft");
    const rightField = FragmentClass.class.getDeclaredField("mAdapterRight");
    leftField.setAccessible(true);
    rightField.setAccessible(true);
    Java.choose(className, {
      onMatch(fragment: any) {
        retained.push(Java.retain(fragment));
      },
      onComplete() {
        Java.scheduleOnMainThread(() => {
          let refreshed = 0;
          for (const fragment of retained) {
            try {
              if (refreshAdapterList(leftField.get(fragment), leftList, `${stage}:left:${className}`)) {
                refreshed++;
              }
              if (refreshAdapterList(rightField.get(fragment), rightList, `${stage}:right:${className}`)) {
                refreshed++;
              }
            } catch (error) {
              log(`baojun_fragment_refresh_item_failed class=${className} error=${error}`);
            }
          }
          log(`baojun_fragment_refresh_complete class=${className} fragments=${retained.length} refreshed=${refreshed}`);
        });
      },
    });
  } catch (error) {
    log(`baojun_fragment_refresh_failed class=${className} error=${error}`);
  }
}

function refreshOpenBaojunFragments(stage: string): void {
  try {
    const context = getApplicationContext();
    const sharedPrefUtils = getSharedPrefUtils(context);
    const leftList = sharedPrefUtils.getAppList(KEY_LEFT);
    const rightList = sharedPrefUtils.getAppList(KEY_RIGHT);
    refreshFragmentClass("com.sgmw.lingos.hmi.biz.center.AppCenterBaojunFragment", leftList, rightList, stage);
    refreshFragmentClass("com.sgmw.lingos.hmi.biz.laucnher.wallpaper.AppLauncherBaojunFragment", leftList, rightList, stage);
  } catch (error) {
    log(`baojun_open_fragment_refresh_failed stage=${stage} error=${error}`);
  }
}

function installBaojunRepositoryRefreshHook(): boolean {
  try {
    const Repository = Java.use("com.sgmw.lingos.hmi.biz.center.AppCenterBaoJunNormalAppRepository");
    const getAppCenterData = Repository.getAppCenterData.overload("kotlin.coroutines.Continuation");
    getAppCenterData.implementation = function (continuation: any) {
      const result = getAppCenterData.call(this, continuation);
      const context = getApplicationContext();
      const rightList = supplementThirdAppsIntoCache(context, "normalRepositoryFetch").rightList;
      refreshOpenBaojunFragments("normalRepositoryFetch");
      return rightList || result;
    };
    log("hook_installed AppCenterBaoJunNormalAppRepository third_app_cache_supplement");
    return true;
  } catch (error) {
    log(`hook_baojun_normal_repository_failed error=${error}`);
    return false;
  }
}

function refreshExistingItemAppListViews(appInfoField: any): void {
  const retained: Array<{ view: any; info: any }> = [];
  Java.choose("com.sgmw.lingos.hmi.view.item.ItemAppListView", {
    onMatch(view: any) {
      try {
        const info = appInfoField.get(view);
        if (info && isThirdApp(info, "existingViews")) {
          retained.push({ view: Java.retain(view), info: Java.retain(info) });
        }
      } catch (error) {
        log(`item_app_list_refresh_choose_failed error=${error}`);
      }
    },
    onComplete() {
      Java.scheduleOnMainThread(() => {
        let applied = 0;
        for (const item of retained) {
          const packageName = rememberThirdPackage(item.view, item.info, "existingViews");
          if (prepareThirdIcon(item.view, packageName, "existingViews")) {
            applied++;
          }
        }
        log(`item_app_list_refresh_complete retained=${retained.length} applied=${applied}`);
      });
    },
  });
}

function installItemAppListViewHook(): boolean {
  try {
    const ItemAppListView = Java.use("com.sgmw.lingos.hmi.view.item.ItemAppListView");
    const appInfoField = ItemAppListView.class.getDeclaredField("appInfo");
    appInfoField.setAccessible(true);
    const setAppInfo = ItemAppListView.setAppInfo.overload("com.sgmw.lingos.hmi.biz.center.bean.AppInfo");
    const setAppIcon = ItemAppListView.setAppIcon.overload("android.graphics.drawable.Drawable");
    const onThemeUpdate = ItemAppListView.onThemeUpdate.overload("java.lang.String");

    setAppInfo.implementation = function (info: any) {
      const result = setAppInfo.call(this, info);
      const packageName = rememberThirdPackage(this, info, "setAppInfo");
      prepareThirdIcon(this, packageName, "setAppInfo");
      return result;
    };

    setAppIcon.implementation = function (drawable: any) {
      const cachedPackage = thirdPackageByView.get(viewKey(this)) || "";
      if (cachedPackage.length > 0) {
        const result = setAppIcon.call(this, drawable);
        prepareThirdIcon(this, cachedPackage, "setAppIcon");
        log(`item_app_list_set_icon_intercepted package=${cachedPackage}`);
        return result;
      }
      return setAppIcon.call(this, drawable);
    };

    onThemeUpdate.implementation = function (themePath: string) {
      const result = onThemeUpdate.call(this, themePath);
      const packageName = thirdPackageByView.get(viewKey(this)) || "";
      if (packageName.length > 0) {
        prepareThirdIcon(this, packageName, "onThemeUpdate");
      }
      return result;
    };

    refreshExistingItemAppListViews(appInfoField);
    log("hook_installed ItemAppListView third_app_icon_fix");
    return true;
  } catch (error) {
    log(`hook_item_app_list_view_failed error=${error}`);
    return false;
  }
}

function installIconDrawHook(): boolean {
  try {
    const AppCompatImageView = Java.use("androidx.appcompat.widget.AppCompatImageView");
    const RId = Java.use("com.sgmw.lingos.hmi.R$id");
    const Rect = Java.use("android.graphics.Rect");
    const Paint = Java.use("android.graphics.Paint");
    const iconViewId = RId.iv_icon.value;
    const onDraw = AppCompatImageView.onDraw.overload("android.graphics.Canvas");

    onDraw.implementation = function (canvas: any) {
      const result = onDraw.call(this, canvas);
      try {
        if (this.getId() !== iconViewId) {
          return result;
        }
        const packageName = thirdPackageByIconView.get(viewKey(this)) || "";
        if (packageName.length === 0) {
          return result;
        }
        const bitmap = loadPackageIconBitmap(this.getContext(), packageName, "onDraw");
        if (!bitmap) {
          return result;
        }
        const viewWidth = this.getWidth();
        const viewHeight = this.getHeight();
        const drawSize = Math.max(1, Math.round(Math.min(viewWidth, viewHeight) * ICON_DRAW_SCALE));
        const left = Math.round((viewWidth - drawSize) / 2);
        const top = Math.round((viewHeight - drawSize) / 2);
        const src = Rect.$new(0, 0, bitmap.getWidth(), bitmap.getHeight());
        const dst = Rect.$new(left, top, left + drawSize, top + drawSize);
        canvas.drawBitmap(bitmap, src, dst, Paint.$new());
      } catch (error) {
        log(`icon_on_draw_failed error=${error}`);
      }
      return result;
    };

    log("hook_installed AppCompatImageView.onDraw third_app_icon_paint");
    return true;
  } catch (error) {
    log(`hook_icon_draw_failed error=${error}`);
    return false;
  }
}

function readBeanPackageName(info: any, stage: string): string {
  try {
    const AppInfoBean = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfoBean");
    return String(Java.cast(info, AppInfoBean).getAppPackage());
  } catch (error) {
    log(`menu_adapter_package_read_failed stage=${stage} error=${error}`);
    return "";
  }
}

function isBeanThirdApp(info: any, stage: string): boolean {
  try {
    const AppInfoBean = Java.use("com.sgmw.lingos.hmi.biz.center.bean.AppInfoBean");
    return !!info && !!Java.cast(info, AppInfoBean).getThirdApp();
  } catch (error) {
    log(`menu_adapter_third_read_failed stage=${stage} error=${error}`);
    return false;
  }
}

function installMenuAdapterHook(): boolean {
  try {
    const MenuAdapter = Java.use("com.sgmw.lingos.hmi.biz.center.adapter.MenuAdapter");
    const convert = MenuAdapter.convert.overload(
      "com.chad.library.adapter.base.viewholder.BaseViewHolder",
      "com.sgmw.lingos.hmi.biz.center.bean.AppInfoBean",
    );
    const RId = Java.use("com.sgmw.lingos.hmi.R$id");
    const iconViewId = RId.iv_icon.value;
    convert.implementation = function (holder: any, info: any) {
      const result = convert.call(this, holder, info);
      if (!isBeanThirdApp(info, "MenuAdapter.convert")) {
        return result;
      }
      const packageName = readBeanPackageName(info, "MenuAdapter.convert");
      const bitmap = loadPackageIconBitmap(this.getContext(), packageName, "MenuAdapter.convert");
      if (bitmap) {
        rememberIconPackage(holder.getView(iconViewId), packageName, "MenuAdapter.convert");
        log(`menu_adapter_icon_prepared package=${packageName}`);
      }
      return result;
    };
    log("hook_installed MenuAdapter.convert third_app_icon_fix");
    return true;
  } catch (error) {
    log(`hook_menu_adapter_failed error=${error}`);
    return false;
  }
}

Java.perform(() => {
  const BuildVersion = Java.use("android.os.Build$VERSION");
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id}`);
  if (isAlreadyInstalled(SystemProperties)) {
    log("hooks_already_installed");
    return;
  }
  const drawHookInstalled = installIconDrawHook();
  const itemHookInstalled = installItemAppListViewHook();
  const menuHookInstalled = installMenuAdapterHook();
  const repositoryHookInstalled = installBaojunRepositoryRefreshHook();
  const rebuiltRightList = rebuildBaojunAppCenterCache("install");
  refreshOpenBaojunFragments("install");
  if (!drawHookInstalled || !repositoryHookInstalled || (!itemHookInstalled && !menuHookInstalled)) {
    throw new Error("Original launcher icon hooks install failed");
  }
  markInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} profile=${HOOK_PROFILE} rebuilt=${rebuiltRightList ? describeThirdList(rebuiltRightList) : "null"}`);
});

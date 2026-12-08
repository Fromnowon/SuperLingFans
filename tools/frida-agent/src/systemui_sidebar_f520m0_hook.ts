import Java from "frida-java-bridge";
import {
  parseSidebarConfig,
  sidebarConfigSummary,
} from "./systemui_sidebar_config.mjs";

const TAG = "[LINGFANS_SIDEBAR_F520M0]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "sidebar_config_f520m0";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_sidebar_config.json";
const PROP_STATE = "debug.lf.systemui_sidebar_f520m0_state";
const PROP_PID = "debug.lf.systemui_sidebar_f520m0_pid";
const PROP_VERSION = "debug.lf.systemui_sidebar_f520m0_version";
const PROP_PROFILE = "debug.lf.systemui_sidebar_f520m0_profile";
const PROP_MODE = "debug.lf.systemui_sidebar_f520m0_mode";
const PROP_CONFIG_HASH = "debug.lf.systemui_sidebar_config_hash";
const PROP_ITEM_COUNT = "debug.lf.systemui_sidebar_item_count";
const PROP_VISIBLE_COUNT = "debug.lf.systemui_sidebar_visible_count";
const PROP_CUSTOM_COUNT = "debug.lf.systemui_sidebar_custom_count";
const ENABLED_PROP = "debug.lf.systemui_sidebar_enabled";
const SETTING_KEY = "launcher_allapplist_data";

const BUILTIN_KEYS: Record<string, string> = {
  navigation_navi: "app_navi",
  navigation_phone: "app_phone",
  navigation_media: "media_control",
  navigation_360: "app_360",
  navigation_carset: "app_vehicle_settings",
  navigation_app_list: "app_all",
  navigation_home: "go_home",
};

const ICON_RESOURCE_IDS: Record<string, string> = {
  go_home: "dock_home",
  media_control: "media_icon",
  ac_control: "temp_level",
  front_defrost: "front_defrost",
  app_all: "dock_applist",
  app_360: "dock_360",
  app_vehicle_settings: "app_icon",
  app_navi: "app_icon",
  app_phone: "app_icon",
  volume_adjust: "dock_volume",
};

function safeString(value: unknown): string {
  try { return value === null || value === undefined ? "" : String(value); } catch { return ""; }
}

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function readProperty(name: string): string {
  try { return safeString(Java.use("android.os.SystemProperties").get(name)); }
  catch { return ""; }
}

function setProperty(name: string, value: string): void {
  try { Java.use("android.os.SystemProperties").set(name, value); }
  catch (error) { log(`property_write_failed name=${name} error=${error}`); }
}

function configHash(value: string): string {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function readConfigText(): string {
  let input: any = null;
  let output: any = null;
  try {
    const FileInputStream = Java.use("java.io.FileInputStream");
    const ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
    const JavaString = Java.use("java.lang.String");
    input = FileInputStream.$new(CONFIG_PATH);
    output = ByteArrayOutputStream.$new();
    const buffer = Java.array("byte", new Array(4096).fill(0));
    for (;;) {
      const count = Number(input.read(buffer));
      if (count < 0) break;
      output.write(buffer, 0, count);
    }
    return safeString(JavaString.$new(output.toByteArray(), "UTF-8")).trim();
  } catch (error) {
    log(`config_read_failed error=${error}`);
    return "";
  } finally {
    try { if (input !== null) input.close(); } catch { /* 已关闭。 */ }
    try { if (output !== null) output.close(); } catch { /* 已关闭。 */ }
  }
}

function isAlreadyInstalled(): boolean {
  return readProperty(PROP_STATE) === "installed"
      && readProperty(PROP_PID) === String(Process.id)
      && readProperty(PROP_VERSION) === HOOK_VERSION
      && readProperty(PROP_PROFILE) === "F520M0"
      && readProperty(PROP_MODE) === HOOK_MODE;
}

function markState(state: string, hash = "", error = ""): void {
  setProperty(PROP_PROFILE, "F520M0");
  setProperty(PROP_MODE, HOOK_MODE);
  setProperty(PROP_PID, String(Process.id));
  setProperty(PROP_VERSION, HOOK_VERSION);
  setProperty(PROP_STATE, state);
  if (hash) setProperty(PROP_CONFIG_HASH, hash);
  if (error) log(`state=${state} error=${error}`);
}

function parseAppReference(action: string, pm: any): { packageName: string; activityName: string } | null {
  if (!action.startsWith("app:")) return null;
  const value = action.slice(4);
  const slash = value.indexOf("/");
  let packageName = value;
  let activityName = "";
  if (slash > 0) {
    packageName = value.slice(0, slash);
    activityName = value.slice(slash + 1);
  }
  if (!packageName) return null;
  if (!activityName) {
    try {
      const launchIntent = pm.getLaunchIntentForPackage(packageName);
      const component = launchIntent === null ? null : launchIntent.getComponent();
      activityName = component === null ? "" : safeString(component.getClassName());
    } catch { activityName = ""; }
  }
  if (!activityName) return null;
  if (activityName.startsWith(".")) activityName = packageName + activityName;
  return { packageName, activityName };
}

function appKey(reference: { packageName: string; activityName: string }): string {
  return `${reference.packageName}/${reference.activityName}`;
}

function findFirstImageView(view: any): any | null {
  try {
    if (view.getClass().getName() === "android.widget.ImageView") return view;
  } catch {}
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    const group = Java.cast(view, ViewGroup);
    for (let index = 0; index < Number(group.getChildCount()); index += 1) {
      const found = findFirstImageView(group.getChildAt(index));
      if (found !== null) return found;
    }
  } catch {}
  return null;
}

function applyIconOverride(view: any, key: string, iconAction: string, pm: any): void {
  if (!iconAction.startsWith("app:")) return;
  const reference = parseAppReference(iconAction, pm);
  if (!reference) return;
  try {
    const ComponentName = Java.use("android.content.ComponentName");
    let drawable: any = null;
    try {
      drawable = pm.getActivityIcon(ComponentName.$new(reference.packageName, reference.activityName));
    } catch {
      drawable = pm.getApplicationIcon(reference.packageName);
    }
    if (drawable === null) return;
    const ImageView = Java.use("android.widget.ImageView");
    let image: any = null;
    const resourceId = ICON_RESOURCE_IDS[key];
    if (resourceId) {
      try {
        const id = Number(view.getResources().getIdentifier(resourceId, "id", "com.android.systemui"));
        if (id !== 0) image = view.findViewById(id);
      } catch {}
    }
    if (image === null) image = findFirstImageView(view);
    if (image !== null) Java.cast(image, ImageView).setImageDrawable(drawable);
  } catch (error) {
    log(`icon_apply_failed key=${key} error=${error}`);
  }
}

function installSidebarConfig(): void {
  const ActivityThread = Java.use("android.app.ActivityThread");
  const context = ActivityThread.currentApplication().getApplicationContext();
  const pm = context.getPackageManager();
  const resolver = context.getContentResolver();
  const Settings = Java.use("android.provider.Settings$Global");
  const Model = Java.use("com.sgmw.dockbar.dragview.model.DragItemModel");
  const DragItemView = Java.use("com.sgmw.dockbar.dragview.DragItemView");
  const model = Model.getInstance();
  const prefs = context.getSharedPreferences("selected_drag_item_sp", 0);
  const originalPrefs = safeString(prefs.getString("selected_drag_item_sp_key", null));
  let originalKeys: any = null;
  let desiredKeys: string[] | null = null;
  let applied = false;
  let lastHash = "";
  const iconByKey = new Map<string, string>();

  const originalSetDragItem = DragItemView.setDragItem;
  DragItemView.setDragItem.overload("com.sgmw.dockbar.dragview.model.DragItem").implementation = function (item: any) {
    originalSetDragItem.call(this, item);
    const key = safeString(item.key.value);
    const iconAction = iconByKey.get(key) || "";
    if (iconAction) Java.scheduleOnMainThread(() => applyIconOverride(this, key, iconAction, pm));
  };

  const originalInitSelectedKeys = Model.initSelectedKeys;
  Model.initSelectedKeys.overload().implementation = function () {
    const raw = safeString(prefs.getString("selected_drag_item_sp_key", null));
    if (raw) {
      try {
        const keys = JSON.parse(raw);
        if (Array.isArray(keys)) {
          this.selectedKeys.value = Java.array("java.lang.String", keys);
          return;
        }
      } catch { /* 回退原车逻辑。 */ }
    }
    originalInitSelectedKeys.call(this);
  };
  log(`hooks_installed version=${HOOK_VERSION} profile=F520M0`);

  const restoreOriginal = (): void => {
    if (!applied || originalKeys === null) return;
    try {
      model.selectedKeys.value = originalKeys;
      model.initSelectedDragItems();
      if (originalPrefs) prefs.edit().putString("selected_drag_item_sp_key", originalPrefs).apply();
      else prefs.edit().remove("selected_drag_item_sp_key").apply();
      desiredKeys = null;
      setProperty(PROP_ITEM_COUNT, String(Number(originalKeys.length)));
      setProperty(PROP_VISIBLE_COUNT, String(Number(originalKeys.length)));
      setProperty(PROP_CUSTOM_COUNT, "0");
      markState("disabled", lastHash);
      applied = false;
      log("restored_original");
    } catch (error) {
      log(`restore_failed error=${error}`);
    }
  };

  const apply = (reason: string): void => {
    if (readProperty(ENABLED_PROP) !== "1") {
      restoreOriginal();
      return;
    }
    const raw = readConfigText();
    if (!raw) {
      markState("waiting_config", "", "config_file_missing");
      return;
    }
    const hash = configHash(raw);
    if (applied && hash === lastHash) {
      if (desiredKeys !== null && safeString(model.selectedKeys.value) !== desiredKeys.join(",")) {
        model.selectedKeys.value = Java.array("java.lang.String", desiredKeys);
        model.initSelectedDragItems();
      }
      return;
    }
    const config = parseSidebarConfig(raw) as any;
    if (!config) {
      markState("failed", hash, "invalid_config");
      return;
    }
    try {
      if (originalKeys === null) originalKeys = model.selectedKeys.value;
      const keyIcons: Array<{ key: string; icon: string }> = [];
      const references = new Map<string, { packageName: string; activityName: string; appName: string }>();
      for (const item of config.items) {
        if (!item.visible || item.action === "none") continue;
        let key = "";
        if (item.action.startsWith("app:")) {
          const reference = parseAppReference(item.action, pm);
          if (!reference) continue;
          key = appKey(reference);
          references.set(key, { ...reference, appName: item.label || reference.packageName });
        } else {
          key = BUILTIN_KEYS[item.id] || "";
        }
        if (!key) continue;
        keyIcons.push({ key, icon: item.icon });
      }
      if (keyIcons.length === 0) {
        desiredKeys = [];
        prefs.edit().putString("selected_drag_item_sp_key", "[]").apply();
        model.selectedKeys.value = Java.array("java.lang.String", []);
        model.initSelectedDragItems();
        iconByKey.clear();
        setProperty(PROP_ITEM_COUNT, String(config.items.length));
        setProperty(PROP_VISIBLE_COUNT, "0");
        setProperty(PROP_CUSTOM_COUNT, "0");
        setProperty(PROP_CONFIG_HASH, hash);
        markState("installed", hash);
        applied = true;
        lastHash = hash;
        log(`applied reason=${reason} visible=0 summary=${sidebarConfigSummary(config)}`);
        return;
      }

      const rawKeys = Java.array("java.lang.String", keyIcons.map((entry) => entry.key));
      model.selectedKeys.value = rawKeys;
      model.v1KeySupport();
      const resolvedKeys = model.selectedKeys.value;
      const finalKeys: string[] = [];
      iconByKey.clear();
      for (let index = 0; index < Number(resolvedKeys.length); index += 1) {
        const key = safeString(resolvedKeys[index]);
        if (!key || finalKeys.includes(key)) continue;
        finalKeys.push(key);
        const icon = keyIcons[index]?.icon || "original";
        if (icon !== "original") iconByKey.set(key, icon);
      }

      let settingText = safeString(Settings.getString(resolver, SETTING_KEY));
      let rows: any[] = [];
      try { rows = settingText ? JSON.parse(settingText) : []; }
      catch { rows = []; settingText = ""; }
      if (!Array.isArray(rows)) rows = [];
      let settingChanged = false;
      for (const [key, reference] of references) {
        if (model.allDataMap.value.containsKey(key)) continue;
        if (!rows.some((row) => row && row.packageName === reference.packageName
            && row.activityName === reference.activityName)) {
          rows.push({
            packageName: reference.packageName,
            appName: reference.appName,
            activityName: reference.activityName,
          });
          settingChanged = true;
        }
      }
      if (settingChanged) {
        settingText = JSON.stringify(rows);
        if (!Settings.putString(resolver, SETTING_KEY, settingText)) {
          throw new Error("launcher_allapplist_data_write_failed");
        }
        prefs.edit().putString("selected_drag_item_sp_key", JSON.stringify(finalKeys)).apply();
        model.parseAppData(settingText);
      }

      desiredKeys = finalKeys;
      prefs.edit().putString("selected_drag_item_sp_key", JSON.stringify(finalKeys)).apply();
      model.selectedKeys.value = Java.array("java.lang.String", finalKeys);
      model.initSelectedDragItems();
      const visible = Number(model.selectedDataList.value.size());
      setProperty(PROP_ITEM_COUNT, String(config.items.length));
      setProperty(PROP_VISIBLE_COUNT, String(visible));
      setProperty(PROP_CUSTOM_COUNT, String(references.size));
      setProperty(PROP_CONFIG_HASH, hash);
      markState("installed", hash);
      applied = true;
      lastHash = hash;
      log(`applied reason=${reason} visible=${visible} summary=${sidebarConfigSummary(config)}`);
    } catch (error) {
      markState("failed", hash, safeString(error));
    }
  };

  apply("inject");
  setInterval(() => apply("poll"), 1000);
}

if (!Java.available) {
  console.log(`${TAG} java_bridge_loaded_but_vm_unavailable`);
} else {
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    if (safeString(Java.androidVersion) !== "13") {
      log("unsupported_android_version");
      return;
    }
    if (!isAlreadyInstalled()) installSidebarConfig();
    else log("already_installed");
  });
}

import Java from "frida-java-bridge";
import {
  canonicalSidebarConfig,
  parseSidebarConfig,
  sidebarConfigSummary,
  type SidebarConfig,
  type SidebarItem,
} from "./systemui_sidebar_config.mjs";
import {
  createCampDrawable,
  createFogLampController,
  createSceneModeController,
  isCampNightMode,
  type FogLampProfile,
  type SceneModeProfile,
} from "./systemui_scene_mode_control.ts";

const TAG = "[LINGFANS_SYSTEMUI_SIDEBAR_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_CLASS_TOKEN = HOOK_VERSION.replace(/[^A-Za-z0-9_]/g, "_");
const PROFILE = "HUAQIN";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_sidebar_config.json";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED";
const VEHICLE_ICON_UPDATED_ACTION = "com.zzh.superlingfans.action.SIDEBAR_VEHICLE_ICON_UPDATED";
const CAMP_MODE_ITEM = "vehicle:camp_mode";
const CAMP_MODE_ACTIVE_PROP = "debug.lf.camp_mode_active";
const SCENE_MODE_PROFILE: SceneModeProfile = {
  name: "HUAQIN",
  getCarServiceFallback: 12,
  sceneControlProperty: 557843752,
  sceneStatusProperty: 557843745,
  pcuSceneStatusProperty: 557843755,
  sceneOffValue: 1,
  sceneCampValue: 3,
  sceneCampOnStatus: 4,
  sceneRestOnStatus: 2,
  gearProperty: 557842502,
  socProperty: 559939647,
  socFallbackProperty: 559939602,
  hybridTypeProperty: "persist.vendor.sgmw.hybrid.type",
  phevHybridTypeValue: "3",
  parkGearValues: [10],
};
const FOG_LAMP_PROFILE: FogLampProfile = {
  name: "HUAQIN",
  lightModeControlProperty: 557843069,
  lightModeStatusProperty: 557842646,
  lowBeamStatusProperty: 557842627,
  fogLightControlProperty: 557843046,
  fogLightStatusProperty: 557842635,
  fogLightArea: 2,
};
const NAVIGATION_ROOT_CLASS = "com.sgmw.navigationbar.NavigationBarView";
const BUILTIN_IDS = [
  "navigation_user_center",
  "navigation_carset",
  "navigation_navi",
  "navigation_360",
  "navigation_media",
  "navigation_phone",
  "navigation_app_list",
  "navigation_linkapp",
  "navigation_exhibition",
  "navigation_home",
];
const MAIN_IDS = BUILTIN_IDS.slice(1, 9);
const CUSTOM_TAG_PREFIX = "lf_sidebar:";
const VEHICLE_PREFIX = "vehicle:";
const VEHICLE_COMMAND_PROP = "debug.lf.systemui_sidebar_vehicle_command";
const VEHICLE_ICON_PADDING = 12;
const CAMP_MODE_ICON_PADDING = 22;
const VEHICLE_ICON_GENERATION_PROP = "debug.lf.sidebar_vehicle_icon_generation";
const VEHICLE_ICON_PATHS = new Map<string, string>([
  ["vehicle:fog_lamp", "/data/local/tmp/lingfans-sidebar-icons/fog_lamp.png"],
  ["vehicle:trunk", "/data/local/tmp/lingfans-sidebar-icons/trunk.png"],
]);
const ORIGINAL_ICON_RESOURCES = new Map<string, string>([
  ["navigation_carset", "navigation_bar_carset"],
  ["navigation_navi", "navigation_bar_navi"],
  ["navigation_360", "navigation_bar_360"],
  ["navigation_media", "navigation_bar_media"],
  ["navigation_phone", "navigation_bar_phone"],
  ["navigation_app_list", "navigation_bar_applist"],
  ["navigation_linkapp", "navigation_bar_carplay"],
]);

const STATE_PROP = "debug.lf.systemui_sidebar_state";
const PID_PROP = "debug.lf.systemui_sidebar_pid";
const VERSION_PROP = "debug.lf.systemui_sidebar_version";
const PROFILE_PROP = "debug.lf.systemui_sidebar_profile";
const MODE_PROP = "debug.lf.systemui_sidebar_mode";
const ENABLED_PROP = "debug.lf.systemui_sidebar_enabled";
const CONFIG_HASH_PROP = "debug.lf.systemui_sidebar_config_hash";
const ITEM_COUNT_PROP = "debug.lf.systemui_sidebar_item_count";
const VISIBLE_COUNT_PROP = "debug.lf.systemui_sidebar_visible_count";
const CUSTOM_COUNT_PROP = "debug.lf.systemui_sidebar_custom_count";
const ERROR_PROP = "debug.lf.systemui_sidebar_error";

type Snapshot = {
  id: string;
  view: any;
  parent: any;
  index: number;
  visibility: number;
  layoutParams: any;
  drawable: any;
  clickListener: any;
  clickable: boolean;
  enabled: boolean;
  alpha: number;
  imageAlpha: number;
  scaleType: any;
  padding: [number, number, number, number];
};

let SystemProperties: any = null;
let WindowManagerGlobal: any = null;
let View: any = null;
let ViewGroup: any = null;
let ImageView: any = null;
let ScaleType: any = null;
let LinearLayoutParams: any = null;
let RelativeLayoutParams: any = null;
let RelativeLayout: any = null;
let Handler: any = null;
let Looper: any = null;
let Intent: any = null;
let IntentFilter: any = null;
let JavaString: any = null;
let FileInputStream: any = null;
let ByteArrayOutputStream: any = null;
let Drawable: any = null;
let BitmapFactory: any = null;
let BitmapDrawable: any = null;
let Toast: any = null;

let contextRef: any = null;
let packageManager: any = null;
let mainHandler: any = null;
let navigationRoot: any = null;
let mainContainer: any = null;
let applying = false;
let applied = false;
let imageHooksInstalled = false;
let retryAfter = 0;
let clickListener: any = null;
let configReceiver: any = null;
let lastVehicleIconGeneration = "";
let vehicleCommandSequence = 0;
let lastCampModeActive = "";
let lastCampModeTheme = "";
let sceneModeController: ReturnType<typeof createSceneModeController> | null = null;
let fogLampController: ReturnType<typeof createFogLampController> | null = null;
const snapshots = new Map<string, Snapshot>();
const customViews = new Map<string, any>();
let appliedItems = new Map<string, SidebarItem>();
let appliedActions = new Map<string, string>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safeString(value: unknown): string {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch {
    return "";
  }
}

function shortValue(value: unknown): string {
  return safeString(value).replace(/[\r\n]+/g, " ").slice(0, 88);
}

function readProperty(name: string): string {
  try {
    return safeString(SystemProperties.get(name, ""));
  } catch {
    return "";
  }
}

function writeProperty(name: string, value: unknown): void {
  try {
    SystemProperties.set(name, shortValue(value));
  } catch (error) {
    log(`property_write_failed name=${name} error=${shortValue(error)}`);
  }
}

function markState(state: string, error = ""): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(MODE_PROP, "sidebar_config");
  writeProperty(ERROR_PROP, error);
}

function isEnabled(): boolean {
  return readProperty(ENABLED_PROP) === "1";
}

function applicationContext(): any {
  if (contextRef !== null) return contextRef;
  const application = Java.use("android.app.ActivityThread").currentApplication();
  if (application !== null) {
    contextRef = Java.retain(application.getApplicationContext());
    packageManager = Java.retain(contextRef.getPackageManager());
  }
  return contextRef;
}

function resourceName(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceEntryName(id)) : "";
  } catch {
    return "";
  }
}

function itemId(view: any): string {
  try {
    const tag = safeString(view.getTag());
    if (tag.startsWith(CUSTOM_TAG_PREFIX)) return tag.slice(CUSTOM_TAG_PREFIX.length);
  } catch {
    // 原车节点不要求 tag。
  }
  return resourceName(view);
}

function viewAlpha(view: any): number {
  return Number(View.getAlpha.call(view));
}

function setViewAlpha(view: any, alpha: number): void {
  View.setAlpha.call(view, alpha);
}

function setImageAlpha(image: any, alpha: number): void {
  image.setImageAlpha(alpha);
}

function cloneDrawable(drawable: any, resources: any): any {
  if (drawable === null) return null;
  try {
    const state = drawable.getConstantState();
    if (state !== null) return state.newDrawable(resources).mutate();
  } catch {
    // 某些 OEM Drawable 没有可复制的 ConstantState。
  }
  try {
    return Java.retain(drawable);
  } catch {
    return drawable;
  }
}

function originalIconDrawable(view: any, id: string): any | null {
  const resourceName = ORIGINAL_ICON_RESOURCES.get(id);
  if (resourceName !== undefined) {
    const resourceId = Number(view.getResources().getIdentifier(
      resourceName, "drawable", "com.android.systemui"));
    if (resourceId > 0) {
      try {
        return contextRef.getDrawable(resourceId);
      } catch (error) {
        log(`original_icon_load_failed id=${id} resource=${resourceName}`
          + ` error=${shortValue(error)}`);
      }
    }
  }
  const snapshot = snapshots.get(id);
  return snapshot === undefined ? null : cloneDrawable(snapshot.drawable, view.getResources());
}

function readClickListener(view: any): any {
  try {
    const listenerInfoField = View.class.getDeclaredField("mListenerInfo");
    listenerInfoField.setAccessible(true);
    const listenerInfo = listenerInfoField.get(view);
    if (listenerInfo === null) return null;
    const clickField = listenerInfo.getClass().getDeclaredField("mOnClickListener");
    clickField.setAccessible(true);
    const listener = clickField.get(listenerInfo);
    return listener === null ? null : Java.retain(listener);
  } catch (error) {
    log(`listener_read_failed id=${resourceName(view)} error=${shortValue(error)}`);
    return null;
  }
}

function readConfigText(): string {
  let input: any = null;
  let output: any = null;
  try {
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
    log(`config_read_failed error=${shortValue(error)}`);
    return "";
  } finally {
    try { if (input !== null) input.close(); } catch { /* 已关闭。 */ }
    try { if (output !== null) output.close(); } catch { /* 已关闭。 */ }
  }
}

function configHash(value: string): string {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function findNavigationRoot(): any | null {
  const global = WindowManagerGlobal.getInstance();
  const names = global.getViewRootNames();
  let fallback: any = null;
  for (let index = 0; index < Number(names.length); index += 1) {
    const root = global.getRootView(names[index]);
    if (safeString(root.getClass().getName()) !== NAVIGATION_ROOT_CLASS) continue;
    if (Boolean(root.isShown())
        && Number(root.getWindowVisibility()) === Number(View.VISIBLE.value)) {
      return root;
    }
    fallback = root;
  }
  return fallback;
}

function findImage(root: any, idName: string): any | null {
  const resources = root.getResources();
  const id = Number(resources.getIdentifier(idName, "id", "com.android.systemui"));
  if (id <= 0) return null;
  const found = root.findViewById(id);
  return found === null ? null : Java.cast(found, ImageView);
}

function snapshotView(id: string, image: any): Snapshot | null {
  try {
    const parent = Java.cast(image.getParent(), ViewGroup);
    const layoutParams = image.getLayoutParams();
    return {
      id,
      view: Java.retain(image),
      parent: Java.retain(parent),
      index: Number(parent.indexOfChild(image)),
      visibility: Number(image.getVisibility()),
      layoutParams: layoutParams === null ? null : Java.retain(layoutParams),
      drawable: cloneDrawable(image.getDrawable(), image.getResources()),
      clickListener: readClickListener(image),
      clickable: Boolean(image.isClickable()),
      enabled: Boolean(image.isEnabled()),
      alpha: viewAlpha(image),
      imageAlpha: Number(image.getImageAlpha()),
      scaleType: Java.retain(image.getScaleType()),
      padding: [
        Number(image.getPaddingLeft()),
        Number(image.getPaddingTop()),
        Number(image.getPaddingRight()),
        Number(image.getPaddingBottom()),
      ],
    };
  } catch (error) {
    log(`snapshot_failed id=${id} error=${shortValue(error)}`);
    return null;
  }
}

function clearRuntimeState(): void {
  snapshots.clear();
  customViews.clear();
  appliedItems.clear();
  appliedActions.clear();
  navigationRoot = null;
  mainContainer = null;
  applied = false;
}

function ensureSnapshots(): boolean {
  const root = findNavigationRoot();
  if (root === null) return false;
  if (navigationRoot !== null && navigationRoot.$isSameObject(root)
      && snapshots.size === BUILTIN_IDS.length) {
    return true;
  }
  clearRuntimeState();
  const next = new Map<string, Snapshot>();
  for (const id of BUILTIN_IDS) {
    const image = findImage(root, id);
    if (image === null) {
      log(`snapshot_missing id=${id}`);
      return false;
    }
    const snapshot = snapshotView(id, image);
    if (snapshot === null) return false;
    next.set(id, snapshot);
  }
  const parent = next.get("navigation_carset")!.parent;
  for (const id of MAIN_IDS) {
    if (!next.get(id)!.parent.$isSameObject(parent)) {
      log(`snapshot_parent_mismatch id=${id}`);
      return false;
    }
  }
  navigationRoot = Java.retain(root);
  mainContainer = Java.retain(parent);
  for (const [id, snapshot] of next) snapshots.set(id, snapshot);
  log(`snapshots_ready builtins=${snapshots.size} main_children=${parent.getChildCount()}`);
  return true;
}

function appPackage(reference: string): string {
  return reference.startsWith("app:") ? reference.slice(4) : "";
}

function isCampModeReference(reference: string): boolean {
  return reference === CAMP_MODE_ITEM;
}

function isVehicleShortcut(reference: string): boolean {
  return isCampModeReference(reference) || VEHICLE_ICON_PATHS.has(reference);
}

function vehicleIcon(reference: string): any | null {
  if (isCampModeReference(reference)) {
    return createCampDrawable(contextRef,
      readProperty(CAMP_MODE_ACTIVE_PROP) === "1");
  }
  const path = VEHICLE_ICON_PATHS.get(reference);
  if (path === undefined) return null;
  try {
    const bitmap = BitmapFactory.decodeFile(path);
    if (bitmap !== null) {
      return BitmapDrawable.$new(contextRef.getResources(), bitmap);
    }
    log(`vehicle_icon_decode_empty id=${reference}`);
  } catch (error) {
    log(`vehicle_icon_decode_failed id=${reference} error=${shortValue(error)}`);
  }
  return null;
}

function imagePaddingFor(item: SidebarItem): number {
  if (isCampModeReference(item.icon)) return CAMP_MODE_ICON_PADDING;
  return isVehicleShortcut(item.icon) ? VEHICLE_ICON_PADDING : 18;
}

function appIcon(reference: string): any | null {
  const packageName = appPackage(reference);
  if (!packageName) return null;
  try {
    return packageManager.getApplicationIcon(packageName);
  } catch (error) {
    log(`app_icon_failed package=${packageName} error=${shortValue(error)}`);
    return null;
  }
}

function setItemIcon(view: any, item: SidebarItem): boolean {
  const snapshot = snapshots.get(item.id);
  let drawable: any = null;
  if (isVehicleShortcut(item.icon)) {
    drawable = vehicleIcon(item.icon);
  } else if (item.icon === "original") {
    drawable = originalIconDrawable(view, item.id);
  } else {
    drawable = appIcon(item.icon);
    if (drawable === null) return false;
  }
  if (drawable === null) return false;
  drawable.setAlpha(255);
  view.setImageDrawable(drawable);
  return true;
}

function preflight(items: SidebarItem[]): boolean {
  for (const item of items) {
    if (item.icon !== "original" && !isVehicleShortcut(item.icon)
        && appIcon(item.icon) === null) return false;
    if (item.action.startsWith("app:")) {
      const packageName = appPackage(item.action);
      if (!packageName || packageManager.getLaunchIntentForPackage(packageName) === null) {
        log(`action_preflight_failed id=${item.id} action=${item.action}`);
        return false;
      }
    }
  }
  return true;
}

function restoreSnapshot(snapshot: Snapshot): void {
  const image = snapshot.view;
  image.setOnClickListener(snapshot.clickListener);
  image.setClickable(snapshot.clickable);
  image.setEnabled(snapshot.enabled);
  setViewAlpha(image, snapshot.alpha);
  setImageAlpha(image, snapshot.imageAlpha);
  image.setScaleType(snapshot.scaleType);
  image.setPadding(...snapshot.padding);
  if (snapshot.layoutParams !== null) image.setLayoutParams(snapshot.layoutParams);
  image.setVisibility(snapshot.visibility);
  image.setImageDrawable(cloneDrawable(snapshot.drawable, image.getResources()));
}

function launch(reference: string): void {
  const packageName = appPackage(reference);
  if (!packageName) return;
  try {
    const intent = packageManager.getLaunchIntentForPackage(packageName);
    if (intent === null) {
      log(`launch_missing package=${packageName}`);
      return;
    }
    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK.value);
    contextRef.startActivity(intent);
    log(`launch_success package=${packageName}`);
  } catch (error) {
    log(`launch_failed package=${packageName} error=${shortValue(error)}`);
  }
}

function applyAction(view: any, item: SidebarItem): void {
  appliedActions.set(item.id, item.action);
  if (item.action === "original") {
    const snapshot = snapshots.get(item.id);
    view.setOnClickListener(snapshot === undefined ? null : snapshot.clickListener);
    view.setClickable(snapshot === undefined ? false : snapshot.clickable);
  } else if (item.action === "none") {
    view.setOnClickListener(null);
    view.setClickable(false);
  } else {
    view.setOnClickListener(clickListener);
    view.setClickable(true);
  }
  view.setEnabled(true);
}

function requestVehicleAction(reference: string): void {
  if (!isVehicleShortcut(reference)) return;
  if (isCampModeReference(reference)) {
    if (sceneModeController === null) {
      log("camp_mode_controller_unavailable");
      return;
    }
    sceneModeController.toggle();
    log(`camp_mode_direct_action active=${readProperty(CAMP_MODE_ACTIVE_PROP) === "1"}`);
    return;
  }
  if (reference === "vehicle:fog_lamp") {
    if (fogLampController === null) {
      log("fog_lamp_controller_unavailable");
      return;
    }
    fogLampController.toggle();
    log(`fog_lamp_direct_action active=${readProperty("debug.lf.fog_lamp_active") === "1"}`);
    return;
  }
  vehicleCommandSequence = Math.max(vehicleCommandSequence + 1, Date.now());
  writeProperty(VEHICLE_COMMAND_PROP, `${vehicleCommandSequence}|${reference.slice(VEHICLE_PREFIX.length)}`);
  const label = "正在操作后备箱";
  try {
    Toast.makeText.overload(
      "android.content.Context", "java.lang.CharSequence", "int",
    ).call(Toast, contextRef, JavaString.$new(label), Toast.LENGTH_SHORT.value).show();
  } catch (error) {
    log(`vehicle_action_toast_failed action=${reference} error=${shortValue(error)}`);
  }
  log(`vehicle_action_requested id=${reference} sequence=${vehicleCommandSequence}`);
}

function customView(item: SidebarItem): any {
  const existing = customViews.get(item.id);
  if (existing !== undefined) return existing;
  const image = ImageView.$new(contextRef);
  image.setId(View.generateViewId());
  image.setTag(JavaString.$new(CUSTOM_TAG_PREFIX + item.id));
  image.setScaleType(ScaleType.CENTER_INSIDE.value);
  const padding = imagePaddingFor(item);
  image.setPadding(padding, padding, padding, padding);
  customViews.set(item.id, Java.retain(image));
  return image;
}

function applyFixedItem(item: SidebarItem): boolean {
  const snapshot = snapshots.get(item.id);
  if (snapshot === undefined) return false;
  const image = snapshot.view;
  image.setVisibility(item.visible ? View.VISIBLE.value : View.GONE.value);
  setViewAlpha(image, item.visible ? 1 : snapshot.alpha);
  setImageAlpha(image, item.visible ? 255 : snapshot.imageAlpha);
  if (item.id === "navigation_home" && item.visible && snapshot.visibility !== 0) {
    const params = RelativeLayoutParams.$new(80, 80);
    params.addRule(RelativeLayout.ALIGN_PARENT_BOTTOM.value);
    image.setLayoutParams(params);
  }
  if (item.icon !== "original") {
    image.setScaleType(ScaleType.CENTER_INSIDE.value);
    image.setPadding(6, 6, 6, 6);
  } else {
    image.setScaleType(snapshot.scaleType);
    image.setPadding(...snapshot.padding);
  }
  if (!setItemIcon(image, item)) return false;
  applyAction(image, item);
  return true;
}

function mainContainerIsKnown(): boolean {
  const count = Number(mainContainer.getChildCount());
  for (let index = 0; index < count; index += 1) {
    const child = Java.cast(mainContainer.getChildAt(index), View);
    const id = itemId(child);
    if (!MAIN_IDS.includes(id) && !id.startsWith("custom:") && !isVehicleShortcut(id)) {
      log(`main_unknown_child index=${index} class=${safeString(child.getClass().getName())}`);
      return false;
    }
  }
  return true;
}

function applyMainItems(items: SidebarItem[]): boolean {
  if (!mainContainerIsKnown()) return false;
  mainContainer.setAlpha(1);
  const visibleCount = items.filter((item) => item.visible).length;
  const availableHeight = Math.max(Number(mainContainer.getHeight()), 720);
  const itemHeight = Math.max(72,
    Math.min(112, Math.floor(availableHeight / Math.max(visibleCount, 1))));
  mainContainer.removeAllViews();
  for (const item of items) {
    const snapshot = snapshots.get(item.id);
    const image = snapshot === undefined ? customView(item) : snapshot.view;
    image.setLayoutParams(LinearLayoutParams.$new(88, itemHeight));
    image.setVisibility(item.visible ? View.VISIBLE.value : View.GONE.value);
    setViewAlpha(image, item.visible || snapshot === undefined ? 1 : snapshot.alpha);
    setImageAlpha(image, item.visible || snapshot === undefined ? 255 : snapshot.imageAlpha);
    if (item.icon !== "original" || snapshot === undefined) {
      image.setScaleType(ScaleType.CENTER_INSIDE.value);
      const padding = imagePaddingFor(item);
      image.setPadding(padding, padding, padding, padding);
    } else {
      image.setScaleType(snapshot.scaleType);
      image.setPadding(...snapshot.padding);
    }
    if (!setItemIcon(image, item)) return false;
    applyAction(image, item);
    mainContainer.addView(image, LinearLayoutParams.$new(88, itemHeight));
  }
  mainContainer.requestLayout();
  mainContainer.invalidate();
  return true;
}

function appliedView(item: SidebarItem): any | null {
  const snapshot = snapshots.get(item.id);
  if (snapshot !== undefined) return snapshot.view;
  return customViews.get(item.id) || null;
}

function refreshVehicleIcons(): void {
  for (const item of appliedItems.values()) {
    if (!isVehicleShortcut(item.icon)) continue;
    const view = appliedView(item);
    if (view === null || !setItemIcon(view, item)) continue;
    view.invalidate();
  }
}

function syncCampModeIcon(): void {
  if (sceneModeController !== null) sceneModeController.syncStatus();
  if (fogLampController !== null) fogLampController.syncStatus();
  const active = readProperty(CAMP_MODE_ACTIVE_PROP) === "1" ? "1" : "0";
  const theme = isCampNightMode(contextRef) ? "night" : "day";
  if (active === lastCampModeActive && theme === lastCampModeTheme) return;
  lastCampModeActive = active;
  lastCampModeTheme = theme;
  for (const item of appliedItems.values()) {
    if (!isCampModeReference(item.icon)) continue;
    const view = appliedView(item);
    if (view === null || !setItemIcon(view, item)) continue;
    view.invalidate();
  }
  log(`camp_mode_icon_state active=${active} theme=${theme}`);
}

function verifyRenderedVisibleCount(expectedHash: string, reason: string): void {
  if (!applied || readProperty(CONFIG_HASH_PROP) !== expectedHash) return;
  let rendered = 0;
  for (const item of appliedItems.values()) {
    if (!item.visible) continue;
    const view = appliedView(item);
    if (view === null) continue;
    if (view.getDrawable() === null && item.icon === "original") setItemIcon(view, item);
    const drawableReady = view.getDrawable() !== null;
    const visible = Number(view.getVisibility()) === Number(View.VISIBLE.value)
      && Boolean(view.isShown())
      && Number(view.getWidth()) > 0
      && Number(view.getHeight()) > 0
      && drawableReady;
    if (visible) rendered += 1;
    log(`render_check reason=${reason} id=${item.id} visible=${view.getVisibility()}`
      + ` shown=${view.isShown()} bounds=${view.getLeft()},${view.getTop()},`
      + `${view.getRight()},${view.getBottom()} drawable=${drawableReady}`
      + ` rendered=${visible}`);
  }
  writeProperty(VISIBLE_COUNT_PROP, rendered);
  log(`render_count reason=${reason} visible=${rendered}`);
}

function hasExpectedVisibility(view: any, item: SidebarItem): boolean {
  const expectedAlpha = item.visible ? 1 : snapshots.get(item.id)?.alpha ?? 1;
  return Number(view.getVisibility()) === (item.visible
    ? Number(View.VISIBLE.value) : Number(View.GONE.value))
    && Math.abs(viewAlpha(view) - expectedAlpha) < 0.01;
}

function isRenderedConfigCurrent(): boolean {
  if (mainContainer === null) return false;
  const mainItems = Array.from(appliedItems.values())
    .filter((item) => item.zone === "main");
  if (Number(mainContainer.getChildCount()) !== mainItems.length) return false;
  for (let index = 0; index < mainItems.length; index += 1) {
    const item = mainItems[index];
    const view = Java.cast(mainContainer.getChildAt(index), View);
    const expected = appliedView(item);
    if (expected === null || !expected.$isSameObject(view)
        || itemId(view) !== item.id || !hasExpectedVisibility(view, item)
        || (item.visible && view.getDrawable() === null)) return false;
  }
  for (const item of appliedItems.values()) {
    if (item.zone === "main") continue;
    const view = appliedView(item);
    if (view === null || !hasExpectedVisibility(view, item)
        || (item.visible && view.getDrawable() === null)) return false;
  }
  return true;
}

function restoreOriginal(): void {
  if (!applied || snapshots.size !== BUILTIN_IDS.length || mainContainer === null) return;
  applying = true;
  try {
    mainContainer.removeAllViews();
    const originalMain = MAIN_IDS.map((id) => snapshots.get(id)!)
      .sort((left, right) => left.index - right.index);
    for (const snapshot of originalMain) {
      restoreSnapshot(snapshot);
      mainContainer.addView(snapshot.view, snapshot.layoutParams);
    }
    restoreSnapshot(snapshots.get("navigation_user_center")!);
    restoreSnapshot(snapshots.get("navigation_home")!);
    customViews.clear();
    appliedItems.clear();
    appliedActions.clear();
    applied = false;
    writeProperty(CONFIG_HASH_PROP, "");
    writeProperty(ITEM_COUNT_PROP, 0);
    writeProperty(VISIBLE_COUNT_PROP, 0);
    writeProperty(CUSTOM_COUNT_PROP, 0);
    markState("installed");
    log("restore_complete");
  } catch (error) {
    markState("error", shortValue(error));
    log(`restore_failed error=${shortValue(error)}`);
  } finally {
    applying = false;
  }
}

function applyConfig(reason: string, expectedHash = ""): void {
  if (applying) return;
  if (!isEnabled()) {
    restoreOriginal();
    return;
  }
  applying = true;
  try {
    if (!ensureSnapshots()) {
      markState("waiting", "navigation_root_missing");
      return;
    }
    const raw = readConfigText();
    const canonical = canonicalSidebarConfig(raw);
    const parsed = parseSidebarConfig(raw) as SidebarConfig | null;
    if (canonical === null || parsed === null) {
      markState("error", "invalid_config");
      log(`apply_failed reason=${reason} error=invalid_config`);
      return;
    }
    const actualHash = configHash(canonical);
    if (expectedHash && expectedHash !== actualHash) {
      markState("error", "config_hash_mismatch");
      log(`apply_failed reason=${reason} expected=${expectedHash} actual=${actualHash}`);
      return;
    }
    const top = parsed.items.find((item) => item.zone === "top")!;
    const main = parsed.items.filter((item) => item.zone === "main");
    const bottom = parsed.items.find((item) => item.zone === "bottom")!;
    if (!preflight(parsed.items)) throw new Error("sidebar_preflight_rejected");
    appliedItems = new Map(parsed.items.map((item) => [item.id, item]));
    appliedActions.clear();
    if (!applyFixedItem(top) || !applyMainItems(main) || !applyFixedItem(bottom)) {
      throw new Error("sidebar_apply_rejected");
    }
    const summary = sidebarConfigSummary(parsed)!;
    applied = true;
    retryAfter = 0;
    writeProperty(CONFIG_HASH_PROP, actualHash);
    writeProperty(ITEM_COUNT_PROP, summary.total);
    writeProperty(VISIBLE_COUNT_PROP, 0);
    writeProperty(CUSTOM_COUNT_PROP, summary.custom);
    markState("installed");
    log(`apply_complete reason=${reason} hash=${actualHash} items=${summary.total}`
      + ` visible=${summary.visible} custom=${summary.custom}`);
    const verifiedHash = actualHash;
    mainHandler.postDelayed(Java.registerClass({
      name: `com.lingfans.frida.SidebarVerify_${Process.id}_${Date.now()}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: { run(): void { verifyRenderedVisibleCount(verifiedHash, reason); } },
    }).$new(), 300);
  } catch (error) {
    if (snapshots.size === BUILTIN_IDS.length && mainContainer !== null) {
      applied = true;
      restoreOriginal();
    }
    retryAfter = Date.now() + 5000;
    markState("error", shortValue(error));
    log(`apply_failed reason=${reason} error=${shortValue(error)}`);
  } finally {
    applying = false;
  }
}

function poll(): void {
  if (!isEnabled()) {
    restoreOriginal();
    return;
  }
  if (!applied) {
    if (Date.now() >= retryAfter) applyConfig("poll");
    return;
  }
  const root = findNavigationRoot();
  if (root === null) {
    markState("waiting", "navigation_root_missing");
    return;
  }
  if (navigationRoot === null || !navigationRoot.$isSameObject(root)) {
    clearRuntimeState();
    applyConfig("root_recreated");
    return;
  }
  const iconGeneration = readProperty(VEHICLE_ICON_GENERATION_PROP);
  if (iconGeneration && iconGeneration !== lastVehicleIconGeneration) {
    lastVehicleIconGeneration = iconGeneration;
    refreshVehicleIcons();
    log(`vehicle_icons_refreshed generation=${iconGeneration}`);
  }
  syncCampModeIcon();
  if (!isRenderedConfigCurrent()) {
    log("view_drift_detected reapply_config");
    applyConfig("view_drift");
  }
}

function installImageHooks(): void {
  if (imageHooksInstalled) return;
  const setImageResource = ImageView.setImageResource.overload("int");
  const setImageDrawable = ImageView.setImageDrawable.overload(
    "android.graphics.drawable.Drawable",
  );
  setImageResource.implementation = function (resourceId: number): void {
    const item = appliedItems.get(itemId(this));
    if (isEnabled() && item !== undefined && item.icon !== "original") {
      const drawable = isCampModeReference(item.icon)
        ? vehicleIcon(item.icon) : appIcon(item.icon);
      if (drawable !== null) {
        setImageDrawable.call(this, drawable);
        return;
      }
    }
    if (isEnabled() && item !== undefined && item.icon === "original"
        && item.visible && resourceId === 0) {
      const fallback = originalIconDrawable(this, item.id);
      if (fallback !== null) {
        fallback.setAlpha(255);
        setImageDrawable.call(this, fallback);
        setImageAlpha(this, 255);
        return;
      }
    }
    setImageResource.call(this, resourceId);
  };
  setImageDrawable.implementation = function (drawable: any): void {
    const item = appliedItems.get(itemId(this));
    if (isEnabled() && item !== undefined && item.icon !== "original") {
      const replacement = isCampModeReference(item.icon)
        ? vehicleIcon(item.icon) : appIcon(item.icon);
      if (replacement !== null) {
        setImageDrawable.call(this, replacement);
        return;
      }
    }
    if (isEnabled() && item !== undefined && item.icon === "original"
        && item.visible && drawable === null) {
      const fallback = originalIconDrawable(this, item.id);
      if (fallback !== null) {
        fallback.setAlpha(255);
        setImageDrawable.call(this, fallback);
        setImageAlpha(this, 255);
        log(`original_icon_restore id=${item.id} reason=cleared`);
        return;
      }
    }
    setImageDrawable.call(this, drawable);
  };
  imageHooksInstalled = true;
  log("image_hooks_installed methods=setImageResource,setImageDrawable");
}

function registerRuntimeCallbacks(): void {
  clickListener = Java.registerClass({
    name: `com.lingfans.frida.SidebarClick_${HOOK_CLASS_TOKEN}_${Process.id}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: {
      onClick(view: any): void {
        const id = itemId(view);
        const action = appliedActions.get(id) || "none";
        if (action.startsWith("app:")) launch(action);
        else if (isVehicleShortcut(action)) requestVehicleAction(action);
        log(`custom_click id=${id} action=${action}`);
      },
    },
  }).$new();

  const PollRunnable = Java.registerClass({
    name: `com.lingfans.frida.SidebarApply_${HOOK_CLASS_TOKEN}_${Process.id}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: { run(): void { poll(); } },
  });
  const pollRunnable = PollRunnable.$new();

  configReceiver = Java.registerClass({
    name: `com.lingfans.frida.SidebarConfigReceiver_${HOOK_CLASS_TOKEN}_${Process.id}`,
    superClass: Java.use("android.content.BroadcastReceiver"),
    methods: {
      onReceive: {
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_receiverContext: any, intent: any): void {
          const action = safeString(intent.getAction());
          if (action === CONFIG_CHANGED_ACTION) {
            const expectedHash = safeString(intent.getStringExtra("config_hash")).trim();
            if (!/^[0-9a-f]{8}$/.test(expectedHash)) {
              log(`config_notification_rejected hash=${shortValue(expectedHash)}`);
              return;
            }
            applyConfig("broadcast", expectedHash);
            return;
          }
          if (action === VEHICLE_ICON_UPDATED_ACTION) {
            const generation = safeString(intent.getStringExtra("generation")).trim()
              || readProperty(VEHICLE_ICON_GENERATION_PROP);
            if (!generation) {
              log("vehicle_icon_notification_rejected generation_missing");
              return;
            }
            lastVehicleIconGeneration = generation;
            refreshVehicleIcons();
            log(`vehicle_icons_refreshed reason=broadcast generation=${generation}`);
          }
        },
      },
    },
  }).$new();
  const filter = IntentFilter.$new(CONFIG_CHANGED_ACTION);
  filter.addAction(VEHICLE_ICON_UPDATED_ACTION);
  contextRef.registerReceiver.overload(
    "android.content.BroadcastReceiver", "android.content.IntentFilter", "int",
  ).call(contextRef, configReceiver, filter, 2);
  log(`runtime_receiver_registered actions=${CONFIG_CHANGED_ACTION},${VEHICLE_ICON_UPDATED_ACTION}`);

  mainHandler.post(pollRunnable);
  setInterval(() => {
    try {
      mainHandler.post(pollRunnable);
    } catch (error) {
      log(`poll_post_failed error=${shortValue(error)}`);
    }
  }, 1000);
}

if (Java.available) {
  Java.perform(() => {
    try {
      log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
      if (safeString(Java.androidVersion) !== "13") {
        log("unsupported_android_version");
        return;
      }
      SystemProperties = Java.use("android.os.SystemProperties");
      WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
      View = Java.use("android.view.View");
      ViewGroup = Java.use("android.view.ViewGroup");
      ImageView = Java.use("android.widget.ImageView");
      ScaleType = Java.use("android.widget.ImageView$ScaleType");
      LinearLayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
      RelativeLayoutParams = Java.use("android.widget.RelativeLayout$LayoutParams");
      RelativeLayout = Java.use("android.widget.RelativeLayout");
      Handler = Java.use("android.os.Handler");
      Looper = Java.use("android.os.Looper");
      Intent = Java.use("android.content.Intent");
      IntentFilter = Java.use("android.content.IntentFilter");
      JavaString = Java.use("java.lang.String");
      FileInputStream = Java.use("java.io.FileInputStream");
      ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
      Drawable = Java.use("android.graphics.drawable.Drawable");
      BitmapFactory = Java.use("android.graphics.BitmapFactory");
      BitmapDrawable = Java.use("android.graphics.drawable.BitmapDrawable");
      Toast = Java.use("android.widget.Toast");
      if (applicationContext() === null) throw new Error("application_context_missing");
      mainHandler = Handler.$new(Looper.getMainLooper());
      sceneModeController = createSceneModeController({
        context: contextRef,
        systemProperties: SystemProperties,
        toast: Toast,
        javaString: JavaString,
        writeProperty,
        log,
      }, SCENE_MODE_PROFILE);
      fogLampController = createFogLampController({
        context: contextRef,
        systemProperties: SystemProperties,
        toast: Toast,
        javaString: JavaString,
        writeProperty,
        log,
      }, FOG_LAMP_PROFILE);
      installImageHooks();
      registerRuntimeCallbacks();
      log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`);
    } catch (error) {
      markState("error", shortValue(error));
      log(`install_failed error=${shortValue(error)}`);
    }
  });
} else {
  log("java_bridge_loaded_but_vm_unavailable");
}

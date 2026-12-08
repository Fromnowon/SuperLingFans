import Java from "frida-java-bridge";
import {
  canonicalF410sSidebarConfig,
  f410sSidebarConfigSummary,
  parseF410sSidebarConfig,
  type F410sSidebarConfig,
  type F410sSidebarItem,
} from "./systemui_sidebar_f410s_config.mjs";
import { computeF410sSidebarLayout } from "./systemui_sidebar_f410s_layout.mjs";
import {
  createCampDrawable,
  createSceneModeController,
  isCampNightMode,
  type SceneModeProfile,
} from "./systemui_scene_mode_control.ts";

const TAG = "[LINGFANS_SYSTEMUI_SIDEBAR_F410S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "F410S";
const VIEW_CLASS = "com.pateo.systemui.ui.biz.leftnavigation.LefNavigationBarView";
const DOCK_VIEW_CLASS = "com.pateo.systemui.ui.view.LeftDockImageViewSelect";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_sidebar_config.json";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED";
const BUILTIN_IDS = [
  "dock_vehicle",
  "dock_navigation",
  "dock_avm",
  "dock_music",
  "dock_phone",
  "dock_applist",
];
const RESOURCE_TO_ID: Record<string, string> = {
  btn_vehicle: "dock_vehicle",
  btn_navigation: "dock_navigation",
  btn_avm: "dock_avm",
  btn_media: "dock_music",
  btn_call: "dock_phone",
  btn_applist: "dock_applist",
};
const CUSTOM_TAG_PREFIX = "lf_sidebar_f410s:";
const CAMP_MODE_ITEM = "vehicle:camp_mode";
const CAMP_MODE_ACTIVE_PROP = "debug.lf.camp_mode_active";
const CAMP_MODE_ICON_PADDING = 22;
const SCENE_MODE_PROFILE: SceneModeProfile = {
  name: "F410S",
  getCarServiceFallback: 2,
  sceneControlProperty: 557900757,
  sceneStatusProperty: 557900757,
  pcuSceneStatusProperty: null,
  sceneOffValue: 1,
  sceneCampValue: 3,
  sceneCampOnStatus: 4,
  sceneRestOnStatus: 2,
  gearProperty: 0x21405021,
  socProperty: 0x21405294,
  socFallbackProperty: 560001814,
  hybridTypeProperty: null,
  phevHybridTypeValue: "3",
  parkGearValues: [3, 4, 10],
};
const ICON_CANVAS_SIZE = 80;
const ICON_CONTENT_SIZE = 40;
const SELECTED_BACKGROUND_SIZE = 64;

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
const DIAG_PROP = "debug.lf.systemui_sidebar_diag";
const DIAG2_PROP = "debug.lf.systemui_sidebar_diag2";
const DIAG3_PROP = "debug.lf.systemui_sidebar_diag3";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_SIDEBAR_F410S_INSTALLED_VERSION__";

type Snapshot = {
  id: string;
  panel: any;
  panelIndex: number;
  panelVisibility: number;
  panelLayoutParams: any;
  panelClickListener: any | null;
  panelClickable: boolean;
  image: any;
  imageVisibility: number;
  imageLayoutParams: any;
  imageDrawable: any | null;
  imageScaleType: any;
  imagePadding: [number, number, number, number];
};

let SystemProperties: any = null;
let Handler: any = null;
let Looper: any = null;
let IntentFilter: any = null;
let FileInputStream: any = null;
let ByteArrayOutputStream: any = null;
let JavaString: any = null;
let pluginFactory: any = null;
let LefNavigationBarView: any = null;
let SelectStatusManger: any = null;
let CommonUtil: any = null;
let PluginView: any = null;
let PluginImageView: any = null;
let LeftDockImageViewSelect: any = null;
let LinearLayoutParams: any = null;
let MarginLayoutParams: any = null;
let Toast: any = null;
let viewInstance: any = null;
let mainContainer: any = null;
let contextRef: any = null;
let packageManager: any = null;
let mainHandler: any = null;
let applying = false;
let applied = false;
let retryAfter = 0;
let setVisibilityHooked = false;
let foregroundHooked = false;
let themeHooked = false;
let selectedBackgroundColor = -1;
let lastForegroundPackage = "";
let lastCampModeActive = "";
let lastCampModeTheme = "";
let sceneModeController: ReturnType<typeof createSceneModeController> | null = null;
const hiddenViewRefs = new Map<string, any>();
let configReceiver: any = null;
let clickListener: any = null;
const snapshots = new Map<string, Snapshot>();
const customPanels = new Map<string, any>();
const appliedItems = new Map<string, F410sSidebarItem>();
const appliedActions = new Map<string, string>();
const appliedDrawables = new Map<string, any>();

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

function locatePluginFactory(): any {
  for (const loader of Java.enumerateClassLoadersSync()) {
    try {
      const factory = Java.ClassFactory.get(loader);
      factory.use(VIEW_CLASS);
      log(`plugin_loader=${safeString(loader)}`);
      return factory;
    } catch {
      // Continue until the SystemUI plugin ClassLoader is found.
    }
  }
  throw new Error("plugin_class_loader_not_found");
}

function fieldValue(target: any, name: string): any | null {
  try {
    const field = target.getClass().getDeclaredField(name);
    field.setAccessible(true);
    return field.get(target);
  } catch (error) {
    log(`field_read_failed name=${name} error=${shortValue(error)}`);
    return null;
  }
}

function staticInstance(): any | null {
  try {
    const field = LefNavigationBarView.class.getDeclaredField("instance");
    field.setAccessible(true);
    return field.get(null);
  } catch (error) {
    log(`instance_read_failed error=${shortValue(error)}`);
    return null;
  }
}

function resourceEntry(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceEntryName(id)) : "";
  } catch {
    return "";
  }
}

function asView(view: any): any {
  return Java.cast(view, PluginView);
}

function asImage(view: any): any {
  return Java.cast(view, PluginImageView);
}

function currentView(): any | null {
  try {
    const instance = staticInstance();
    if (instance === null) return null;
    const binding = fieldValue(instance, "mBinding");
    if (binding === null) return null;
    const rawRoot = fieldValue(binding, "rootPanel");
    return rawRoot === null ? null : Java.cast(rawRoot, Java.use("android.view.ViewGroup"));
  } catch (error) {
    log(`root_read_failed error=${shortValue(error)}`);
    return null;
  }
}

function clearRuntimeState(): void {
  mainContainer = null;
  snapshots.clear();
  customPanels.clear();
  appliedItems.clear();
  appliedActions.clear();
  appliedDrawables.clear();
  applied = false;
}

function snapshotBuiltin(id: string, root: any): Snapshot | null {
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    const panel = asView(root);
    const image = asImage(root);
    const parent = Java.cast(panel.getParent(), ViewGroup);
    return {
      id,
      panel: Java.retain(panel),
      panelIndex: Number(parent.indexOfChild(panel)),
      panelVisibility: Number(panel.getVisibility()),
      panelLayoutParams: Java.retain(panel.getLayoutParams()),
      panelClickListener: readClickListener(panel),
      panelClickable: Boolean(panel.isClickable()),
      image: Java.retain(image),
      imageVisibility: Number(image.getVisibility()),
      imageLayoutParams: Java.retain(image.getLayoutParams()),
      imageDrawable: cloneDrawable(image.getDrawable(), image.getResources()),
      imageScaleType: Java.retain(image.getScaleType()),
      imagePadding: [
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

function readClickListener(view: any): any | null {
  try {
    const infoField = PluginView.class.getDeclaredField("mListenerInfo");
    infoField.setAccessible(true);
    const info = infoField.get(view);
    if (info === null) return null;
    const listenerField = info.getClass().getDeclaredField("mOnClickListener");
    listenerField.setAccessible(true);
    const listener = listenerField.get(info);
    return listener === null ? null : Java.retain(listener);
  } catch (error) {
    log(`listener_read_failed id=${resourceEntry(view)} error=${shortValue(error)}`);
    return null;
  }
}

function cloneDrawable(drawable: any, resources: any): any | null {
  if (drawable === null) return null;
  try {
    const state = drawable.getConstantState();
    if (state !== null) return state.newDrawable(resources).mutate();
  } catch {
    // Some OEM drawables do not expose a reusable constant state.
  }
  try {
    return Java.retain(drawable);
  } catch {
    return drawable;
  }
}

function ensureSnapshots(): boolean {
  const root = currentView();
  if (root === null) return false;
  if (mainContainer !== null && mainContainer.$isSameObject(root)
      && snapshots.size === BUILTIN_IDS.length) return true;
  clearRuntimeState();
  mainContainer = Java.retain(root);
  const ViewGroup = Java.use("android.view.ViewGroup");
  const group = Java.cast(root, ViewGroup);
  const count = Number(group.getChildCount());
  const byId = new Map<string, any>();
  for (let index = 0; index < count; index += 1) {
    const child = asView(group.getChildAt(index));
    const id = RESOURCE_TO_ID[resourceEntry(child)];
    if (id !== undefined) byId.set(id, child);
  }
  if (byId.size !== BUILTIN_IDS.length) {
    log(`snapshots_missing found=${byId.size} expected=${BUILTIN_IDS.length}`);
    clearRuntimeState();
    return false;
  }
  for (const id of BUILTIN_IDS) {
    const snapshot = snapshotBuiltin(id, byId.get(id));
    if (snapshot === null) {
      clearRuntimeState();
      return false;
    }
    snapshots.set(id, snapshot);
  }
  const parent = Java.cast(asView(snapshots.get(BUILTIN_IDS[0])!.panel).getParent(), ViewGroup);
  if (!parent.$isSameObject(root)) {
    log(`panel_parent_mismatch`);
    clearRuntimeState();
    return false;
  }
  log(`snapshots_ready count=${snapshots.size}`);
  return true;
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
    try { if (input !== null) input.close(); } catch { /* Already closed. */ }
    try { if (output !== null) output.close(); } catch { /* Already closed. */ }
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

function appReferencePackage(reference: string): string {
  return reference.startsWith("app:") ? reference.slice("app:".length) : "";
}

function isCampModeReference(reference: string): boolean {
  return reference === CAMP_MODE_ITEM;
}

function appIcon(reference: string): any | null {
  const packageName = appReferencePackage(reference);
  if (!packageName) return null;
  try {
    return packageManager.getApplicationIcon(packageName);
  } catch (error) {
    log(`app_icon_failed package=${packageName} error=${shortValue(error)}`);
    return null;
  }
}

function campModeDrawable(active: boolean): any | null {
  return createCampDrawable(contextRef, active);
}

function campModeLevels(): any | null {
  const normal = campModeDrawable(false);
  const active = campModeDrawable(true);
  if (normal === null || active === null) return null;
  const levels = Java.use("android.graphics.drawable.LevelListDrawable").$new();
  levels.addLevel(0, 0, normal);
  levels.addLevel(1, 1, active);
  levels.setLevel(readProperty(CAMP_MODE_ACTIVE_PROP) === "1" ? 1 : 0);
  return levels;
}

function currentSelectedBackgroundColor(): number {
  const fallback = Number(Java.use("android.graphics.Color").WHITE.value);
  const snapshot = snapshots.get("dock_applist");
  if (snapshot === undefined) return fallback;
  try {
    const source = asImage(snapshot.image).getDrawable();
    const drawable = cloneDrawable(source, asImage(snapshot.image).getResources());
    if (drawable === null) return fallback;
    drawable.setLevel(1);
    const Bitmap = Java.use("android.graphics.Bitmap");
    const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
    const bitmap = Bitmap.createBitmap(ICON_CANVAS_SIZE, ICON_CANVAS_SIZE,
      BitmapConfig.ARGB_8888.value);
    const canvas = Java.use("android.graphics.Canvas").$new(bitmap);
    drawable.setBounds(0, 0, ICON_CANVAS_SIZE, ICON_CANVAS_SIZE);
    drawable.draw(canvas);
    const sampled = Number(bitmap.getPixel(ICON_CANVAS_SIZE / 2, 12));
    return ((sampled >>> 24) & 0xff) >= 0xc0 ? sampled : fallback;
  } catch (error) {
    log(`selected_background_sample_failed error=${shortValue(error)}`);
    return fallback;
  }
}

function renderAppIconLevel(drawable: any, selected: boolean): any {
  const Bitmap = Java.use("android.graphics.Bitmap");
  const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
  const bitmap = Bitmap.createBitmap(ICON_CANVAS_SIZE, ICON_CANVAS_SIZE,
    BitmapConfig.ARGB_8888.value);
  const canvas = Java.use("android.graphics.Canvas").$new(bitmap);
  if (selected) {
    const paint = Java.use("android.graphics.Paint").$new(1);
    paint.setColor(selectedBackgroundColor);
    canvas.drawCircle(ICON_CANVAS_SIZE / 2, ICON_CANVAS_SIZE / 2,
      SELECTED_BACKGROUND_SIZE / 2, paint);
  }
  const inset = (ICON_CANVAS_SIZE - ICON_CONTENT_SIZE) / 2;
  drawable.setBounds(inset, inset, inset + ICON_CONTENT_SIZE, inset + ICON_CONTENT_SIZE);
  drawable.draw(canvas);
  return Java.use("android.graphics.drawable.BitmapDrawable")
    .$new(contextRef.getResources(), bitmap);
}

function appIconLevels(drawable: any): any {
  const levels = Java.use("android.graphics.drawable.LevelListDrawable").$new();
  levels.addLevel(0, 0, renderAppIconLevel(drawable, false));
  levels.addLevel(1, 1, renderAppIconLevel(drawable, true));
  levels.setLevel(0);
  return levels;
}

function foregroundPackage(): string {
  try {
    const originalPackage = safeString(CommonUtil.getTopAppPkgName(contextRef));
    if (originalPackage) return originalPackage;
  } catch (error) {
    log(`oem_foreground_read_failed error=${shortValue(error)}`);
  }
  try {
    const activityManager = contextRef.getSystemService("activity");
    const tasks = activityManager.getRunningTasks(1);
    if (tasks === null || Number(tasks.size()) < 1) return "";
    const RunningTaskInfo = Java.use("android.app.ActivityManager$RunningTaskInfo");
    const task = Java.cast(tasks.get(0), RunningTaskInfo);
    const topActivity = task.topActivity.value;
    return topActivity === null ? "" : safeString(topActivity.getPackageName());
  } catch (error) {
    log(`foreground_read_failed error=${shortValue(error)}`);
    return "";
  }
}

function syncCustomSelection(packageName = ""): void {
  const currentPackage = packageName || foregroundPackage();
  const levels: string[] = [];
  for (const item of appliedItems.values()) {
    if (!item.id.startsWith("custom:")) continue;
    const panel = customPanels.get(item.id);
    if (panel === undefined) continue;
    const selected = item.id.slice("custom:".length) === currentPackage;
    const image = asImage(panel);
    const expectedLevel = selected ? 1 : 0;
    image.setImageLevel(expectedLevel);
    const drawable = image.getDrawable();
    const actualLevel = drawable === null ? -1 : Number(drawable.getLevel());
    levels.push(`${item.id.slice("custom:".length)}:${expectedLevel}/${actualLevel}`);
  }
  writeProperty(DIAG3_PROP,
    `foreground=${currentPackage || "none"} levels=${levels.join(",") || "none"}`);
  if (currentPackage !== lastForegroundPackage) {
    lastForegroundPackage = currentPackage;
    log(`foreground_selection package=${currentPackage || "none"}`);
  }
}

function syncCampModeIcon(): void {
  if (sceneModeController !== null) sceneModeController.syncStatus();
  const active = readProperty(CAMP_MODE_ACTIVE_PROP) === "1" ? "1" : "0";
  const theme = isCampNightMode(contextRef) ? "night" : "day";
  if (active === lastCampModeActive && theme === lastCampModeTheme) return;
  lastCampModeActive = active;
  lastCampModeTheme = theme;
  for (const item of appliedItems.values()) {
    if (!isCampModeReference(item.icon)) continue;
    const panel = panelFor(item);
    const image = asImage(imageFor(panel, item));
    if (!setItemIcon(image, item)) continue;
    image.invalidate();
  }
  log(`camp_mode_icon_state active=${active} theme=${theme}`);
}

function launchApp(reference: string): void {
  const packageName = appReferencePackage(reference);
  if (!packageName) return;
  try {
    const intent = packageManager.getLaunchIntentForPackage(packageName);
    if (intent === null) throw new Error("launch_intent_missing");
    intent.addFlags(0x10000000);
    contextRef.startActivity(intent);
    log(`app_launched package=${packageName}`);
  } catch (error) {
    log(`app_launch_failed package=${packageName} error=${shortValue(error)}`);
  }
}

function requestCampModeAction(): void {
  if (sceneModeController === null) {
    log("camp_mode_controller_unavailable");
    return;
  }
  sceneModeController.toggle();
  log(`camp_mode_direct_action active=${readProperty(CAMP_MODE_ACTIVE_PROP) === "1"}`);
}

function applyAction(panel: any, image: any, item: F410sSidebarItem): void {
  const snapshot = snapshots.get(item.id);
  const view = asView(panel);
  if (item.action === "original" && snapshot !== undefined) {
    view.setOnClickListener(snapshot.panelClickListener);
    view.setClickable(snapshot.panelClickable);
    appliedActions.delete(item.id);
    return;
  }
  if (item.action === "none") {
    view.setOnClickListener(null);
    view.setClickable(false);
    appliedActions.set(item.id, "none");
    return;
  }
  view.setOnClickListener(clickListener);
  view.setClickable(true);
  appliedActions.set(item.id, item.action);
}

function setItemIcon(image: any, item: F410sSidebarItem): boolean {
  const snapshot = snapshots.get(item.id);
  const imageView = asImage(image);
  if (item.icon === "original" && snapshot !== undefined) {
    const drawable = cloneDrawable(snapshot.imageDrawable, imageView.getResources());
    if (drawable === null) return false;
    imageView.setImageDrawable(drawable);
    imageView.setScaleType(snapshot.imageScaleType);
    imageView.setPadding(...snapshot.imagePadding);
    appliedDrawables.delete(item.id);
    return true;
  }
  const drawable = isCampModeReference(item.icon)
    ? campModeLevels() : appIcon(item.icon);
  if (drawable === null) return false;
  const levelDrawable = isCampModeReference(item.icon) ? drawable : appIconLevels(drawable);
  imageView.setImageDrawable(levelDrawable);
  const ScaleType = Java.use("android.widget.ImageView$ScaleType");
  const campMode = isCampModeReference(item.icon);
  imageView.setScaleType(campMode ? ScaleType.CENTER_INSIDE.value : ScaleType.CENTER.value);
  const density = Number(contextRef.getResources().getDisplayMetrics().density.value);
  const horizontalPadding = Math.round(density * (campMode ? CAMP_MODE_ICON_PADDING : 4));
  imageView.setPadding(horizontalPadding, campMode ? horizontalPadding : 0,
    horizontalPadding, campMode ? horizontalPadding : 0);
  appliedDrawables.set(item.id, Java.retain(levelDrawable));
  return true;
}

function customPanel(item: F410sSidebarItem): any {
  const existing = customPanels.get(item.id);
  if (existing !== undefined) return existing;
  const panel = LeftDockImageViewSelect.$new(contextRef);
  const view = asView(panel);
  const StringClass = Java.use("java.lang.String");
  view.setTag(StringClass.$new(`${CUSTOM_TAG_PREFIX}${item.id}`));
  customPanels.set(item.id, Java.retain(view));
  return view;
}

function itemId(panel: any): string {
  const view = asView(panel);
  const tag = safeString(view.getTag());
  if (tag.startsWith(CUSTOM_TAG_PREFIX)) return tag.slice(CUSTOM_TAG_PREFIX.length);
  const entry = resourceEntry(view);
  return RESOURCE_TO_ID[entry] ?? entry;
}

function panelFor(item: F410sSidebarItem): any {
  const snapshot = snapshots.get(item.id);
  return snapshot === undefined ? customPanel(item) : snapshot.panel;
}

function imageFor(panel: any, item: F410sSidebarItem): any {
  const snapshot = snapshots.get(item.id);
  return snapshot === undefined ? panel : snapshot.image;
}

function buttonSize(): number {
  const template = snapshots.get(BUILTIN_IDS[0])!;
  const width = Number(asView(template.panel).getLayoutParams().width.value);
  const currentWidth = Math.max(Number(asView(mainContainer).getWidth()),
    Number(asView(mainContainer).getMeasuredWidth()));
  const density = Number(contextRef.getResources().getDisplayMetrics().density.value);
  return Math.max(64, Math.round(density * ((currentWidth > 0 ? currentWidth : width)
    / density)));
}

function expandContainerToSidebarWindow(): void {
  if (mainContainer === null) return;
  const root = asView(mainContainer.getRootView());
  const rootLocation = Java.array("int", [0, 0]);
  const containerLocation = Java.array("int", [0, 0]);
  root.getLocationOnScreen(rootLocation);
  mainContainer.getLocationOnScreen(containerLocation);
  const density = Number(contextRef.getResources().getDisplayMetrics().density.value);
  const targetTop = Math.round(density * 60);
  const rootBottom = Number(rootLocation[1]) + Number(root.getHeight())
    - Number(root.getPaddingBottom());
  const currentTop = Number(containerLocation[1]);
  const desiredHeight = Math.max(0, rootBottom - targetTop);
  const translation = Number(mainContainer.getTranslationY())
    + targetTop - currentTop;
  mainContainer.setTranslationY(translation);
  const params = mainContainer.getLayoutParams();
  if (params !== null && Number(params.height.value) !== desiredHeight) {
    params.height = desiredHeight;
    mainContainer.setLayoutParams(params);
  }
  mainContainer.requestLayout();
}

function availableLayoutHeight(): number {
  const container = asView(mainContainer);
  const root = asView(container.getRootView());
  const containerLocation = Java.array("int", [0, 0]);
  const rootLocation = Java.array("int", [0, 0]);
  const Rect = Java.use("android.graphics.Rect");
  const visibleFrame = Rect.$new();
  container.getLocationOnScreen(containerLocation);
  root.getLocationOnScreen(rootLocation);
  const rootBottom = Number(rootLocation[1]) + Number(root.getHeight())
    - Number(root.getPaddingBottom());
  const visible = root.getGlobalVisibleRect(visibleFrame)
    ? Number(visibleFrame.bottom.value) : rootBottom;
  const safeBottom = Math.min(rootBottom, visible);
  return Math.max(0, safeBottom - Number(containerLocation[1]));
}

function sidebarLayout(items: F410sSidebarItem[]): any | null {
  expandContainerToSidebarWindow();
  const visibleCount = items.filter((item) => item.visible).length;
  const density = Number(contextRef.getResources().getDisplayMetrics().density.value);
  return computeF410sSidebarLayout(availableLayoutHeight(), visibleCount,
    buttonSize(), Math.round(density * 56), Math.round(density * 4), Math.round(density * 4));
}

function itemLayoutParams(size: number, topMargin: number): any {
  const params = LinearLayoutParams.$new(size, size);
  params.setMargins(0, topMargin, 0, 0);
  return params;
}

function applyItems(items: F410sSidebarItem[]): boolean {
  const layout = sidebarLayout(items);
  if (layout === null) {
    writeProperty(DIAG2_PROP, "layout_waiting");
    return false;
  }
  mainContainer.removeAllViews();
  customPanels.clear();
  hiddenViewRefs.clear();
  selectedBackgroundColor = currentSelectedBackgroundColor();
  for (const item of items) {
    if (!item.visible) {
      const snapshot = snapshots.get(item.id);
      if (snapshot !== undefined) {
        hiddenViewRefs.set(item.id, Java.retain(asView(snapshot.panel)));
      }
    }
  }
  let visibleIndex = 0;
  for (const item of items) {
    const panel = panelFor(item);
    const image = imageFor(panel, item);
    const snapshot = snapshots.get(item.id);
    const view = asView(panel);
    const imageView = asImage(image);
    const topMargin = item.visible ? Number(layout.topMargins[visibleIndex++]) : 0;
    const layoutParams = itemLayoutParams(Number(layout.buttonSize), topMargin);
    view.setLayoutParams(layoutParams);
    view.setVisibility(item.visible ? Java.use("android.view.View").VISIBLE.value
      : Java.use("android.view.View").GONE.value);
    if (snapshot !== undefined) {
      imageView.setVisibility(snapshot.imageVisibility);
    } else {
      imageView.setVisibility(Java.use("android.view.View").VISIBLE.value);
    }
    if (!setItemIcon(image, item)) return false;
    if (Number(layout.buttonSize) < buttonSize()) {
      imageView.setScaleType(Java.use("android.widget.ImageView$ScaleType").CENTER_INSIDE.value);
    }
    applyAction(view, imageView, item);
    mainContainer.addView(view, layoutParams);
  }
  writeProperty(DIAG2_PROP, `layout height=${availableLayoutHeight()}`
    + ` size=${layout.buttonSize} gaps=${layout.topMargins.join(",")}`
    + ` bottom=${layout.bottomGap}`);
  syncCustomSelection();
  mainContainer.requestLayout();
  mainContainer.invalidate();
  return true;
}

function restoreSnapshot(snapshot: Snapshot): void {
  const view = asView(snapshot.panel);
  const imageView = asImage(snapshot.image);
  view.setVisibility(snapshot.panelVisibility);
  view.setLayoutParams(snapshot.panelLayoutParams);
  view.setOnClickListener(snapshot.panelClickListener);
  view.setClickable(snapshot.panelClickable);
  imageView.setVisibility(snapshot.imageVisibility);
  imageView.setLayoutParams(snapshot.imageLayoutParams);
  imageView.setImageDrawable(cloneDrawable(snapshot.imageDrawable, imageView.getResources()));
  imageView.setScaleType(snapshot.imageScaleType);
  imageView.setPadding(...snapshot.imagePadding);
}

function restoreOriginal(): void {
  if (!applied || mainContainer === null || snapshots.size !== BUILTIN_IDS.length) return;
  applying = true;
  try {
    mainContainer.removeAllViews();
    const ordered = Array.from(snapshots.values())
      .sort((left, right) => left.panelIndex - right.panelIndex);
    for (const snapshot of ordered) {
      restoreSnapshot(snapshot);
      mainContainer.addView(snapshot.panel, snapshot.panelLayoutParams);
    }
    customPanels.clear();
    appliedItems.clear();
    appliedActions.clear();
    appliedDrawables.clear();
    hiddenViewRefs.clear();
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

function renderedConfigCurrent(items: F410sSidebarItem[]): boolean {
  if (mainContainer === null) {
    log("drift_detail container_missing");
    return false;
  }
  const ViewGroup = Java.use("android.view.ViewGroup");
  const group = Java.cast(mainContainer, ViewGroup);
  const childCount = Number(group.getChildCount());
  if (childCount !== items.length) {
    log(`drift_detail child_count=${childCount} expected=${items.length}`);
    writeProperty(DIAG_PROP, `drift:child_count:${childCount}:${items.length}`);
    return false;
  }
  const layout = sidebarLayout(items);
  if (layout === null) {
    log("drift_detail layout_not_ready");
    return false;
  }
  const View = Java.use("android.view.View");
  let visibleIndex = 0;
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    const panel = asView(group.getChildAt(index));
    const image = asImage(imageFor(panel, item));
    const actualId = itemId(panel);
    const actualVisibility = Number(panel.getVisibility());
    const expectedVisibility = item.visible ? Number(View.VISIBLE.value)
      : Number(View.GONE.value);
    const params = panel.getLayoutParams();
    const margins = Java.cast(params, MarginLayoutParams);
    const expectedTopMargin = item.visible
      ? Number(layout.topMargins[visibleIndex++]) : 0;
    const actualWidth = Number(params.width.value);
    const actualHeight = Number(params.height.value);
    const actualTopMargin = Number(margins.topMargin.value);
    if (actualId !== item.id || actualVisibility !== expectedVisibility) {
      log(`drift_detail index=${index} expected_id=${item.id} actual_id=${actualId}`
        + ` visibility=${actualVisibility}/${expectedVisibility}`);
      writeProperty(DIAG_PROP,
        `drift:${index}:${item.id}:${actualId}:${actualVisibility}:${expectedVisibility}`);
      return false;
    }
    if (actualWidth !== Number(layout.buttonSize)
        || actualHeight !== Number(layout.buttonSize)
        || actualTopMargin !== expectedTopMargin) {
      log(`drift_detail layout index=${index} id=${item.id}`
        + ` size=${actualWidth}x${actualHeight}/${layout.buttonSize}`
        + ` top_margin=${actualTopMargin}/${expectedTopMargin}`);
      return false;
    }
    if (item.icon !== "original") {
      const expected = appliedDrawables.get(item.id);
      const current = image.getDrawable();
      if (expected === undefined || current === null
          || (expected.$isSameObject !== undefined && !expected.$isSameObject(current))) {
        log(`drift_detail custom_icon index=${index} id=${item.id}`);
        return false;
      }
    }
  }
  return true;
}

function verifyRendered(items: F410sSidebarItem[], hash: string, reason: string): void {
  if (!applied || readProperty(CONFIG_HASH_PROP) !== hash) return;
  const previousVisible = Number(readProperty(VISIBLE_COUNT_PROP) || "0");
  const ViewGroup = Java.use("android.view.ViewGroup");
  const group = Java.cast(mainContainer, ViewGroup);
  let visible = 0;
  const View = Java.use("android.view.View");
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    if (!item.visible) continue;
    const panel = asView(group.getChildAt(index));
    const image = asImage(imageFor(panel, item));
    const attached = Boolean(panel.isShown());
    const ready = image.getDrawable() !== null
      && Number(panel.getVisibility()) === Number(View.VISIBLE.value)
      && (!attached || Number(panel.getWidth()) > 0 && Number(panel.getHeight()) > 0
        && Number(image.getWidth()) > 0 && Number(image.getHeight()) > 0);
    if (ready) visible += 1;
    if (reason !== "poll") {
      log(`render_check reason=${reason} id=${item.id} ready=${ready}`
        + ` panel=${panel.getWidth()}x${panel.getHeight()}`);
    }
  }
  writeProperty(VISIBLE_COUNT_PROP, visible);
  writeProperty(DIAG_PROP, `verify:${visible}/${items.length}:${reason}`);
  if (reason !== "poll" || previousVisible !== visible) {
    log(`render_count reason=${reason} visible=${visible}`);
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
      markState("waiting", "sidebar_root_missing");
      return;
    }
    const raw = readConfigText();
    const canonical = canonicalF410sSidebarConfig(raw);
    const parsed = parseF410sSidebarConfig(raw) as F410sSidebarConfig | null;
    if (canonical === null || parsed === null) throw new Error("invalid_config");
    const actualHash = configHash(canonical);
    if (expectedHash && expectedHash !== actualHash) throw new Error("config_hash_mismatch");
    appliedItems.clear();
    appliedActions.clear();
    appliedDrawables.clear();
    for (const item of parsed.items) appliedItems.set(item.id, item);
    if (!applyItems(parsed.items)) throw new Error("sidebar_apply_rejected");
    const summary = f410sSidebarConfigSummary(parsed)!;
    applied = true;
    retryAfter = 0;
    writeProperty(CONFIG_HASH_PROP, actualHash);
    writeProperty(ITEM_COUNT_PROP, summary.total);
    writeProperty(VISIBLE_COUNT_PROP, 0);
    writeProperty(CUSTOM_COUNT_PROP, summary.custom);
    markState("installed");
    log(`apply_complete reason=${reason} hash=${actualHash} items=${summary.total}`
      + ` visible=${summary.visible} custom=${summary.custom}`);
    const VerifyRunnable = Java.registerClass({
      name: `com.lingfans.frida.SidebarF410sVerify_${Process.id}_${Date.now()}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: { run(): void { verifyRendered(parsed.items, actualHash, reason); } },
    });
    mainHandler.postDelayed(VerifyRunnable.$new(), 300);
  } catch (error) {
    if (applied) restoreOriginal();
    retryAfter = Date.now() + 3000;
    markState("error", shortValue(error));
    writeProperty(DIAG_PROP, `apply_failed:${safeString(error)}`);
    log(`apply_failed reason=${reason} error=${shortValue(error)}`);
  } finally {
    applying = false;
  }
}

function poll(): void {
  try {
    if (!isEnabled()) {
      restoreOriginal();
      return;
    }
    if (!applied) {
      if (Date.now() >= retryAfter) applyConfig("poll");
      return;
    }
    const root = currentView();
    if (root === null) {
      markState("waiting", "sidebar_root_missing");
      return;
    }
    if (mainContainer === null || !mainContainer.$isSameObject(root)) {
      log("root_recreated_detected");
      clearRuntimeState();
      applyConfig("root_recreated");
      return;
    }
    const items = Array.from(appliedItems.values());
    syncCustomSelection();
    syncCampModeIcon();
    if (!renderedConfigCurrent(items)) {
      log("view_drift_detected");
      applyConfig("view_drift");
    } else {
      verifyRendered(items, readProperty(CONFIG_HASH_PROP), "poll");
    }
  } catch (error) {
    log(`poll_failed error=${shortValue(error)}`);
    writeProperty(DIAG_PROP, `poll_failed:${shortValue(error)}`);
  }
}

function registerCallbacks(): void {
  clickListener = Java.registerClass({
    name: `com.lingfans.frida.SidebarF410sClick_${Process.id}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: {
      onClick(view: any): void {
        const id = itemId(asView(view));
        writeProperty("debug.lf.sidebar_last_click", id);
        const action = appliedActions.get(id) || "none";
        if (isCampModeReference(action)) requestCampModeAction();
        else if (action.startsWith("app:")) launchApp(action);
        log(`custom_click id=${id} action=${action}`);
      },
    },
  }).$new();

  configReceiver = Java.registerClass({
    name: `com.lingfans.frida.SidebarF410sReceiver_${Process.id}`,
    superClass: Java.use("android.content.BroadcastReceiver"),
    methods: {
      onReceive: {
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_receiverContext: any, intent: any): void {
          const expectedHash = safeString(intent.getStringExtra("config_hash")).trim();
          writeProperty(DIAG_PROP, `broadcast_received hash=${expectedHash}`);
          if (!/^[0-9a-f]{8}$/.test(expectedHash)) {
            log(`config_notification_rejected hash=${shortValue(expectedHash)}`);
            return;
          }
          applyConfig("broadcast", expectedHash);
        },
      },
    },
  }).$new();
  contextRef.registerReceiver(configReceiver, IntentFilter.$new(CONFIG_CHANGED_ACTION));

  if (!foregroundHooked) {
    foregroundHooked = true;
    const handleTopActivityChange = SelectStatusManger.handleTopActivityChange
      .overload("java.lang.String", "java.lang.String");
    handleTopActivityChange.implementation = function (packageName: any, type: any): void {
      handleTopActivityChange.call(this, packageName, type);
      try {
        syncCustomSelection(safeString(packageName));
      } catch (error) {
        log(`foreground_selection_failed error=${shortValue(error)}`);
      }
    };
    log("hook_installed SelectStatusManger.handleTopActivityChange");
  }

  if (!themeHooked) {
    themeHooked = true;
    const onThemeUpdate = LefNavigationBarView.onThemeUpdate.overload("java.lang.String");
    onThemeUpdate.implementation = function (theme: any): void {
      onThemeUpdate.call(this, theme);
      try {
        if (isEnabled()) applyConfig("theme_changed");
      } catch (error) {
        log(`theme_reapply_failed error=${shortValue(error)}`);
      }
    };
    log("hook_installed LefNavigationBarView.onThemeUpdate");
  }

  if (!setVisibilityHooked) {
    setVisibilityHooked = true;
    const ViewGone = Java.use("android.view.View").GONE.value;
    const setVisibility = LeftDockImageViewSelect.setVisibility.overload("int");
    setVisibility.implementation = function (visibility: any): any {
      const result = setVisibility.call(this, visibility);
      try {
        for (const [id, ref] of hiddenViewRefs) {
          if (ref.$isSameObject(this) && Number(visibility) !== Number(ViewGone)) {
            setVisibility.call(this, ViewGone);
            writeProperty(DIAG2_PROP, `visibility_guarded id=${id} requested=${visibility}`);
            log(`visibility_guarded id=${id} requested=${visibility}`);
            break;
          }
        }
      } catch (error) {
        log(`visibility_guard_failed error=${shortValue(error)}`);
        writeProperty(DIAG_PROP, `visibility_guard_failed:${shortValue(error)}`);
      }
      return result;
    };
    log("hook_installed View.setVisibility");
  }

  const newInstance = LefNavigationBarView.newInstance.overload("android.content.Context");
  newInstance.implementation = function (context: any): any {
    const result = newInstance.call(this, context);
    try {
      mainHandler.post(Java.registerClass({
        name: `com.lingfans.frida.SidebarF410sCreated_${Process.id}_${Date.now()}`,
        implements: [Java.use("java.lang.Runnable")],
        methods: {
          run(): void {
            clearRuntimeState();
            applyConfig("view_created");
          },
        },
      }).$new());
    } catch (error) {
      log(`created_notify_failed error=${shortValue(error)}`);
    }
    return result;
  };

  const PollRunnable = Java.registerClass({
    name: `com.lingfans.frida.SidebarF410sPoll_${Process.id}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: { run(): void { poll(); } },
  });
  const pollRunnable = PollRunnable.$new();
  mainHandler.post(pollRunnable);
  setInterval(() => {
    try { mainHandler.post(pollRunnable); } catch (error) {
      log(`poll_post_failed error=${shortValue(error)}`);
    }
  }, 1000);
  log(`runtime_receiver_registered action=${CONFIG_CHANGED_ACTION}`);
}

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
      if (safeString(Java.androidVersion) !== "9") {
        log("unsupported_android_version");
        return;
      }
      SystemProperties = Java.use("android.os.SystemProperties");
      if (readProperty(STATE_PROP) === "installed"
          && readProperty(PID_PROP) === String(Process.id)
          && readProperty(VERSION_PROP) === HOOK_VERSION) {
        log("hooks_already_installed");
        return;
      }
      const globals = globalThis as Record<string, unknown>;
      if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
        log("hooks_already_installed");
        return;
      }
      globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
      Handler = Java.use("android.os.Handler");
      Looper = Java.use("android.os.Looper");
      IntentFilter = Java.use("android.content.IntentFilter");
      FileInputStream = Java.use("java.io.FileInputStream");
      ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
      JavaString = Java.use("java.lang.String");
      Toast = Java.use("android.widget.Toast");
      pluginFactory = locatePluginFactory();
      LefNavigationBarView = pluginFactory.use(VIEW_CLASS);
      SelectStatusManger = pluginFactory.use("com.pateo.systemui.ui.biz.SelectStatusManger");
      CommonUtil = pluginFactory.use("com.pateo.repository.utils.CommonUtil");
      PluginView = pluginFactory.use("android.view.View");
      PluginImageView = pluginFactory.use("android.widget.ImageView");
      LeftDockImageViewSelect = pluginFactory.use(DOCK_VIEW_CLASS);
      LinearLayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
      MarginLayoutParams = Java.use("android.view.ViewGroup$MarginLayoutParams");
      const instance = staticInstance();
      if (instance === null) {
        markState("waiting", "sidebar_view_missing");
        log("view_not_created_yet");
      } else {
        const binding = fieldValue(instance, "mBinding");
        const rawRoot = binding === null ? null : fieldValue(binding, "rootPanel");
        if (rawRoot !== null) {
          mainContainer = Java.retain(Java.cast(rawRoot, Java.use("android.view.ViewGroup")));
          const rootView = asView(mainContainer);
          contextRef = Java.retain(rootView.getContext());
        }
      }
      if (contextRef === null) {
        throw new Error("sidebar_context_missing");
      }
      packageManager = Java.retain(contextRef.getPackageManager());
      mainHandler = Handler.$new(Looper.getMainLooper());
      sceneModeController = createSceneModeController({
        context: contextRef,
        systemProperties: SystemProperties,
        toast: Toast,
        javaString: JavaString,
        writeProperty,
        log,
      }, SCENE_MODE_PROFILE);
      registerCallbacks();
      markState("installed");
      log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`);
      mainHandler.post(Java.registerClass({
        name: `com.lingfans.frida.SidebarF410sInitial_${Process.id}_${Date.now()}`,
        implements: [Java.use("java.lang.Runnable")],
        methods: { run(): void { applyConfig("initial"); } },
      }).$new());
    } catch (error) {
      markState("error", shortValue(error));
      log(`install_failed error=${shortValue(error)}`);
    }
  });
}

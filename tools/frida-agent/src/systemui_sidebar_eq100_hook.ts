import Java from "frida-java-bridge";
import {
  canonicalF510cSidebarConfig,
  f510cSidebarConfigSummary,
  parseF510cSidebarConfig,
  type F510cSidebarConfig,
  type F510cSidebarItem,
} from "./systemui_sidebar_f510c_config.mjs";

const TAG = "[LINGFANS_SYSTEMUI_SIDEBAR_EQ100]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "EQ100";
const SIDEBAR_CLASS = "com.android.systemui.plugin.sidebar.SidebarManager";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_sidebar_config.json";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED";
const BUILTIN_IDS = [
  "dock_search",
  "dock_phone",
  "dock_avm",
  "dock_navigation",
  "dock_music",
  "dock_control",
  "dock_site",
  "dock_split",
];
const CUSTOM_TAG_PREFIX = "lf_sidebar_eq100:";

const STATE_PROP = "debug.lf.systemui_sidebar_eq100_state";
const PID_PROP = "debug.lf.systemui_sidebar_eq100_pid";
const VERSION_PROP = "debug.lf.systemui_sidebar_eq100_version";
const PROFILE_PROP = "debug.lf.systemui_sidebar_eq100_profile";
const MODE_PROP = "debug.lf.systemui_sidebar_eq100_mode";
const ENABLED_PROP = "debug.lf.systemui_sidebar_enabled";
const CONFIG_HASH_PROP = "debug.lf.systemui_sidebar_config_hash";
const ITEM_COUNT_PROP = "debug.lf.systemui_sidebar_item_count";
const VISIBLE_COUNT_PROP = "debug.lf.systemui_sidebar_visible_count";
const CUSTOM_COUNT_PROP = "debug.lf.systemui_sidebar_custom_count";
const ERROR_PROP = "debug.lf.systemui_sidebar_eq100_error";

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
  imageBackground: any | null;
  imageScaleType: any;
  imagePadding: [number, number, number, number];
  imageClickListener: any | null;
  imageClickable: boolean;
};

let SystemProperties: any = null;
let View: any = null;
let ViewGroup: any = null;
let ImageView: any = null;
let ImageScaleType: any = null;
let FrameLayout: any = null;
let ConstraintLayoutParams: any = null;
let Handler: any = null;
let Looper: any = null;
let IntentFilter: any = null;
let FileInputStream: any = null;
let ByteArrayOutputStream: any = null;
let JavaString: any = null;
let pluginFactory: any = null;
let SidebarManager: any = null;
let manager: any = null;
let contextRef: any = null;
let packageManager: any = null;
let mainHandler: any = null;
let mainRoot: any = null;
let mainContainer: any = null;
let applying = false;
// 记录当前 applyConfig 执行到的阶段，用于失败时定位问题。
let applyStage = "";
let applied = false;
let retryAfter = 0;
let configReceiver: any = null;
let clickListener: any = null;
let pollRunnable: any = null;
let verifyRunnable: any = null;
let pendingVerify: { items: F510cSidebarItem[]; hash: string; reason: string } | null = null;
const snapshots = new Map<string, Snapshot>();
const customPanels = new Map<string, any>();
const appliedItems = new Map<string, F510cSidebarItem>();
const appliedActions = new Map<string, string>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    const Log = Java.use("android.util.Log");
    Log.i("LINGFANS_SYSTEMUI_SIDEBAR_EQ100", message);
  } catch {
    // Java 不可用或 Log 类未加载时忽略，仍保留 console.log。
  }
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
    let text = "";
    let bytes = 0;
    for (const ch of safeString(value).replace(/[\r\n]+/g, " ")) {
      const cp = ch.codePointAt(0)!;
      bytes += cp <= 0x7f ? 1 : cp <= 0x7ff ? 2 : cp <= 0xffff ? 3 : 4;
      if (bytes > 90 || text.length + ch.length > 88) break;
      text += ch;
    }
    SystemProperties.set(name, text);
  } catch (error) {
    log(`property_write_failed name=${name} error=${shortValue(error)}`);
  }
}

function markState(state: string, error = ""): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(MODE_PROP, "sidebar_config_eq100");
  writeProperty(ERROR_PROP, error);
}

function isEnabled(): boolean {
  return readProperty(ENABLED_PROP) === "1";
}

function locatePluginFactory(): any {
  const loaders = Java.enumerateClassLoadersSync();
  for (let index = 0; index < loaders.length; index += 1) {
    try {
      const loader = loaders[index];
      const factory = Java.ClassFactory.get(loader);
      const candidate = factory.use(SIDEBAR_CLASS);
      const candidateManager = candidate.getInstance();
      if (fieldValue(candidateManager, "mVBParentLayout") === null) continue;
      log(`plugin_loader index=${index} loader=${safeString(loader)}`);
      return factory;
    } catch {
      // Continue until the active SystemUI plugin ClassLoader is found.
    }
  }
  throw new Error("active_plugin_class_loader_not_found");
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

function resourceEntry(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceEntryName(id)) : "";
  } catch {
    return "";
  }
}

function findByEntry(root: any, entry: string): any | null {
  const view = Java.cast(root, View);
  if (resourceEntry(view) === entry) return view;
  let group: any;
  try {
    group = Java.cast(view, ViewGroup);
  } catch {
    return null;
  }
  const count = Number(group.getChildCount());
  for (let index = 0; index < count; index += 1) {
    const found = findByEntry(group.getChildAt(index), entry);
    if (found !== null) return found;
  }
  return null;
}

function readClickListener(view: any): any | null {
  try {
    const infoField = View.class.getDeclaredField("mListenerInfo");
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

function currentRoot(): any | null {
  try {
    manager = SidebarManager.getInstance();
    const rawRoot = fieldValue(manager, "mVBParentLayout");
    return rawRoot === null ? null : Java.cast(rawRoot, FrameLayout);
  } catch (error) {
    log(`root_read_failed error=${shortValue(error)}`);
    return null;
  }
}

function clearRuntimeState(): void {
  pendingVerify = null;
  mainRoot = null;
  mainContainer = null;
  snapshots.clear();
  customPanels.clear();
  appliedItems.clear();
  appliedActions.clear();
  applied = false;
}

function snapshotBuiltin(id: string, root: any): Snapshot | null {
  try {
    const image = Java.cast(findByEntry(root, id), ImageView);
    const parent = Java.cast(image.getParent(), ViewGroup);
    return {
      id,
      // EQ100 侧栏每个 dock 图标外有一层 panel(FrameLayout) 包装，panel 应指向该
      // FrameLayout，公共父容器才是 LinearLayoutCompat；否则父容器一致性校验必然失败。
      panel: Java.retain(parent),
      panelIndex: Number(parent.indexOfChild(image)),
      panelVisibility: Number(parent.getVisibility()),
      panelLayoutParams: Java.retain(parent.getLayoutParams()),
      panelClickListener: readClickListener(parent),
      panelClickable: Boolean(parent.isClickable()),
      image: Java.retain(image),
      imageVisibility: Number(image.getVisibility()),
      imageLayoutParams: Java.retain(image.getLayoutParams()),
      imageDrawable: cloneDrawable(image.getDrawable(), image.getResources()),
      imageBackground: cloneDrawable(image.getBackground(), image.getResources()),
      imageScaleType: Java.retain(image.getScaleType()),
      imagePadding: [
        Number(image.getPaddingLeft()),
        Number(image.getPaddingTop()),
        Number(image.getPaddingRight()),
        Number(image.getPaddingBottom()),
      ],
      imageClickListener: readClickListener(image),
      imageClickable: Boolean(image.isClickable()),
    };
  } catch (error) {
    log(`snapshot_failed id=${id} error=${shortValue(error)}`);
    return null;
  }
}

function ensureSnapshots(): boolean {
  const root = currentRoot();
  if (root === null) return false;
  if (mainRoot !== null && mainRoot.$isSameObject(root)
      && snapshots.size === BUILTIN_IDS.length) return true;
  clearRuntimeState();
  mainRoot = Java.retain(root);
  for (const id of BUILTIN_IDS) {
    const snapshot = snapshotBuiltin(id, root);
    if (snapshot === null) {
      clearRuntimeState();
      return false;
    }
    snapshots.set(id, snapshot);
  }
  const first = snapshots.get(BUILTIN_IDS[0])!;
  mainContainer = Java.retain(Java.cast(first.panel.getParent(), ViewGroup));
  for (const snapshot of snapshots.values()) {
    const parent = Java.cast(snapshot.panel.getParent(), ViewGroup);
    if (!parent.$isSameObject(mainContainer)) {
      log(`panel_parent_mismatch id=${snapshot.id}`);
      clearRuntimeState();
      return false;
    }
  }
  log(`snapshots_ready count=${snapshots.size} root=${safeString(root)}`);
  return true;
}

function appReferencePackage(reference: string): string {
  return reference.startsWith("app:") ? reference.slice("app:".length) : "";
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

function applyAction(panel: any, image: any, item: F510cSidebarItem): void {
  const snapshot = snapshots.get(item.id);
  if (item.action === "original" && snapshot !== undefined) {
    panel.setOnClickListener(snapshot.panelClickListener);
    panel.setClickable(snapshot.panelClickable);
    image.setOnClickListener(snapshot.imageClickListener);
    image.setClickable(snapshot.imageClickable);
    appliedActions.delete(item.id);
    return;
  }
  if (item.action === "none") {
    panel.setOnClickListener(null);
    panel.setClickable(false);
    image.setOnClickListener(null);
    image.setClickable(false);
    appliedActions.set(item.id, "none");
    return;
  }
  panel.setOnClickListener(clickListener);
  panel.setClickable(true);
  image.setOnClickListener(clickListener);
  image.setClickable(true);
  appliedActions.set(item.id, item.action);
}

function setItemIcon(image: any, item: F510cSidebarItem): boolean {
  const snapshot = snapshots.get(item.id);
  if (item.icon === "original" && snapshot !== undefined) {
    const drawable = cloneDrawable(snapshot.imageDrawable, image.getResources());
    if (drawable === null) return false;
    image.setImageDrawable(drawable);
    image.setScaleType(snapshot.imageScaleType);
    image.setPadding(...snapshot.imagePadding);
    return true;
  }
  const drawable = appIcon(item.icon);
  if (drawable === null) return false;
  image.setImageDrawable(drawable);
  image.setScaleType(ImageScaleType.CENTER_INSIDE.value);
  const padding = Math.max(6, Math.round(Number(image.getLayoutParams().width.value) * 0.12));
  image.setPadding(padding, padding, padding, padding);
  return true;
}

function customPanel(item: F510cSidebarItem): any {
  const existing = customPanels.get(item.id);
  if (existing !== undefined) return existing;
  // EQ100 侧栏 panel 为 FrameLayout 包装层，自定义面板同样创建 FrameLayout 内含 ImageView。
  const panel = FrameLayout.$new(contextRef);
  const image = ImageView.$new(contextRef);
  // 注意：FrameLayout 是 Java.use 的包装对象，其 .LayoutParams 属性为 undefined，
  // 必须用完整内部类名 "android.widget.FrameLayout$LayoutParams"，否则 $new 会抛
  // 「cannot read property '$new' of undefined」，导致自定义项（含添加应用）全部失败。
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  panel.addView(image, FrameLayoutParams.$new(-1, -1));
  const tag = Java.use("java.lang.String").$new(`${CUSTOM_TAG_PREFIX}${item.id}`);
  panel.setTag(tag);
  image.setTag(tag);
  image.setId(View.generateViewId());
  customPanels.set(item.id, Java.retain(panel));
  return panel;
}

function itemId(panel: any): string {
  const tag = safeString(panel.getTag());
  if (tag.startsWith(CUSTOM_TAG_PREFIX)) return tag.slice(CUSTOM_TAG_PREFIX.length);
  const entry = resourceEntry(panel);
  // EQ100 面板为 FrameLayout，资源名带 _panel 后缀（如 dock_search_panel）。
  return entry.endsWith("_panel") ? entry.slice(0, -"_panel".length) : entry;
}

function panelImage(panel: any, item: F510cSidebarItem): any | null {
  try {
    // EQ100 侧栏 panel 是 FrameLayout 包装层，图标是其内部 ImageView 子视图。
    const group = Java.cast(panel, ViewGroup);
    const count = Number(group.getChildCount());
    for (let index = 0; index < count; index += 1) {
      try {
        return Java.cast(group.getChildAt(index), ImageView);
      } catch {
        // 非 ImageView 子视图继续查找。
      }
    }
    return null;
  } catch {
    return null;
  }
}

function panelFor(item: F510cSidebarItem): any {
  const snapshot = snapshots.get(item.id);
  return snapshot === undefined ? customPanel(item) : snapshot.panel;
}

/**
 * 构建侧栏 panel 的 LayoutParams。
 * 正常路径用 ConstraintLayout$LayoutParams；该类不可用时（部分车机侧栏插件
 * 未打包 AndroidX），退化为 LinearLayout$LayoutParams，保证自定义项仍能加入。
 */
function buildPanelParams(panel: any, size: number): any {
  if (ConstraintLayoutParams !== null && ConstraintLayoutParams !== undefined) {
    try {
      return ConstraintLayoutParams.$new(size, size);
    } catch (error) {
      log(`constraint_params_new_failed error=${shortValue(error)}`);
    }
  }
  // 降级：按父容器类型选择 LayoutParams，保证 addView 能通过类型检查。
  try {
    const parent = panel.getParent();
    if (parent !== null) {
      const parentClass = String(parent.getClass().getName());
      if (parentClass.indexOf("LinearLayout") >= 0) {
        return Java.use("android.widget.LinearLayout$LayoutParams").$new(size, size);
      }
      if (parentClass.indexOf("ConstraintLayout") >= 0) {
        // 父容器是 ConstraintLayout 但类不可用：遍历父容器已加载的 LayoutParams 类型。
        const fromParent = parent.generateDefaultLayoutParams();
        if (fromParent !== null) {
          return fromParent;
        }
      }
    }
  } catch (error) {
    log(`panel_params_fallback_probe_failed error=${shortValue(error)}`);
  }
  return Java.use("android.widget.FrameLayout$LayoutParams").$new(size, size);
}

/**
 * 设置 panel 的约束/边距。ConstraintLayout$LayoutParams 用约束属性，
 * 其它类型只能用 topMargin，需做可用性判断，避免读写不存在的字段。
 */
function applyPanelConstraints(params: any, previous: any, spacing: number): void {
  try {
    if (params.leftToLeft !== undefined) {
      params.leftToLeft.value = 0;
      params.rightToRight.value = 0;
      if (previous === null) {
        params.topToTop.value = 0;
      } else {
        params.topToBottom.value = Number(previous.getId());
      }
    }
    params.topMargin.value = previous === null ? 0 : spacing;
  } catch (error) {
    log(`panel_constraints_failed error=${shortValue(error)}`);
  }
}

function iconSize(items: F510cSidebarItem[]): number {
  const visible = Math.max(1, items.filter((item) => item.visible).length);
  const template = snapshots.get(BUILTIN_IDS[0])!;
  const rootWidth = Number(mainRoot.getWidth());
  const originalWidth = Math.max(56, rootWidth > 0
    ? rootWidth : Number(template.imageLayoutParams.width.value));
  const containerHeight = Math.max(
    Number(mainContainer.getHeight()),
    Number(mainContainer.getMeasuredHeight()),
  );
  if (containerHeight > 0) {
    return Math.max(56, Math.min(originalWidth, Math.floor(containerHeight / visible)));
  }
  const displayHeight = Number(contextRef.getResources().getDisplayMetrics().heightPixels.value);
  const reservedBottom = Number(mainRoot.getPaddingBottom()) + originalWidth;
  const availableHeight = Math.max(360, displayHeight - reservedBottom);
  return Math.max(56, Math.min(originalWidth, Math.floor(availableHeight / visible)));
}

function applyItems(items: F510cSidebarItem[]): boolean {
  const size = iconSize(items);
  const template = snapshots.get(BUILTIN_IDS[0])!;
  const spacingTemplate = snapshots.get(BUILTIN_IDS[1])!;
  const spacing = Math.max(0, Number(spacingTemplate.panel.getTop())
    - Number(template.panel.getBottom()));
  mainContainer.removeAllViews();
  customPanels.clear();
  let previous: any = null;
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    const panel = panelFor(item);
    const image = panelImage(panel, item);
    if (image === null) return false;
    const snapshot = snapshots.get(item.id);
    // 优先用 ConstraintLayout.LayoutParams（侧栏容器是 ConstraintLayout）；
    // 若该 AndroidX 类在车机上不可用，降级为原车 panel 自身的 LayoutParams 类型，
    // 避免 $new 抛错导致整个自定义配置无法应用。
    const panelParams = buildPanelParams(panel, size);
    applyPanelConstraints(panelParams, previous, spacing);
    panel.setLayoutParams(panelParams);
    panel.setVisibility(item.visible ? View.VISIBLE.value : View.GONE.value);
    if (snapshot !== undefined && snapshot.imageBackground !== null) {
      image.setBackground(cloneDrawable(snapshot.imageBackground, image.getResources()));
    } else if (snapshot === undefined) {
      image.setBackground(cloneDrawable(template.imageBackground, image.getResources()));
    }
    if (!setItemIcon(image, item)) return false;
    applyAction(panel, image, item);
    mainContainer.addView(panel, panelParams);
    previous = panel;
  }
  mainContainer.requestLayout();
  mainContainer.invalidate();
  return true;
}

function restoreSnapshot(snapshot: Snapshot): void {
  snapshot.panel.setVisibility(snapshot.panelVisibility);
  snapshot.panel.setLayoutParams(snapshot.panelLayoutParams);
  snapshot.panel.setOnClickListener(snapshot.panelClickListener);
  snapshot.panel.setClickable(snapshot.panelClickable);
  snapshot.image.setVisibility(snapshot.imageVisibility);
  snapshot.image.setLayoutParams(snapshot.imageLayoutParams);
  snapshot.image.setImageDrawable(cloneDrawable(snapshot.imageDrawable,
    snapshot.image.getResources()));
  snapshot.image.setBackground(cloneDrawable(snapshot.imageBackground,
    snapshot.image.getResources()));
  snapshot.image.setScaleType(snapshot.imageScaleType);
  snapshot.image.setPadding(...snapshot.imagePadding);
  snapshot.image.setOnClickListener(snapshot.imageClickListener);
  snapshot.image.setClickable(snapshot.imageClickable);
}

function restoreOriginal(): void {
  pendingVerify = null;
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

function renderedConfigCurrent(items: F510cSidebarItem[]): boolean {
  if (mainContainer === null) {
    log("drift_detail container_missing");
    return false;
  }
  const childCount = Number(mainContainer.getChildCount());
  if (childCount !== items.length) {
    log(`drift_detail child_count=${childCount} expected=${items.length}`);
    return false;
  }
  const expectedIconSize = iconSize(items);
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    const panel = Java.cast(mainContainer.getChildAt(index), View);
    const image = panelImage(panel, item);
    if (image === null) {
      log(`drift_detail image_missing index=${index} id=${item.id}`);
      return false;
    }
    const panelParams = panel.getLayoutParams();
    if (panelParams === null) return false;
    const attached = mainRoot !== null && Boolean(mainRoot.isShown());
    const panelHasBounds = !item.visible || !attached
      || Number(panel.getWidth()) > 0 && Number(panel.getHeight()) > 0;
    const imageHasBounds = !item.visible || !attached
      || Number(image.getWidth()) > 0 && Number(image.getHeight()) > 0;
    const actualId = itemId(panel);
    const actualVisibility = Number(panel.getVisibility());
    const expectedVisibility = item.visible
      ? Number(View.VISIBLE.value) : Number(View.GONE.value);
    const panelParamWidth = Number(panelParams.width.value);
    const panelParamHeight = Number(panelParams.height.value);
    if (actualId !== item.id || actualVisibility !== expectedVisibility
        || panelParamWidth !== expectedIconSize || panelParamHeight !== expectedIconSize
        || !panelHasBounds || !imageHasBounds) {
      log(`drift_detail index=${index} expected_id=${item.id} actual_id=${actualId}`
        + ` visibility=${actualVisibility}/${expectedVisibility}`
        + ` panel_params=${panelParamWidth}x${panelParamHeight}/${expectedIconSize}`
        + ` panel=${panel.getWidth()}x${panel.getHeight()}`
        + ` image=${image.getWidth()}x${image.getHeight()}`);
      return false;
    }
  }
  return true;
}

function verifyRendered(items: F510cSidebarItem[], hash: string, reason: string): void {
  if (!applied || readProperty(CONFIG_HASH_PROP) !== hash) return;
  const previousVisible = Number(readProperty(VISIBLE_COUNT_PROP) || "0");
  let visible = 0;
  for (const item of items) {
    if (!item.visible) continue;
    const panel = panelFor(item);
    const image = panelImage(panel, item);
    const attached = mainRoot !== null && Boolean(mainRoot.isShown());
    const ready = image !== null && image.getDrawable() !== null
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
    applyStage = "read_config";
    const raw = readConfigText();
    const canonical = canonicalF510cSidebarConfig(raw);
    const parsed = parseF510cSidebarConfig(raw) as F510cSidebarConfig | null;
    if (canonical === null || parsed === null) throw new Error("invalid_config");
    const actualHash = configHash(canonical);
    if (expectedHash && expectedHash !== actualHash) throw new Error("config_hash_mismatch");
    appliedItems.clear();
    appliedActions.clear();
    for (const item of parsed.items) appliedItems.set(item.id, item);
    applyStage = "apply_items";
    if (!applyItems(parsed.items)) throw new Error("sidebar_apply_rejected");
    applyStage = "summary";
    const summary = f510cSidebarConfigSummary(parsed)!;
    applied = true;
    retryAfter = 0;
    writeProperty(CONFIG_HASH_PROP, actualHash);
    writeProperty(ITEM_COUNT_PROP, summary.total);
    writeProperty(VISIBLE_COUNT_PROP, 0);
    writeProperty(CUSTOM_COUNT_PROP, summary.custom);
    markState("installed");
    log(`apply_complete reason=${reason} hash=${actualHash} items=${summary.total}`
      + ` visible=${summary.visible} custom=${summary.custom}`);
    applyStage = "schedule_verify";
    mainHandler.removeCallbacks(verifyRunnable);
    pendingVerify = { items: parsed.items, hash: actualHash, reason };
    mainHandler.postDelayed(verifyRunnable, 300);
  } catch (error) {
    if (applied) restoreOriginal();
    retryAfter = Date.now() + 3000;
    markState("error", shortValue(error));
    // 附带栈信息，便于定位是哪个 Java 类未加载导致 $new 失败。
    let stack = "";
    try {
      stack = String((error as any)?.stack ?? "").split("\n").slice(0, 4).join(" | ");
    } catch {
      stack = "";
    }
    log(`apply_failed reason=${reason} error=${shortValue(error)}`
      + ` stage=${applyStage} stack=${stack}`);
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
  const root = currentRoot();
  if (root === null) {
    markState("waiting", "sidebar_root_missing");
    return;
  }
  if (mainRoot === null || !mainRoot.$isSameObject(root)) {
    clearRuntimeState();
    applyConfig("root_recreated");
    return;
  }
  const items = Array.from(appliedItems.values());
  if (!renderedConfigCurrent(items)) {
    log("view_drift_detected");
    applyConfig("view_drift");
  } else {
    verifyRendered(items, readProperty(CONFIG_HASH_PROP), "poll");
  }
}

function registerCallbacks(): void {
  verifyRunnable = Java.registerClass({
    name: `com.lingfans.frida.SidebarEq100Verify_${Process.id}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        const task = pendingVerify;
        pendingVerify = null;
        if (task !== null) {
          try { verifyRendered(task.items, task.hash, task.reason); }
          catch (error) { log(`verify_failed error=${shortValue(error)}`); }
        }
      },
    },
  }).$new();
  clickListener = Java.registerClass({
    name: `com.lingfans.frida.SidebarF510cClick_${Process.id}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: {
      onClick(view: any): void {
        let id = itemId(view);
        if (!appliedActions.has(id)) {
          try { id = itemId(Java.cast(view.getParent(), View)); } catch { /* Keep image tag. */ }
        }
        const action = appliedActions.get(id) || "none";
        if (action.startsWith("app:")) launchApp(action);
        log(`custom_click id=${id} action=${action}`);
      },
    },
  }).$new();

  configReceiver = Java.registerClass({
    name: `com.lingfans.frida.SidebarF510cReceiver_${Process.id}`,
    superClass: Java.use("android.content.BroadcastReceiver"),
    methods: {
      onReceive: {
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_receiverContext: any, intent: any): void {
          const expectedHash = safeString(intent.getStringExtra("config_hash")).trim();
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

  const recreateRunnable = Java.registerClass({
    name: `com.lingfans.frida.SidebarEq100Recreate_${Process.id}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        clearRuntimeState();
        applyConfig("init_view");
      },
    },
  }).$new();
  const initView = SidebarManager.initView.overload("android.content.Context");
  initView.implementation = function (context: any): void {
    initView.call(this, context);
    mainHandler.post(recreateRunnable);
  };

  const PollRunnable = Java.registerClass({
    name: `com.lingfans.frida.SidebarF510cPoll_${Process.id}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        try {
          poll();
        } catch (error) {
          log(`poll_failed error=${shortValue(error)}`);
        }
        try {
          mainHandler.postDelayed(pollRunnable, 1000);
        } catch (error) {
          log(`poll_post_failed error=${shortValue(error)}`);
        }
      },
    },
  });
  pollRunnable = Java.retain(PollRunnable.$new());
  mainHandler.post(pollRunnable);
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
      View = Java.use("android.view.View");
      ViewGroup = Java.use("android.view.ViewGroup");
      ImageView = Java.use("android.widget.ImageView");
      ImageScaleType = Java.use("android.widget.ImageView$ScaleType");
      FrameLayout = Java.use("android.widget.FrameLayout");
      Handler = Java.use("android.os.Handler");
      Looper = Java.use("android.os.Looper");
      IntentFilter = Java.use("android.content.IntentFilter");
      FileInputStream = Java.use("java.io.FileInputStream");
      ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
      JavaString = Java.use("java.lang.String");
      pluginFactory = locatePluginFactory();
      SidebarManager = pluginFactory.use(SIDEBAR_CLASS);
      // AndroidX 的 ConstraintLayout$LayoutParams 在部分车机的侧栏插件里并不存在，
      // pluginFactory.use 会返回 null/undefined，后续 $new 就会抛
      // 「cannot read property '$new' of undefined」，导致自定义项完全无法添加。
      // 这里做可用性校验，取不到就降级用 FrameLayout$LayoutParams。
      try {
        const candidate = pluginFactory.use(
          "androidx.constraintlayout.widget.ConstraintLayout$LayoutParams",
        );
        ConstraintLayoutParams = candidate !== null && candidate !== undefined
          && (candidate as any).$new !== undefined
          ? candidate
          : null;
      } catch {
        ConstraintLayoutParams = null;
      }
      if (ConstraintLayoutParams === null) {
        log("constraint_layout_params_unavailable fallback=FrameLayout$LayoutParams");
      }
      manager = SidebarManager.getInstance();
      contextRef = Java.retain(manager.getContext());
      packageManager = Java.retain(contextRef.getPackageManager());
      mainHandler = Handler.$new(Looper.getMainLooper());
      registerCallbacks();
      markState("installed");
      log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`);
    } catch (error) {
      markState("error", shortValue(error));
      log(`install_failed error=${shortValue(error)}`);
    }
  });
}

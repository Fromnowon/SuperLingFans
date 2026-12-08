import Java from "frida-java-bridge";
import {
  canonicalF510cSidebarConfig,
  f510cSidebarConfigSummary,
  parseF510cSidebarConfig,
  type F510cSidebarConfig,
  type F510cSidebarItem,
} from "./systemui_sidebar_f510c_config.mjs";

const TAG = "[LINGFANS_SYSTEMUI_SIDEBAR_EQ100L]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "EQ100L";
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
const CUSTOM_TAG_PREFIX = "lf_sidebar_eq100l:";

const STATE_PROP = "debug.lf.systemui_sidebar_eq100l_state";
const PID_PROP = "debug.lf.systemui_sidebar_eq100l_pid";
const VERSION_PROP = "debug.lf.systemui_sidebar_eq100l_version";
const PROFILE_PROP = "debug.lf.systemui_sidebar_eq100l_profile";
const MODE_PROP = "debug.lf.systemui_sidebar_eq100l_mode";
const ENABLED_PROP = "debug.lf.systemui_sidebar_enabled";
const CONFIG_HASH_PROP = "debug.lf.systemui_sidebar_config_hash";
const ITEM_COUNT_PROP = "debug.lf.systemui_sidebar_item_count";
const VISIBLE_COUNT_PROP = "debug.lf.systemui_sidebar_visible_count";
const CUSTOM_COUNT_PROP = "debug.lf.systemui_sidebar_custom_count";
const ERROR_PROP = "debug.lf.systemui_sidebar_eq100l_error";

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
let applied = false;
let retryAfter = 0;
let configReceiver: any = null;
let clickListener: any = null;
let pollRunnable: any = null;
const snapshots = new Map<string, Snapshot>();
const customPanels = new Map<string, any>();
const appliedItems = new Map<string, F510cSidebarItem>();
const appliedActions = new Map<string, string>();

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
  writeProperty(MODE_PROP, "sidebar_config_eq100l");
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
      panel: Java.retain(image),
      panelIndex: Number(parent.indexOfChild(image)),
      panelVisibility: Number(image.getVisibility()),
      panelLayoutParams: Java.retain(image.getLayoutParams()),
      panelClickListener: readClickListener(image),
      panelClickable: Boolean(image.isClickable()),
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
  const image = ImageView.$new(contextRef);
  const StringClass = Java.use("java.lang.String");
  image.setTag(StringClass.$new(`${CUSTOM_TAG_PREFIX}${item.id}`));
  image.setId(View.generateViewId());
  customPanels.set(item.id, Java.retain(image));
  return image;
}

function itemId(panel: any): string {
  const tag = safeString(panel.getTag());
  if (tag.startsWith(CUSTOM_TAG_PREFIX)) return tag.slice(CUSTOM_TAG_PREFIX.length);
  return resourceEntry(panel);
}

function panelImage(panel: any, item: F510cSidebarItem): any | null {
  try {
    return Java.cast(panel, ImageView);
  } catch {
    return null;
  }
}

function panelFor(item: F510cSidebarItem): any {
  const snapshot = snapshots.get(item.id);
  return snapshot === undefined ? customPanel(item) : snapshot.panel;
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
    const panelParams = ConstraintLayoutParams.$new(size, size);
    panelParams.leftToLeft.value = 0;
    panelParams.rightToRight.value = 0;
    if (previous === null) panelParams.topToTop.value = 0;
    else panelParams.topToBottom.value = Number(previous.getId());
    panelParams.topMargin.value = previous === null ? 0 : spacing;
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
    const imageParams = image.getLayoutParams();
    const attached = mainRoot !== null && Boolean(mainRoot.isShown());
    const panelHasBounds = !item.visible || !attached
      || Number(panel.getWidth()) > 0 && Number(panel.getHeight()) > 0;
    const imageHasBounds = !item.visible || !attached
      || Number(image.getWidth()) > 0 && Number(image.getHeight()) > 0;
    const actualId = itemId(panel);
    const actualVisibility = Number(panel.getVisibility());
    const expectedVisibility = item.visible
      ? Number(View.VISIBLE.value) : Number(View.GONE.value);
    const imageParamWidth = Number(imageParams.width.value);
    const imageParamHeight = Number(imageParams.height.value);
    if (actualId !== item.id || actualVisibility !== expectedVisibility
        || imageParamWidth !== expectedIconSize || imageParamHeight !== expectedIconSize
        || !panelHasBounds || !imageHasBounds) {
      log(`drift_detail index=${index} expected_id=${item.id} actual_id=${actualId}`
        + ` visibility=${actualVisibility}/${expectedVisibility}`
        + ` image_params=${imageParamWidth}x${imageParamHeight}/${expectedIconSize}`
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
    const raw = readConfigText();
    const canonical = canonicalF510cSidebarConfig(raw);
    const parsed = parseF510cSidebarConfig(raw) as F510cSidebarConfig | null;
    if (canonical === null || parsed === null) throw new Error("invalid_config");
    const actualHash = configHash(canonical);
    if (expectedHash && expectedHash !== actualHash) throw new Error("config_hash_mismatch");
    appliedItems.clear();
    appliedActions.clear();
    for (const item of parsed.items) appliedItems.set(item.id, item);
    if (!applyItems(parsed.items)) throw new Error("sidebar_apply_rejected");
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
    const VerifyRunnable = Java.registerClass({
      name: `com.lingfans.frida.SidebarF510cVerify_${Process.id}_${Date.now()}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: { run(): void { verifyRendered(parsed.items, actualHash, reason); } },
    });
    mainHandler.postDelayed(VerifyRunnable.$new(), 300);
  } catch (error) {
    if (applied) restoreOriginal();
    retryAfter = Date.now() + 3000;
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

  const initView = SidebarManager.initView.overload("android.content.Context");
  initView.implementation = function (context: any): void {
    initView.call(this, context);
    mainHandler.post(Java.registerClass({
      name: `com.lingfans.frida.SidebarF510cRecreate_${Process.id}_${Date.now()}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: {
        run(): void {
          clearRuntimeState();
          applyConfig("init_view");
        },
      },
    }).$new());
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
      ConstraintLayoutParams = pluginFactory.use(
        "androidx.constraintlayout.widget.ConstraintLayout$LayoutParams",
      );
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

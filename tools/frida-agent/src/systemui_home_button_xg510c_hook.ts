import Java from "frida-java-bridge";
import {
  createHomeIconView,
  HOME_ICON_VIEW_SIZE,
  replaceHomeIconBitmap,
} from "./systemui_home_icon";
import { createRearDoorConfirmationForwarder } from "./systemui_rear_door_confirmation";

const TAG = "LF_HOME_XG510C";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "home_button_xg510c";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_HOME_BUTTON_XG510C_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.systemui_home_xg510c_state";
const PROP_PID = "debug.lf.systemui_home_xg510c_pid";
const PROP_VERSION = "debug.lf.systemui_home_xg510c_version";
const PROP_MODE = "debug.lf.systemui_home_xg510c_mode";
const PROP_ENABLED = "debug.lf.systemui_home_xg510c_enabled";
const PROP_NAV_BUTTON_FOUND = "debug.lf.systemui_home_xg510c_nav_button_found";
const PROP_SIDE_HOME_HIDDEN = "debug.lf.systemui_home_xg510c_side_home_hidden";
const PROP_LEADING_BUTTONS_COMPACTED = "debug.lf.systemui_home_xg510c_leading_buttons_compacted";
const PROP_HOME_RECT = "debug.lf.systemui_home_xg510c_home_rect";
const PROP_CLICK_DELEGATE_READY = "debug.lf.systemui_home_xg510c_click_delegate_ready";
const PROP_SIDEBAR_TRANSLUCENT = "debug.lf.systemui_home_xg510c_sidebar_translucent";
const PROP_SIDEBAR_ABOVE_NAV = "debug.lf.systemui_home_xg510c_sidebar_above_nav";
const PROP_STATE_INSTALLED = "installed";
const LEGACY_CLOUD_STATE_PROP = "debug.lf.systemui_home_cloud_state";
const LEGACY_CLOUD_PID_PROP = "debug.lf.systemui_home_cloud_pid";
const LEGACY_CLOUD_VERSION_PROP = "debug.lf.systemui_home_cloud_version";
const LEGACY_CLOUD_MODE_PROP = "debug.lf.systemui_home_cloud_mode";
const LEGACY_CLOUD_ENABLED_PROP = "debug.lf.systemui_home_cloud_enabled";
const LEGACY_CLOUD_NAV_BUTTON_FOUND_PROP = "debug.lf.systemui_home_cloud_nav_button_found";
const LEGACY_CLOUD_STANDALONE_HIDDEN_PROP = "debug.lf.systemui_home_cloud_standalone_hidden";
const LEGACY_CLOUD_LEADING_BUTTONS_COMPACTED_PROP =
  "debug.lf.systemui_home_cloud_leading_buttons_compacted";
const LEGACY_CLOUD_HOME_RECT_PROP = "debug.lf.systemui_home_cloud_home_rect";
const LEGACY_CLOUD_CLICK_DELEGATE_READY_PROP = "debug.lf.systemui_home_cloud_click_delegate_ready";
const LEGACY_CLOUD_SIDEBAR_FOUND_PROP = "debug.lf.systemui_home_cloud_sidebar_found";
const LEGACY_CLOUD_STANDALONE_FOUND_PROP = "debug.lf.systemui_home_cloud_standalone_found";
const LEGACY_CLOUD_DOCK_REATTACHED_PROP = "debug.lf.systemui_home_cloud_dock_reattached";
const LEGACY_CLOUD_ICON_ONLY_APPLIED_PROP = "debug.lf.systemui_home_cloud_icon_only_applied";
const LEGACY_CLOUD_OVERLAY_REMOVED_PROP = "debug.lf.systemui_home_cloud_overlay_removed";
const LEGACY_CLOUD_TAKEOVER_READY_PROP = "debug.lf.systemui_home_cloud_takeover_ready";
const NAVIGATION_BAR_VIEW_CLASS = "com.android.systemui.plugin.dock.NavigationBarView";
const SIDEBAR_MANAGER_CLASS = "com.android.systemui.plugin.sidebar.SidebarManager";
const STATUS_BAR_ICON_CLASS = "com.android.systemui.plugin.statusbar.StatusBarIcon";
const COMMON_UTIL_CLASS = "com.android.systemui.plugin.utils.CommonUtil";
const CONSTANT_STATUS_BAR_CLASS = "com.android.systemui.plugin.Constant$StatusBar";
const STANDALONE_ROOT_CLASS_KEYWORD = "DrawerConstraintLayout";
const BUTTON_TAG = "__lf_navbar_left_home_xg510c__";
const ICON_TAG = "__lf_navbar_left_home_icon__";
const BUTTON_WIDTH = 102;
const BUTTON_HEIGHT = 102;
const BUTTON_VISUAL_SCALE = 1;
const DEFAULT_LEFT_MARGIN = 42;
const SIDEBAR_WINDOW_WIDTH = 102;
const SIDEBAR_WINDOW_MAX_WIDTH = 160;
const TYPE_BOOT_PROGRESS = 2021;
const TYPE_NAVIGATION_BAR_PANEL = 2024;
const SIDEBAR_BUTTON_TOP_OFFSET_1080 = 40;
const PROP_NAVBAR_WHITE_LAST_MODE = "debug.lf.systemui_navbar_white_last_mode";
const ACTION_DAY_NIGHT_CHANGED = "com.zzh.launcher50s.action.SYSTEMUI_NAVBAR_DAY_NIGHT_CHANGED";
const EXTRA_DAY_NIGHT_REASON = "reason";
const EXTRA_DAY_NIGHT_NIGHT = "night";
const UI_MODE_NIGHT_MASK = 0x30;
const UI_MODE_NIGHT_YES = 0x20;
const BUTTON_CONTENT_DESCRIPTION = "Home";
const ACTION_CLICK_DOCK = "desay.intent.action.click_dock";
const ACTION_CLICK_HOME = "desay.intent.action.click_home";
const DESAY_LAUNCHER_PACKAGE = "com.desaysv.launcher";
const LAYOUT_LEFT_EPSILON = 2;
const PATCH_RETRY_DELAYS_MS = [1500, 3000, 6000, 12000, 24000, 48000, 96000, 192000];

let patchScheduled = false;
let patchInFlight = false;
let scheduledPatchReason = "";
let scheduledPatchMode: PatchModeValue | null = null;
let pendingPatchReason = "";
let pendingPatchMode: PatchModeValue | null = null;
let patchRetryAttempt = 0;
let internalLayoutMutationDepth = 0;
let receiverRegistered = false;
let cachedNavbarNightMode: boolean | null = null;
let pluginClassFactory: any | null = null;
let clickListenerClass: any | null = null;
let layoutChangeListenerClass: any | null = null;
let layoutChangeListenerInstance: any | null = null;
let attachedLayoutListenerHostId = "";
let delegatedSidebarHome: any | null = null;
let retainedSidebarRoot: any | null = null;
let retainedSidebarRootIdentity = "";
let sidebarContentIdentity = "";
let sidebarContentIdentities = new Set<string>();
let cachedSidebarDayBackground: any | null = null;
let cachedSidebarNightBackground: any | null = null;
let enabledMonitorStarted = false;
let lastObservedEnabled: boolean | null = null;
let navigationBarHomeMethodCache:
  | {
    className: string;
    method: any | null;
    resolved: boolean;
  }
  | null = null;

type PatchStats = {
  navButtonFound: boolean;
  sideHomeHidden: boolean;
  sidebarTranslucent: boolean;
  sidebarAboveNav: boolean;
  leadingButtonsCompacted: boolean;
  homeRect: string;
  clickDelegateReady: boolean;
  compactedCount: number;
  compactedExpected: number;
  clickDelegate: string;
};

const PatchMode = {
  FULL: "full",
  RECOVER: "recover",
  LIGHT: "light",
  VERIFY: "verify",
} as const;

type PatchModeValue = typeof PatchMode[keyof typeof PatchMode];

type SidebarFitResult = {
  sidebarFound: boolean;
  layoutUpdated: boolean;
  entries: SidebarEntry[];
};

type ButtonEnsureResult = {
  button: any | null;
  rebuilt: boolean;
};

type SidebarHomeState = {
  view: any;
  visibility: number;
  alpha: number;
  enabled: boolean;
  clickable: boolean;
  longClickable: boolean;
};

type SidebarLayoutState = {
  root: any;
  params: any;
  width: number;
  height: number;
  gravity: number;
  x: number;
  y: number;
};

type ViewTranslationState = {
  view: any;
  translationX: number;
  translationY: number;
};

const sidebarHomeStates = new Map<string, SidebarHomeState>();
const sidebarLayoutStates = new Map<string, SidebarLayoutState>();
const viewTranslationStates = new Map<string, ViewTranslationState>();

function defaultPatchStats(): PatchStats {
  return {
    navButtonFound: false,
    sideHomeHidden: false,
    sidebarTranslucent: false,
    sidebarAboveNav: false,
    leadingButtonsCompacted: false,
    homeRect: "",
    clickDelegateReady: false,
    compactedCount: 0,
    compactedExpected: 4,
    clickDelegate: "",
  };
}

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  if (!Java.available) {
    return;
  }
  try {
    const AndroidLog = Java.use("android.util.Log");
    AndroidLog.i(TAG, message);
  } catch {
    // Ignore android.util.Log failures to avoid recursion.
  }
}

function safeString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  try {
    return String(value);
  } catch (error) {
    return `string_error:${error}`;
  }
}

function lower(value: string): string {
  return value.toLowerCase();
}

function withJava<T>(block: () => T): T | null {
  try {
    return block();
  } catch (error) {
    log(`java_op_failed error=${error}`);
    return null;
  }
}

function readClassName(view: any): string {
  return withJava(() => safeString(view.getClass().getName())) ?? "";
}

function readResourceName(view: any): string {
  return withJava(() => {
    const id = Number(view.getId());
    if (id <= 0) {
      return "";
    }
    return safeString(view.getResources().getResourceName(id));
  }) ?? "";
}

function readTag(view: any): string {
  return withJava(() => safeString(view.getTag())) ?? "";
}

function readWidth(view: any): number {
  return withJava(() => Number(view.getWidth())) ?? 0;
}

function readHeight(view: any): number {
  return withJava(() => Number(view.getHeight())) ?? 0;
}

function readLeft(view: any): number {
  return withJava(() => Number(view.getLeft())) ?? 0;
}

function readVisibility(view: any): number {
  return withJava(() => Number(view.getVisibility())) ?? -1;
}

function readAlpha(view: any): number {
  return withJava(() => Number(view.getAlpha())) ?? 1;
}

function readTranslationX(view: any): number {
  return withJava(() => Number(view.getTranslationX())) ?? 0;
}

function readTranslationY(view: any): number {
  return withJava(() => Number(view.getTranslationY())) ?? 0;
}

function readEnabled(view: any): boolean {
  return withJava(() => Boolean(view.isEnabled())) ?? false;
}

function readClickable(view: any): boolean {
  return withJava(() => Boolean(view.isClickable())) ?? false;
}

function readLongClickable(view: any): boolean {
  return withJava(() => Boolean(view.isLongClickable())) ?? false;
}

function isAttachedToWindow(view: any): boolean {
  return withJava(() => Boolean(view.isAttachedToWindow())) ?? false;
}

function readViewIdentity(view: any): string {
  return withJava(() => safeString(view.hashCode())) ?? "";
}

function retainJavaObject(value: any): any {
  try {
    return Java.retain(value);
  } catch {
    return value;
  }
}

function cacheSidebarHomeState(view: any, reason: string): void {
  if (view === null || view === undefined) {
    return;
  }
  const identity = readViewIdentity(view);
  if (identity.length === 0 || sidebarHomeStates.has(identity)) {
    return;
  }
  sidebarHomeStates.set(identity, {
    view: retainJavaObject(view),
    visibility: readVisibility(view),
    alpha: readAlpha(view),
    enabled: readEnabled(view),
    clickable: readClickable(view),
    longClickable: readLongClickable(view),
  });
  log(`sidebar_home_state_cached reason=${reason} identity=${identity}`);
}

function cacheViewTranslation(view: any, reason: string): void {
  if (view === null || view === undefined) {
    return;
  }
  const identity = readViewIdentity(view);
  if (identity.length === 0 || viewTranslationStates.has(identity)) {
    return;
  }
  viewTranslationStates.set(identity, {
    view: retainJavaObject(view),
    translationX: readTranslationX(view),
    translationY: readTranslationY(view),
  });
  log(`view_translation_cached reason=${reason} identity=${identity}`);
}

function makeRect(): any {
  const Rect = Java.use("android.graphics.Rect");
  return Rect.$new();
}

function readVisibleRect(view: any): string {
  return withJava(() => {
    const rect = makeRect();
    const visible = view.getGlobalVisibleRect(rect);
    return `${visible ? "V" : "H"}[${rect.left.value},${rect.top.value}][${rect.right.value},${rect.bottom.value}]`;
  }) ?? "rect_error";
}

function isVisibleRect(rect: string): boolean {
  return rect.startsWith("V[");
}

function readConfigurationNightMode(view: any): boolean | null {
  return withJava(() => {
    const configuration = view.getResources().getConfiguration();
    const uiMode = Number(configuration.uiMode.value ?? configuration.uiMode);
    return (uiMode & UI_MODE_NIGHT_MASK) === UI_MODE_NIGHT_YES;
  });
}

function readLastNavbarMode(): boolean | null {
  return withJava(() => {
    const SystemProperties = Java.use("android.os.SystemProperties");
    const value = lower(String(SystemProperties.get(PROP_NAVBAR_WHITE_LAST_MODE, "")));
    if (value === "night") {
      return true;
    }
    if (value === "day") {
      return false;
    }
    return null;
  });
}

function findFirstNavigationRoot(): any | null {
  return withJava(() => {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < names.length; index += 1) {
      const name = lower(safeString(names[index]));
      if (name.indexOf("navigationbar") < 0) {
        continue;
      }
      const root = global.getRootView(names[index]);
      if (root !== null && root !== undefined) {
        return root;
      }
    }
    return null;
  });
}

function resolveNavbarNightMode(anchorView: any | null = null): boolean {
  if (cachedNavbarNightMode !== null) {
    return cachedNavbarNightMode;
  }
  const lastMode = readLastNavbarMode();
  if (lastMode !== null) {
    return lastMode;
  }
  if (anchorView !== null) {
    const anchorMode = readConfigurationNightMode(anchorView);
    if (anchorMode !== null) {
      return anchorMode;
    }
  }
  const root = findFirstNavigationRoot();
  if (root !== null) {
    const rootMode = readConfigurationNightMode(root);
    if (rootMode !== null) {
      return rootMode;
    }
  }
  return false;
}

function readIntentStringExtra(intent: any, key: string): string {
  return withJava(() => safeString(intent.getStringExtra(key))) ?? "";
}

function readIntentBooleanOverride(intent: any, key: string): boolean | null {
  return withJava(() => {
    if (!intent.hasExtra(key)) {
      return null;
    }
    return Boolean(intent.getBooleanExtra(key, false));
  });
}

function registerDayNightReceiver(): void {
  if (receiverRegistered) {
    return;
  }
  receiverRegistered = true;
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const IntentFilter = Java.use("android.content.IntentFilter");
    const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
    const context = ActivityThread.currentApplication();
    if (context === null) {
      receiverRegistered = false;
      log("daynight_receiver_register_failed reason=no_application_context");
      return;
    }
    const receiver = Java.registerClass({
      name: `com.lingfans.frida.SystemUiHomeXg510cDayNightReceiver${Process.id}_${Date.now()}`,
      superClass: BroadcastReceiver,
      methods: {
        onReceive: [{
          returnType: "void",
          argumentTypes: ["android.content.Context", "android.content.Intent"],
          implementation(_receiverContext: any, intent: any) {
            const reasonExtra = readIntentStringExtra(intent, EXTRA_DAY_NIGHT_REASON);
            const reason = reasonExtra.length > 0 ? reasonExtra : "broadcast";
            const nightOverride = readIntentBooleanOverride(intent, EXTRA_DAY_NIGHT_NIGHT);
            if (nightOverride !== null) {
              cachedNavbarNightMode = nightOverride;
            }
            log(`daynight_broadcast_received reason=${reason} night=${nightOverride}`);
            refreshInjectedHomeIcons(`broadcast_${reason}`);
            schedulePatch(`daynight_${reason}`, PatchMode.RECOVER);
            scheduleHomeIconRefresh(`broadcast_${reason}_120ms`, 120);
            scheduleHomeIconRefresh(`broadcast_${reason}_350ms`, 350);
            schedulePatchAfter(`daynight_${reason}_350ms`, 350, PatchMode.RECOVER);
          },
        }],
      },
    }).$new();
    const filter = IntentFilter.$new(ACTION_DAY_NIGHT_CHANGED);
    context.registerReceiver.overload(
      "android.content.BroadcastReceiver",
      "android.content.IntentFilter",
    ).call(context, receiver, filter);
    const globalObject = globalThis as Record<string, unknown>;
    globalObject.__lingfansSystemUiHomeXg510cDayNightReceiver = receiver;
    log(`daynight_receiver_registered action=${ACTION_DAY_NIGHT_CHANGED}`);
  } catch (error) {
    receiverRegistered = false;
    log(`daynight_receiver_register_failed error=${error}`);
  }
}

function readGlobalLeft(view: any): number {
  return withJava(() => {
    const rect = makeRect();
    if (!view.getGlobalVisibleRect(rect)) {
      return 0;
    }
    return Number(rect.left.value);
  }) ?? 0;
}

function matchesResourceSuffix(view: any, suffix: string): boolean {
  return readResourceName(view).endsWith(`/${suffix}`);
}

function readThrowableMessage(error: unknown): string {
  return safeString(error);
}

function walkViewTree(root: any, visitor: (view: any) => boolean): boolean {
  const ViewGroup = Java.use("android.view.ViewGroup");

  function visit(view: any): boolean {
    if (visitor(view)) {
      return true;
    }
    try {
      const group = Java.cast(view, ViewGroup);
      const childCount = Number(group.getChildCount());
      for (let index = 0; index < childCount; index += 1) {
        if (visit(group.getChildAt(index))) {
          return true;
        }
      }
    } catch {
      // Non ViewGroup nodes are expected.
    }
    return false;
  }

  return visit(root);
}

function findFirstView(root: any, predicate: (view: any) => boolean): any | null {
  let result: any | null = null;
  walkViewTree(root, (view) => {
    if (!predicate(view)) {
      return false;
    }
    result = view;
    return true;
  });
  return result;
}

type SidebarEntry = {
  name: string;
  root: any;
  content: any;
  homeView: any | null;
  params: any;
};

function findWindowRoots(): Array<{ name: string; root: any }> {
  return withJava(() => {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    const result: Array<{ name: string; root: any }> = [];
    for (let index = 0; index < names.length; index += 1) {
      const name = safeString(names[index]);
      try {
        result.push({
          name,
          root: global.getRootView(name),
        });
      } catch (error) {
        log(`root_read_failed name=${name} error=${error}`);
      }
    }
    return result;
  }) ?? [];
}

function getPluginClassFactory(): any {
  if (pluginClassFactory !== null) {
    return pluginClassFactory;
  }
  const loaders = Java.enumerateClassLoadersSync();
  for (let index = 0; index < loaders.length; index += 1) {
    const loader = loaders[index];
    try {
      const factory = Java.ClassFactory.get(loader);
      factory.use(NAVIGATION_BAR_VIEW_CLASS);
      pluginClassFactory = factory;
      log(`plugin_class_loader_matched index=${index} loader=${safeString(loader)}`);
      return pluginClassFactory;
    } catch {
      // Ignore loaders that cannot resolve SystemUI plugin classes.
    }
  }
  throw new Error("plugin_class_loader_not_found");
}

function findNavigationBarView(): any | null {
  const roots = findWindowRoots();
  for (let index = 0; index < roots.length; index += 1) {
    const entry = roots[index];
    if (entry.name.indexOf("NavigationBar") < 0) {
      continue;
    }
    const navBarView = findFirstView(
      entry.root,
      (view) => readClassName(view) === NAVIGATION_BAR_VIEW_CLASS,
    );
    if (navBarView !== null) {
      return navBarView;
    }
  }
  return null;
}

const rearDoorConfirmationForwarder = createRearDoorConfirmationForwarder({
  log,
  isHookEnabled,
  findNavigationBarView,
  installFlag: "__lfSystemUiHomeButtonXg510cRearDoorConfirmHookInstalled",
  listenersKey: "__lfSystemUiHomeButtonXg510cRearDoorDialogListeners",
  listenerClassPrefix: "com.lingfans.frida.Xg510cRearDoorConfirmV3",
  windowType: TYPE_NAVIGATION_BAR_PANEL,
});

function resolveViewRoot(view: any): any | null {
  if (view === null || view === undefined) {
    return null;
  }
  const rootView = withJava(() => view.getRootView());
  return rootView ?? view;
}

function retainSidebarHome(homeView: any): void {
  if (homeView === null || homeView === undefined) {
    return;
  }
  try {
    delegatedSidebarHome = Java.retain(homeView);
  } catch (error) {
    log(`retain_sidebar_home_failed error=${error}`);
  }
}

function retainSidebarRoot(rootView: any, reason: string): void {
  if (rootView === null || rootView === undefined) {
    return;
  }
  const identity = readViewIdentity(rootView);
  if (identity.length === 0 || identity === retainedSidebarRootIdentity) {
    return;
  }
  try {
    retainedSidebarRoot = Java.retain(rootView);
    retainedSidebarRootIdentity = identity;
    sidebarContentIdentity = "";
    log(
      `sidebar_root_bound reason=${reason} class=${readClassName(rootView)} ` +
        `size=${readWidth(rootView)}x${readHeight(rootView)} rect=${readVisibleRect(rootView)}`,
    );
  } catch (error) {
    log(`retain_sidebar_root_failed reason=${reason} error=${error}`);
  }
}

function trackSidebarEntry(entry: SidebarEntry, reason: string): void {
  retainSidebarRoot(entry.root, reason);
  if (entry.homeView !== null) {
    retainSidebarHome(entry.homeView);
    cacheSidebarHomeState(entry.homeView, reason);
  }
}

function shouldCollectFullObservedState(reason: string): boolean {
  return reason === "startup"
    || reason === "already_installed"
    || reason === "nav_attach"
    || reason.indexOf("daynight") >= 0
    || reason.indexOf("sidebar") >= 0
    || reason.indexOf("window") >= 0;
}

function resolvePatchMode(reason: string): PatchModeValue {
  if (
    reason === "startup"
    || reason === "already_installed"
    || reason === "nav_attach"
    || reason.indexOf("daynight") >= 0
    || reason.indexOf("sidebar_init_view") >= 0
  ) {
    return PatchMode.FULL;
  }
  if (reason.indexOf("verify") >= 0 || reason.indexOf("180ms") >= 0) {
    return PatchMode.VERIFY;
  }
  return PatchMode.LIGHT;
}

function patchModeRank(mode: PatchModeValue): number {
  if (mode === PatchMode.FULL) {
    return 4;
  }
  if (mode === PatchMode.RECOVER) {
    return 3;
  }
  if (mode === PatchMode.VERIFY) {
    return 2;
  }
  return 1;
}

function strongerPatchMode(left: PatchModeValue, right: PatchModeValue): PatchModeValue {
  return patchModeRank(left) >= patchModeRank(right) ? left : right;
}

function hasSettledPatchState(stats: PatchStats): boolean {
  return stats.navButtonFound
    && stats.sideHomeHidden
    && stats.sidebarTranslucent
    && stats.sidebarAboveNav
    && stats.leadingButtonsCompacted
    && stats.clickDelegateReady
    && isVisibleRect(stats.homeRect);
}

function findRearDoorPanel(navBarView: any): any | null {
  return findFirstView(navBarView, (view) => matchesResourceSuffix(view, "dock_rear_door_panel"));
}

function findRearDoorButton(navBarView: any): any | null {
  return findFirstView(navBarView, (view) => matchesResourceSuffix(view, "dock_rear_door"));
}

function findAcPanel(navBarView: any): any | null {
  return findFirstView(navBarView, (view) => matchesResourceSuffix(view, "hvac_ac_panel"));
}

function findAcButton(navBarView: any): any | null {
  return findFirstView(navBarView, (view) => matchesResourceSuffix(view, "hvac_ac"));
}

function findWindLoopButton(navBarView: any): any | null {
  return findFirstView(navBarView, (view) => matchesResourceSuffix(view, "hvac_wind_loop"));
}

function findInjectedButton(navBarView: any): any | null {
  return findFirstView(navBarView, (view) => readTag(view) === BUTTON_TAG);
}

function findHomeIconView(button: any): any | null {
  return findFirstView(button, (view) => readTag(view) === ICON_TAG);
}

function applyHomeIconToButton(button: any, nightMode: boolean, reason: string): boolean {
  const imageView = findHomeIconView(button);
  if (imageView === null) {
    return false;
  }
  const applied = replaceHomeIconBitmap(imageView, nightMode, reason, log);
  if (applied) {
    withJava(() => button.invalidate());
  }
  return applied;
}

function scheduleHomeIconRefresh(reason: string, delayMs: number): void {
  setTimeout(() => {
    Java.scheduleOnMainThread(() => {
      refreshInjectedHomeIcons(reason);
    });
  }, delayMs);
}

function refreshInjectedHomeIcons(reason: string): void {
  const nightMode = resolveNavbarNightMode();
  let updated = 0;
  withJava(() => {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < names.length; index += 1) {
      const root = global.getRootView(names[index]);
      if (root === null || root === undefined) {
        continue;
      }
      const button = findFirstView(root, (view) => readTag(view) === BUTTON_TAG);
      if (button !== null && applyHomeIconToButton(button, nightMode, reason)) {
        updated += 1;
      }
    }
  });
  log(`home_icon_refreshed reason=${reason} night=${nightMode} updated=${updated}`);
}

function cloneDrawable(drawable: any): any | null {
  if (drawable === null || drawable === undefined) {
    return null;
  }
  try {
    const constantState = drawable.getConstantState();
    if (constantState !== null && constantState !== undefined) {
      const cloned = constantState.newDrawable();
      if (cloned !== null && cloned !== undefined) {
        return cloned.mutate();
      }
    }
  } catch {
    // Fall through to the original drawable.
  }
  return drawable;
}

function resolveSidebarHomeBackgroundDrawable(sidebarHomeView: any | null): any | null {
  const resolvedHomeView = sidebarHomeView ?? delegatedSidebarHome;
  if (resolvedHomeView === null || resolvedHomeView === undefined) {
    return null;
  }
  try {
    const background = resolvedHomeView.getBackground();
    if (background !== null && background !== undefined) {
      return cloneDrawable(background);
    }
  } catch {
    // Fall through to root background.
  }
  try {
    const rootBackground = resolvedHomeView.getRootView().getBackground();
    if (rootBackground !== null && rootBackground !== undefined) {
      return cloneDrawable(rootBackground);
    }
  } catch {
    // Ignore background lookup failures.
  }
  return null;
}

function readOptionalJavaIntField(instance: any, fieldName: string): number | null {
  try {
    const field = instance[fieldName];
    if (field === null || field === undefined) {
      return null;
    }
    return Number(field.value ?? field);
  } catch {
    return null;
  }
}

function writeOptionalJavaIntField(instance: any, fieldName: string, value: number): boolean {
  try {
    const field = instance[fieldName];
    if (field === null || field === undefined) {
      return false;
    }
    field.value = value;
    return true;
  } catch {
    return false;
  }
}

function forceWriteJavaIntField(instance: any, fieldName: string, value: number): boolean {
  try {
    instance[fieldName].value = value;
    return true;
  } catch {
    return writeOptionalJavaIntField(instance, fieldName, value);
  }
}

function cacheSidebarLayoutState(root: any, params: any, reason: string): void {
  if (root === null || root === undefined || params === null || params === undefined) {
    return;
  }
  const identity = readViewIdentity(root);
  if (identity.length === 0 || sidebarLayoutStates.has(identity)) {
    return;
  }
  sidebarLayoutStates.set(identity, {
    root: retainJavaObject(root),
    params: retainJavaObject(params),
    width: readOptionalJavaIntField(params, "width") ?? 0,
    height: readOptionalJavaIntField(params, "height") ?? 0,
    gravity: readOptionalJavaIntField(params, "gravity") ?? 0,
    x: readOptionalJavaIntField(params, "x") ?? 0,
    y: readOptionalJavaIntField(params, "y") ?? 0,
  });
  log(`sidebar_layout_state_cached reason=${reason} identity=${identity}`);
}

function findWindowLayoutParams(rootView: any): any | null {
  return withJava(() => {
    const global = Java.use("android.view.WindowManagerGlobal").getInstance();
    const views = global.mViews.value;
    const params = global.mParams.value;
    const targetIdentity = readViewIdentity(rootView);
    const count = Number(views.size());
    for (let index = 0; index < count; index += 1) {
      if (readViewIdentity(views.get(index)) === targetIdentity) {
        return Java.cast(
          params.get(index),
          Java.use("android.view.WindowManager$LayoutParams"),
        );
      }
    }
    return null;
  });
}

function sidebarParamsMatch(params: any): boolean {
  if (params === null || params === undefined) {
    return false;
  }
  try {
    const windowParams = Java.cast(params, Java.use("android.view.WindowManager$LayoutParams"));
    const width = readOptionalJavaIntField(windowParams, "width") ?? 0;
    const type = readOptionalJavaIntField(windowParams, "type") ?? 0;
    return width >= SIDEBAR_WINDOW_WIDTH
      && width <= SIDEBAR_WINDOW_MAX_WIDTH
      && (type === TYPE_NAVIGATION_BAR_PANEL || type === TYPE_BOOT_PROGRESS);
  } catch {
    return false;
  }
}

function resolveSidebarWindowWidth(params: any, root: any | null = null): number {
  const paramWidth = params === null ? 0 : (readOptionalJavaIntField(params, "width") ?? 0);
  if (paramWidth >= SIDEBAR_WINDOW_WIDTH && paramWidth <= SIDEBAR_WINDOW_MAX_WIDTH) {
    return paramWidth;
  }
  const rootWidth = root === null ? 0 : readWidth(root);
  if (rootWidth >= SIDEBAR_WINDOW_WIDTH && rootWidth <= SIDEBAR_WINDOW_MAX_WIDTH) {
    return rootWidth;
  }
  return SIDEBAR_WINDOW_WIDTH;
}

function resolveNavigationBarTop(roots: Array<{ name: string; root: any }>): number {
  return withJava(() => {
    const Rect = Java.use("android.graphics.Rect");
    for (let index = 0; index < roots.length; index += 1) {
      const entry = roots[index];
      if (entry.name.indexOf("NavigationBar") < 0) {
        continue;
      }
      const rect = Rect.$new();
      if (entry.root.getGlobalVisibleRect(rect) && Number(rect.top.value) > 0) {
        return Number(rect.top.value);
      }
      const navHeight = readHeight(entry.root);
      const DisplayMetrics = Java.use("android.util.DisplayMetrics");
      const metrics = DisplayMetrics.$new();
      const display = entry.root.getDisplay();
      if (display === null || display === undefined) {
        continue;
      }
      display.getRealMetrics(metrics);
      const screenHeight = Number(metrics.heightPixels.value ?? metrics.heightPixels);
      if (navHeight > 0 && screenHeight > navHeight) {
        return screenHeight - navHeight;
      }
    }
    return 0;
  }) ?? 0;
}

function findSidebarContent(root: any): any {
  return findFirstView(root, (view) =>
    readClassName(view).indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0,
  ) ?? root;
}

function findSidebarEntries(
  roots: Array<{ name: string; root: any }> = findWindowRoots(),
): SidebarEntry[] {
  const candidates: SidebarEntry[] = [];
  for (let index = 0; index < roots.length; index += 1) {
    const entry = roots[index];
    if (entry.name.indexOf("SideBar") < 0) {
      continue;
    }
    const params = findWindowLayoutParams(entry.root);
    if (!sidebarParamsMatch(params)) {
      continue;
    }
    const rootWidth = readWidth(entry.root);
    if (rootWidth > 0 && (rootWidth < SIDEBAR_WINDOW_WIDTH || rootWidth > SIDEBAR_WINDOW_MAX_WIDTH)) {
      continue;
    }
    const content = findSidebarContent(entry.root);
    candidates.push({
      name: entry.name,
      root: entry.root,
      content,
      homeView: findFirstView(entry.root, (view) => matchesResourceSuffix(view, "dock_home")),
      params,
    });
  }
  candidates.sort((left, right) => sidebarEntryPriority(right) - sidebarEntryPriority(left));
  return candidates;
}

function findSidebarEntry(): SidebarEntry | null {
  const candidates = findSidebarEntries();
  return candidates.length === 0 ? null : candidates[0];
}

function sidebarEntryPriority(entry: SidebarEntry): number {
  const type = readOptionalJavaIntField(entry.params, "type") ?? 0;
  const rootClass = readClassName(entry.root);
  const contentClass = readClassName(entry.content);
  let priority = 0;
  if (type === TYPE_BOOT_PROGRESS) {
    priority += 100;
  }
  if (rootClass.indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0) {
    priority += 40;
  }
  if (contentClass.indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0) {
    priority += 20;
  }
  if (entry.homeView !== null) {
    priority += 10;
  }
  priority += Math.min(9, Math.max(0, readWidth(entry.root) - SIDEBAR_WINDOW_WIDTH));
  return priority;
}

function readDrawableAlpha(drawable: any): number | null {
  if (drawable === null || drawable === undefined) {
    return null;
  }
  try {
    const BitmapDrawable = Java.use("android.graphics.drawable.BitmapDrawable");
    const bitmapDrawable = Java.cast(drawable, BitmapDrawable);
    const bitmap = bitmapDrawable.getBitmap();
    const x = Math.max(0, Math.floor(Number(bitmap.getWidth()) / 2));
    const y = Math.max(0, Math.floor(Number(bitmap.getHeight()) / 2));
    const pixel = Number(bitmap.getPixel(x, y));
    return (pixel >>> 24) & 0xff;
  } catch {
    // Non-bitmap drawables are common for theme backgrounds.
  }
  try {
    const Bitmap = Java.use("android.graphics.Bitmap");
    const Canvas = Java.use("android.graphics.Canvas");
    const Rect = Java.use("android.graphics.Rect");
    const bitmap = Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888.value);
    const canvas = Canvas.$new(bitmap);
    const oldBounds = Rect.$new();
    drawable.copyBounds(oldBounds);
    drawable.setBounds(0, 0, 1, 1);
    drawable.draw(canvas);
    drawable.setBounds(oldBounds);
    const pixel = Number(bitmap.getPixel(0, 0));
    bitmap.recycle();
    return (pixel >>> 24) & 0xff;
  } catch {
    // Fall through to Drawable.getAlpha().
  }
  try {
    return Number(drawable.getAlpha());
  } catch {
    return null;
  }
}

function cachedSidebarBackgroundForMode(nightMode: boolean): any | null {
  return nightMode ? cachedSidebarNightBackground : cachedSidebarDayBackground;
}

function cacheSidebarBackgroundForMode(nightMode: boolean, drawable: any, content: any, reason: string, alpha: number): void {
  const cloned = cloneDrawable(drawable);
  if (cloned === null) {
    return;
  }
  const retained = Java.retain(cloned);
  if (nightMode) {
    cachedSidebarNightBackground = retained;
  } else {
    cachedSidebarDayBackground = retained;
  }
  log(`sidebar_bg_cached reason=${reason} night=${nightMode} alpha=${alpha} content=${readViewIdentity(content)}`);
}

function bindSidebarContentNode(content: any, root: any, reason: string): void {
  const contentIdentity = readViewIdentity(content);
  if (contentIdentity.length > 0 && !sidebarContentIdentities.has(contentIdentity)) {
    sidebarContentIdentities.add(contentIdentity);
    sidebarContentIdentity = contentIdentity;
    log(`sidebar_content_bound reason=${reason} content=${contentIdentity} root=${readViewIdentity(root)}`);
  }
}

function findSidebarBackgroundSource(entry: SidebarEntry): { view: any; drawable: any; alpha: number } | null {
  const visited = new Set<string>();
  const candidates = [entry.content, entry.root];
  for (let index = 0; index < candidates.length; index += 1) {
    const view = candidates[index];
    if (view === null || view === undefined) {
      continue;
    }
    const identity = readViewIdentity(view);
    if (identity.length > 0 && visited.has(identity)) {
      continue;
    }
    if (identity.length > 0) {
      visited.add(identity);
    }
    const drawable = withJava(() => view.getBackground());
    const alpha = readDrawableAlpha(drawable);
    if (drawable !== null && alpha !== null) {
      return { view, drawable, alpha };
    }
  }
  return findFirstView(entry.root, (view) => {
    const identity = readViewIdentity(view);
    if (identity.length > 0 && visited.has(identity)) {
      return false;
    }
    if (identity.length > 0) {
      visited.add(identity);
    }
    const drawable = withJava(() => view.getBackground());
    const alpha = readDrawableAlpha(drawable);
    return drawable !== null && alpha !== null;
  }) === null
    ? null
    : (() => {
      let source: { view: any; drawable: any; alpha: number } | null = null;
      findFirstView(entry.root, (view) => {
        const drawable = withJava(() => view.getBackground());
        const alpha = readDrawableAlpha(drawable);
        if (drawable !== null && alpha !== null) {
          source = { view, drawable, alpha };
          return true;
        }
        return false;
      });
      return source;
    })();
}

function alignSidebarButtons(content: any, reason: string): void {
  const buttonColumn = findFirstView(content, (view) =>
    readClassName(view).indexOf("LinearLayoutCompat") >= 0
      && readHeight(view) >= 500,
  );
  if (buttonColumn === null) {
    return;
  }
  withJava(() => {
    const DisplayMetrics = Java.use("android.util.DisplayMetrics");
    const metrics = DisplayMetrics.$new();
    const display = buttonColumn.getDisplay();
    if (display === null || display === undefined) {
      return;
    }
    display.getRealMetrics(metrics);
    const screenHeight = Number(metrics.heightPixels.value ?? metrics.heightPixels);
    const topOffset = Math.round(SIDEBAR_BUTTON_TOP_OFFSET_1080 * screenHeight / 1080);
    const currentOffset = Number(buttonColumn.getTranslationY());
    if (Math.abs(currentOffset - topOffset) < 1) {
      return;
    }
    cacheViewTranslation(buttonColumn, `sidebar_buttons_${reason}`);
    buttonColumn.setTranslationY(topOffset);
    buttonColumn.requestLayout();
    buttonColumn.invalidate();
    log(`sidebar_buttons_aligned reason=${reason} topOffset=${topOffset}`);
  });
}

function applySidebarTranslucentBackground(entry: SidebarEntry, reason: string): boolean {
  alignSidebarButtons(entry.content, reason);
  const nightMode = resolveNavbarNightMode(entry.content);
  const source = findSidebarBackgroundSource(entry);
  if (source === null) {
    bindSidebarContentNode(entry.content, entry.root, reason);
    log(`sidebar_bg_sample_failed reason=${reason} night=${nightMode} alpha=unknown`);
    return false;
  }
  bindSidebarContentNode(source.view, entry.root, reason);
  const background = source.drawable;
  const alpha = source.alpha;
  if (alpha !== null && alpha >= 0 && alpha < 255) {
    cacheSidebarBackgroundForMode(nightMode, background, source.view, reason, alpha);
    return true;
  }
  if (alpha === 255) {
    const cached = cachedSidebarBackgroundForMode(nightMode);
    if (cached !== null) {
      const restored = cloneDrawable(cached);
      if (restored !== null) {
        withJava(() => source.view.setBackground(restored));
        log(`sidebar_bg_replaced reason=${reason} night=${nightMode}`);
        return true;
      }
    }
    log(`sidebar_bg_replace_failed reason=${reason} night=${nightMode} missing=cached_translucent`);
    return false;
  }
  log(`sidebar_bg_sample_failed reason=${reason} night=${nightMode} alpha=${alpha === null ? "unknown" : alpha}`);
  return false;
}

function hookOneBackgroundMethod(methodName: string): boolean {
  try {
    const View = Java.use("android.view.View");
    const method = View[methodName].overload("android.graphics.drawable.Drawable");
    method.implementation = function (drawable: any): void {
      let appliedDrawable = drawable;
      if (isHookEnabled()
          && (sidebarContentIdentity.length > 0 || sidebarContentIdentities.size > 0)
          && drawable !== null
          && (
            readViewIdentity(this) === sidebarContentIdentity
            || sidebarContentIdentities.has(readViewIdentity(this))
          )
          && readDrawableAlpha(drawable) === 255) {
        const cached = cachedSidebarBackgroundForMode(resolveNavbarNightMode(this));
        const restored = cached === null ? null : cloneDrawable(cached);
        if (restored !== null) {
          appliedDrawable = restored;
          log(`sidebar_bg_replaced method=${methodName}`);
        }
      }
      method.call(this, appliedDrawable);
    };
    return true;
  } catch (error) {
    log(`background_hook_missing method=${methodName} error=${error}`);
    return false;
  }
}

function hookSidebarBackgroundUpdates(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonXg510cBackgroundHookInstalled === true) {
    return;
  }
  hookOneBackgroundMethod("setBackgroundDrawable");
  hookOneBackgroundMethod("setBackground");
  globals.__lfSystemUiHomeButtonXg510cBackgroundHookInstalled = true;
  log("hook_installed View.background");
}

function hideSidebarHome(entry: SidebarEntry, reason: string): boolean {
  if (entry.homeView === null) {
    log(`sidebar_home_missing reason=${reason} treated=already_hidden`);
    return true;
  }
  const View = Java.use("android.view.View");
  withJava(() => {
    entry.homeView.setVisibility(View.GONE.value);
    entry.homeView.setAlpha(0);
    entry.homeView.setEnabled(false);
    entry.homeView.setClickable(false);
    entry.homeView.setLongClickable(false);
    entry.homeView.requestLayout();
    entry.homeView.invalidate();
  });
  const hidden = readVisibility(entry.homeView) !== 0 || readAlpha(entry.homeView) <= 0;
  log(`sidebar_home_hidden reason=${reason} hidden=${hidden} rect=${readVisibleRect(entry.homeView)}`);
  return hidden;
}

function constrainSidebarLayoutParams(view: any, params: any, reason: string): boolean {
  return withJava(() => {
    if (!sidebarParamsMatch(params)) {
      return false;
    }
    const roots = findWindowRoots();
    const navigationTop = resolveNavigationBarTop(roots);
    if (navigationTop <= 0) {
      log(`sidebar_layout_skip reason=${reason} navigationTop=${navigationTop}`);
      return false;
    }
    const viewRoot = resolveViewRoot(view);
    const nameMatched = viewRoot === null
      || findWindowRoots().some((entry) => readViewIdentity(entry.root) === readViewIdentity(viewRoot)
        && entry.name.indexOf("SideBar") >= 0)
      || (
        readWidth(viewRoot) <= SIDEBAR_WINDOW_MAX_WIDTH
        && (findFirstView(viewRoot, (candidate) => matchesResourceSuffix(candidate, "dock_home")) !== null
          || readClassName(viewRoot).indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0)
      )
      || (
        readWidth(view) <= SIDEBAR_WINDOW_MAX_WIDTH
        && (findFirstView(view, (candidate) => matchesResourceSuffix(candidate, "dock_home")) !== null
          || readClassName(view).indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0)
      );
    if (!nameMatched) {
      return false;
    }
    cacheSidebarLayoutState(viewRoot ?? view, params, reason);
    const targetWidth = resolveSidebarWindowWidth(params, viewRoot);
    const Gravity = Java.use("android.view.Gravity");
    const targetGravity = Gravity.TOP.value | Gravity.START.value;
    const windowParams = Java.cast(params, Java.use("android.view.WindowManager$LayoutParams"));
    const type = readOptionalJavaIntField(windowParams, "type") ?? 0;
    const beforeWidth = readOptionalJavaIntField(windowParams, "width") ?? 0;
    const beforeHeight = readOptionalJavaIntField(windowParams, "height") ?? 0;
    const beforeGravity = readOptionalJavaIntField(windowParams, "gravity") ?? 0;
    const beforeX = readOptionalJavaIntField(windowParams, "x") ?? 0;
    const beforeY = readOptionalJavaIntField(windowParams, "y") ?? 0;
    const currentHeight = beforeHeight > 0
      ? beforeHeight
      : Math.max(1, readHeight(viewRoot ?? view));
    const targetHeight = type === TYPE_BOOT_PROGRESS
      ? Math.min(navigationTop, Math.max(1, currentHeight))
      : navigationTop;
    const targetY = type === TYPE_BOOT_PROGRESS ? Math.max(0, navigationTop - targetHeight) : 0;
    const changedWidth = beforeWidth !== targetWidth;
    const changedHeight = readOptionalJavaIntField(windowParams, "height") !== targetHeight;
    const changedGravity = readOptionalJavaIntField(windowParams, "gravity") !== targetGravity;
    const changedX = beforeX !== 0;
    const changedY = beforeY !== targetY;
    const changed = changedWidth || changedHeight || changedGravity || changedX || changedY;
    forceWriteJavaIntField(windowParams, "width", targetWidth);
    forceWriteJavaIntField(windowParams, "height", targetHeight);
    forceWriteJavaIntField(windowParams, "gravity", targetGravity);
    forceWriteJavaIntField(windowParams, "x", 0);
    forceWriteJavaIntField(windowParams, "y", targetY);
    const afterWidth = readOptionalJavaIntField(windowParams, "width") ?? 0;
    const afterHeight = readOptionalJavaIntField(windowParams, "height") ?? 0;
    const afterGravity = readOptionalJavaIntField(windowParams, "gravity") ?? 0;
    if (changed) {
      log(
        `sidebar_layout_constrained reason=${reason} type=${type} width=${targetWidth} height=${targetHeight} y=${targetY} ` +
          `changedWidth=${changedWidth} changedHeight=${changedHeight} changedGravity=${changedGravity} changedY=${changedY} ` +
          `before=${beforeWidth}x${beforeHeight}/${beforeGravity}/${beforeX},${beforeY} ` +
          `after=${afterWidth}x${afterHeight}/${afterGravity}/0,${targetY}`,
      );
    }
    return changed;
  }) ?? false;
}

function isExplicitSidebarWindowCandidate(view: any, params: any): boolean {
  if (!sidebarParamsMatch(params)) {
    return false;
  }
  const viewRoot = resolveViewRoot(view);
  const viewRootIdentity = viewRoot === null ? "" : readViewIdentity(viewRoot);
  if (viewRoot === null) {
    return false;
  }
  return findWindowRoots().some((entry) => (
    readViewIdentity(entry.root) === viewRootIdentity
      && entry.name.indexOf("SideBar") >= 0
  )) || (
    readWidth(viewRoot) <= SIDEBAR_WINDOW_MAX_WIDTH
    && (
      findFirstView(viewRoot, (candidate) => matchesResourceSuffix(candidate, "dock_home")) !== null
      || readClassName(viewRoot).indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0
    )
  ) || (
    readWidth(view) <= SIDEBAR_WINDOW_MAX_WIDTH
    && (
      findFirstView(view, (candidate) => matchesResourceSuffix(candidate, "dock_home")) !== null
      || readClassName(view).indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0
    )
  );
}

function updateSidebarWindowLayout(
  root: any,
  params: any,
  reason: string,
): boolean {
  return withJava(() => {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const updateViewLayout = WindowManagerGlobal.updateViewLayout.overload(
      "android.view.View",
      "android.view.ViewGroup$LayoutParams",
    );
    const global = WindowManagerGlobal.getInstance();
    internalLayoutMutationDepth += 1;
    try {
      updateViewLayout.call(global, root, params);
    } finally {
      internalLayoutMutationDepth -= 1;
    }
    log(`sidebar_layout_update_called reason=${reason}`);
    return true;
  }) ?? false;
}

function restoreSidebarHomeStates(reason: string): boolean {
  sidebarHomeStates.forEach((state, identity) => {
    if (!isAttachedToWindow(state.view)) {
      sidebarHomeStates.delete(identity);
      log(`sidebar_home_state_discarded reason=${reason} identity=${identity} detached=true`);
      return;
    }
    const restored = withJava(() => {
      state.view.setVisibility(state.visibility);
      state.view.setAlpha(state.alpha);
      state.view.setEnabled(state.enabled);
      state.view.setClickable(state.clickable);
      state.view.setLongClickable(state.longClickable);
      state.view.requestLayout();
      state.view.invalidate();
      return true;
    }) === true;
    if (restored) {
      sidebarHomeStates.delete(identity);
    }
    log(`sidebar_home_state_restored reason=${reason} identity=${identity} restored=${restored}`);
  });
  return sidebarHomeStates.size === 0;
}

function restoreSidebarLayoutStates(reason: string): boolean {
  sidebarLayoutStates.forEach((state, identity) => {
    if (!isAttachedToWindow(state.root)) {
      sidebarLayoutStates.delete(identity);
      log(`sidebar_layout_state_discarded reason=${reason} identity=${identity} detached=true`);
      return;
    }
    const currentParams = findWindowLayoutParams(state.root);
    if (currentParams === null) {
      sidebarLayoutStates.delete(identity);
      log(`sidebar_layout_state_discarded reason=${reason} identity=${identity} managed=false`);
      return;
    }
    const fieldsRestored = forceWriteJavaIntField(currentParams, "width", state.width)
      && forceWriteJavaIntField(currentParams, "height", state.height)
      && forceWriteJavaIntField(currentParams, "gravity", state.gravity)
      && forceWriteJavaIntField(currentParams, "x", state.x)
      && forceWriteJavaIntField(currentParams, "y", state.y);
    const restored = fieldsRestored
      && updateSidebarWindowLayout(state.root, currentParams, `restore_${reason}_${identity}`);
    if (restored) {
      sidebarLayoutStates.delete(identity);
    }
    log(`sidebar_layout_state_restored reason=${reason} identity=${identity} restored=${restored}`);
  });
  return sidebarLayoutStates.size === 0;
}

function restoreViewTranslations(reason: string): boolean {
  viewTranslationStates.forEach((state, identity) => {
    if (!isAttachedToWindow(state.view)) {
      viewTranslationStates.delete(identity);
      log(`view_translation_discarded reason=${reason} identity=${identity} detached=true`);
      return;
    }
    const restored = withJava(() => {
      state.view.setTranslationX(state.translationX);
      state.view.setTranslationY(state.translationY);
      state.view.requestLayout();
      state.view.invalidate();
      return true;
    }) === true;
    if (restored) {
      viewTranslationStates.delete(identity);
    }
    log(`view_translation_restored reason=${reason} identity=${identity} restored=${restored}`);
  });
  return viewTranslationStates.size === 0;
}

function fitSidebarAboveNavigationBar(reason: string): SidebarFitResult {
  const roots = findWindowRoots();
  const entries = findSidebarEntries(roots);
  const navigationTop = resolveNavigationBarTop(roots);
  if (entries.length === 0 || navigationTop <= 0) {
    log(`sidebar_fit_skipped reason=${reason} sidebarFound=${entries.length > 0} navigationTop=${navigationTop}`);
    return {
      sidebarFound: entries.length > 0,
      layoutUpdated: false,
      entries,
    };
  }
  let layoutUpdated = false;
  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];
    const type = readOptionalJavaIntField(entry.params, "type") ?? 0;
    trackSidebarEntry(entry, `${reason}_${type}_${index}`);
    applySidebarTranslucentBackground(entry, `${reason}_${type}_${index}`);
    if (constrainSidebarLayoutParams(entry.root, entry.params, `fit_${reason}_${type}_${index}`)) {
      layoutUpdated = updateSidebarWindowLayout(
        entry.root,
        entry.params,
        `fit_${reason}_${type}_${index}`,
      ) || layoutUpdated;
    }
  }
  return {
    sidebarFound: true,
    layoutUpdated,
    entries,
  };
}

function resolveSidebarAboveNav(
  entries: SidebarEntry[] = findSidebarEntries(),
  roots: Array<{ name: string; root: any }> = findWindowRoots(),
): boolean {
  if (entries.length === 0) {
    return false;
  }
  const navigationTop = resolveNavigationBarTop(roots);
  return withJava(() => entries.every((entry) => {
    const targetWidth = resolveSidebarWindowWidth(entry.params, entry.root);
    const type = readOptionalJavaIntField(entry.params, "type") ?? 0;
    const width = readOptionalJavaIntField(entry.params, "width") ?? 0;
    const height = readOptionalJavaIntField(entry.params, "height") ?? 0;
    const x = readOptionalJavaIntField(entry.params, "x") ?? 0;
    const y = readOptionalJavaIntField(entry.params, "y") ?? 0;
    if (navigationTop <= 0 || readVisibility(entry.root) !== 0) {
      return false;
    }
    if (type === TYPE_BOOT_PROGRESS) {
      return x === 0
        && y >= 0
        && width === targetWidth
        && height > 0
        && y + height === navigationTop;
    }
    return x === 0
      && y === 0
      && width === targetWidth
      && height === navigationTop;
  })) ?? false;
}

function resolveSidebarTranslucent(entries: SidebarEntry[] = findSidebarEntries()): boolean {
  if (entries.length === 0) {
    return false;
  }
  return entries.every((entry) => {
    const source = findSidebarBackgroundSource(entry);
    const alpha = source === null ? null : source.alpha;
    return alpha !== null && alpha >= 0 && alpha < 255;
  });
}

function resolveSideHomeHidden(entries: SidebarEntry[] = findSidebarEntries()): boolean {
  if (entries.length === 0) {
    return false;
  }
  return entries.every((entry) => entry.homeView === null
    || readVisibility(entry.homeView) !== 0
    || readAlpha(entry.homeView) <= 0);
}

function resolveLeadingButtonMetrics(navBarView: any): {
  width: number;
  height: number;
  leftMargin: number;
  safeLeft: number;
  currentWindLoopLeft: number;
  targetHomeLeft: number;
  targetRearDoorLeft: number;
  targetAcLeft: number;
  targetWindLoopLeft: number;
  rearDoorPanelLeft: number;
  acPanelLeft: number;
} {
  const rearDoorPanel = findRearDoorPanel(navBarView);
  const rearDoorButton = findRearDoorButton(navBarView);
  const acPanel = findAcPanel(navBarView);
  const acButton = findAcButton(navBarView);
  const windLoopButton = findWindLoopButton(navBarView);
  const currentWindLoopLeft = windLoopButton === null ? 0 : readGlobalLeft(windLoopButton);

  const referenceWidth = rearDoorButton === null ? BUTTON_WIDTH : Math.max(readWidth(rearDoorButton), BUTTON_WIDTH);
  const safeLeft = DEFAULT_LEFT_MARGIN;
  const targetHomeLeft = safeLeft;
  let targetRearDoorLeft = targetHomeLeft + BUTTON_WIDTH + 24;
  let targetAcLeft = targetRearDoorLeft + referenceWidth + 24;
  let targetWindLoopLeft = currentWindLoopLeft;
  if (currentWindLoopLeft > 0) {
    const totalGaps = currentWindLoopLeft - targetHomeLeft - BUTTON_WIDTH - (referenceWidth * 2);
    if (totalGaps >= 0) {
      const baseGap = Math.floor(totalGaps / 3);
      const gapRemainder = totalGaps - (baseGap * 3);
      const firstGap = baseGap + (gapRemainder > 0 ? 1 : 0);
      const middleGap = baseGap;
      const lastGap = baseGap + (gapRemainder > 1 ? 1 : 0);
      targetRearDoorLeft = targetHomeLeft + BUTTON_WIDTH + firstGap;
      targetAcLeft = targetRearDoorLeft + referenceWidth + middleGap;
      targetWindLoopLeft = targetAcLeft + referenceWidth + lastGap;
    }
  }

  return {
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    leftMargin: Math.max(0, targetHomeLeft),
    safeLeft,
    currentWindLoopLeft,
    targetHomeLeft,
    targetRearDoorLeft,
    targetAcLeft,
    targetWindLoopLeft,
    rearDoorPanelLeft: rearDoorPanel === null ? 0 : readGlobalLeft(rearDoorPanel),
    acPanelLeft: acPanel === null ? 0 : readGlobalLeft(acPanel),
  };
}

function moveViewToLeft(view: any, targetLeft: number, label: string): boolean {
  if (view === null || view === undefined) {
    return false;
  }
  const currentLeft = readGlobalLeft(view);
  if (currentLeft <= 0) {
    return false;
  }
  const delta = targetLeft - currentLeft;
  if (Math.abs(delta) <= LAYOUT_LEFT_EPSILON) {
    return true;
  }
  cacheViewTranslation(view, `leading_${label}`);
  const currentTranslation = readTranslationX(view);
  view.setTranslationX(currentTranslation + delta);
  view.requestLayout();
  view.invalidate();
  log(`leading_button_shift name=${label} from=${currentLeft} to=${targetLeft} delta=${delta}`);
  return true;
}

function movePanelByButtonLeft(panel: any, button: any, targetButtonLeft: number, label: string): boolean {
  if (panel === null || button === null) {
    return false;
  }
  const currentButtonLeft = readGlobalLeft(button);
  if (currentButtonLeft <= 0) {
    return false;
  }
  const delta = targetButtonLeft - currentButtonLeft;
  if (Math.abs(delta) <= LAYOUT_LEFT_EPSILON) {
    return true;
  }
  cacheViewTranslation(panel, `leading_${label}`);
  const currentTranslation = readTranslationX(panel);
  panel.setTranslationX(currentTranslation + delta);
  panel.requestLayout();
  panel.invalidate();
  log(`leading_panel_shift name=${label} button=${currentButtonLeft}->${targetButtonLeft} delta=${delta}`);
  return true;
}

function applyLeadingPanelCompaction(navBarView: any, reason: string): void {
  const metrics = resolveLeadingButtonMetrics(navBarView);
  moveViewToLeft(findInjectedButton(navBarView), metrics.targetHomeLeft, "home");
  movePanelByButtonLeft(
    findRearDoorPanel(navBarView),
    findRearDoorButton(navBarView),
    metrics.targetRearDoorLeft,
    "dock_rear_door_panel",
  );
  movePanelByButtonLeft(
    findAcPanel(navBarView),
    findAcButton(navBarView),
    metrics.targetAcLeft,
    "hvac_ac_panel",
  );
  log(
    `leading_panel_compact reason=${reason} safeLeft=${metrics.safeLeft} ` +
      `targetHome=${metrics.targetHomeLeft} targetRearDoor=${metrics.targetRearDoorLeft} ` +
      `targetAc=${metrics.targetAcLeft} windLoop=${metrics.currentWindLoopLeft}->${metrics.targetWindLoopLeft} ` +
      `rearDoorPanelLeft=${metrics.rearDoorPanelLeft} acPanelLeft=${metrics.acPanelLeft}`,
  );
}

function readLeadingCompactionState(navBarView: any): { compacted: boolean; count: number; expected: number } {
  const metrics = resolveLeadingButtonMetrics(navBarView);
  const home = findInjectedButton(navBarView);
  const rearDoor = findRearDoorButton(navBarView);
  const ac = findAcButton(navBarView);
  const windLoop = findWindLoopButton(navBarView);
  let count = 0;
  const expected = 4;
  if (home !== null && Math.abs(readGlobalLeft(home) - metrics.targetHomeLeft) <= LAYOUT_LEFT_EPSILON) {
    count += 1;
  }
  if (rearDoor !== null && Math.abs(readGlobalLeft(rearDoor) - metrics.targetRearDoorLeft) <= LAYOUT_LEFT_EPSILON) {
    count += 1;
  }
  if (ac !== null && Math.abs(readGlobalLeft(ac) - metrics.targetAcLeft) <= LAYOUT_LEFT_EPSILON) {
    count += 1;
  }
  if (windLoop !== null && Math.abs(readGlobalLeft(windLoop) - metrics.targetWindLoopLeft) <= LAYOUT_LEFT_EPSILON) {
    count += 1;
  }
  return {
    compacted: count === expected,
    count,
    expected,
  };
}

function getLayoutChangeListenerClass(): any {
  if (layoutChangeListenerClass !== null) {
    return layoutChangeListenerClass;
  }
  const OnLayoutChangeListener = Java.use("android.view.View$OnLayoutChangeListener");
  layoutChangeListenerClass = Java.registerClass({
    name: `com.zzh.lingfans.frida.SystemUiHomeButtonXg510cLayoutListener_${Process.id}`,
    implements: [OnLayoutChangeListener],
    methods: {
      onLayoutChange(
        view: any,
        _left: number,
        _top: number,
        _right: number,
        _bottom: number,
        _oldLeft: number,
        _oldTop: number,
        _oldRight: number,
        _oldBottom: number,
      ) {
        if (isHookEnabled()) {
          applyLeadingPanelCompaction(view, "layout_change");
          const button = findInjectedButton(view);
          if (button !== null) {
            applyHomeIconToButton(button, resolveNavbarNightMode(button), "layout_change");
          }
        }
      },
    },
  });
  return layoutChangeListenerClass;
}

function ensureLeadingPanelLayoutListener(navBarView: any): void {
  const hostId = readViewIdentity(navBarView);
  if (hostId.length === 0 || hostId === attachedLayoutListenerHostId) {
    return;
  }
  if (layoutChangeListenerInstance === null) {
    layoutChangeListenerInstance = getLayoutChangeListenerClass().$new();
  }
  navBarView.addOnLayoutChangeListener(layoutChangeListenerInstance);
  attachedLayoutListenerHostId = hostId;
  log(`leading_panel_layout_listener_attached host=${hostId}`);
}

function detachLeadingPanelLayoutListener(navBarView: any | null): void {
  if (navBarView !== null && layoutChangeListenerInstance !== null) {
    withJava(() => navBarView.removeOnLayoutChangeListener(layoutChangeListenerInstance));
  }
  attachedLayoutListenerHostId = "";
}

function createButtonLayoutParams(metrics: { width: number; height: number; leftMargin: number }): any {
  const FrameLayoutLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const params = FrameLayoutLayoutParams.$new(metrics.width, metrics.height);
  params.gravity.value = Gravity.START.value | Gravity.CENTER_VERTICAL.value;
  params.leftMargin.value = metrics.leftMargin;
  params.topMargin.value = 0;
  params.bottomMargin.value = 0;
  return params;
}

function clearTaggedButton(view: any): void {
  const View = Java.use("android.view.View");
  try {
    view.setTag(null);
    view.setAlpha(0);
    view.setVisibility(View.GONE.value);
  } catch (error) {
    log(`button_clear_failed error=${error}`);
  }
}

function removeInjectedButton(navBarView: any): void {
  const button = findInjectedButton(navBarView);
  if (button === null) {
    return;
  }
  const parent = button.getParent();
  if (parent === null || parent === undefined) {
    clearTaggedButton(button);
    log(`button_removed mode=clear class=${readClassName(button)}`);
    return;
  }
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    Java.cast(parent, ViewGroup).removeView(button);
    log(`button_removed mode=detach class=${readClassName(button)}`);
  } catch {
    clearTaggedButton(button);
    log(`button_removed mode=clear class=${readClassName(button)}`);
  }
}

function isSameJavaObject(left: any, right: any): boolean {
  return readViewIdentity(left) === readViewIdentity(right);
}

function readLayoutParamInt(params: any, fieldName: string): number {
  if (params === null || params === undefined) {
    return 0;
  }
  return readOptionalJavaIntField(params, fieldName) ?? 0;
}

function hasClickListener(view: any): boolean {
  return withJava(() => Boolean(view.hasOnClickListeners())) ?? false;
}

function isInjectedButtonReusable(navBarView: any, button: any, reason: string): boolean {
  const metrics = resolveLeadingButtonMetrics(navBarView);
  const buttonRoot = withJava(() => button.getRootView());
  const navBarRoot = withJava(() => navBarView.getRootView());
  const rootMatches = buttonRoot !== null
    && navBarRoot !== null
    && isSameJavaObject(buttonRoot, navBarRoot);
  const params = withJava(() => button.getLayoutParams());
  const layoutWidth = readLayoutParamInt(params, "width");
  const layoutHeight = readLayoutParamInt(params, "height");
  const visibleRect = readVisibleRect(button);
  const measuredWidth = readWidth(button);
  const measuredHeight = readHeight(button);
  const globalLeft = readGlobalLeft(button);
  const sizeOk = (layoutWidth === metrics.width || measuredWidth === metrics.width)
    && (layoutHeight === metrics.height || measuredHeight === metrics.height);
  const leftOk = globalLeft > 0 && Math.abs(globalLeft - metrics.targetHomeLeft) <= LAYOUT_LEFT_EPSILON;
  const usable = rootMatches
    && readVisibility(button) === 0
    && readAlpha(button) > 0
    && isVisibleRect(visibleRect)
    && sizeOk
    && leftOk
    && hasClickListener(button);
  log(
    `button_reuse_check reason=${reason} reusable=${usable} rootMatches=${rootMatches} ` +
      `visible=${isVisibleRect(visibleRect)} sizeOk=${sizeOk} leftOk=${leftOk} click=${hasClickListener(button)} ` +
      `rect=${visibleRect} layout=${layoutWidth}x${layoutHeight} measured=${measuredWidth}x${measuredHeight} ` +
      `left=${globalLeft} targetLeft=${metrics.targetHomeLeft}`,
  );
  return usable;
}

function getClickListenerClass(): any {
  if (clickListenerClass !== null) {
    return clickListenerClass;
  }
  const OnClickListener = Java.use("android.view.View$OnClickListener");
  clickListenerClass = Java.registerClass({
    name: `com.zzh.lingfans.frida.SystemUiHomeButtonXg510cClickListener_${Process.id}`,
    implements: [OnClickListener],
    methods: {
      onClick(_view: any) {
        handleInjectedButtonClick();
      },
    },
  });
  return clickListenerClass;
}

function refreshInjectedButton(
  navBarView: any,
  button: any,
  sidebarHomeView: any | null,
  reason: string,
): boolean {
  const metrics = resolveLeadingButtonMetrics(navBarView);
  const params = createButtonLayoutParams(metrics);
  const listener = getClickListenerClass().$new();
  button.setOnClickListener(listener);
  const backgroundDrawable = resolveSidebarHomeBackgroundDrawable(sidebarHomeView);
  if (backgroundDrawable !== null) {
    button.setBackground(backgroundDrawable);
  }
  let imageView = findHomeIconView(button);
  if (imageView === null) {
    const context = withJava(() => navBarView.getContext());
    if (context === null) {
      log("button_refresh_failed reason=context_missing");
      return false;
    }
    imageView = createHomeIconView(
      context, resolveNavbarNightMode(button), ICON_TAG, log,
    );
    if (imageView === null) {
      log("button_refresh_failed reason=home_icon_decode_failed");
      return false;
    }
    button.removeAllViews();
    const FrameLayoutLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
    const Gravity = Java.use("android.view.Gravity");
    const contentParams = FrameLayoutLayoutParams.$new(HOME_ICON_VIEW_SIZE, HOME_ICON_VIEW_SIZE);
    contentParams.gravity.value = Gravity.CENTER.value;
    button.addView(imageView, contentParams);
  } else if (!applyHomeIconToButton(
    button, resolveNavbarNightMode(button), `button_refresh_${reason}`,
  )) {
    log("button_refresh_failed reason=home_icon_decode_failed");
    return false;
  }
  button.setLayoutParams(params);
  button.setScaleX(BUTTON_VISUAL_SCALE);
  button.setScaleY(BUTTON_VISUAL_SCALE);
  button.setClickable(true);
  button.setFocusable(true);
  button.bringToFront();
  button.requestLayout();
  button.invalidate();
  log(`button_refreshed reason=${reason} rect=${readVisibleRect(button)} left=${readGlobalLeft(button)}`);
  return true;
}

function attachButton(navBarView: any, sidebarHomeView: any | null, reason: string): any | null {
  const metrics = resolveLeadingButtonMetrics(navBarView);

  const context = withJava(() => navBarView.getContext());
  if (context === null) {
    log("button_attach_skipped reason=context_missing");
    return null;
  }

  removeInjectedButton(navBarView);
  const contentView = createHomeIconView(
    context, resolveNavbarNightMode(navBarView), ICON_TAG, log,
  );
  if (contentView === null) {
    log("button_attach_skipped reason=home_icon_decode_failed");
    return null;
  }

  const button = Java.use("android.widget.FrameLayout").$new(context);
  const listener = getClickListenerClass().$new();
  button.setOnClickListener(listener);

  const ViewGroup = Java.use("android.view.ViewGroup");
  const params = createButtonLayoutParams(metrics);
  ViewGroup.addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams").call(navBarView, button, params);

  const FrameLayoutLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const StringClass = Java.use("java.lang.String");
  button.removeAllViews();
  const backgroundDrawable = resolveSidebarHomeBackgroundDrawable(sidebarHomeView);
  if (backgroundDrawable !== null) {
    button.setBackground(backgroundDrawable);
  }
  const contentParams = FrameLayoutLayoutParams.$new(HOME_ICON_VIEW_SIZE, HOME_ICON_VIEW_SIZE);
  contentParams.gravity.value = Gravity.CENTER.value;
  button.addView(contentView, contentParams);
  button.setClickable(true);
  button.setFocusable(true);
  button.setTag(StringClass.$new(BUTTON_TAG));
  button.setContentDescription(StringClass.$new(BUTTON_CONTENT_DESCRIPTION));
  button.setLayoutParams(params);
  button.setScaleX(BUTTON_VISUAL_SCALE);
  button.setScaleY(BUTTON_VISUAL_SCALE);
  button.bringToFront();

  const MeasureSpec = Java.use("android.view.View$MeasureSpec");
  const exactMode = 1073741824;
  const widthSpec = MeasureSpec.makeMeasureSpec(metrics.width, exactMode);
  const heightSpec = MeasureSpec.makeMeasureSpec(metrics.height, exactMode);
  button.measure(widthSpec, heightSpec);
  button.layout(params.leftMargin.value, 0, params.leftMargin.value + metrics.width, metrics.height);

  navBarView.requestLayout();
  navBarView.invalidate();
  button.requestLayout();
  button.invalidate();
  log(`button_ready reason=${reason} rect=${readVisibleRect(button)} left=${readLeft(button)} visibility=${readVisibility(button)}`);
  return button;
}

function ensureInjectedButton(navBarView: any, sourceHome: any | null, reason: string): ButtonEnsureResult {
  const existing = findInjectedButton(navBarView);
  if (existing !== null && isInjectedButtonReusable(navBarView, existing, reason)) {
    if (!refreshInjectedButton(navBarView, existing, sourceHome, reason)) {
      removeInjectedButton(navBarView);
      return {
        button: null,
        rebuilt: false,
      };
    }
    return {
      button: existing,
      rebuilt: false,
    };
  }
  const button = attachButton(navBarView, sourceHome, reason) ?? findInjectedButton(navBarView);
  return {
    button,
    rebuilt: button !== null,
  };
}

function resolveMethodByNameAndParameterCount(
  target: any,
  methodName: string,
  parameterCount: number,
  logPrefix: string,
  logMissing: boolean,
): any | null {
  try {
    let currentClass = target.getClass();
    while (currentClass !== null && currentClass !== undefined) {
      try {
        const methods = currentClass.getDeclaredMethods();
        for (let index = 0; index < methods.length; index += 1) {
          const method = methods[index];
          if (safeString(method.getName()) !== methodName) {
            continue;
          }
          if (method.getParameterTypes().length !== parameterCount) {
            continue;
          }
          method.setAccessible(true);
          return method;
        }
      } catch (error) {
        log(`${logPrefix}_scan_failed class=${safeString(currentClass.getName())} error=${error}`);
      }
      currentClass = currentClass.getSuperclass();
    }
  } catch (error) {
    log(`${logPrefix}_resolve_failed error=${error}`);
  }
  if (logMissing) {
    log(`${logPrefix}_missing`);
  }
  return null;
}

function resolveNavigationBarHomeMethod(navBarView: any, logMissing: boolean): any | null {
  const className = readClassName(navBarView);
  if (
    navigationBarHomeMethodCache !== null
    && navigationBarHomeMethodCache.className === className
    && navigationBarHomeMethodCache.resolved
  ) {
    if (navigationBarHomeMethodCache.method === null && logMissing) {
      log("home_action_nav_reflection_missing");
    }
    return navigationBarHomeMethodCache.method;
  }
  const method = resolveMethodByNameAndParameterCount(
    navBarView,
    "onHomeClicked",
    0,
    "home_action_nav_reflection",
    logMissing,
  );
  navigationBarHomeMethodCache = {
    className,
    method,
    resolved: true,
  };
  return method;
}

function hasNavigationBarHomeInvoker(navBarView: any): boolean {
  return resolveNavigationBarHomeMethod(navBarView, false) !== null;
}

function invokeNavigationBarHome(navBarView: any): boolean {
  const method = resolveNavigationBarHomeMethod(navBarView, true);
  if (method === null) {
    return false;
  }
  try {
    method.invoke(navBarView, Java.array("java.lang.Object", []));
    log("home_action=nav_reflection");
    return true;
  } catch (error) {
    log(`home_action_nav_reflection_invoke_failed error=${error}`);
    return false;
  }
}

function resolveManualDispatchReady(navBarView: any): boolean {
  if (navBarView === null || navBarView === undefined) {
    return false;
  }
  const context = withJava(() => navBarView.getContext());
  if (context === null) {
    return false;
  }
  try {
    const factory = getPluginClassFactory();
    factory.use(STATUS_BAR_ICON_CLASS);
    factory.use(COMMON_UTIL_CLASS);
    return true;
  } catch {
    return false;
  }
}

function sendCloseSystemDialogEventBestEffort(navBarView: any, factory: any, context: any, commonUtil: any): void {
  try {
    const constantStatusBar = factory.use(CONSTANT_STATUS_BAR_CLASS);
    const method = resolveMethodByNameAndParameterCount(
      navBarView,
      "sendCloseSystemDialogEvent",
      2,
      "home_action_manual_close_dialog",
      false,
    );
    if (method === null) {
      log("home_action_manual_close_dialog_failed reason=method_missing");
      return;
    }
    method.invoke(
      navBarView,
      Java.array("java.lang.Object", [
        constantStatusBar.REASON_HOME_BUTTON.value,
        commonUtil.getTopAppPkgName(context),
      ]),
    );
    log("home_action_manual_close_dialog_sent");
  } catch (error) {
    log(`home_action_manual_close_dialog_failed error=${error}`);
  }
}

function invokeManualDispatchHome(navBarView: any): boolean {
  try {
    const context = withJava(() => navBarView.getContext());
    if (context === null) {
      log("home_action_manual_dispatch_failed reason=context_missing");
      return false;
    }
    const factory = getPluginClassFactory();
    const StatusBarIcon = factory.use(STATUS_BAR_ICON_CLASS);
    if (Boolean(StatusBarIcon.blockClickedEventForAvm(context))) {
      log("home_action_manual_dispatch_blocked_by_avm");
      return true;
    }
    const Intent = Java.use("android.content.Intent");
    const CommonUtil = factory.use(COMMON_UTIL_CLASS);
    context.sendBroadcast(
      Intent.$new(ACTION_CLICK_DOCK)
        .setPackage(DESAY_LAUNCHER_PACKAGE)
        .putExtra("action_type", 2),
    );
    context.sendBroadcast(
      Intent.$new(ACTION_CLICK_HOME)
        .setPackage(DESAY_LAUNCHER_PACKAGE),
    );
    CommonUtil.sendHomeEvent();
    sendCloseSystemDialogEventBestEffort(navBarView, factory, context, CommonUtil);
    log("home_action=manual_dispatch");
    return true;
  } catch (error) {
    log(`home_action_manual_dispatch_failed error=${error}`);
    return false;
  }
}

function handleInjectedButtonClick(): void {
  const navBarView = findNavigationBarView();
  if (navBarView === null) {
    log("button_click_failed reason=home_action_unavailable");
    return;
  }
  if (invokeNavigationBarHome(navBarView)) {
    return;
  }
  if (invokeManualDispatchHome(navBarView)) {
    return;
  }
  log("button_click_failed reason=home_action_unavailable");
}

function resolveClickDelegateState(navBarView: any): { ready: boolean; delegate: string } {
  if (navBarView !== null && hasNavigationBarHomeInvoker(navBarView)) {
    return {
      ready: true,
      delegate: "nav_bar_reflection",
    };
  }
  if (resolveManualDispatchReady(navBarView)) {
    return {
      ready: true,
      delegate: "manual_dispatch",
    };
  }
  return {
    ready: false,
    delegate: "",
  };
}

function validatePreparedHome(navBarView: any, button: any | null, reason: string): boolean {
  if (button === null) {
    log(`button_validation_failed reason=${reason} stage=missing`);
    return false;
  }
  const icon = findHomeIconView(button);
  const iconReady = icon !== null
    && applyHomeIconToButton(button, resolveNavbarNightMode(button), `validate_${reason}`);
  const rect = readVisibleRect(button);
  const visible = readVisibility(button) === 0
    && readAlpha(button) > 0
    && isVisibleRect(rect);
  const listenerReady = hasClickListener(button);
  const clickDelegate = resolveClickDelegateState(navBarView);
  const ready = iconReady && visible && listenerReady && clickDelegate.ready;
  log(
    `button_validation reason=${reason} ready=${ready} icon=${iconReady} visible=${visible} ` +
      `listener=${listenerReady} clickDelegate=${clickDelegate.delegate || "none"} rect=${rect}`,
  );
  return ready;
}

function restoreOriginalUi(reason: string, navBarView: any | null = null): boolean {
  const resolvedNavBarView = navBarView ?? findNavigationBarView();
  detachLeadingPanelLayoutListener(resolvedNavBarView);
  if (resolvedNavBarView !== null) {
    removeInjectedButton(resolvedNavBarView);
  }
  const translationsRestored = restoreViewTranslations(reason);
  const layoutRestored = restoreSidebarLayoutStates(reason);
  const homesRestored = restoreSidebarHomeStates(reason);
  const restored = translationsRestored && layoutRestored && homesRestored;
  writePatchState(defaultPatchStats());
  log(
    `original_ui_restored reason=${reason} restored=${restored} ` +
      `translations=${translationsRestored} layout=${layoutRestored} homes=${homesRestored}`,
  );
  return restored;
}

function isSidebarWindowPresent(roots: Array<{ name: string; root: any }>): boolean {
  return roots.some((entry) => entry.name.indexOf("SideBar") >= 0);
}

function collectObservedState(navBarView: any, button: any | null): PatchStats {
  const stats = defaultPatchStats();
  const roots = findWindowRoots();
  const sidebarEntries = findSidebarEntries(roots);
  const sidebarPresent = isSidebarWindowPresent(roots);
  const compaction = readLeadingCompactionState(navBarView);
  stats.leadingButtonsCompacted = compaction.compacted;
  stats.compactedCount = compaction.count;
  stats.compactedExpected = compaction.expected;
  // 侧栏窗口不存在时没有可改造的侧栏对象，隐藏/半透明/置顶按已满足上报；
  // 否则侧栏收起期间导航栏侧已完成的改造会被判为未就绪。
  stats.sideHomeHidden = !sidebarPresent || resolveSideHomeHidden(sidebarEntries);
  stats.sidebarTranslucent = !sidebarPresent || resolveSidebarTranslucent(sidebarEntries);
  stats.sidebarAboveNav = !sidebarPresent || resolveSidebarAboveNav(sidebarEntries, roots);
  if (button !== null) {
    stats.navButtonFound = true;
    stats.homeRect = readVisibleRect(button);
  }
  const clickDelegateState = resolveClickDelegateState(navBarView);
  stats.clickDelegateReady = clickDelegateState.ready;
  stats.clickDelegate = clickDelegateState.delegate;
  return stats;
}

function clearLegacyCloudProps(SystemProperties: any): void {
  try {
    SystemProperties.set(LEGACY_CLOUD_STATE_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_PID_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_VERSION_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_MODE_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_ENABLED_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_NAV_BUTTON_FOUND_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_STANDALONE_HIDDEN_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_LEADING_BUTTONS_COMPACTED_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_HOME_RECT_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_CLICK_DELEGATE_READY_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_SIDEBAR_FOUND_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_STANDALONE_FOUND_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_DOCK_REATTACHED_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_ICON_ONLY_APPLIED_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_OVERLAY_REMOVED_PROP, "");
    SystemProperties.set(LEGACY_CLOUD_TAKEOVER_READY_PROP, "");
  } catch (error) {
    log(`legacy_cloud_props_clear_failed error=${error}`);
  }
}

function clearLegacyProps(SystemProperties: any): void {
  clearLegacyCloudProps(SystemProperties);
}

function writePatchState(stats: PatchStats): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    writeHookIdentity(SystemProperties);
    SystemProperties.set(PROP_NAV_BUTTON_FOUND, stats.navButtonFound ? "1" : "0");
    SystemProperties.set(PROP_SIDE_HOME_HIDDEN, stats.sideHomeHidden ? "1" : "0");
    SystemProperties.set(PROP_SIDEBAR_TRANSLUCENT, stats.sidebarTranslucent ? "1" : "0");
    SystemProperties.set(PROP_SIDEBAR_ABOVE_NAV, stats.sidebarAboveNav ? "1" : "0");
    SystemProperties.set(PROP_LEADING_BUTTONS_COMPACTED, stats.leadingButtonsCompacted ? "1" : "0");
    SystemProperties.set(PROP_HOME_RECT, stats.homeRect);
    SystemProperties.set(PROP_CLICK_DELEGATE_READY, stats.clickDelegateReady ? "1" : "0");
    clearLegacyProps(SystemProperties);
  } catch (error) {
    log(`apply_state_write_failed error=${error}`);
  }
}

function publishObservedState(reason: string, navBarView: any, button: any | null): PatchStats {
  const stats = collectObservedState(navBarView, button);
  writePatchState(stats);
  log(
    `patch_observed reason=${reason} navButtonFound=${stats.navButtonFound} ` +
      `sideHomeHidden=${stats.sideHomeHidden} sidebarTranslucent=${stats.sidebarTranslucent} ` +
      `sidebarAboveNav=${stats.sidebarAboveNav} compacted=${stats.compactedCount}/${stats.compactedExpected} ` +
      `clickDelegate=${stats.clickDelegate || "none"} homeRect=${stats.homeRect || "none"}`,
  );
  return stats;
}

function hideSidebarHomesForPatch(
  reason: string,
  applyBackground: boolean,
  sidebarEntries: SidebarEntry[] = findSidebarEntries(),
): any | null {
  let sourceHome: any | null = null;
  if (sidebarEntries.length === 0) {
    return null;
  }
  for (let index = 0; index < sidebarEntries.length; index += 1) {
    const sidebarEntry = sidebarEntries[index];
    const type = readOptionalJavaIntField(sidebarEntry.params, "type") ?? 0;
    trackSidebarEntry(sidebarEntry, `patch_${reason}_${type}_${index}`);
    hideSidebarHome(sidebarEntry, `${reason}_${type}_${index}`);
    if (applyBackground) {
      applySidebarTranslucentBackground(sidebarEntry, `${reason}_${type}_${index}`);
    }
    if (sourceHome === null && sidebarEntry.homeView !== null) {
      sourceHome = sidebarEntry.homeView;
    }
  }
  return sourceHome;
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    const state = String(SystemProperties.get(PROP_STATE, ""));
    const pid = String(SystemProperties.get(PROP_PID, ""));
    const version = String(SystemProperties.get(PROP_VERSION, ""));
    const mode = String(SystemProperties.get(PROP_MODE, ""));
    return state === PROP_STATE_INSTALLED
      && pid === String(Process.id)
      && version === HOOK_VERSION
      && mode === HOOK_MODE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markHookInstalled(SystemProperties: any): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_ENABLED, "1");
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
    clearLegacyProps(SystemProperties);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function writeHookIdentity(SystemProperties: any): void {
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
  } catch (error) {
    log(`hook_identity_write_failed error=${error}`);
  }
}

function isHookEnabled(): boolean {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    return String(SystemProperties.get(PROP_ENABLED, "1")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return true;
  }
}

function patchUi(reason: string, requestedMode: PatchModeValue): void {
  patchInFlight = true;
  const startedAt = Date.now();
  let rebuiltButton = false;
  let layoutUpdated = false;
  let fullStatePublished = false;
  let patchCommitted = false;
  let navBarView: any | null = null;
  try {
    if (!isHookEnabled()) {
      restoreOriginalUi(`disabled_${reason}`);
      log(`patch_disabled_restored reason=${reason}`);
      return;
    }
    navBarView = findNavigationBarView();
    if (navBarView === null) {
      restoreOriginalUi(`missing_nav_${reason}`);
      log(`patch_skipped reason=${reason} missing=NavigationBarView`);
      return;
    }
    const roots = findWindowRoots();
    const sidebarEntries = findSidebarEntries(roots);
    for (let index = 0; index < sidebarEntries.length; index += 1) {
      trackSidebarEntry(sidebarEntries[index], `prepare_${reason}_${index}`);
    }
    const sidebarPresent = isSidebarWindowPresent(roots);
    const sourceHomeEntry = sidebarEntries.find((entry) => entry.homeView !== null) ?? null;
    if (sourceHomeEntry === null && sidebarPresent) {
      throw new Error("sidebar_home_missing");
    }

    const buttonResult = ensureInjectedButton(
      navBarView, sourceHomeEntry === null ? null : sourceHomeEntry.homeView,
      `prepare_${reason}`,
    );
    rebuiltButton = buttonResult.rebuilt;
    const button = buttonResult.button;
    if (!validatePreparedHome(navBarView, button, `prepare_${reason}`)) {
      throw new Error("prepared_home_validation_failed");
    }

    const fitResult = fitSidebarAboveNavigationBar(reason);
    layoutUpdated = fitResult.layoutUpdated;
    if (!fitResult.sidebarFound && sidebarPresent) {
      throw new Error("sidebar_layout_missing");
    }
    ensureLeadingPanelLayoutListener(navBarView);
    applyLeadingPanelCompaction(navBarView, reason);
    hideSidebarHomesForPatch(reason, false, fitResult.entries);

    const observedStats = publishObservedState(`sidebar_${reason}`, navBarView, button);
    fullStatePublished = true;
    if (!validatePreparedHome(navBarView, button, `committed_${reason}`)
        || !hasSettledPatchState(observedStats)) {
      throw new Error(
        `committed_state_invalid nav=${observedStats.navButtonFound} ` +
          `side=${observedStats.sideHomeHidden} sidebar=${observedStats.sidebarAboveNav} ` +
          `compact=${observedStats.compactedCount}/${observedStats.compactedExpected}`,
      );
    }
    log(
      `patch_done reason=${reason} mode=${requestedMode} navButtonFound=${observedStats.navButtonFound} ` +
        `sideHomeHidden=${observedStats.sideHomeHidden} sidebarTranslucent=${observedStats.sidebarTranslucent} ` +
        `sidebarAboveNav=${observedStats.sidebarAboveNav} compacted=${observedStats.compactedCount}/${observedStats.compactedExpected} ` +
        `clickDelegateReady=${observedStats.clickDelegateReady} clickDelegate=${observedStats.clickDelegate || "none"} ` +
        `homeRect=${observedStats.homeRect}`,
    );
    patchCommitted = true;
  } catch (error) {
    log(`patch_aborted reason=${reason} mode=${requestedMode} error=${error}`);
    restoreOriginalUi(`abort_${reason}`, navBarView);
  } finally {
    log(
      `patch_duration_ms reason=${reason} mode=${requestedMode} durationMs=${Date.now() - startedAt} ` +
        `rebuiltButton=${rebuiltButton} layoutUpdated=${layoutUpdated} ` +
        `fullStatePublished=${fullStatePublished}`,
    );
    patchInFlight = false;
    if (pendingPatchReason.length > 0) {
      const nextReason = pendingPatchReason;
      const nextMode = pendingPatchMode ?? resolvePatchMode(nextReason);
      pendingPatchReason = "";
      pendingPatchMode = null;
      patchRetryAttempt = 0;
      schedulePatch(nextReason, nextMode);
    } else if (patchCommitted) {
      patchRetryAttempt = 0;
    } else if (isHookEnabled()) {
      schedulePatchRetry(reason);
    }
  }
}

function schedulePatch(reason: string, mode: PatchModeValue = resolvePatchMode(reason)): void {
  if (patchInFlight) {
    pendingPatchReason = reason;
    pendingPatchMode = pendingPatchMode === null ? mode : strongerPatchMode(pendingPatchMode, mode);
    return;
  }
  if (patchScheduled) {
    scheduledPatchReason = reason;
    scheduledPatchMode = scheduledPatchMode === null ? mode : strongerPatchMode(scheduledPatchMode, mode);
    return;
  }
  patchScheduled = true;
  scheduledPatchReason = reason;
  scheduledPatchMode = mode;
  Java.scheduleOnMainThread(() => {
    const nextReason = scheduledPatchReason;
    const nextMode = scheduledPatchMode ?? resolvePatchMode(nextReason);
    patchScheduled = false;
    scheduledPatchReason = "";
    scheduledPatchMode = null;
    patchUi(nextReason, nextMode);
  });
}

function schedulePatchAfter(
  reason: string,
  delayMs: number,
  mode: PatchModeValue = resolvePatchMode(reason),
): void {
  setTimeout(() => {
    schedulePatch(reason, mode);
  }, delayMs);
}

function schedulePatchRetry(reason: string): void {
  if (patchRetryAttempt >= PATCH_RETRY_DELAYS_MS.length) {
    log(`patch_retry_exhausted reason=${reason} attempts=${patchRetryAttempt}`);
    return;
  }
  const delayMs = PATCH_RETRY_DELAYS_MS[patchRetryAttempt];
  patchRetryAttempt += 1;
  log(`patch_retry_scheduled reason=${reason} attempt=${patchRetryAttempt} delayMs=${delayMs}`);
  schedulePatchAfter(`retry_${patchRetryAttempt}_${reason}`, delayMs, PatchMode.RECOVER);
}

function startEnabledStateMonitor(): void {
  if (enabledMonitorStarted) {
    return;
  }
  enabledMonitorStarted = true;
  lastObservedEnabled = isHookEnabled();
  setInterval(() => {
    Java.perform(() => {
      const enabled = isHookEnabled();
      if (lastObservedEnabled === null) {
        lastObservedEnabled = enabled;
        return;
      }
      if (enabled === lastObservedEnabled) {
        return;
      }
      const previous = lastObservedEnabled;
      lastObservedEnabled = enabled;
      log(`enabled_changed from=${previous ? 1 : 0} to=${enabled ? 1 : 0}`);
      schedulePatch(enabled ? "enabled_0_to_1" : "enabled_1_to_0", PatchMode.FULL);
    });
  }, 250);
  log(`enabled_monitor_started initial=${lastObservedEnabled ? 1 : 0}`);
}

function installSidebarManagerHooks(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonXg510cSidebarHookInstalled === true) {
    return;
  }
  const SidebarManager = getPluginClassFactory().use(SIDEBAR_MANAGER_CLASS);

  const initView = SidebarManager.initView.overload("android.content.Context");
  initView.implementation = function (context: any): void {
    initView.call(this, context);
    log("sidebar_init_view");
    schedulePatch("sidebar_init_view", PatchMode.RECOVER);
    schedulePatchAfter("sidebar_init_view_1500ms", 1500, PatchMode.FULL);
  };

  const showOrHideHomeButton = SidebarManager["lambda$showOrHideHomeButton$12$SidebarManager"].overload("boolean");
  showOrHideHomeButton.implementation = function (isShow: boolean): void {
    showOrHideHomeButton.call(this, isShow);
    log(`sidebar_show_or_hide_home_repatch show=${isShow}`);
    if (isShow) {
      schedulePatch("sidebar_show_true", PatchMode.RECOVER);
    } else {
      log("sidebar_hidden");
    }
  };

  globals.__lfSystemUiHomeButtonXg510cSidebarHookInstalled = true;
  log("hook_installed SidebarManager.initView/lambda$showOrHideHomeButton$12$SidebarManager");
}

function hookWindowAddViewClass(className: string, logPrefix: string): void {
  const WindowManagerClass = Java.use(className);
  const addViewOverloads = WindowManagerClass.addView?.overloads ?? [];
  addViewOverloads.forEach((overload: any) => {
    overload.implementation = function (...args: unknown[]) {
      const view = args[0];
      const params = args[1];
      let explicitMatch = false;
      if (isHookEnabled() && params !== null && params !== undefined) {
        explicitMatch = isExplicitSidebarWindowCandidate(view, params);
        if (explicitMatch) {
          constrainSidebarLayoutParams(view, params, `${logPrefix}_add`);
        }
      }
      const result = overload.call(this, ...args);
      if (explicitMatch) {
        schedulePatch("window_add", PatchMode.RECOVER);
      }
      return result;
    };
  });
  log(`hook_installed ${className}.addView overloads=${addViewOverloads.length}`);
}

function hookSidebarLayoutUpdates(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonXg510cLayoutUpdateHookInstalled === true) {
    return;
  }
  const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
  const overloads = WindowManagerGlobal.updateViewLayout?.overloads ?? [];
  overloads.forEach((overload: any) => {
    overload.implementation = function (view: any, params: any): void {
      let changed = false;
      if (isHookEnabled() && internalLayoutMutationDepth === 0) {
        changed = isExplicitSidebarWindowCandidate(view, params)
          && constrainSidebarLayoutParams(view, params, "window_global_update");
      }
      overload.call(this, view, params);
      if (isHookEnabled() && internalLayoutMutationDepth === 0 && changed) {
        schedulePatch("window_update", PatchMode.LIGHT);
      }
    };
  });
  log(`hook_installed android.view.WindowManagerGlobal.updateViewLayout overloads=${overloads.length}`);
  globals.__lfSystemUiHomeButtonXg510cLayoutUpdateHookInstalled = true;
}

function hookWindowAddView(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonXg510cWindowHookInstalled === true) {
    hookSidebarLayoutUpdates();
    return;
  }
  hookWindowAddViewClass("android.view.WindowManagerGlobal", "window_global");
  hookSidebarLayoutUpdates();
  globals.__lfSystemUiHomeButtonXg510cWindowHookInstalled = true;
}

function hookNavigationBarAttach(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonXg510cAttachHookInstalled === true) {
    return;
  }
  const NavigationBarView = getPluginClassFactory().use(NAVIGATION_BAR_VIEW_CLASS);
  const attach = NavigationBarView.onAttachedToWindow.overload();
  attach.implementation = function () {
    attach.call(this);
    log("nav_bar_attached");
    publishObservedState("nav_attach", this, findInjectedButton(this));
    schedulePatch("nav_attach");
    schedulePatchAfter("nav_attach_1500ms", 1500, PatchMode.FULL);
  };
  globals.__lfSystemUiHomeButtonXg510cAttachHookInstalled = true;
  log("hook_installed NavigationBarView.onAttachedToWindow");
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  clearLegacyProps(SystemProperties);
  log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    startEnabledStateMonitor();
    registerDayNightReceiver();
    installSidebarManagerHooks();
    hookSidebarBackgroundUpdates();
    hookWindowAddView();
    rearDoorConfirmationForwarder.install();
    hookNavigationBarAttach();
    log("java_ready_logged=true");
    log("hooks_already_installed");
    schedulePatch("already_installed");
    return;
  }
  markHookInstalled(SystemProperties);
  startEnabledStateMonitor();
  registerDayNightReceiver();
  installSidebarManagerHooks();
  hookSidebarBackgroundUpdates();
  hookWindowAddView();
  rearDoorConfirmationForwarder.install();
  hookNavigationBarAttach();
  log("java_ready_logged=true");
  schedulePatch("startup");
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
}

if (!Java.available) {
  log(`java_bridge_loaded_but_vm_unavailable pid=${Process.id}`);
} else {
  Java.perform(() => {
    try {
      installHooks();
    } catch (error) {
      log(`fatal error=${error}`);
      throw error;
    }
  });
}

import Java from "frida-java-bridge";
import {
  createHomeIconView,
  HOME_ICON_VIEW_SIZE,
  replaceHomeIconBitmap,
} from "./systemui_home_icon";
import { createRearDoorConfirmationForwarder } from "./systemui_rear_door_confirmation";

const TAG = "[LINGFANS_SYSTEMUI_HOME_BUTTON_EQ100]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "home_button_eq100";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_HOME_BUTTON_EQ100_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.systemui_home_eq100_state";
const PROP_PID = "debug.lf.systemui_home_eq100_pid";
const PROP_VERSION = "debug.lf.systemui_home_eq100_version";
const PROP_MODE = "debug.lf.systemui_home_eq100_mode";
const PROP_ENABLED = "debug.lf.systemui_home_eq100_enabled";
const PROP_NAV_BUTTON_FOUND = "debug.lf.systemui_home_eq100_nav_button_found";
const PROP_STANDALONE_HIDDEN = "debug.lf.systemui_home_eq100_standalone_hidden";
const PROP_LEADING_BUTTONS_COMPACTED = "debug.lf.systemui_home_eq100_leading_buttons_compacted";
const PROP_HOME_RECT = "debug.lf.systemui_home_eq100_home_rect";
const PROP_CLICK_DELEGATE_READY = "debug.lf.systemui_home_eq100_click_delegate_ready";
const PROP_SIDEBAR_ABOVE_NAV = "debug.lf.systemui_home_eq100_sidebar_above_nav";
const PROP_STATE_INSTALLED = "installed";
const LEGACY_PROP_SIDEBAR_FOUND = "debug.lf.systemui_home_eq100_sidebar_found";
const LEGACY_PROP_STANDALONE_FOUND = "debug.lf.systemui_home_eq100_standalone_found";
const LEGACY_PROP_DOCK_REATTACHED = "debug.lf.systemui_home_eq100_dock_reattached";
const LEGACY_PROP_ICON_ONLY_APPLIED = "debug.lf.systemui_home_eq100_icon_only_applied";
const LEGACY_PROP_OVERLAY_REMOVED = "debug.lf.systemui_home_eq100_overlay_removed";
const LEGACY_PROP_TAKEOVER_READY = "debug.lf.systemui_home_eq100_takeover_ready";
const LEGACY_REWORK_STATE_PROP = "debug.lf.systemui_left_sidebar_remove_state";
const LEGACY_REWORK_PID_PROP = "debug.lf.systemui_left_sidebar_remove_pid";
const LEGACY_REWORK_VERSION_PROP = "debug.lf.systemui_left_sidebar_remove_version";
const LEGACY_REWORK_MODE_PROP = "debug.lf.systemui_left_sidebar_remove_mode";
const NAVIGATION_BAR_VIEW_CLASS = "com.android.systemui.plugin.dock.NavigationBarView";
const SIDEBAR_MANAGER_CLASS = "com.android.systemui.plugin.sidebar.SidebarManager";
const STATUS_BAR_ICON_CLASS = "com.android.systemui.plugin.statusbar.StatusBarIcon";
const COMMON_UTIL_CLASS = "com.android.systemui.plugin.utils.CommonUtil";
const CONSTANT_STATUS_BAR_CLASS = "com.android.systemui.plugin.Constant$StatusBar";
const STANDALONE_ROOT_CLASS_KEYWORD = "DrawerConstraintLayout";
const DUPLICATE_ADD_ERROR_TEXT = "already been added to the window manager";
const BUTTON_TAG = "__lf_navbar_left_home_button__";
const ICON_TAG = "__lf_navbar_left_home_icon__";
const DESAY_LAUNCHER_PACKAGE = "com.desaysv.launcher";
const ACTION_CLICK_DOCK = "desay.intent.action.click_dock";
const ACTION_CLICK_HOME = "desay.intent.action.click_home";
const DEFAULT_BUTTON_SIZE = 102;
const DEFAULT_LEFT_MARGIN = 42;
const COMPACT_CLUSTER_GAP = 24;
const LAYOUT_LEFT_EPSILON = 2;
const SMALL_ROOT_LIMIT = 220;
const SIDEBAR_WINDOW_WIDTH = 102;
const TYPE_NAVIGATION_BAR_PANEL = 2024;
const SIDEBAR_BUTTON_TOP_OFFSET_1080 = 40;
const PROP_NAVBAR_WHITE_LAST_MODE = "debug.lf.systemui_navbar_white_last_mode";
const ACTION_DAY_NIGHT_CHANGED = "com.zzh.launcher50s.action.SYSTEMUI_NAVBAR_DAY_NIGHT_CHANGED";
const EXTRA_DAY_NIGHT_REASON = "reason";
const EXTRA_DAY_NIGHT_NIGHT = "night";
const UI_MODE_NIGHT_MASK = 0x30;
const UI_MODE_NIGHT_YES = 0x20;
const HOME_RECT_RETRY_DELAY_MS = 120;
const SUPPRESSION_WINDOW_MS = 2000;
const PATCH_RETRY_DELAYS_MS = [1500, 3000, 6000, 12000, 24000, 48000, 96000, 192000];

let patchScheduled = false;
let patchInFlight = false;
let pendingPatchReason = "";
let pendingPatchMode: PatchModeValue | null = null;
let patchRetryAttempt = 0;
let rectRetryScheduled = false;
let receiverRegistered = false;
let cachedNavbarNightMode: boolean | null = null;
let pluginClassFactory: any | null = null;
let delegatedStandaloneHome: any | null = null;
let retainedStandaloneRoot: any | null = null;
let retainedStandaloneRootIdentity = "";
let cachedSidebarTranslucentBackground: any | null = null;
let sidebarContentIdentity = "";
let internalSidebarLayoutMutationDepth = 0;
const pendingLayoutWatchIds = new Set<string>();
let navigationBarHomeMethodCache:
  | {
    className: string;
    method: any | null;
    resolved: boolean;
  }
  | null = null;
let standaloneAddSuppressionState: {
  reason: string;
  activeUntilElapsedRealtime: number;
  blockedCount: number;
  sidebarShowTrueLogged: boolean;
} | null = null;

type PatchStats = {
  navButtonFound: boolean;
  standaloneHidden: boolean;
  leadingButtonsCompacted: boolean;
  homeRect: string;
  clickDelegateReady: boolean;
  sidebarAboveNav: boolean;
  compactedCount: number;
  compactedExpected: number;
  clickDelegate: string;
};

const PatchMode = {
  FULL: "full",
  LIGHT: "light",
  VERIFY: "verify",
} as const;

type PatchModeValue = typeof PatchMode[keyof typeof PatchMode];

type SidebarFitResult = {
  sidebarFound: boolean;
  layoutUpdated: boolean;
};

type ButtonEnsureResult = {
  button: any | null;
  rebuilt: boolean;
};

function defaultPatchStats(): PatchStats {
  return {
    navButtonFound: false,
    standaloneHidden: false,
    leadingButtonsCompacted: false,
    homeRect: "",
    clickDelegateReady: false,
    sidebarAboveNav: false,
    compactedCount: 0,
    compactedExpected: 3,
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
    // Ignore android.util.Log failures to avoid log recursion.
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

function readVisibility(view: any): number {
  return withJava(() => Number(view.getVisibility())) ?? -1;
}

function readWidth(view: any): number {
  return withJava(() => Number(view.getWidth())) ?? 0;
}

function readHeight(view: any): number {
  return withJava(() => Number(view.getHeight())) ?? 0;
}

function readAlpha(view: any): number {
  return withJava(() => Number(view.getAlpha())) ?? 1;
}

function readGlobalLeft(view: any): number {
  return withJava(() => {
    const Rect = Java.use("android.graphics.Rect");
    const rect = Rect.$new();
    if (!view.getGlobalVisibleRect(rect)) {
      return 0;
    }
    return Number(rect.left.value);
  }) ?? 0;
}

function readThrowableMessage(error: unknown): string {
  return safeString(error);
}

function readVisibleRect(view: any): string {
  return withJava(() => {
    const Rect = Java.use("android.graphics.Rect");
    const rect = Rect.$new();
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
      name: `com.lingfans.frida.SystemUiHomeCloudDayNightReceiver${Process.id}_${Date.now()}`,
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
            scheduleHomeIconRefresh(`broadcast_${reason}_120ms`, 120);
            scheduleHomeIconRefresh(`broadcast_${reason}_350ms`, 350);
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
    globalObject.__lingfansSystemUiHomeCloudDayNightReceiver = receiver;
    log(`daynight_receiver_registered action=${ACTION_DAY_NIGHT_CHANGED}`);
  } catch (error) {
    receiverRegistered = false;
    log(`daynight_receiver_register_failed error=${error}`);
  }
}

function resolvePatchMode(reason: string): PatchModeValue {
  if (
    reason === "startup"
    || reason === "already_installed"
    || reason === "nav_attach"
    || reason.indexOf("daynight") >= 0
    || reason.indexOf("sidebar_init_view") >= 0
    || reason === "rect_retry"
    || reason.indexOf("duplicate_add") >= 0
    || reason.indexOf("add_blocked") >= 0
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

function isPendingHomeRect(rect: string): boolean {
  return rect.length === 0 || rect === "rect_error" || rect.startsWith("H[");
}

function matchesResourceSuffix(view: any, suffix: string): boolean {
  return readResourceName(view).endsWith(`/${suffix}`);
}

function matchesStandaloneRootSize(view: any, allowZeroSized = false): boolean {
  return withJava(() => {
    if (view === null || view === undefined) {
      return false;
    }
    const width = Number(view.getWidth());
    const height = Number(view.getHeight());
    return width >= (allowZeroSized ? 0 : 1)
      && height >= (allowZeroSized ? 0 : 1)
      && width <= SMALL_ROOT_LIMIT
      && height <= SMALL_ROOT_LIMIT;
  }) ?? false;
}

type DockTreeAnalysis = {
  totalDockCount: number;
  dockHomeCount: number;
  dockHomeView: any | null;
  visibleDockHomeView: any | null;
  navigationBarFound: boolean;
};

function analyzeDockTree(root: any): DockTreeAnalysis {
  const result: DockTreeAnalysis = {
    totalDockCount: 0,
    dockHomeCount: 0,
    dockHomeView: null,
    visibleDockHomeView: null,
    navigationBarFound: false,
  };
  walkViewTree(root, (view) => {
    const resourceName = lower(readResourceName(view));
    if (resourceName.indexOf(":id/dock_") >= 0 || resourceName.indexOf("/dock_") >= 0) {
      result.totalDockCount += 1;
    }
    if (matchesResourceSuffix(view, "dock_home")) {
      result.dockHomeCount += 1;
      result.dockHomeView = view;
      if (readVisibility(view) === 0 && readWidth(view) > 0 && readHeight(view) > 0) {
        result.visibleDockHomeView = view;
      }
    }
    if (readClassName(view) === NAVIGATION_BAR_VIEW_CLASS) {
      result.navigationBarFound = true;
    }
    return false;
  });
  return result;
}

function looksLikeStandaloneHomeRootTree(root: any, allowZeroSized = false): boolean {
  if (!matchesStandaloneRootSize(root, allowZeroSized)) {
    return false;
  }
  const analysis = analyzeDockTree(root);
  if (analysis.totalDockCount !== 1
      || analysis.dockHomeCount !== 1
      || analysis.dockHomeView === null
      || analysis.navigationBarFound) {
    return false;
  }
  const className = readClassName(root);
  return className.indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0;
}

type StandaloneRootEntry = {
  name: string;
  root: any;
  homeView: any;
  analysis: DockTreeAnalysis;
};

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
      factory.use(SIDEBAR_MANAGER_CLASS);
      pluginClassFactory = factory;
      log(`plugin_class_loader_matched index=${index} loader=${safeString(loader)}`);
      return pluginClassFactory;
    } catch {
      // Ignore loaders that cannot resolve the plugin classes.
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
  installFlag: "__lfSystemUiHomeButtonCloudRearDoorConfirmHookInstalled",
  listenersKey: "__lfSystemUiHomeButtonCloudRearDoorDialogListeners",
  listenerClassPrefix: "com.lingfans.frida.CloudRearDoorConfirmV7",
  windowType: TYPE_NAVIGATION_BAR_PANEL,
});

function findStandaloneHomeEntry(allowZeroSized = false): StandaloneRootEntry | null {
  const roots = findWindowRoots();
  for (let index = 0; index < roots.length; index += 1) {
    const entry = roots[index];
    if (!looksLikeStandaloneHomeRootTree(entry.root, allowZeroSized)) {
      continue;
    }
    const analysis = analyzeDockTree(entry.root);
    const dockHome = analysis.dockHomeView;
    if (dockHome === null) {
      continue;
    }
    const rootView = withJava(() => dockHome.getRootView());
    if (rootView !== null && matchesStandaloneRootSize(rootView, allowZeroSized)) {
      return {
        name: entry.name,
        root: rootView,
        homeView: dockHome,
        analysis,
      };
    }
  }
  return null;
}

function retainStandaloneHome(homeView: any): void {
  if (homeView === null || homeView === undefined) {
    return;
  }
  try {
    delegatedStandaloneHome = Java.retain(homeView);
  } catch (error) {
    log(`retain_standalone_home_failed error=${error}`);
  }
}

function retainStandaloneRoot(rootView: any, reason: string): void {
  if (rootView === null || rootView === undefined || !looksLikeStandaloneHomeRootTree(rootView)) {
    return;
  }
  const identity = readViewIdentity(rootView);
  if (identity.length === 0 || identity === retainedStandaloneRootIdentity) {
    return;
  }
  try {
    retainedStandaloneRoot = Java.retain(rootView);
    retainedStandaloneRootIdentity = identity;
    log(
      `standalone_root_sampled reason=${reason} class=${readClassName(rootView)} ` +
        `size=${readWidth(rootView)}x${readHeight(rootView)} rect=${readVisibleRect(rootView)}`,
    );
  } catch (error) {
    log(`retain_standalone_root_failed reason=${reason} error=${error}`);
  }
}

function trackStandaloneHome(homeView: any, reason: string): void {
  retainStandaloneHome(homeView);
  const rootView = resolveStandaloneRoot(homeView);
  if (rootView !== null) {
    retainStandaloneRoot(rootView, reason);
  }
}

function resolveViewRoot(view: any): any | null {
  if (view === null || view === undefined) {
    return null;
  }
  const rootView = withJava(() => view.getRootView());
  return rootView ?? view;
}

function clearRetainedStandaloneState(reason: string): void {
  delegatedStandaloneHome = null;
  retainedStandaloneRoot = null;
  retainedStandaloneRootIdentity = "";
  log(`standalone_state_cleared reason=${reason}`);
}

function readElapsedRealtime(): number {
  return withJava(() => {
    const SystemClock = Java.use("android.os.SystemClock");
    return Number(SystemClock.elapsedRealtime());
  }) ?? Date.now();
}

function isWindowRootPresent(rootView: any): boolean {
  const targetIdentity = readViewIdentity(rootView);
  if (targetIdentity.length === 0) {
    return false;
  }
  const roots = findWindowRoots();
  for (let index = 0; index < roots.length; index += 1) {
    if (readViewIdentity(roots[index].root) === targetIdentity) {
      return true;
    }
  }
  return false;
}

function matchesStandaloneAddCandidate(view: any): boolean {
  const rootView = resolveViewRoot(view);
  return rootView !== null && looksLikeStandaloneHomeRootTree(rootView);
}

/** 判断视图是否仍可见（未被 GONE/INVISIBLE 且透明度为 0）。 */
function isViewVisible(view: any): boolean {
  return withJava(() => {
    const View = Java.use("android.view.View");
    const GONE = Number(View.GONE.value);
    const INVISIBLE = Number(View.INVISIBLE.value);
    const visibility = Number(view.getVisibility());
    if (visibility === GONE || visibility === INVISIBLE) {
      return false;
    }
    return Number(view.getAlpha()) > 0.01;
  }) ?? false;
}

function isStandaloneDuplicateAddError(error: unknown, view: any): boolean {
  if (!matchesStandaloneAddCandidate(view)) {
    return false;
  }
  return lower(readThrowableMessage(error)).indexOf(DUPLICATE_ADD_ERROR_TEXT) >= 0;
}

function resolveStandaloneRoot(homeView: any): any | null {
  return withJava(() => homeView.getRootView());
}

function currentStandaloneAddSuppression():
  | {
    reason: string;
    activeUntilElapsedRealtime: number;
    blockedCount: number;
    sidebarShowTrueLogged: boolean;
  }
  | null {
  if (standaloneAddSuppressionState === null) {
    return null;
  }
  if (readElapsedRealtime() > standaloneAddSuppressionState.activeUntilElapsedRealtime) {
    standaloneAddSuppressionState = null;
    return null;
  }
  return standaloneAddSuppressionState;
}

function beginStandaloneAddSuppression(reason: string): void {
  standaloneAddSuppressionState = {
    reason,
    activeUntilElapsedRealtime: readElapsedRealtime() + SUPPRESSION_WINDOW_MS,
    blockedCount: 0,
    sidebarShowTrueLogged: false,
  };
}

function clearStandaloneAddSuppression(): void {
  standaloneAddSuppressionState = null;
}

function markStandaloneAddBlocked(channel: string, rootView: any): void {
  const scope = currentStandaloneAddSuppression();
  const reason = scope?.reason ?? "no_guard";
  if (scope !== null) {
    scope.blockedCount += 1;
    if (scope.reason === "sidebar_show_true" && !scope.sidebarShowTrueLogged) {
      scope.sidebarShowTrueLogged = true;
      log(
        `sidebar_show_true_blocked class=${readClassName(rootView)} ` +
          `size=${readWidth(rootView)}x${readHeight(rootView)} rect=${readVisibleRect(rootView)}`,
      );
    }
  }
  log(
    `${channel}_add_blocked reason=${reason} class=${readClassName(rootView)} ` +
      `size=${readWidth(rootView)}x${readHeight(rootView)} rect=${readVisibleRect(rootView)}`,
  );
  clearStandaloneAddSuppression();
}

function findViewBySuffix(root: any, suffix: string): any | null {
  return findFirstView(root, (view) => matchesResourceSuffix(view, suffix));
}

function cloneDrawable(drawable: any, resourcesProvider?: any): any | null {
  return withJava(() => {
    if (drawable === null || drawable === undefined) {
      return null;
    }
    const constantState = drawable.getConstantState();
    if (constantState !== null && constantState !== undefined) {
      const resources = resourcesProvider !== undefined && resourcesProvider !== null
        ? withJava(() => resourcesProvider.getResources())
        : null;
      const cloned = resources !== null && resources !== undefined
        ? constantState.newDrawable(resources)
        : constantState.newDrawable();
      if (cloned !== null && cloned !== undefined) {
        return cloned.mutate();
      }
    }
    return drawable;
  });
}

function resolveButtonMetrics(navBarView: any): { width: number; height: number; leftMargin: number } {
  return withJava(() => {
    const reference = findViewBySuffix(navBarView, "dock_rear_door");
    const width = reference === null
      ? DEFAULT_BUTTON_SIZE
      : Math.max(Number(reference.getWidth()), DEFAULT_BUTTON_SIZE);
    const height = reference === null
      ? DEFAULT_BUTTON_SIZE
      : Math.max(Number(reference.getHeight()), DEFAULT_BUTTON_SIZE);
    return {
      width,
      height,
      leftMargin: DEFAULT_LEFT_MARGIN,
    };
  }) ?? {
    width: DEFAULT_BUTTON_SIZE,
    height: DEFAULT_BUTTON_SIZE,
    leftMargin: DEFAULT_LEFT_MARGIN,
  };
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
      entry.root.getDisplay().getRealMetrics(metrics);
      const screenHeight = Number(metrics.heightPixels.value ?? metrics.heightPixels);
      if (navHeight > 0 && screenHeight > navHeight) {
        return screenHeight - navHeight;
      }
    }
    return 0;
  }) ?? 0;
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

function readBitmapDrawableCenterAlpha(drawable: any): number | null {
  return withJava(() => {
    const BitmapDrawable = Java.use("android.graphics.drawable.BitmapDrawable");
    const bitmapDrawable = Java.cast(drawable, BitmapDrawable);
    const bitmap = bitmapDrawable.getBitmap();
    const x = Math.max(0, Math.floor(Number(bitmap.getWidth()) / 2));
    const y = Math.max(0, Math.floor(Number(bitmap.getHeight()) / 2));
    const pixel = Number(bitmap.getPixel(x, y));
    return (pixel >>> 24) & 0xff;
  });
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
    buttonColumn.getDisplay().getRealMetrics(metrics);
    const screenHeight = Number(metrics.heightPixels.value ?? metrics.heightPixels);
    const topOffset = Math.round(SIDEBAR_BUTTON_TOP_OFFSET_1080 * screenHeight / 1080);
    const currentOffset = Number(buttonColumn.getTranslationY());
    if (Math.abs(currentOffset - topOffset) < 1) {
      return;
    }
    buttonColumn.setTranslationY(topOffset);
    buttonColumn.requestLayout();
    buttonColumn.invalidate();
    log(`sidebar_buttons_aligned reason=${reason} topOffset=${topOffset}`);
  });
}

function preserveSidebarTranslucentBackground(sidebarRoot: any, reason: string): void {
  const content = findFirstView(sidebarRoot, (view) =>
    readClassName(view).indexOf(STANDALONE_ROOT_CLASS_KEYWORD) >= 0
      && readHeight(view) >= 500,
  );
  if (content === null) {
    return;
  }
  alignSidebarButtons(content, reason);
  sidebarContentIdentity = readViewIdentity(content);
  const background = withJava(() => content.getBackground());
  if (background === null) {
    return;
  }
  const centerAlpha = readBitmapDrawableCenterAlpha(background);
  if (cachedSidebarTranslucentBackground === null
      && centerAlpha !== null
      && centerAlpha > 0
      && centerAlpha < 255) {
    const cloned = cloneDrawable(background, content);
    if (cloned !== null) {
      cachedSidebarTranslucentBackground = Java.retain(cloned);
      log(`sidebar_translucent_background_cached reason=${reason} centerAlpha=${centerAlpha}`);
    }
    return;
  }
  if (cachedSidebarTranslucentBackground !== null && centerAlpha === 255) {
    const restored = cloneDrawable(cachedSidebarTranslucentBackground, content);
    if (restored !== null) {
      withJava(() => content.setBackground(restored));
      log(`sidebar_translucent_background_restored reason=${reason}`);
    }
  }
}

function hookSidebarBackgroundUpdates(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonCloudBackgroundHookInstalled === true) {
    return;
  }
  const View = Java.use("android.view.View");
  const setBackgroundDrawable = View.setBackgroundDrawable.overload(
    "android.graphics.drawable.Drawable",
  );
  setBackgroundDrawable.implementation = function (drawable: any): void {
    let appliedDrawable = drawable;
    if (isHookEnabled()
        && cachedSidebarTranslucentBackground !== null
        && sidebarContentIdentity.length > 0
        && drawable !== null
        && readViewIdentity(this) === sidebarContentIdentity
        && readBitmapDrawableCenterAlpha(drawable) === 255) {
      const restored = cloneDrawable(cachedSidebarTranslucentBackground, this);
      if (restored !== null) {
        appliedDrawable = restored;
        log("sidebar_opaque_background_replaced");
      }
    }
    setBackgroundDrawable.call(this, appliedDrawable);
  };
  globals.__lfSystemUiHomeButtonCloudBackgroundHookInstalled = true;
  log("hook_installed View.setBackgroundDrawable");
}

function fitSidebarAboveNavigationBar(reason: string): SidebarFitResult {
  return withJava(() => {
    const roots = findWindowRoots();
    let sidebarRoot: any | null = null;
    for (let index = 0; index < roots.length; index += 1) {
      const entry = roots[index];
      if (entry.name.indexOf("SideBar") >= 0
          && readWidth(entry.root) > 0
          && readWidth(entry.root) <= SMALL_ROOT_LIMIT
          && readHeight(entry.root) >= 500) {
        sidebarRoot = entry.root;
      }
    }
    const navigationTop = resolveNavigationBarTop(roots);
    if (sidebarRoot === null || navigationTop <= 0) {
      log(
        `sidebar_fit_skipped reason=${reason} sidebarFound=${sidebarRoot !== null} ` +
          `navigationTop=${navigationTop}`,
      );
      return {
        sidebarFound: sidebarRoot !== null,
        layoutUpdated: false,
      };
    }
    preserveSidebarTranslucentBackground(sidebarRoot, reason);
    const params = findWindowLayoutParams(sidebarRoot);
    if (params === null) {
      log(`sidebar_fit_skipped reason=${reason} missing=WindowManager.LayoutParams`);
      return {
        sidebarFound: true,
        layoutUpdated: false,
      };
    }
    const currentHeight = readOptionalJavaIntField(params, "height") ?? 0;
    const currentGravity = readOptionalJavaIntField(params, "gravity") ?? 0;
    const currentX = readOptionalJavaIntField(params, "x") ?? 0;
    const currentY = readOptionalJavaIntField(params, "y") ?? 0;
    const Gravity = Java.use("android.view.Gravity");
    const targetGravity = Gravity.TOP.value | Gravity.START.value;
    const changed = currentHeight !== navigationTop
      || currentGravity !== targetGravity
      || currentX !== 0
      || currentY !== 0;
    if (changed) {
      if (!writeOptionalJavaIntField(params, "height", navigationTop)
          || !writeOptionalJavaIntField(
            params,
            "gravity",
            targetGravity,
          )
          || !writeOptionalJavaIntField(params, "x", 0)
          || !writeOptionalJavaIntField(params, "y", 0)) {
        log(`sidebar_fit_skipped reason=${reason} incompatible=WindowManager.LayoutParams`);
        return {
          sidebarFound: true,
          layoutUpdated: false,
        };
      }
      const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
      const updateViewLayout = WindowManagerGlobal.updateViewLayout.overload(
        "android.view.View",
        "android.view.ViewGroup$LayoutParams",
      );
      internalSidebarLayoutMutationDepth += 1;
      try {
        updateViewLayout.call(WindowManagerGlobal.getInstance(), sidebarRoot, params);
      } finally {
        internalSidebarLayoutMutationDepth -= 1;
      }
      sidebarRoot.requestLayout();
      sidebarRoot.invalidate();
      log(
        `sidebar_layout_adjusted reason=${reason} from=${currentHeight}/${currentGravity}/${currentX},${currentY} ` +
          `to=${navigationTop}/${targetGravity}/0,0`,
      );
    }
    return {
      sidebarFound: true,
      layoutUpdated: changed,
    };
  }) ?? {
    sidebarFound: false,
    layoutUpdated: false,
  };
}

function resolveSidebarAboveNavigationBar(): boolean {
  const roots = findWindowRoots();
  const navigationTop = resolveNavigationBarTop(roots);
  const sidebarRoots = roots.filter((entry) => entry.name.indexOf("SideBar") >= 0
    && readWidth(entry.root) > 0
    && readWidth(entry.root) <= SMALL_ROOT_LIMIT
    && readHeight(entry.root) >= 500);
  if (sidebarRoots.length === 0) {
    return true;
  }
  if (navigationTop <= 0) {
    return false;
  }
  return sidebarRoots.every((entry) => {
    const params = findWindowLayoutParams(entry.root);
    if (params === null) {
      return false;
    }
    const height = readOptionalJavaIntField(params, "height") ?? 0;
    const x = readOptionalJavaIntField(params, "x") ?? 0;
    const y = readOptionalJavaIntField(params, "y") ?? 0;
    return height === navigationTop
      && x === 0
      && y === 0
      && readHeight(entry.root) === navigationTop;
  });
}

function constrainSidebarLayoutParams(view: any, params: any, reason: string): boolean {
  return withJava(() => {
    const viewRoot = resolveViewRoot(view);
    if (viewRoot === null) {
      return false;
    }
    const roots = findWindowRoots();
    const navigationTop = resolveNavigationBarTop(roots);
    const windowParams = Java.cast(
      params,
      Java.use("android.view.WindowManager$LayoutParams"),
    );
    const paramWidth = readOptionalJavaIntField(windowParams, "width");
    const paramType = readOptionalJavaIntField(windowParams, "type");
    const sidebarParamsMatched = paramWidth === SIDEBAR_WINDOW_WIDTH
      && paramType === TYPE_NAVIGATION_BAR_PANEL;
    if (!sidebarParamsMatched || navigationTop <= 0) {
      return false;
    }
    const Gravity = Java.use("android.view.Gravity");
    const targetGravity = Gravity.TOP.value | Gravity.START.value;
    const currentHeight = readOptionalJavaIntField(windowParams, "height") ?? 0;
    const currentGravity = readOptionalJavaIntField(windowParams, "gravity") ?? 0;
    const changed = currentHeight !== navigationTop || currentGravity !== targetGravity;
    if (!changed) {
      return false;
    }
    if (!writeOptionalJavaIntField(windowParams, "height", navigationTop)
        || !writeOptionalJavaIntField(
          windowParams,
          "gravity",
          targetGravity,
        )) {
      return false;
    }
    log(`sidebar_layout_constrained reason=${reason} height=${navigationTop}`);
    return true;
  }) ?? false;
}

function sidebarParamsMatch(params: any): boolean {
  if (params === null || params === undefined) {
    return false;
  }
  return withJava(() => {
    const windowParams = Java.cast(
      params,
      Java.use("android.view.WindowManager$LayoutParams"),
    );
    return readOptionalJavaIntField(windowParams, "width") === SIDEBAR_WINDOW_WIDTH
      && readOptionalJavaIntField(windowParams, "type") === TYPE_NAVIGATION_BAR_PANEL;
  }) ?? false;
}

function isExplicitSidebarWindowCandidate(view: any, params: any): boolean {
  if (!sidebarParamsMatch(params)) {
    return false;
  }
  const viewRoot = resolveViewRoot(view);
  if (viewRoot === null) {
    return false;
  }
  const viewRootIdentity = readViewIdentity(viewRoot);
  return findWindowRoots().some((entry) => (
    readViewIdentity(entry.root) === viewRootIdentity
      && entry.name.indexOf("SideBar") >= 0
  )) || (
    readWidth(viewRoot) > 0
    && readWidth(viewRoot) <= SMALL_ROOT_LIMIT
    && readHeight(viewRoot) >= 500
  ) || (
    readWidth(view) > 0
    && readWidth(view) <= SMALL_ROOT_LIMIT
    && readHeight(view) >= 500
  );
}

function compactLeadingButtons(navBarView: any): { compacted: boolean; count: number; expected: number } {
  const metrics = resolveButtonMetrics(navBarView);
  const buttons = [
    { suffix: "dock_headlight", label: "dock_headlight" },
    { suffix: "dock_autohold", label: "dock_autohold" },
    { suffix: "dock_rear_mirror_adjust", label: "dock_rear_mirror_adjust" },
  ];
  // 先解析全部按钮视图：只有三个都能找到时才执行压缩。
  // 只移动部分会让剩余按钮被主页键覆盖（表现为底栏少按钮），故必须全有或全不动。
  const resolved: Array<{view: any; label: string}> = [];
  const missing: string[] = [];
  for (let index = 0; index < buttons.length; index += 1) {
    const entry = buttons[index];
    const view = findViewBySuffix(navBarView, entry.suffix);
    if (view === null) {
      missing.push(entry.label);
    } else {
      resolved.push({view, label: entry.label});
    }
  }
  if (missing.length > 0) {
    log(`compact_skipped_reason=missing_buttons missing=${missing.join(",")}`
      + ` found=${resolved.length}/${buttons.length}`);
    return {compacted: false, count: 0, expected: buttons.length};
  }
  let nextLeft = metrics.leftMargin + metrics.width + COMPACT_CLUSTER_GAP;
  let movedCount = 0;
  for (let index = 0; index < resolved.length; index += 1) {
    const entry = resolved[index];
    if (moveViewToLeft(entry.view, nextLeft, entry.label)) {
      movedCount += 1;
    }
    nextLeft += metrics.width + COMPACT_CLUSTER_GAP;
  }
  // 若中途有移动失败，回滚已移动的按钮，保持原布局不被破坏。
  if (movedCount !== resolved.length) {
    log(`compact_rollback moved=${movedCount}/${resolved.length}`
      + ` reason=partial_move_failed`);
    for (let index = 0; index < resolved.length; index += 1) {
      try {
        resolved[index].view.setTranslationX(0);
        resolved[index].view.requestLayout();
        resolved[index].view.invalidate();
      } catch (error) {
        log(`compact_rollback_failed label=${resolved[index].label} error=${error}`);
      }
    }
    return {compacted: false, count: 0, expected: buttons.length};
  }
  return {
    compacted: true,
    count: movedCount,
    expected: buttons.length,
  };
}

function moveViewToLeft(view: any, targetLeft: number, label: string): boolean {
  return withJava(() => {
    const Rect = Java.use("android.graphics.Rect");
    const rect = Rect.$new();
    if (!view.getGlobalVisibleRect(rect)) {
      return false;
    }
    const currentLeft = Number(rect.left.value);
    const delta = targetLeft - currentLeft;
    if (Math.abs(delta) >= 1) {
      const currentTranslation = Number(view.getTranslationX());
      view.setTranslationX(currentTranslation + delta);
      view.requestLayout();
      view.invalidate();
      log(`leading_button_shift name=${label} from=${currentLeft} to=${targetLeft} delta=${delta}`);
    }
    return true;
  }) ?? false;
}

function readViewGlobalLeft(view: any): number | null {
  return withJava(() => {
    const Rect = Java.use("android.graphics.Rect");
    const rect = Rect.$new();
    if (!view.getGlobalVisibleRect(rect)) {
      return null;
    }
    return Number(rect.left.value);
  });
}

function readLeadingButtonsCompacted(navBarView: any): { compacted: boolean; count: number; expected: number } {
  const metrics = resolveButtonMetrics(navBarView);
  const buttons = [
    "dock_headlight",
    "dock_autohold",
    "dock_rear_mirror_adjust",
  ];
  let nextLeft = metrics.leftMargin + metrics.width + COMPACT_CLUSTER_GAP;
  let compactedCount = 0;
  for (let index = 0; index < buttons.length; index += 1) {
    const view = findViewBySuffix(navBarView, buttons[index]);
    const left = view === null ? null : readViewGlobalLeft(view);
    if (left !== null && Math.abs(left - nextLeft) <= LAYOUT_LEFT_EPSILON) {
      compactedCount += 1;
    }
    nextLeft += metrics.width + COMPACT_CLUSTER_GAP;
  }
  return {
    compacted: compactedCount === buttons.length,
    count: compactedCount,
    expected: buttons.length,
  };
}

function ensureClickListenerClass(): any {
  const globals = globalThis as Record<string, unknown>;
  const cached = globals.__lfSystemUiHomeButtonCloudClickListenerClass;
  if (cached !== undefined) {
    return cached;
  }
  const OnClickListener = Java.use("android.view.View$OnClickListener");
  const ClickListener = Java.registerClass({
    name: "com.zzh.lingfans.frida.SystemUiHomeButtonCloudClickListenerV7",
    implements: [OnClickListener],
    methods: {
      onClick(_view: any) {
        handleInjectedButtonClick();
      },
    },
  });
  globals.__lfSystemUiHomeButtonCloudClickListenerClass = ClickListener;
  return ClickListener;
}

function ensureLayoutChangeListenerClass(): any {
  const globals = globalThis as Record<string, unknown>;
  const cached = globals.__lfSystemUiHomeButtonCloudLayoutListenerClass;
  if (cached !== undefined) {
    return cached;
  }
  const OnLayoutChangeListener = Java.use("android.view.View$OnLayoutChangeListener");
  const LayoutChangeListener = Java.registerClass({
    name: "com.zzh.lingfans.frida.SystemUiHomeButtonCloudLayoutListenerV6",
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
        const rect = readVisibleRect(view);
        if (!isVisibleRect(rect)) {
          log(`home_rect_pending_layout reason=layout_change rect=${rect}`);
          return;
        }
        withJava(() => view.removeOnLayoutChangeListener(this));
        pendingLayoutWatchIds.delete(readViewIdentity(view));
        const navBarView = findNavigationBarView();
        if (navBarView === null) {
          log(`home_rect_ready reason=layout_change rect=${rect} missing=NavigationBarView`);
          return;
        }
        const sourceHome = findStandaloneHomeEntry()?.homeView ?? null;
        const stableButton = ensureExistingButton(navBarView) ?? view;
        publishObservedState("layout_change", navBarView, sourceHome, stableButton);
      },
    },
  });
  globals.__lfSystemUiHomeButtonCloudLayoutListenerClass = LayoutChangeListener;
  return LayoutChangeListener;
}

function readViewIdentity(view: any): string {
  return withJava(() => {
    if (view === null || view === undefined) {
      return "";
    }
    const System = Java.use("java.lang.System");
    return String(System.identityHashCode(view));
  }) ?? "";
}

function findExistingButtons(navBarView: any): any[] {
  const buttons: any[] = [];
  walkViewTree(navBarView, (view) => {
    if (readTag(view) === BUTTON_TAG) {
      buttons.push(view);
    }
    return false;
  });
  return buttons;
}

function ensureExistingButton(navBarView: any): any | null {
  return findExistingButtons(navBarView)[0] ?? null;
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

function removeExistingButton(navBarView: any): void {
  const existingButtons = findExistingButtons(navBarView);
  if (existingButtons.length === 0) {
    return;
  }
  const ViewGroup = Java.use("android.view.ViewGroup");
  const removeView = ViewGroup.removeView.overload("android.view.View");
  let removedCount = 0;
  for (let index = 0; index < existingButtons.length; index += 1) {
    const existing = existingButtons[index];
    pendingLayoutWatchIds.delete(readViewIdentity(existing));
    const removed = withJava(() => {
      removeView.call(navBarView, existing);
      return true;
    }) ?? false;
    if (removed) {
      removedCount += 1;
    }
  }
  log(`button_removed reason=rebuild removed=${removedCount} found=${existingButtons.length}`);
}

function isSameJavaObject(left: any, right: any): boolean {
  const leftIdentity = readViewIdentity(left);
  const rightIdentity = readViewIdentity(right);
  return leftIdentity.length > 0 && leftIdentity === rightIdentity;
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
  const metrics = resolveButtonMetrics(navBarView);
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
  const leftOk = globalLeft > 0 && Math.abs(globalLeft - metrics.leftMargin) <= 2;
  const clickReady = hasClickListener(button);
  const reusable = rootMatches
    && readVisibility(button) === 0
    && readAlpha(button) > 0
    && isVisibleRect(visibleRect)
    && sizeOk
    && leftOk
    && clickReady;
  log(
    `button_reuse_check reason=${reason} reusable=${reusable} rootMatches=${rootMatches} ` +
      `visible=${isVisibleRect(visibleRect)} sizeOk=${sizeOk} leftOk=${leftOk} click=${clickReady} ` +
      `rect=${visibleRect} layout=${layoutWidth}x${layoutHeight} measured=${measuredWidth}x${measuredHeight} ` +
      `left=${globalLeft} targetLeft=${metrics.leftMargin}`,
  );
  return reusable;
}

function resolveButtonTemplate(navBarView: any, sourceHome: any | null): any {
  const headlight = findViewBySuffix(navBarView, "dock_headlight");
  if (headlight !== null) {
    return headlight;
  }
  if (sourceHome !== null) {
    const sourceRoot = resolveStandaloneRoot(sourceHome);
    return sourceRoot ?? sourceHome;
  }
  return navBarView;
}

function applyButtonDrawable(button: any, navBarView: any, sourceHome: any | null): void {
  const template = resolveButtonTemplate(navBarView, sourceHome);
  const background = cloneDrawable(withJava(() => template.getBackground()), template);
  if (background !== null) {
    withJava(() => button.setBackground(background));
  }
  const description = sourceHome === null
    ? null
    : withJava(() => safeString(sourceHome.getContentDescription()));
  const StringClass = Java.use("java.lang.String");
  if (description !== null && description.length > 0) {
    withJava(() => button.setContentDescription(StringClass.$new(description)));
  } else {
    withJava(() => button.setContentDescription(StringClass.$new("Home")));
  }
}

function buildButtonLayoutParams(navBarView: any): any {
  const metrics = resolveButtonMetrics(navBarView);
  const FrameLayoutLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const params = FrameLayoutLayoutParams.$new(metrics.width, metrics.height);
  params.gravity.value = Gravity.START.value | Gravity.CENTER_VERTICAL.value;
  params.leftMargin.value = metrics.leftMargin;
  params.topMargin.value = 0;
  params.bottomMargin.value = 0;
  return params;
}

function configureButton(button: any, navBarView: any, sourceHome: any | null): any | null {
  const FrameLayoutLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const StringClass = Java.use("java.lang.String");
  applyButtonDrawable(button, navBarView, sourceHome);
  let imageView = findHomeIconView(button);
  if (imageView === null) {
    const context = withJava(() => button.getContext());
    if (context === null) {
      log("button_configure_failed reason=context_missing");
      return null;
    }
    imageView = createHomeIconView(
      context, resolveNavbarNightMode(button), ICON_TAG, log,
    );
    if (imageView === null) {
      log("button_configure_failed reason=home_icon_decode_failed");
      return null;
    }
    withJava(() => button.removeAllViews());
    const iconParams = FrameLayoutLayoutParams.$new(HOME_ICON_VIEW_SIZE, HOME_ICON_VIEW_SIZE);
    iconParams.gravity.value = Gravity.CENTER.value;
    withJava(() => button.addView(imageView, iconParams));
  } else if (!applyHomeIconToButton(
    button, resolveNavbarNightMode(button), "button_configure",
  )) {
    log("button_configure_failed reason=home_icon_decode_failed");
    return null;
  }
  withJava(() => button.setClickable(true));
  withJava(() => button.setFocusable(true));
  withJava(() => button.setTag(StringClass.$new(BUTTON_TAG)));
  withJava(() => button.bringToFront());
  withJava(() => button.setForegroundGravity(Gravity.CENTER.value));
  const params = buildButtonLayoutParams(navBarView);
  withJava(() => button.setLayoutParams(params));
  return params;
}

function installInjectedButton(navBarView: any, sourceHome: any | null): any | null {
  const context = withJava(() => navBarView.getContext());
  if (context === null) {
    log("inject_skipped reason=context_missing");
    return null;
  }
  removeExistingButton(navBarView);
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const button = FrameLayout.$new(context);
  const params = configureButton(button, navBarView, sourceHome);
  if (params === null) {
    log("inject_skipped reason=home_icon_decode_failed");
    return null;
  }
  const listener = ensureClickListenerClass().$new();
  withJava(() => button.setOnClickListener(listener));
  withJava(() => {
    const ViewGroup = Java.use("android.view.ViewGroup");
    ViewGroup.addView.overload(
      "android.view.View",
      "android.view.ViewGroup$LayoutParams",
    ).call(navBarView, button, params);
  });
  log(`button_added rect=${readVisibleRect(button)}`);
  withJava(() => navBarView.requestLayout());
  withJava(() => navBarView.invalidate());
  return button;
}

function refreshInjectedButton(
  navBarView: any,
  button: any,
  sourceHome: any | null,
  reason: string,
): boolean {
  const params = configureButton(button, navBarView, sourceHome);
  if (params === null) {
    log("button_refresh_failed reason=home_icon_decode_failed");
    return false;
  }
  const listener = ensureClickListenerClass().$new();
  withJava(() => button.setOnClickListener(listener));
  withJava(() => button.setLayoutParams(params));
  withJava(() => button.requestLayout());
  withJava(() => button.invalidate());
  withJava(() => navBarView.invalidate());
  log(`button_refreshed reason=${reason} rect=${readVisibleRect(button)} left=${readGlobalLeft(button)}`);
  return true;
}

function ensureInjectedButton(navBarView: any, sourceHome: any | null, reason: string): ButtonEnsureResult {
  const existingButtons = findExistingButtons(navBarView);
  const existing = existingButtons[0] ?? null;
  if (existingButtons.length === 1
      && existing !== null
      && isInjectedButtonReusable(navBarView, existing, reason)) {
    if (!refreshInjectedButton(navBarView, existing, sourceHome, reason)) {
      removeExistingButton(navBarView);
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
  if (existingButtons.length > 1) {
    log(`button_duplicates_detected count=${existingButtons.length}`);
  }
  const button = installInjectedButton(navBarView, sourceHome);
  return {
    button,
    rebuilt: button !== null,
  };
}

function suppressStandaloneHomeRoot(entry: StandaloneRootEntry, reason: string): boolean {
  const View = Java.use("android.view.View");
  const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
  const WindowManagerLayoutParams = Java.use("android.view.WindowManager$LayoutParams");
  const ViewGroupLayoutParams = Java.use("android.view.ViewGroup$LayoutParams");
  const rootView = entry.root;
  const homeView = entry.homeView;
  if (rootView === null || !looksLikeStandaloneHomeRootTree(rootView)) {
    return false;
  }
  trackStandaloneHome(homeView, `suppress_${reason}`);
  withJava(() => {
    homeView.setVisibility(View.GONE.value);
    homeView.setAlpha(0);
    homeView.setEnabled(false);
    homeView.setClickable(false);
    homeView.setLongClickable(false);
    rootView.setVisibility(View.GONE.value);
    rootView.setAlpha(0);
    rootView.setEnabled(false);
    rootView.setClickable(false);
    rootView.setLongClickable(false);
  });
  const layoutParams = withJava(() => rootView.getLayoutParams());
  if (layoutParams !== null) {
    withJava(() => {
      try {
        const params = Java.cast(layoutParams, WindowManagerLayoutParams);
        params.width.value = 1;
        params.height.value = 1;
        params.alpha.value = 0;
        params.x.value = -2048;
        params.y.value = 0;
      } catch {
        const params = Java.cast(layoutParams, ViewGroupLayoutParams);
        params.width.value = 1;
        params.height.value = 1;
      }
    });
    withJava(() => WindowManagerGlobal.getInstance().updateViewLayout(rootView, layoutParams));
  }
  withJava(() => rootView.requestLayout());
  withJava(() => rootView.invalidate());
  // 注意：这里不能调用 WindowManagerGlobal.removeView。
  // 该 rootView 是包含多个控件的系统窗口，移除它会连带干掉底栏其它按钮
  // （用户反馈「底部按钮少了一些」）。改为仅隐藏自身视图，
  // 通过 GONE + alpha=0 + 不可点击，已足够让独立主页入口不显示。
  const removed = !isWindowRootPresent(rootView) || !isViewVisible(rootView);
  if (!removed) {
    log(
      `standalone_root_suppress_incomplete reason=${reason} root="${entry.name}" ` +
        `class=${readClassName(rootView)} size=${readWidth(rootView)}x${readHeight(rootView)} rect=${readVisibleRect(rootView)}`,
    );
    return false;
  }
  clearRetainedStandaloneState(`suppressed_${reason}`);
  log(
    `standalone_root_suppressed reason=${reason} root="${entry.name}" ` +
      `class=${readClassName(rootView)} size=${readWidth(rootView)}x${readHeight(rootView)} rect=${readVisibleRect(rootView)}`,
  );
  return true;
}

function resolveMethodByNameAndParameterCount(
  target: any,
  methodName: string,
  parameterCount: number,
  logPrefix: string,
  logMissing: boolean,
): any | null {
  if (target === null || target === undefined) {
    return null;
  }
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
          if (Number(method.getParameterTypes().length) !== parameterCount) {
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
    if (logMissing) {
      log(`${logPrefix}_missing`);
    }
  } catch (error) {
    log(`${logPrefix}_failed error=${error}`);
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

function resolveStandaloneHidden(): boolean {
  const entry = findStandaloneHomeEntry(true);
  if (entry === null) {
    return true;
  }
  return readVisibility(entry.root) !== 0
    || readAlpha(entry.root) <= 0
    || readWidth(entry.root) <= 1
    || readHeight(entry.root) <= 1
    || !isWindowRootPresent(entry.root);
}

function resolveClickDelegateState(navBarView: any, _sourceHome: any | null): {
  ready: boolean;
  delegate: string;
} {
  const hasReflection = navBarView !== null && hasNavigationBarHomeInvoker(navBarView);
  if (hasReflection) {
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

function collectObservedState(navBarView: any, sourceHome: any | null, button: any | null): PatchStats {
  const stats = defaultPatchStats();
  const compaction = readLeadingButtonsCompacted(navBarView);
  stats.leadingButtonsCompacted = compaction.compacted;
  stats.compactedCount = compaction.count;
  stats.compactedExpected = compaction.expected;
  stats.standaloneHidden = resolveStandaloneHidden();
  stats.sidebarAboveNav = resolveSidebarAboveNavigationBar();
  if (button !== null) {
    stats.navButtonFound = true;
    stats.homeRect = readVisibleRect(button);
  }
  const clickDelegateState = resolveClickDelegateState(navBarView, sourceHome);
  stats.clickDelegateReady = clickDelegateState.ready;
  stats.clickDelegate = clickDelegateState.delegate;
  return stats;
}

function hasSettledPatchState(stats: PatchStats): boolean {
  return stats.navButtonFound
    && stats.standaloneHidden
    && stats.sidebarAboveNav
    && stats.leadingButtonsCompacted
    && stats.clickDelegateReady
    && isVisibleRect(stats.homeRect);
}

function publishObservedState(
  reason: string,
  navBarView: any,
  sourceHome: any | null,
  button: any | null,
): PatchStats {
  const stats = collectObservedState(navBarView, sourceHome, button);
  writePatchState(stats);
  if (stats.navButtonFound && isVisibleRect(stats.homeRect)) {
    log(
      `home_rect_ready reason=${reason} rect=${stats.homeRect} ` +
        `standaloneHidden=${stats.standaloneHidden} compacted=${stats.compactedCount}/${stats.compactedExpected} ` +
        `sidebarAboveNav=${stats.sidebarAboveNav} ` +
        `clickDelegate=${stats.clickDelegate || "none"}`,
    );
  } else if (stats.navButtonFound && isPendingHomeRect(stats.homeRect)) {
    log(
      `home_rect_pending_layout reason=${reason} rect=${stats.homeRect} ` +
        `standaloneHidden=${stats.standaloneHidden} compacted=${stats.compactedCount}/${stats.compactedExpected} ` +
        `sidebarAboveNav=${stats.sidebarAboveNav} ` +
        `clickDelegate=${stats.clickDelegate || "none"}`,
    );
  }
  return stats;
}

function watchButtonLayoutUntilVisible(button: any): void {
  const viewId = readViewIdentity(button);
  if (viewId.length === 0 || pendingLayoutWatchIds.has(viewId)) {
    return;
  }
  pendingLayoutWatchIds.add(viewId);
  const listener = ensureLayoutChangeListenerClass().$new();
  withJava(() => button.addOnLayoutChangeListener(listener));
  log(`home_rect_layout_watch_added viewId=${viewId}`);
}

function runRectRetry(): void {
  rectRetryScheduled = false;
  const navBarView = findNavigationBarView();
  if (navBarView === null) {
    log("home_rect_retry_skipped reason=missing_nav_bar");
    return;
  }
  const existing = ensureExistingButton(navBarView);
  if (existing !== null) {
    const stats = publishObservedState(
      "rect_retry",
      navBarView,
      findStandaloneHomeEntry()?.homeView ?? null,
      existing,
    );
    if (isPendingHomeRect(stats.homeRect)) {
      watchButtonLayoutUntilVisible(existing);
    }
    return;
  }
  patchUi("rect_retry", PatchMode.FULL);
}

function scheduleRectRetry(reason: string): void {
  if (rectRetryScheduled) {
    return;
  }
  rectRetryScheduled = true;
  log(`home_rect_retry_scheduled reason=${reason} delayMs=${HOME_RECT_RETRY_DELAY_MS}`);
  setTimeout(() => {
    Java.scheduleOnMainThread(() => {
      runRectRetry();
    });
  }, HOME_RECT_RETRY_DELAY_MS);
}

function schedulePatchRetry(reason: string): void {
  if (patchRetryAttempt >= PATCH_RETRY_DELAYS_MS.length) {
    log(`patch_retry_exhausted reason=${reason} attempts=${patchRetryAttempt}`);
    return;
  }
  const delayMs = PATCH_RETRY_DELAYS_MS[patchRetryAttempt];
  patchRetryAttempt += 1;
  log(`patch_retry_scheduled reason=${reason} attempt=${patchRetryAttempt} delayMs=${delayMs}`);
  setTimeout(() => {
    schedulePatch(`retry_${patchRetryAttempt}_${reason}`, PatchMode.FULL);
  }, delayMs);
}

function clearLegacyCloudStatusProps(SystemProperties: any): void {
  try {
    SystemProperties.set(LEGACY_PROP_SIDEBAR_FOUND, "");
    SystemProperties.set(LEGACY_PROP_STANDALONE_FOUND, "");
    SystemProperties.set(LEGACY_PROP_DOCK_REATTACHED, "");
    SystemProperties.set(LEGACY_PROP_ICON_ONLY_APPLIED, "");
    SystemProperties.set(LEGACY_PROP_OVERLAY_REMOVED, "");
    SystemProperties.set(LEGACY_PROP_TAKEOVER_READY, "");
  } catch (error) {
    log(`legacy_eq100_props_clear_failed error=${error}`);
  }
}

function clearLegacyReworkMarkers(SystemProperties: any): void {
  try {
    SystemProperties.set(LEGACY_REWORK_STATE_PROP, "");
    SystemProperties.set(LEGACY_REWORK_PID_PROP, "");
    SystemProperties.set(LEGACY_REWORK_VERSION_PROP, "");
    SystemProperties.set(LEGACY_REWORK_MODE_PROP, "");
  } catch (error) {
    log(`legacy_rework_marker_clear_failed error=${error}`);
  }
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
    clearLegacyCloudStatusProps(SystemProperties);
    clearLegacyReworkMarkers(SystemProperties);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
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

function writePatchState(stats: PatchStats): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_NAV_BUTTON_FOUND, stats.navButtonFound ? "1" : "0");
    SystemProperties.set(PROP_STANDALONE_HIDDEN, stats.standaloneHidden ? "1" : "0");
    SystemProperties.set(PROP_LEADING_BUTTONS_COMPACTED, stats.leadingButtonsCompacted ? "1" : "0");
    SystemProperties.set(PROP_HOME_RECT, stats.homeRect);
    SystemProperties.set(PROP_CLICK_DELEGATE_READY, stats.clickDelegateReady ? "1" : "0");
    SystemProperties.set(PROP_SIDEBAR_ABOVE_NAV, stats.sidebarAboveNav ? "1" : "0");
    clearLegacyCloudStatusProps(SystemProperties);
  } catch (error) {
    log(`apply_state_write_failed error=${error}`);
  }
}

function resolveSourceHomeForPatch(reason: string): any | null {
  const standaloneEntry = findStandaloneHomeEntry();
  let sourceHome = standaloneEntry?.homeView ?? null;
  if (standaloneEntry !== null) {
    trackStandaloneHome(sourceHome, `patch_${reason}`);
    const suppressed = suppressStandaloneHomeRoot(standaloneEntry, reason);
    if (suppressed) {
      sourceHome = null;
    } else {
      sourceHome = findStandaloneHomeEntry(true)?.homeView ?? sourceHome;
    }
  }
  return sourceHome;
}

function applyLightPatch(navBarView: any, reason: string): { button: any | null; sourceHome: any | null } {
  // 移动原车左侧按钮（大灯/自动驻车/后视镜）会破坏原厂布局：
  // 实测 2/3 移动后失败并回滚，导致自动驻车与后视镜调节重叠、缺失。
  // 因此完全不改动原车按钮位置，主页键放到原车按钮群右侧的空位。
  restoreLeadingButtons(navBarView);
  const sourceHome = resolveSourceHomeForPatch(reason);
  const button = ensureExistingButton(navBarView);
  if (button !== null) {
    refreshInjectedButton(navBarView, button, sourceHome, reason);
  }
  return {
    button,
    sourceHome,
  };
}

/**
 * 把原车左侧按钮的位移彻底归零。
 * 旧版本压缩逻辑会给这些按钮设置 translationX，即使回滚失败也会残留，
 * 表现为「自动驻车显示一半、后视镜调节不见了」。这里每次补丁都强制复位。
 */
function restoreLeadingButtons(navBarView: any): void {
  const suffixes = ["dock_headlight", "dock_autohold", "dock_rear_mirror_adjust"];
  for (let index = 0; index < suffixes.length; index += 1) {
    const view = findViewBySuffix(navBarView, suffixes[index]);
    if (view === null) continue;
    try {
      if (Math.abs(Number(view.getTranslationX())) > 0.5) {
        view.setTranslationX(0);
        view.requestLayout();
        view.invalidate();
        log(`leading_button_restored name=${suffixes[index]}`);
      }
    } catch (error) {
      log(`leading_button_restore_failed name=${suffixes[index]} error=${error}`);
    }
  }
}

function patchUi(reason: string, requestedMode: PatchModeValue): void {
  patchScheduled = false;
  patchInFlight = true;
  const stats = defaultPatchStats();
  const startedAt = Date.now();
  let mode = requestedMode;
  let rebuiltButton = false;
  let layoutUpdated = false;
  let fullStatePublished = false;
  let stateWritten = false;
  let patchSettled = false;
  let observedStats = stats;
  try {
    if (!isHookEnabled()) {
      writePatchState(stats);
      log(`patch_skipped reason=${reason} enabled=0`);
      return;
    }
    const navBarView = findNavigationBarView();
    if (navBarView === null) {
      writePatchState(stats);
      stateWritten = true;
      log(`patch_skipped reason=${reason} missing=NavigationBarView`);
      return;
    }
    let sourceHome: any | null = null;
    let button: any | null = null;
    if (mode === PatchMode.LIGHT) {
      const lightResult = applyLightPatch(navBarView, reason);
      sourceHome = lightResult.sourceHome;
      button = lightResult.button;
      observedStats.navButtonFound = button !== null;
      observedStats.homeRect = button === null ? "" : readVisibleRect(button);
      log(`patch_light_applied reason=${reason} navButtonFound=${observedStats.navButtonFound} homeRect=${observedStats.homeRect || "none"}`);
    } else {
      if (mode === PatchMode.VERIFY) {
        const lightResult = applyLightPatch(navBarView, reason);
        sourceHome = lightResult.sourceHome;
        button = lightResult.button;
        observedStats = publishObservedState(`verify_${reason}`, navBarView, sourceHome, button);
        fullStatePublished = true;
        stateWritten = true;
        if (hasSettledPatchState(observedStats)) {
          log(`patch_verify_settled reason=${reason}`);
        } else {
          mode = PatchMode.FULL;
          log(`patch_verify_upgrade reason=${reason}`);
        }
      }
      if (mode === PatchMode.FULL) {
        const fitResult = fitSidebarAboveNavigationBar(reason);
        layoutUpdated = fitResult.layoutUpdated;
        // 不改动原车按钮位置（详见 restoreLeadingButtons 说明）。
        restoreLeadingButtons(navBarView);
        sourceHome = resolveSourceHomeForPatch(reason);
        const buttonResult = ensureInjectedButton(navBarView, sourceHome, reason);
        button = buttonResult.button;
        rebuiltButton = buttonResult.rebuilt;
        observedStats = publishObservedState(reason, navBarView, sourceHome, button);
        fullStatePublished = true;
        stateWritten = true;
        if (observedStats.standaloneHidden) {
          clearStandaloneAddSuppression();
        }
        if (button !== null && isPendingHomeRect(observedStats.homeRect)) {
          watchButtonLayoutUntilVisible(button);
          scheduleRectRetry(reason);
        }
        if (button !== null) {
          applyHomeIconToButton(button, resolveNavbarNightMode(button), `patch_${reason}`);
        }
      }
    }
    patchSettled = hasSettledPatchState(observedStats);
    log(
      `patch_done reason=${reason} mode=${mode} navButtonFound=${observedStats.navButtonFound} ` +
        `standaloneHidden=${observedStats.standaloneHidden} compacted=${observedStats.compactedCount}/${observedStats.compactedExpected} ` +
        `clickDelegateReady=${observedStats.clickDelegateReady} clickDelegate=${observedStats.clickDelegate || "none"} ` +
        `homeRect=${observedStats.homeRect}`,
    );
  } finally {
    log(
      `patch_duration_ms reason=${reason} mode=${mode} durationMs=${Date.now() - startedAt} ` +
        `rebuiltButton=${rebuiltButton} layoutUpdated=${layoutUpdated} fullStatePublished=${fullStatePublished}`,
    );
    patchInFlight = false;
    if (pendingPatchReason.length > 0) {
      const nextReason = pendingPatchReason;
      const nextMode = pendingPatchMode ?? resolvePatchMode(nextReason);
      pendingPatchReason = "";
      pendingPatchMode = null;
      patchRetryAttempt = 0;
      schedulePatch(nextReason, nextMode);
    } else if (stateWritten && !patchSettled && isHookEnabled()) {
      schedulePatchRetry(reason);
    } else if (patchSettled) {
      patchRetryAttempt = 0;
    }
  }
}

function schedulePatch(reason: string, mode: PatchModeValue = resolvePatchMode(reason)): void {
  if (patchInFlight || patchScheduled) {
    pendingPatchReason = reason;
    pendingPatchMode = pendingPatchMode === null ? mode : strongerPatchMode(pendingPatchMode, mode);
    return;
  }
  patchScheduled = true;
  Java.scheduleOnMainThread(() => {
    patchUi(reason, mode);
  });
}

function runPatchWithoutWaiting(reason: string, mode: PatchModeValue = resolvePatchMode(reason)): void {
  if (patchInFlight) {
    pendingPatchReason = reason;
    pendingPatchMode = pendingPatchMode === null ? mode : strongerPatchMode(pendingPatchMode, mode);
    return;
  }
  const isMainThread = withJava(() => {
    const Looper = Java.use("android.os.Looper");
    const currentLooper = Looper.myLooper();
    return currentLooper !== null && Boolean(currentLooper.equals(Looper.getMainLooper()));
  }) ?? false;
  if (isMainThread) {
    patchUi(reason, mode);
    return;
  }
  schedulePatch(reason, mode);
}

function runPatchSynchronously(reason: string, mode: PatchModeValue = PatchMode.FULL): void {
  const CountDownLatch = Java.use("java.util.concurrent.CountDownLatch");
  const TimeUnit = Java.use("java.util.concurrent.TimeUnit");
  const latch = CountDownLatch.$new(1);
  Java.scheduleOnMainThread(() => {
    try {
      patchUi(reason, mode);
    } finally {
      latch.countDown();
    }
  });
  const completed = Boolean(latch.await(2, TimeUnit.SECONDS.value));
  log(`patch_sync_wait reason=${reason} completed=${completed}`);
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

function installSidebarManagerHooks(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonCloudSidebarHookInstalled === true) {
    return;
  }
  const SidebarManager = getPluginClassFactory().use(SIDEBAR_MANAGER_CLASS);

  const initView = SidebarManager.initView.overload("android.content.Context");
  initView.implementation = function (context: any): void {
    beginStandaloneAddSuppression("sidebar_init_view");
    initView.call(this, context);
    log("sidebar_init_view");
    runPatchWithoutWaiting("sidebar_init_view", PatchMode.FULL);
    schedulePatchAfter("sidebar_init_view_180ms", 180, PatchMode.VERIFY);
  };

  const showOrHideHomeButton = SidebarManager["lambda$showOrHideHomeButton$12$SidebarManager"].overload("boolean");
  showOrHideHomeButton.implementation = function (isShow: boolean): void {
    if (isShow) {
      beginStandaloneAddSuppression("sidebar_show_true");
      log("sidebar_show_true_guard_enter");
      showOrHideHomeButton.call(this, isShow);
      runPatchWithoutWaiting("sidebar_show_true", PatchMode.FULL);
      schedulePatchAfter("sidebar_show_true_180ms", 180, PatchMode.FULL);
      return;
    }
    showOrHideHomeButton.call(this, isShow);
    log("sidebar_show_or_hide_home_false_repatch");
    runPatchWithoutWaiting("sidebar_show_or_hide_home_false_repatch");
    schedulePatchAfter("sidebar_show_false_180ms", 180, PatchMode.VERIFY);
  };

  globals.__lfSystemUiHomeButtonCloudSidebarHookInstalled = true;
  log("hook_installed SidebarManager.initView/lambda$showOrHideHomeButton$12$SidebarManager");
}

function hookWindowAddViewClass(className: string, logPrefix: string): void {
  const WindowManagerClass = Java.use(className);
  const addViewOverloads = WindowManagerClass.addView?.overloads ?? [];
  addViewOverloads.forEach((overload: any) => {
    overload.implementation = function (...args: unknown[]) {
      const view = args[0];
      const params = args[1];
      const rootView = resolveViewRoot(view);
      if (isHookEnabled()
          && currentStandaloneAddSuppression() !== null
          && matchesStandaloneAddCandidate(rootView)) {
        markStandaloneAddBlocked(logPrefix, rootView ?? view);
        runPatchWithoutWaiting(`${logPrefix}_add_blocked`);
        return undefined;
      }
      try {
        let explicitSidebarMatch = false;
        let sidebarLayoutChanged = false;
        if (isHookEnabled() && params !== null && params !== undefined) {
          explicitSidebarMatch = isExplicitSidebarWindowCandidate(view, params);
          sidebarLayoutChanged = explicitSidebarMatch
            && constrainSidebarLayoutParams(view, params, `${logPrefix}_add`);
        }
        const result = overload.call(this, ...args);
        if (explicitSidebarMatch) {
          runPatchWithoutWaiting("window_add");
          if (sidebarLayoutChanged) {
            schedulePatchAfter("window_add_180ms", 180, PatchMode.VERIFY);
          }
        }
        return result;
      } catch (error) {
        if (isHookEnabled() && isStandaloneDuplicateAddError(error, rootView)) {
          log(
            `duplicate_add_swallowed class=${readClassName(rootView ?? view)} ` +
              `res=${readResourceName(view)} error=${readThrowableMessage(error)}`,
          );
          runPatchWithoutWaiting("duplicate_add_swallowed");
          return undefined;
        }
        throw error;
      }
    };
  });
  log(`hook_installed ${className}.addView overloads=${addViewOverloads.length}`);
}

function hookSidebarLayoutUpdates(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonCloudLayoutUpdateHookInstalled === true) {
    return;
  }
  const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
  const updateViewLayout = WindowManagerGlobal.updateViewLayout.overload(
    "android.view.View",
    "android.view.ViewGroup$LayoutParams",
  );
  updateViewLayout.implementation = function (view: any, params: any): void {
    let explicitSidebarMatch = false;
    let sidebarLayoutChanged = false;
    if (isHookEnabled() && internalSidebarLayoutMutationDepth === 0) {
      explicitSidebarMatch = isExplicitSidebarWindowCandidate(view, params);
      sidebarLayoutChanged = explicitSidebarMatch
        && constrainSidebarLayoutParams(view, params, "window_update");
    }
    updateViewLayout.call(this, view, params);
    if (isHookEnabled()
        && internalSidebarLayoutMutationDepth === 0
        && explicitSidebarMatch) {
      runPatchWithoutWaiting("window_update");
      if (sidebarLayoutChanged) {
        schedulePatchAfter("window_update_180ms", 180, PatchMode.VERIFY);
      }
    }
  };
  globals.__lfSystemUiHomeButtonCloudLayoutUpdateHookInstalled = true;
  log("hook_installed WindowManagerGlobal.updateViewLayout");
}

function hookWindowAddView(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonCloudWindowHookInstalled === true) {
    hookSidebarLayoutUpdates();
    return;
  }
  hookWindowAddViewClass("android.view.WindowManagerImpl", "window_impl");
  hookWindowAddViewClass("android.view.WindowManagerGlobal", "window_global");
  hookSidebarLayoutUpdates();
  globals.__lfSystemUiHomeButtonCloudWindowHookInstalled = true;
}

function hookNavigationBarAttach(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals.__lfSystemUiHomeButtonCloudAttachHookInstalled === true) {
    return;
  }
  const NavigationBarView = getPluginClassFactory().use(NAVIGATION_BAR_VIEW_CLASS);
  const attach = NavigationBarView.onAttachedToWindow.overload();
  attach.implementation = function () {
    attach.call(this);
    log("nav_bar_attached");
    schedulePatch("nav_attach");
  };
  globals.__lfSystemUiHomeButtonCloudAttachHookInstalled = true;
  log("hook_installed NavigationBarView.onAttachedToWindow");
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  clearLegacyCloudStatusProps(SystemProperties);
  clearLegacyReworkMarkers(SystemProperties);
  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    registerDayNightReceiver();
    installSidebarManagerHooks();
    hookSidebarBackgroundUpdates();
    rearDoorConfirmationForwarder.install();
    hookWindowAddView();
    hookNavigationBarAttach();
    log("hooks_already_installed");
    runPatchSynchronously("already_installed");
    return;
  }
  log(`java_available android=${Java.androidVersion} pid=${Process.id} arch=${Process.arch}`);
  markHookInstalled(SystemProperties);
  registerDayNightReceiver();
  installSidebarManagerHooks();
  hookSidebarBackgroundUpdates();
  rearDoorConfirmationForwarder.install();
  hookWindowAddView();
  hookNavigationBarAttach();
  runPatchSynchronously("startup");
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

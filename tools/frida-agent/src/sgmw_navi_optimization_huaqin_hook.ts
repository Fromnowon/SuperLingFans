import Java from "frida-java-bridge";
import {
  canonicalSgmwNaviOptimizationConfig,
  formatTrafficPanel,
  resolveTrafficGroups,
  type SgmwNaviOptimizationConfig,
  type TrafficPanelSnapshot,
} from "./sgmw_navi_optimization_config.mjs";

const TAG = "[LINGFANS_SGMW_NAVI_OPTIMIZATION_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const SUPPORTED_MAP_VERSION = "650.2.0.0.409.1752213266727";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_sgmw_navi_optimization_config.json";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SGMW_NAVI_OPTIMIZATION_CONFIG_CHANGED";
const STATE_PROP = "debug.lf.sgmw_navi_opt_state";
const PID_PROP = "debug.lf.sgmw_navi_opt_pid";
const VERSION_PROP = "debug.lf.sgmw_navi_opt_version";
const ENABLED_PROP = "debug.lf.sgmw_navi_opt_enabled";
const CONFIG_HASH_PROP = "debug.lf.sgmw_navi_opt_config_hash";
const ERROR_PROP = "debug.lf.sgmw_navi_opt_error";

let SystemProperties: any = null;
let FileInputStream: any = null;
let ByteArrayOutputStream: any = null;
let JavaString: any = null;
let AndroidLog: any = null;
let TrafficLightCountdownClass: any = null;
let LightInfoClass: any = null;
let LightStateClass: any = null;
let Coord2DDoubleClass: any = null;
let currentActivity: any = null;
let mapForeground = false;
let overlayView: any = null;
let configReceiver: any = null;
let config: SgmwNaviOptimizationConfig = { debugOverlay: false };
let hasLoadedRoute = false;
let naviType = -1;
let page = 0;
let decorDiagnosticsLogged = false;
let activityChooseRunning = false;
let pendingRouteId: any = null;
let lastTrafficPathId = "";
let snapshot: TrafficPanelSnapshot = {
  mode: "idle", time: "--:--:--", groups: [], detail: {},
};

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    if (AndroidLog !== null) AndroidLog.i("LINGFANS_SGMW_NAVI_OPT", message);
  } catch { /* logcat 诊断不影响 Hook 主链路。 */ }
}

function safeString(value: unknown): string {
  try { return value === null || value === undefined ? "" : String(value); } catch { return ""; }
}

function shortValue(value: unknown): string {
  return safeString(value).replace(/[\r\n]+/g, " ").slice(0, 80);
}

function readProperty(name: string): string {
  try { return safeString(SystemProperties.get(name, "")); } catch { return ""; }
}

function writeProperty(name: string, value: unknown): void {
  try { SystemProperties.set(name, shortValue(value)); } catch (error) {
    log(`property_write_failed name=${name} error=${shortValue(error)}`);
  }
}

function markState(state: string, error = ""): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(ERROR_PROP, error);
}

function isEnabled(): boolean {
  return readProperty(ENABLED_PROP) === "1";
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
    input = FileInputStream.$new(CONFIG_PATH);
    output = ByteArrayOutputStream.$new();
    const buffer = Java.array("byte", new Array(1024).fill(0));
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

function dp(activity: any, value: number): number {
  return Math.round(value * Number(activity.getResources().getDisplayMetrics().density.value));
}

function resolveVisibleDecor(): any | null {
  try {
    const global = Java.use("android.view.WindowManagerGlobal").getInstance();
    const names = global.getViewRootNames();
    const rootPackages: string[] = [];
    const logDiagnostics = !decorDiagnosticsLogged;
    if (logDiagnostics) {
      decorDiagnosticsLogged = true;
      log(`decor_roots count=${Number(names.length)}`);
    }
    for (let index = 0; index < Number(names.length); index += 1) {
      const root = global.getRootView(names[index]);
      if (root === null) continue;
      const context = root.getContext();
      rootPackages.push(context === null ? "" : safeString(context.getPackageName()));
      if (logDiagnostics) {
        log(`decor_root index=${index} name=${shortValue(names[index])}`
          + ` class=${shortValue(root.getClass().getName())}`
          + ` package=${context === null ? "" : safeString(context.getPackageName())}`);
      }
      if (context !== null && safeString(context.getPackageName()) === "com.sgmw.navi") {
        return root;
      }
    }
    if (Number(names.length) > 0) {
      writeProperty(ERROR_PROP, `roots=${Number(names.length)} packages=${rootPackages.join(",")}`);
    }
  } catch (error) {
    log(`decor_resolve_failed error=${shortValue(error)}`);
  }
  return null;
}

function chooseCurrentActivity(): void {
  if (activityChooseRunning || currentActivity !== null) return;
  activityChooseRunning = true;
  Java.choose("com.sgmw.navi.activity.MainActivity", {
    onMatch(instance: any) {
      try {
        if (!instance.isFinishing() && !instance.isDestroyed()) {
          currentActivity = Java.retain(instance);
          mapForeground = Boolean(instance.hasWindowFocus());
        }
      } catch { /* 仅忽略已销毁实例。 */ }
    },
    onComplete() {
      activityChooseRunning = false;
      if (currentActivity !== null) updateOverlay();
    },
  });
}

function removeOverlay(): void {
  if (overlayView === null) return;
  try {
    const parent = overlayView.getParent();
    if (parent !== null) Java.cast(parent, Java.use("android.view.ViewGroup")).removeView(overlayView);
  } catch (error) {
    log(`overlay_remove_failed error=${shortValue(error)}`);
  }
  overlayView = null;
}

function updateOverlay(): void {
  Java.scheduleOnMainThread(() => {
    if (currentActivity === null) chooseCurrentActivity();
    let decorRoot = resolveVisibleDecor();
    if (decorRoot === null && currentActivity !== null) {
      try { decorRoot = currentActivity.getWindow().getDecorView(); } catch { decorRoot = null; }
    }
    if (!isEnabled() || !config.debugOverlay || !mapForeground || decorRoot === null) {
      removeOverlay();
      return;
    }
    try {
      const TextView = Java.use("android.widget.TextView");
      const FrameLayout = Java.use("android.widget.FrameLayout");
      const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
      const GradientDrawable = Java.use("android.graphics.drawable.GradientDrawable");
      const Gravity = Java.use("android.view.Gravity");
      const Configuration = Java.use("android.content.res.Configuration");
      const decor = Java.cast(decorRoot, FrameLayout);
      const hostContext = decor.getContext();
      if (overlayView === null || overlayView.getParent() === null) {
        overlayView = Java.retain(TextView.$new(hostContext));
        overlayView.setTextSize(18);
        overlayView.setGravity(Gravity.LEFT.value | Gravity.TOP.value);
        overlayView.setPadding(dp(hostContext, 18), dp(hostContext, 14),
          dp(hostContext, 18), dp(hostContext, 14));
        overlayView.setClickable(false);
        overlayView.setFocusable(false);
        const metrics = hostContext.getResources().getDisplayMetrics();
        const screenWidth = Number(metrics.widthPixels.value);
        const width = Math.min(dp(hostContext, 480), Math.round(screenWidth * 0.275));
        const params = FrameLayoutParams.$new(width, -2);
        params.gravity.value = Gravity.TOP.value | Gravity.RIGHT.value;
        params.topMargin.value = dp(hostContext, screenWidth <= 1280 ? 48 : 72);
        params.rightMargin.value = dp(hostContext, screenWidth <= 1280 ? 16 : 24);
        decor.addView(overlayView, params);
      }
      const nightMask = Number(hostContext.getResources().getConfiguration().uiMode.value)
        & Number(Configuration.UI_MODE_NIGHT_MASK.value);
      const night = nightMask === Number(Configuration.UI_MODE_NIGHT_YES.value);
      const background = GradientDrawable.$new();
      background.setColor((night ? 0xd9000000 : 0xe6ffffff) | 0);
      background.setCornerRadius(dp(hostContext, 6));
      overlayView.setBackground(background);
      overlayView.setTextColor((night ? 0xfff5f5f5 : 0xff202124) | 0);
      const nowSeconds = Math.floor(Date.now() / 1000);
      const renderedSnapshot = {
        ...snapshot,
        groups: resolveTrafficGroups(snapshot.groups, nowSeconds),
      };
      overlayView.setText(JavaString.$new(formatTrafficPanel(renderedSnapshot, page, 4)));
    } catch (error) {
      markState("overlay_error", shortValue(error));
      log(`overlay_update_failed error=${shortValue(error)}`);
      removeOverlay();
    }
  });
}

function applyConfig(): boolean {
  const canonical = canonicalSgmwNaviOptimizationConfig(readConfigText());
  if (canonical === null) {
    markState("config_invalid", "invalid_config");
    removeOverlay();
    return false;
  }
  config = JSON.parse(canonical);
  writeProperty(CONFIG_HASH_PROP, configHash(canonical));
  if (!config.debugOverlay) removeOverlay(); else updateOverlay();
  return true;
}

function clock(): string {
  const date = new Date();
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((value) => String(value).padStart(2, "0")).join(":");
}

function listSize(list: any): number {
  try { return list === null ? 0 : Number(list.size()); } catch { return 0; }
}

function fieldValue(object: any, field: string, fallback: unknown): any {
  try {
    if (object === null || object === undefined) return fallback;
    const wrappedField = object[field];
    if (wrappedField === null || wrappedField === undefined) return fallback;
    return wrappedField.value === undefined ? wrappedField : wrappedField.value;
  } catch { return fallback; }
}

function updateCountdownSnapshot(list: any): void {
  const groups: TrafficPanelSnapshot["groups"] = [];
  const count = listSize(list);
  const detail: TrafficPanelSnapshot["detail"] = {};
  for (let index = 0; index < count; index += 1) {
    try {
      const item = Java.cast(list.get(index), TrafficLightCountdownClass);
      const rawInfo = fieldValue(item, "lightInfo", null);
      const info = rawInfo === null ? null : Java.cast(rawInfo, LightInfoClass);
      const rawStates = info === null ? null : fieldValue(info, "lightStates", null);
      const direction = Number(fieldValue(info, "dir", -1));
      const waitCount = Number(fieldValue(info, "waitNum", 0));
      const states: TrafficPanelSnapshot["groups"][number]["states"] = [];
      for (let stateIndex = 0; stateIndex < listSize(rawStates); stateIndex += 1) {
        const state = Java.cast(rawStates.get(stateIndex), LightStateClass);
        const lightType = Number(fieldValue(state, "type", 0));
        const startTime = Number(fieldValue(state, "stime", 0));
        const endTime = Number(fieldValue(state, "etime", 0));
        states.push({ lightType, startTime, endTime });
        log(`countdown_state item=${index} index=${stateIndex} type=${lightType}`
          + ` stime=${startTime} etime=${endTime}`);
      }
      groups.push({ direction, waitCount, states });
      if (index === 0) {
        detail.pathId = safeString(fieldValue(item, "pathID", "-"));
        detail.linkId = safeString(fieldValue(item, "linkID", "-"));
        const rawPosition = fieldValue(item, "position", null);
        const position = rawPosition === null ? null : Java.cast(rawPosition, Coord2DDoubleClass);
        detail.longitude = position === null ? "-" : fieldValue(position, "lon", "-");
        detail.latitude = position === null ? "-" : fieldValue(position, "lat", "-");
      }
      log(`countdown_item index=${index} dir=${direction}`
        + ` states=${states.length} wait=${waitCount}`
        + ` path=${safeString(fieldValue(item, "pathID", "-"))}`
        + ` link=${safeString(fieldValue(item, "linkID", "-"))}`);
    } catch (error) {
      log(`countdown_decode_failed index=${index} error=${shortValue(error)}`);
    }
  }
  const nextPathId = detail.pathId === undefined ? "" : safeString(detail.pathId);
  if (pendingRouteId !== null && naviType < 0 && nextPathId !== ""
      && nextPathId !== lastTrafficPathId) {
    activateRetainedController(Java.use("com.sgmw.bussiness.navi.NaviController").getInstance(),
      pendingRouteId, 0);
    log(`retained_route_callback_activated id=${safeString(pendingRouteId)} path=${nextPathId}`);
    pendingRouteId = null;
  }
  if (nextPathId !== "") lastTrafficPathId = nextPathId;
  snapshot = { mode: naviType === 2 ? "cruise" : naviType >= 0 ? "navi" : "idle",
    time: clock(), groups, detail };
  page = 0;
  log(`countdown_update count=${groups.length} mode=${snapshot.mode}`);
  updateOverlay();
}

function setPrivatePrimitive(target: any, name: string, kind: "int" | "long" | "boolean", value: any): void {
  const field = target.getClass().getDeclaredField(name);
  field.setAccessible(true);
  if (kind === "int") field.setInt(target, Number(value));
  else if (kind === "long") field.setLong(target, value);
  else field.setBoolean(target, Boolean(value));
}

function activateRetainedController(controller: any, id: any, type: number): void {
  setPrivatePrimitive(controller, "mGuideType", "int", type);
  setPrivatePrimitive(controller, "mNaviId", "long", id);
  setPrivatePrimitive(controller, "isStartNavi", "boolean", true);
  controller.setNaving(true);
  naviType = type;
  snapshot.mode = type === 2 ? "cruise" : "navi";
}

function installRouteRetention(): void {
  const GuideImpl = Java.use("com.autonavi.gbl.guide.impl.IGuideServiceImpl");
  const start = GuideImpl.startNavi.overload("long", "int");
  start.implementation = function (id: any, type: number) {
    const result = start.call(this, id, type);
    if (result) {
      hasLoadedRoute = true;
      naviType = Number(type);
      snapshot.mode = naviType === 2 ? "cruise" : "navi";
      log(`route_loaded id=${safeString(id)} type=${type}`);
    }
    return result;
  };
  const stop = GuideImpl.stopNavi.overload("long", "boolean");
  stop.implementation = function (id: any, stopContinueGuide: boolean) {
    if (isEnabled() && hasLoadedRoute) {
      naviType = -1;
      snapshot.mode = "idle";
      log(`stop_retained id=${safeString(id)} continue=${stopContinueGuide}`);
      updateOverlay();
      return true;
    }
    return stop.call(this, id, stopContinueGuide);
  };
  const NaviController = Java.use("com.sgmw.bussiness.navi.NaviController");
  const controllerStart = NaviController.startNavi.overload("long", "int");
  controllerStart.implementation = function (id: any, type: number) {
    const requestedType = Number(type);
    if (isEnabled() && hasLoadedRoute && naviType < 0
        && (requestedType === 0 || requestedType === 1 || requestedType === 2)) {
      activateRetainedController(this, id, requestedType);
      pendingRouteId = null;
      log(`retained_route_reactivated id=${safeString(id)} type=${requestedType}`);
      updateOverlay();
      return true;
    }
    return controllerStart.call(this, id, type);
  };
  const setNaviPath = NaviController.setNaviPath
    .overload("com.autonavi.gbl.guide.model.NaviPath");
  setNaviPath.implementation = function (path: any) {
    setNaviPath.call(this, path);
    if (isEnabled() && hasLoadedRoute && naviType < 0) {
      pendingRouteId = path.getMainIdx();
      log(`retained_route_path_pending id=${safeString(pendingRouteId)}`);
    }
  };
  log("route_retention_hooks_installed");
}

function installTrafficObservers(): void {
  const Observer = Java.use("com.autonavi.gbl.guide.observer.impl.GuideObserverJNI");
  const countdown = Observer.SwigDirector_INaviObserverImpl_onUpdateTrafficLightCountdown
    .overload("com.autonavi.gbl.guide.observer.impl.INaviObserverImpl", "java.util.ArrayList");
  countdown.implementation = function (observer: any, list: any) {
    countdown.call(this, observer, list);
    updateCountdownSnapshot(list);
  };
  const signals = Observer.SwigDirector_INaviObserverImpl_onUpdateTrafficSignalInfo
    .overload("com.autonavi.gbl.guide.observer.impl.INaviObserverImpl", "java.util.ArrayList");
  signals.implementation = function (observer: any, list: any) {
    signals.call(this, observer, list);
    log(`signal_update count=${listSize(list)}`);
  };
  log("traffic_observer_hooks_installed");
}

function installActivityHooks(): void {
  const Instrumentation = Java.use("android.app.Instrumentation");
  const resume = Instrumentation.callActivityOnResume.overload("android.app.Activity");
  resume.implementation = function (activity: any) {
    resume.call(this, activity);
    if (safeString(activity.getPackageName()) === "com.sgmw.navi") {
      currentActivity = Java.retain(activity);
      mapForeground = true;
      updateOverlay();
    }
  };
  const pause = Instrumentation.callActivityOnPause.overload("android.app.Activity");
  pause.implementation = function (activity: any) {
    if (currentActivity !== null && currentActivity.$h.equals(activity.$h)) {
      mapForeground = false;
      removeOverlay();
      currentActivity = null;
    }
    pause.call(this, activity);
  };
  Java.choose("com.sgmw.navi.activity.MainActivity", {
    onMatch(instance: any) {
      try {
        if (!instance.isFinishing() && !instance.isDestroyed()) {
          currentActivity = Java.retain(instance);
          mapForeground = Boolean(instance.hasWindowFocus());
        }
      } catch { /* 仅忽略已销毁实例。 */ }
    },
    onComplete() { updateOverlay(); },
  });
  log("activity_hooks_installed");
}

function registerConfigReceiver(): void {
  const application = Java.use("android.app.ActivityThread").currentApplication();
  if (application === null) throw new Error("application_unavailable");
  const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
  const Receiver = Java.registerClass({
    name: `com.zzh.superlingfans.frida.SgmwNaviOptimizationReceiver${Process.id}`,
    superClass: BroadcastReceiver,
    methods: {
      onReceive: {
        returnType: "void",
        argumentTypes: ["android.content.Context", "android.content.Intent"],
        implementation(_context: any, intent: any): void {
          if (safeString(intent.getAction()) === CONFIG_CHANGED_ACTION) applyConfig();
        },
      },
    },
  });
  configReceiver = Receiver.$new();
  const filter = Java.use("android.content.IntentFilter").$new(CONFIG_CHANGED_ACTION);
  application.registerReceiver.overload(
    "android.content.BroadcastReceiver", "android.content.IntentFilter", "int",
  ).call(application, configReceiver, filter, 2);
}

function startTimers(): void {
  setInterval(() => Java.perform(() => {
    if (!isEnabled()) {
      removeOverlay();
      return;
    }
    applyConfig();
    const activeGroupCount = resolveTrafficGroups(
      snapshot.groups, Math.floor(Date.now() / 1000),
    ).length;
    if (activeGroupCount > 4) page = (page + 1) % Math.ceil(activeGroupCount / 4);
    else page = 0;
    updateOverlay();
  }), 3000);
}

function main(): void {
  if (!Java.available) {
    log(`java_bridge_loaded_but_vm_unavailable version=${HOOK_VERSION}`);
    return;
  }
  Java.perform(() => {
    try {
      SystemProperties = Java.use("android.os.SystemProperties");
      FileInputStream = Java.use("java.io.FileInputStream");
      ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
      JavaString = Java.use("java.lang.String");
      AndroidLog = Java.use("android.util.Log");
      TrafficLightCountdownClass = Java.use("com.autonavi.gbl.guide.model.TrafficLightCountdown");
      LightInfoClass = Java.use("com.autonavi.gbl.guide.model.LightInfo");
      LightStateClass = Java.use("com.autonavi.gbl.guide.model.LightState");
      Coord2DDoubleClass = Java.use("com.autonavi.gbl.common.model.Coord2DDouble");
      const application = Java.use("android.app.ActivityThread").currentApplication();
      if (application === null || safeString(application.getPackageName()) !== "com.sgmw.navi") {
        throw new Error("package_mismatch");
      }
      const packageInfo = application.getPackageManager()
        .getPackageInfo("com.sgmw.navi", 0);
      if (safeString(packageInfo.versionName.value) !== SUPPORTED_MAP_VERSION) {
        throw new Error(`target_map_version_mismatch:${safeString(packageInfo.versionName.value)}`);
      }
      log(`java_available android=${Java.androidVersion} version=${HOOK_VERSION} pid=${Process.id}`);
      if (!applyConfig()) throw new Error("invalid_config");
      installRouteRetention();
      installTrafficObservers();
      installActivityHooks();
      registerConfigReceiver();
      startTimers();
      markState("installed");
      log(`hooks_installed version=${HOOK_VERSION} profile=HUAQIN`);
    } catch (error) {
      markState("install_failed", shortValue(error));
      log(`install_failed error=${shortValue(error)}`);
    }
  });
}

setImmediate(main);

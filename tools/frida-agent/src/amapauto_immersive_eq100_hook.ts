import Java from "frida-java-bridge";

const TAG = "[LINGFANS_AMAPAUTO_IMMERSIVE_EQ100]";
const LOG_TAG = "LINGFANS_AMAP_IMMERSIVE";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const TARGET_ACTIVITY = "com.autonavi.amapauto.MainMapActivity";
const LEFT_INSET = 88;
const TOP_INSET = 96;
const RIGHT_INSET = 0;
const BOTTOM_INSET = 102;
const DISPLAY_WIDTH = 1920;
const DISPLAY_HEIGHT = 1080;
const CONTENT_HEIGHT = DISPLAY_HEIGHT - BOTTOM_INSET;
const UI_LEFT_INSET = LEFT_INSET + 16;
const SAFE_WIDTH = DISPLAY_WIDTH - UI_LEFT_INSET - RIGHT_INSET;
const SAFE_HEIGHT = DISPLAY_HEIGHT - TOP_INSET - BOTTOM_INSET;
const TOP_GRADIENT_HEIGHT = TOP_INSET * 3 / 2;
const TOP_GRADIENT_TAG = "lingfans_amapauto_eq100_top_gradient";
const DAY_GRADIENT_COLORS = [0xfff6f8fa | 0, 0x7ff6f8fa, 0x00f6f8fa];
const NIGHT_GRADIENT_COLORS = [0xff12161d | 0, 0x7f12161d, 0x0012161d];

const PROP_STATE = "debug.lf.amapauto_immersive_eq100_state";
const PROP_PID = "debug.lf.amapauto_immersive_eq100_pid";
const PROP_VERSION = "debug.lf.amapauto_immersive_eq100_version";
const PROP_PROFILE = "debug.lf.amapauto_immersive_eq100_profile";
const PROP_GEOMETRY = "debug.lf.amapauto_immersive_eq100_geometry";

const HSL_MODULE = "libhsl.so";
const GET_LAYER_ENGINE_ID_SYMBOL =
  "_ZN3hsl14GuideLayerImpl16GetLayerEngineIdEv";
const SET_CROSS_RECT_SYMBOL =
  "_ZN3hsl14GuideLayerImpl12SetCrossRectERKN4dice4RectIiEE";
const UPDATE_CROSS_RECT_SYMBOL =
  "_ZN3hsl14GuideLayerImpl15UpdateCrossRectERKN4dice4RectIiEE";

const SYSTEM_UI_LOW_PROFILE = 0x00000001;
const SYSTEM_UI_HIDE_NAVIGATION = 0x00000002;
const SYSTEM_UI_FULLSCREEN = 0x00000004;
const SYSTEM_UI_LAYOUT_STABLE = 0x00000100;
const SYSTEM_UI_LAYOUT_HIDE_NAVIGATION = 0x00000200;
const SYSTEM_UI_LAYOUT_FULLSCREEN = 0x00000400;
const SYSTEM_UI_IMMERSIVE = 0x00000800;
const SYSTEM_UI_IMMERSIVE_STICKY = 0x00001000;
const SYSTEM_UI_LIGHT_STATUS_BAR = 0x00002000;
const BLOCKED_SYSTEM_UI = SYSTEM_UI_LOW_PROFILE
  | SYSTEM_UI_HIDE_NAVIGATION
  | SYSTEM_UI_FULLSCREEN
  | SYSTEM_UI_IMMERSIVE
  | SYSTEM_UI_IMMERSIVE_STICKY;
const REQUIRED_LAYOUT_SYSTEM_UI = SYSTEM_UI_LAYOUT_STABLE
  | SYSTEM_UI_LAYOUT_HIDE_NAVIGATION
  | SYSTEM_UI_LAYOUT_FULLSCREEN;

const FLAG_FULLSCREEN = 0x00000400;
const FLAG_LAYOUT_NO_LIMITS = 0x00000200;
const FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS = -2147483648;
const UI_MODE_NIGHT_MASK = 0x30;
const UI_MODE_NIGHT_YES = 0x20;

const logWrite = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),
  "int", ["int", "pointer", "pointer"]);
const propertySet = new NativeFunction(
  Module.getGlobalExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    logWrite(4, Memory.allocUtf8String(LOG_TAG), Memory.allocUtf8String(message));
  } catch {
    // Direct-injection stdout remains authoritative.
  }
}

function setProp(key: string, value: string): void {
  const result = Number(propertySet(
    Memory.allocUtf8String(key), Memory.allocUtf8String(value)));
  if (result !== 0) log(`setprop_failed key=${key} result=${result}`);
}

function installCrossRectHook(module: Module, symbolName: string, label: string,
                              getLayerEngineId: NativeFunction<any, any>): void {
  Interceptor.attach(module.getExportByName(symbolName), {
    onEnter(args): void {
      try {
        const engineId = Number(getLayerEngineId(args[0]));
        const rect = args[1];
        if (rect.isNull()) return;
        const left = rect.readS32();
        const right = rect.add(4).readS32();
        const top = rect.add(8).readS32();
        const bottom = rect.add(12).readS32();
        const valid = engineId === 1
          && left >= 0 && left < LEFT_INSET
          && right > 300 && right < 700
          && top >= 0 && top < 300
          && bottom > 300 && bottom < 800
          && right - left >= 300 && right - left <= 500
          && bottom - top >= 250 && bottom - top <= 500;
        if (!valid) return;
        rect.writeS32(left + LEFT_INSET);
        rect.add(4).writeS32(right + LEFT_INSET);
        rect.add(8).writeS32(top + TOP_INSET);
        rect.add(12).writeS32(bottom + TOP_INSET);
        log(`cross_${label}_shifted engine=${engineId}`
          + ` before=${left},${right},${top},${bottom}`
          + ` after=${left + LEFT_INSET},${right + LEFT_INSET},`
          + `${top + TOP_INSET},${bottom + TOP_INSET}`);
      } catch (error) {
        log(`cross_hook_failed method=${label} error=${error}`);
      }
    },
  });
}

function installCrossRectHooks(): void {
  const module = Process.getModuleByName(HSL_MODULE);
  const getLayerEngineId = new NativeFunction(
    module.getExportByName(GET_LAYER_ENGINE_ID_SYMBOL), "int32", ["pointer"]);
  installCrossRectHook(module, SET_CROSS_RECT_SYMBOL, "set", getLayerEngineId);
  installCrossRectHook(module, UPDATE_CROSS_RECT_SYMBOL, "update", getLayerEngineId);
  log(`cross_hooks_installed inset=${LEFT_INSET},${TOP_INSET}`);
}

function resourceEntryName(view: any): string {
  const id = Number(view.getId());
  if (id <= 0) return "";
  try {
    return String(view.getResources().getResourceEntryName(id));
  } catch {
    return "";
  }
}

function findSurfaces(root: any): {mapSurface: any; uiSurface: any} | null {
  const ViewGroup = Java.use("android.view.ViewGroup");
  let mapSurface: any = null;
  let uiSurface: any = null;

  function visit(view: any): void {
    const name = resourceEntryName(view);
    if (name === "map_surface") mapSurface = view;
    else if (name === "ui_surface") uiSurface = view;
    if (mapSurface !== null && uiSurface !== null) return;
    if (!ViewGroup.class.isInstance(view)) return;
    const group = Java.cast(view, ViewGroup);
    const count = Number(group.getChildCount());
    for (let index = 0; index < count; index += 1) {
      visit(group.getChildAt(index));
      if (mapSurface !== null && uiSurface !== null) return;
    }
  }

  visit(root);
  return mapSurface !== null && uiSurface !== null ? {mapSurface, uiSurface} : null;
}

let retainedActivity: any = null;

function findMainActivity(): any | null {
  if (retainedActivity !== null) {
    try {
      if (!retainedActivity.isFinishing()) return retainedActivity;
    } catch {
      retainedActivity = null;
    }
  }
  let selected: any = null;
  Java.choose(TARGET_ACTIVITY, {
    onMatch(instance: any): void {
      if (selected === null && !instance.isFinishing()) {
        selected = Java.retain(instance);
      }
    },
    onComplete(): void {
      // Java.choose completes synchronously in the bundled bridge.
    },
  });
  retainedActivity = selected;
  return retainedActivity;
}

function ensureFrame(view: any, width: number, height: number,
                     left: number, top: number): boolean {
  const MarginLayoutParams = Java.use("android.view.ViewGroup$MarginLayoutParams");
  const params = view.getLayoutParams();
  let changed = Number(params.width.value) !== width
    || Number(params.height.value) !== height;
  if (MarginLayoutParams.class.isInstance(params)) {
    const margins = Java.cast(params, MarginLayoutParams);
    changed = changed || Number(margins.leftMargin.value) !== left
      || Number(margins.topMargin.value) !== top
      || Number(margins.rightMargin.value) !== 0
      || Number(margins.bottomMargin.value) !== 0;
    if (!changed) return false;
    margins.leftMargin.value = left;
    margins.topMargin.value = top;
    margins.rightMargin.value = 0;
    margins.bottomMargin.value = 0;
  }
  if (!changed) return false;
  params.width.value = width;
  params.height.value = height;
  view.setLayoutParams(params);
  return true;
}

let retainedGradient: any = null;
let retainedGradientPopup: any = null;
let gradientRootHash = 0;
let gradientMode: "day" | "night" | null = null;

function updateTopGradient(mode: "day" | "night"): boolean {
  if (retainedGradient === null || gradientMode === mode) return false;
  const GradientDrawable = Java.use("android.graphics.drawable.GradientDrawable");
  const Orientation = Java.use("android.graphics.drawable.GradientDrawable$Orientation");
  const drawable = GradientDrawable.$new();
  drawable.setOrientation(Orientation.TOP_BOTTOM.value);
  drawable.setColors(Java.array("int",
    mode === "night" ? NIGHT_GRADIENT_COLORS : DAY_GRADIENT_COLORS));
  retainedGradient.setBackground(drawable);
  gradientMode = mode;
  log(`top_gradient_ready mode=${mode} height=${TOP_GRADIENT_HEIGHT}`);
  return true;
}

function ensureTopGradient(uiSurface: any, mode: "day" | "night",
                           rootHash: number): boolean {
  if (retainedGradient !== null && gradientRootHash === rootHash) {
    return updateTopGradient(mode);
  }
  if (retainedGradientPopup !== null) {
    try {
      retainedGradientPopup.dismiss();
    } catch {
      // The previous Activity window may already be detached.
    }
  }
  const View = Java.use("android.view.View");
  const PopupWindow = Java.use("android.widget.PopupWindow");
  const Gravity = Java.use("android.view.Gravity");
  const overlay = View.$new(uiSurface.getContext());
  overlay.setTag(TOP_GRADIENT_TAG);
  overlay.setClickable(false);
  overlay.setFocusable(false);
  overlay.setImportantForAccessibility(2);
  const popup = PopupWindow.$new(
    overlay, DISPLAY_WIDTH, TOP_GRADIENT_HEIGHT, false);
  popup.setTouchable(false);
  popup.setFocusable(false);
  popup.setOutsideTouchable(false);
  popup.setClippingEnabled(false);
  popup.showAtLocation(uiSurface.getRootView(),
    Number(Gravity.TOP.value) | Number(Gravity.LEFT.value), 0, 0);
  retainedGradient = Java.retain(overlay);
  retainedGradientPopup = Java.retain(popup);
  gradientRootHash = rootHash;
  gradientMode = null;
  return updateTopGradient(mode);
}

type ApplyResult = "applied" | "waiting";
let lastMode: "day" | "night" | null = null;
let lastRootHash = 0;
let installedLogged = false;

function applyLayout(): ApplyResult {
  const activity = findMainActivity();
  if (activity === null) {
    log("hook_waiting_target reason=main_activity_missing");
    return "waiting";
  }

  const window = activity.getWindow();
  const decor = window.getDecorView();
  const configuration = decor.getResources().getConfiguration();
  const uiMode = Number(configuration.uiMode.value ?? configuration.uiMode);
  const night = (uiMode & UI_MODE_NIGHT_MASK)
    === UI_MODE_NIGHT_YES;
  const mode: "day" | "night" = night ? "night" : "day";
  const beforeSystemUi = Number(decor.getSystemUiVisibility());
  let afterSystemUi = (beforeSystemUi & ~BLOCKED_SYSTEM_UI)
    | REQUIRED_LAYOUT_SYSTEM_UI;
  afterSystemUi = night
    ? afterSystemUi & ~SYSTEM_UI_LIGHT_STATUS_BAR
    : afterSystemUi | SYSTEM_UI_LIGHT_STATUS_BAR;

  window.clearFlags(FLAG_FULLSCREEN);
  window.addFlags(FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS | FLAG_LAYOUT_NO_LIMITS);
  window.setStatusBarColor(0);
  window.setNavigationBarColor(0);
  if (beforeSystemUi !== afterSystemUi) decor.setSystemUiVisibility(afterSystemUi);

  const width = Number(decor.getWidth());
  const height = Number(decor.getHeight());
  // 车机把系统底栏(102px)排除在窗口之外，decor/窗口高度固定为 978，
  // setLayoutParams 也无法突破（WindowManager 强制裁剪）。
  // 因此按窗口真实高度渲染：地图与 UI 层都贴合 978，内容不空缺、不被遮挡。
  const contentHeight = height > 0 ? height : CONTENT_HEIGHT;
  if (width !== DISPLAY_WIDTH || height !== DISPLAY_HEIGHT) {
    log(`window_geometry actual=${width}x${height} using=${width}x${contentHeight}`
      + ` system_ui=0x${afterSystemUi.toString(16)}`);
  }

  const System = Java.use("java.lang.System");
  const rootHash = Number(System.identityHashCode(decor));
  const stateChanged = lastMode !== mode || lastRootHash !== rootHash;
  const geometryRequired = !installedLogged || lastRootHash !== rootHash;
  let mapChanged = false;
  let uiChanged = false;
  let gradientChanged = false;
  if (geometryRequired) {
    const surfaces = findSurfaces(decor);
    if (surfaces === null) {
      log("apply_waiting reason=surface_missing");
      return "waiting";
    }
    const SurfaceView = Java.use("android.view.SurfaceView");
    if (SurfaceView.class.isInstance(surfaces.uiSurface)) {
      const uiSurface = Java.cast(surfaces.uiSurface, SurfaceView);
      uiSurface.getHolder().setFormat(-3);
      uiSurface.setZOrderOnTop(true);
    }
    mapChanged = ensureFrame(
      surfaces.mapSurface, DISPLAY_WIDTH, contentHeight, 0, 0);
    // 诊断：确认 mapSurface 实际尺寸/位置，用于定位空缺。
    try {
      const mv = surfaces.mapSurface;
      log(`map_surface_state target=${DISPLAY_WIDTH}x${contentHeight}`
        + ` actual=${Number(mv.getWidth())}x${Number(mv.getHeight())}`
        + ` l=${Number(mv.getLeft())} t=${Number(mv.getTop())}`
        + ` r=${Number(mv.getRight())} b=${Number(mv.getBottom())}`
        + ` changed=${mapChanged}`);
    } catch (error) {
      log(`map_surface_state_failed error=${error}`);
    }
    // UI 层高度同样按窗口真实高度计算：扣掉顶部状态栏后贴合窗口底部，
    // 既不会被底栏遮挡，也不会在底部留空。
    const uiHeight = contentHeight - TOP_INSET;
    uiChanged = ensureFrame(
      surfaces.uiSurface, SAFE_WIDTH, uiHeight,
      UI_LEFT_INSET, TOP_INSET);
    gradientChanged = ensureTopGradient(surfaces.uiSurface, mode, rootHash);
  } else {
    gradientChanged = updateTopGradient(mode);
  }

  if (!installedLogged || stateChanged || mapChanged || uiChanged || gradientChanged) {
    setProp(PROP_STATE, "installed");
    setProp(PROP_PID, String(Process.id));
    setProp(PROP_VERSION, HOOK_VERSION);
    setProp(PROP_PROFILE, "EQ100");
    setProp(PROP_GEOMETRY,
      `${DISPLAY_WIDTH}x${DISPLAY_HEIGHT}:${LEFT_INSET},${TOP_INSET},`
      + `${RIGHT_INSET},${BOTTOM_INSET}`);
  }

  if (stateChanged) {
    const trigger = lastRootHash !== 0 && lastRootHash !== rootHash
      ? "activity_recreated" : lastMode !== null ? "ui_mode_changed" : "initial";
    log(`system_bars mode=${mode} status_icons=${night ? "light" : "dark"}`
      + ` system_ui_before=0x${beforeSystemUi.toString(16)}`
      + ` system_ui_after=0x${afterSystemUi.toString(16)}`
      + ` trigger=${trigger}`);
  }
  lastMode = mode;
  lastRootHash = rootHash;
  if (!installedLogged || stateChanged || mapChanged || uiChanged || gradientChanged) {
    log(`immersive_applied geometry=${DISPLAY_WIDTH}x${DISPLAY_HEIGHT}:`
      + `${LEFT_INSET},${TOP_INSET},${RIGHT_INSET},${BOTTOM_INSET}`
      + ` map_changed=${mapChanged} ui_changed=${uiChanged}`);
  }
  if (!installedLogged) {
    installedLogged = true;
    log(`hooks_installed version=${HOOK_VERSION} profile=EQ100`);
  }
  return "applied";
}

log(`native_loaded pid=${Process.id} arch=${Process.arch}`);
try {
  installCrossRectHooks();
} catch (error) {
  log(`cross_hook_failed method=install error=${error}`);
}

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  log(`java_available android=${Java.androidVersion}`);
  try {
    Java.perform(() => {
      const Handler = Java.use("android.os.Handler");
      const Looper = Java.use("android.os.Looper");
      const Runnable = Java.registerClass({
        name: "com.lingfans.amapauto.F510cImmersiveRunnable",
        implements: [Java.use("java.lang.Runnable")],
        methods: {
          run(): void {
            try {
              applyLayout();
            } catch (error) {
              log(`apply_failed error=${error} stack=${(error as any)?.stack ?? ""}`);
            }
          },
        },
      });
      const handler = Handler.$new(Looper.getMainLooper());
      const runnable = Runnable.$new();
      handler.post(runnable);
      setInterval(() => handler.post(runnable), 1000);
      log("main_looper_callback_enter");
    });
  } catch (error) {
    log(`apply_failed reason=main_handler_setup error=${error}`);
  }
}

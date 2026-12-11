import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SGMW_NAVI_FULLSCREEN_EQ100]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "EQ100";
const PROP_STATE = "debug.lf.sgmw_navi_fullscreen_eq100_state";
const PROP_PID = "debug.lf.sgmw_navi_fullscreen_eq100_pid";
const PROP_VERSION = "debug.lf.sgmw_navi_fullscreen_eq100_version";
const PROP_PATCHED = "debug.lf.sgmw_navi_fullscreen_eq100_patched";
const PROP_PROFILE = "debug.lf.sgmw_navi_fullscreen_eq100_profile";
// EQ100 底部原车底栏高度（1080 - mStable高度978），用于扣除地图绘制区，消除底部白边。
const BOTTOM_BAR_FALLBACK_PX = 102;

const HIDE_IDS = [
  // EQ100 psmap 实际遮挡地图的顶栏与左侧条（原 siv_dock_bar/siv_map_up_bg 等
  // 在该车型已改名，dump 实际界面后校准）。
  "main_title_bar",
  "main_title_bar_main",
  "multi_screen_left_view",
];

const SHIFT_IDS: Record<string, [number, number]> = {
  cl_go: [-84, -64],
  linear_near_search: [-84, -64],
  search_box: [-77, -64],
  search_box_baojun: [-77, -64],
  poi_simple_card_view: [-77, -64],
  btCharge: [-77, -64],
  btFind: [-77, -64],
  restrictInfoView: [-77, -64],
  clFind: [-77, -64],
  favlayout: [-77, -64],
  custom_layout: [-87, 0],
  guide_layout: [-87, 0],
};

let patchedCount = 0;
let scanning = false;
let psmap24Cache: boolean | null = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    const Log = Java.use("android.util.Log");
    Log.i("LINGFANS_SGMW_NAVI_FULLSCREEN_EQ100", message);
  } catch {
    // Java 不可用或 Log 类未加载时忽略，仍保留 console.log。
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

function readClassName(value: any): string {
  try {
    return safeString(value.getClass().getName());
  } catch {
    return "";
  }
}

function readResourceName(view: any): string {
  try {
    const id = Number(view.getId());
    if (id <= 0) {
      return "";
    }
    return safeString(view.getResources().getResourceName(id));
  } catch {
    return "";
  }
}

function shortResourceName(view: any): string {
  const name = readResourceName(view);
  const slash = name.lastIndexOf("/");
  if (slash >= 0 && slash + 1 < name.length) {
    return name.substring(slash + 1);
  }
  const colon = name.lastIndexOf(":");
  if (colon >= 0 && colon + 1 < name.length) {
    return name.substring(colon + 1);
  }
  return name;
}

function isKnownTargetName(id: string): boolean {
  return HIDE_IDS.indexOf(id) >= 0 || SHIFT_IDS[id] !== undefined;
}

function isPsmap24(): boolean {
  if (psmap24Cache !== null) {
    return psmap24Cache;
  }
  try {
    const app = Java.use("android.app.ActivityThread").currentApplication();
    psmap24Cache = app !== null && app.getPackageName() === "com.desaysv.psmap";
    return psmap24Cache;
  } catch {
    psmap24Cache = false;
    return false;
  }
}

function resolveShift(id: string): [number, number] | undefined {
  const shift = SHIFT_IDS[id];
  if (shift === undefined) {
    return undefined;
  }
  let x = shift[0];
  let y = shift[1];
  if (isPsmap24()) {
    if (
      id === "cl_go" ||
      id === "linear_near_search" ||
      id === "search_box" ||
      id === "search_box_baojun" ||
      id === "poi_simple_card_view" ||
      id === "btCharge" ||
      id === "btFind" ||
      id === "restrictInfoView" ||
      id === "clFind" ||
      id === "favlayout" ||
      id === "custom_layout" ||
      id === "guide_layout"
    ) {
      x = 0;
      y = 0;
    }
  }
  return [x, y];
}

function setProp(key: string, value: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(key, value);
  } catch (error) {
    log(`setprop_failed key=${key} value=${value} error=${error}`);
  }
}

function markInstalled(): void {
  setProp(PROP_STATE, "installed");
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, HOOK_VERSION);
  setProp(PROP_PATCHED, String(patchedCount));
  setProp(PROP_PROFILE, HOOK_PROFILE);
}

function hideTarget(view: any, reason: string): boolean {
  try {
    const id = shortResourceName(view);
    if (HIDE_IDS.indexOf(id) < 0) {
      return false;
    }
    log(`target_seen reason=${reason} id=${id} res=${readResourceName(view)} vis=${Number(view.getVisibility())}`);
    const currentAlpha = Number(view.getAlpha());
    const currentVisibility = Number(view.getVisibility());
    if (currentAlpha !== 0) {
      view.setAlpha(0);
      patchedCount += 1;
      log(`hide_alpha reason=${reason} id=${id} class=${readClassName(view)}`);
    }
    if (currentVisibility !== 8) {
      view.setVisibility(8);
      patchedCount += 1;
      log(`hide_view reason=${reason} id=${id} class=${readClassName(view)}`);
    }
    return true;
  } catch (error) {
    log(`hide_view_failed reason=${reason} error=${error}`);
    return false;
  }
}

function shiftTarget(view: any, reason: string): boolean {
  try {
    const id = shortResourceName(view);
    const shift = resolveShift(id);
    if (shift === undefined) {
      return false;
    }
    const currentX = Number(view.getTranslationX());
    const currentY = Number(view.getTranslationY());
    if (currentX !== shift[0] || currentY !== shift[1]) {
      view.setTranslationX(shift[0]);
      view.setTranslationY(shift[1]);
      patchedCount += 1;
      log(`shift_view reason=${reason} id=${id} tx=${shift[0]} ty=${shift[1]} class=${readClassName(view)}`);
    }
    return true;
  } catch (error) {
    log(`shift_view_failed reason=${reason} error=${error}`);
    return false;
  }
}

function patchView(view: any, reason: string): void {
  const id = shortResourceName(view);
  if (isKnownTargetName(id)) {
    log(`patch_candidate reason=${reason} id=${id} res=${readResourceName(view)} class=${readClassName(view)}`);
  }
  hideTarget(view, reason);
  shiftTarget(view, reason);
}

function resolveVisibleMapMetrics(): { width: number; height: number } | null {
  // 直接用 Display.getSize()：不依赖 currentApplication，在地图进程里更可靠。
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const app = ActivityThread.currentApplication();
    if (app === null) {
      log("resolve_metrics_skip reason=no_application");
      return null;
    }
    const windowService = app.getSystemService("window");
    if (windowService === null) {
      log("resolve_metrics_skip reason=no_window_service");
      return null;
    }
    const DisplayMetrics = Java.use("android.util.DisplayMetrics");
    const metrics = DisplayMetrics.$new();
    const display = windowService.getDefaultDisplay();
    display.getMetrics(metrics);
    const width = Number(metrics.widthPixels.value);
    const rawHeight = Number(metrics.heightPixels.value);
    if (width <= 0 || rawHeight <= 0) {
      log(`resolve_metrics_skip reason=invalid_size w=${width} h=${rawHeight}`);
      return null;
    }
    // getMetrics() 返回整屏高度（含底部原车底栏 102px），
    // 直接用会让地图绘制区压到底栏下方、露出白边。这里扣除底栏高度。
    const bottomBar = resolveBottomSystemBarHeight(app);
    const height = rawHeight > bottomBar ? rawHeight - bottomBar : rawHeight;
    log(`resolve_metrics width=${width} rawHeight=${rawHeight} bottomBar=${bottomBar} final=${height}`);
    return { width, height };
  } catch (error) {
    log(`resolve_visible_screen_metrics_failed error=${error}`);
    return null;
  }
}

/** 读取底部系统栏（原车底栏）高度：优先取资源，取不到用 EQ100 实测常量。 */
function resolveBottomSystemBarHeight(app: any): number {
  try {
    const resources = app.getResources();
    const resId = Number(resources.getIdentifier(
      "navigation_bar_height", "dimen", "android"));
    if (resId > 0) {
      const px = Number(resources.getDimensionPixelSize(resId));
      if (px > 0) {
        log(`bottom_system_bar_height source=navigation_bar_height px=${px}`);
        return px;
      }
    }
    log(`bottom_system_bar_resource_missing resId=${resId}`);
  } catch (error) {
    log(`bottom_system_bar_lookup_failed error=${error}`);
  }
  // EQ100 实测：dumpsys window displays -> mStable=[0,0][1920,978]，
  // 即底栏高度 = 1080 - 978 = 102px。资源读取失败时用该常量兜底。
  log(`bottom_system_bar_height source=fallback_constant px=${BOTTOM_BAR_FALLBACK_PX}`);
  return BOTTOM_BAR_FALLBACK_PX;
}

function scanAndPatch(reason: string): number {
  if (scanning) {
    return 0;
  }
  scanning = true;
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    let visited = 0;

    function visit(view: any): void {
      visited += 1;
      patchView(view, reason);
      try {
        const group = Java.cast(view, ViewGroup);
        const childCount = Number(group.getChildCount());
        for (let index = 0; index < childCount; index += 1) {
          visit(group.getChildAt(index));
        }
      } catch {
        // Non ViewGroup nodes are expected.
      }
    }

    for (let index = 0; index < names.length; index += 1) {
      visit(global.getRootView(names[index]));
    }
    log(`scan_complete reason=${reason} roots=${names.length} visited=${visited} patched=${patchedCount}`);
    markInstalled();
    return Number(names.length);
  } catch (error) {
    log(`scan_failed reason=${reason} error=${error}`);
    return 0;
  } finally {
    scanning = false;
  }
}

function hookSetVisibility(): void {
  const View = Java.use("android.view.View");
  const originalSetVisibility = View.setVisibility.overload("int");
  originalSetVisibility.implementation = function (visibility: number): void {
    if (HIDE_IDS.indexOf(shortResourceName(this)) >= 0) {
      return originalSetVisibility.call(this, 8);
    }
    return originalSetVisibility.call(this, visibility);
  };
}

function hookLayout(): void {
  const View = Java.use("android.view.View");
  const originalLayout = View.layout.overload("int", "int", "int", "int");
  originalLayout.implementation = function (left: number, top: number, right: number, bottom: number): void {
    originalLayout.call(this, left, top, right, bottom);
    patchView(this, "layout");
  };
}

function hookMapLeftTop(): void {
  try {
    const MapView = Java.use("com.autonavi.gbl.map.MapView");
    const original = MapView.setMapLeftTop.overload("int", "int");
    original.implementation = function (left: number, top: number): number {
      // 铺满全屏：地图渲染区域从左上角 (0,0) 开始，不再避让左侧栏。
      log(`setMapLeftTop original=${left},${top} patched=0,0`);
      return original.call(this, 0, 0);
    };
    log("hook_setMapLeftTop_installed");
  } catch (error) {
    log(`hook_setMapLeftTop_failed error=${error}`);
  }
}

function hookMapViewPort(): void {
  try {
    const MapView = Java.use("com.autonavi.gbl.map.MapView");
    const Param = Java.use("com.autonavi.gbl.map.model.MapViewPortParam");
    const original = MapView.setMapviewPort.overload(
      "com.autonavi.gbl.map.model.MapViewPortParam");
    original.implementation = function (param: any): number {
      try {
        // EQ100 实测：mBounds=1920x1080，mAppBounds=1920x978，
        // 而画中画卡片实际可见底边约在 y=956（978 再减去卡片内边距）。
        // 地图绘制区取 956，正好贴住卡片底边，实测无白边。
        const w = 1920;
        const h = 956;
        param.x.value = 0;
        param.y.value = 0;
        param.width.value = w;
        param.height.value = h;
        param.screenWidth.value = w;
        param.screenHeight.value = h;
        log(`setMapviewPort patched=0,0,${w},${h}`);
      } catch (error) {
        log(`setMapviewPort_patch_failed error=${error}`);
      }
      return original.call(this, param);
    };
    log("hook_setMapviewPort_installed");
  } catch (error) {
    log(`hook_setMapviewPort_failed error=${error}`);
  }
}

function main(): void {
  if (!Java.available) {
    log(`java_bridge_loaded_but_vm_unavailable version=${HOOK_VERSION} pid=${Process.id}`);
    setProp(PROP_STATE, "java_unavailable");
    return;
  }
  Java.perform(() => {
    try {
      const BuildVersion = Java.use("android.os.Build$VERSION");
      log(`java_available android=${BuildVersion.RELEASE.value} version=${HOOK_VERSION} pid=${Process.id}`);
    } catch (error) {
      log(`java_available version=${HOOK_VERSION} pid=${Process.id} sdk_read_failed=${error}`);
    }
    hookSetVisibility();
    hookLayout();
    hookMapLeftTop();
    hookMapViewPort();
    let done = false;
    Java.scheduleOnMainThread(() => {
      try {
        const initialRoots = scanAndPatch("initial");
        if (initialRoots === 0) {
          setTimeout(() => scanAndPatch("retry_1500"), 1500);
          setTimeout(() => scanAndPatch("retry_4500"), 4500);
        }
      } finally {
        done = true;
      }
    });
    try {
      const Thread = Java.use("java.lang.Thread");
      for (let index = 0; index < 100 && !done; index += 1) {
        Thread.sleep(50);
      }
      if (!done) {
        log("initial_scan_timeout");
      }
    } catch (error) {
      log(`initial_scan_wait_failed error=${error}`);
    }
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} profile=${HOOK_PROFILE}`);
  });
}

setImmediate(main);

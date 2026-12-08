import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SGMW_NAVI_FULLSCREEN_EQ100L]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "EQ100L";
const PROP_STATE = "debug.lf.sgmw_navi_fullscreen_eq100l_state";
const PROP_PID = "debug.lf.sgmw_navi_fullscreen_eq100l_pid";
const PROP_VERSION = "debug.lf.sgmw_navi_fullscreen_eq100l_version";
const PROP_PATCHED = "debug.lf.sgmw_navi_fullscreen_eq100l_patched";
const PROP_PROFILE = "debug.lf.sgmw_navi_fullscreen_eq100l_profile";

const HIDE_IDS = [
  "siv_dock_bar",
  "siv_map_up_bg",
  "siv_map_down_bg",
  "siv_map_dock_bg",
  "top_shadow",
  "top_shadow2",
  "bottom_shadow",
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
  try {
    const app = Java.use("android.app.ActivityThread").currentApplication();
    if (app === null) {
      return null;
    }
    const windowService = app.getSystemService("window");
    if (windowService === null) {
      return null;
    }
    const DisplayMetrics = Java.use("android.util.DisplayMetrics");
    const metrics = DisplayMetrics.$new();
    windowService.getDefaultDisplay().getMetrics(metrics);
    const width = Number(metrics.widthPixels.value);
    const height = Number(metrics.heightPixels.value);
    if (width <= 0 || height <= 0) {
      return null;
    }
    return { width, height };
  } catch (error) {
    log(`resolve_visible_screen_metrics_failed error=${error}`);
    return null;
  }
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
    original.implementation = function (left: number, top: number): void {
      const metrics = resolveVisibleMapMetrics();
      const patchedLeft = metrics !== null ? Math.floor(metrics.width / 2) : 960;
      const patchedTop = metrics !== null ? Math.floor(metrics.height / 2) : 540;
      log(`setMapLeftTop original=${left},${top} patched=${patchedLeft},${patchedTop}`);
      return original.call(this, patchedLeft, patchedTop);
    };
    log("hook_setMapLeftTop_installed");
  } catch (error) {
    log(`hook_setMapLeftTop_failed error=${error}`);
  }
}

function hookMapScreenParams(): void {
  try {
    const MapView = Java.use("com.autonavi.gbl.map.MapView");
    if (MapView.setMapScreenParams === undefined) {
      log("hook_setMapScreenParams_unavailable");
      return;
    }
    const original = MapView.setMapScreenParams.overload("int", "int", "int", "int");
    original.implementation = function (left: number, top: number, width: number, height: number): void {
      const metrics = resolveVisibleMapMetrics();
      const patchedWidth = metrics !== null ? metrics.width : 1920;
      const patchedHeight = metrics !== null ? metrics.height : 1080;
      log(`setMapScreenParams original=${left},${top},${width},${height} patched=0,0,${patchedWidth},${patchedHeight}`);
      return original.call(this, 0, 0, patchedWidth, patchedHeight);
    };
    log("hook_setMapScreenParams_installed");
  } catch (error) {
    log(`hook_setMapScreenParams_failed error=${error}`);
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
    hookMapScreenParams();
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

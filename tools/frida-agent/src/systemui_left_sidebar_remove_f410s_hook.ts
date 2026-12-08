import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SYSTEMUI_LEFT_SIDEBAR_REMOVE_F410S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "left_sidebar_remove_f410s";
const HOOK_PROFILE = "F410S";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_LEFT_SIDEBAR_REMOVE_F410S_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.systemui_left_sidebar_remove_state";
const PROP_PID = "debug.lf.systemui_left_sidebar_remove_pid";
const PROP_VERSION = "debug.lf.systemui_left_sidebar_remove_version";
const PROP_MODE = "debug.lf.systemui_left_sidebar_remove_mode";
const PROP_ENABLED = "debug.lf.systemui_left_sidebar_remove_enabled";
const PROP_PROFILE = "debug.lf.systemui_left_sidebar_remove_profile";
const PROP_STATE_INSTALLED = "installed";

let applyPending = false;
let removing = false;

type RemoveStats = {
  roots: number;
  removed: number;
  failed: number;
};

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

function lower(value: string): string {
  return value.toLowerCase();
}

function readClassName(view: any): string {
  try {
    return safeString(view.getClass().getName());
  } catch {
    return "";
  }
}

function readWidth(view: any): number {
  try {
    return Number(view.getWidth());
  } catch {
    return 0;
  }
}

function readHeight(view: any): number {
  try {
    return Number(view.getHeight());
  } catch {
    return 0;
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
    const profile = String(SystemProperties.get(PROP_PROFILE, ""));
    return state === PROP_STATE_INSTALLED
      && pid === String(Process.id)
      && version === HOOK_VERSION
      && mode === HOOK_MODE
      && profile === HOOK_PROFILE;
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
    SystemProperties.set(PROP_PROFILE, HOOK_PROFILE);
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

function isLeftSidebarRoot(view: any): boolean {
  const className = lower(readClassName(view));
  return className.indexOf("leftnavigationbarview") >= 0
    || className.indexOf("lefnavigationbarview") >= 0
    || isNarrowDockSidebarRoot(view);
}

function hasDockSidebarChild(view: any): boolean {
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    if (!ViewGroup.class.isInstance(view)) {
      return false;
    }
    const group = Java.cast(view, ViewGroup);
    const count = Number(group.getChildCount());
    for (let index = 0; index < count; index += 1) {
      const child = group.getChildAt(index);
      const childId = lower(readResourceName(child));
      const childClass = lower(readClassName(child));
      if (childId.indexOf("dock_") >= 0 || childClass.indexOf("drawerconstraintlayout") >= 0) {
        return true;
      }
      if (hasDockSidebarChild(child)) {
        return true;
      }
    }
  } catch (error) {
    log(`dock_child_scan_failed class=${readClassName(view)} error=${error}`);
  }
  return false;
}

function isNarrowDockSidebarRoot(view: any): boolean {
  const width = readWidth(view);
  const height = readHeight(view);
  if (width <= 0 || height <= 0) {
    return false;
  }
  const screenLikeHeight = height >= 700;
  const narrowWidth = width >= 60 && width <= 180;
  const tallRatio = height / Math.max(width, 1) >= 5;
  return screenLikeHeight && narrowWidth && tallRatio && hasDockSidebarChild(view);
}

function isLeftSidebarViewOrRoot(view: any): boolean {
  if (isLeftSidebarRoot(view)) {
    return true;
  }
  try {
    const root = view.getRootView();
    return !!root && isLeftSidebarRoot(root);
  } catch {
    return false;
  }
}

function removeRootView(WindowManagerGlobal: any, root: any, name: string, stats: RemoveStats): void {
  try {
    stats.roots += 1;
    const className = readClassName(root);
    const width = readWidth(root);
    const height = readHeight(root);
    log(`target_root name="${name}" class=${className} size=${width}x${height}`);
    WindowManagerGlobal.getInstance().removeView(root, false);
    stats.removed += 1;
    log(`removed_root name="${name}"`);
  } catch (error) {
    stats.failed += 1;
    log(`remove_root_failed name="${name}" class=${readClassName(root)} error=${error}`);
  }
}

function removeLeftSidebarRoots(reason: string): void {
  if (!isHookEnabled()) {
    log(`remove_skip_disabled reason=${reason}`);
    return;
  }
  if (removing) {
    return;
  }
  removing = true;
  const stats: RemoveStats = {
    roots: 0,
    removed: 0,
    failed: 0,
  };
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < names.length; index += 1) {
      const name = safeString(names[index]);
      try {
        const root = global.getRootView(name);
        if (isLeftSidebarRoot(root)) {
          removeRootView(WindowManagerGlobal, root, name, stats);
        }
      } catch (error) {
        stats.failed += 1;
        log(`root_scan_failed name="${name}" error=${error}`);
      }
    }
  } catch (error) {
    stats.failed += 1;
    log(`remove_failed reason=${reason} error=${error}`);
  } finally {
    removing = false;
    log(`remove_complete reason=${reason} roots=${stats.roots} removed=${stats.removed} failed=${stats.failed}`);
  }
}

function requestRemove(reason: string): void {
  if (applyPending) {
    return;
  }
  applyPending = true;
  Java.scheduleOnMainThread(() => {
    applyPending = false;
    removeLeftSidebarRoots(reason);
  });
}

function removeOnMainAndWait(reason: string): void {
  let done = false;
  Java.scheduleOnMainThread(() => {
    try {
      removeLeftSidebarRoots(reason);
    } finally {
      done = true;
    }
  });

  try {
    const Thread = Java.use("java.lang.Thread");
    for (let index = 0; index < 40 && !done; index += 1) {
      Thread.sleep(50);
    }
  } catch (error) {
    log(`wait_main_remove_failed reason=${reason} error=${error}`);
  }

  if (!done) {
    log(`main_remove_timeout reason=${reason}`);
  }
}

function installAddViewHook(): void {
  const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
  const overloads = WindowManagerGlobal.addView.overloads;
  for (let index = 0; index < overloads.length; index += 1) {
    const overload = overloads[index];
    overload.implementation = function (...args: any[]): any {
      const view = args.length > 0 ? args[0] : null;
      const result = overload.apply(this, args);
      if (view && isHookEnabled() && isLeftSidebarViewOrRoot(view)) {
        log(`blocked_readd class=${readClassName(view)} size=${readWidth(view)}x${readHeight(view)}`);
        requestRemove("windowmanager_addview");
      }
      return result;
    };
  }
  log(`hook_installed WindowManagerGlobal.addView overloads=${overloads.length}`);
}

function installAttachHook(): void {
  const View = Java.use("android.view.View");
  const onAttachedToWindow = View.onAttachedToWindow.overload();
  onAttachedToWindow.implementation = function (): any {
    const result = onAttachedToWindow.call(this);
    if (isHookEnabled() && isLeftSidebarViewOrRoot(this)) {
      requestRemove("view_attached");
    }
    return result;
  };
  log("hook_installed View.onAttachedToWindow");
}

function installHooks(): void {
  const BuildVersion = Java.use("android.os.Build$VERSION");
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    log("hooks_already_installed");
    markHookInstalled(SystemProperties);
    removeOnMainAndWait("already_installed");
    return;
  }

  installAddViewHook();
  installAttachHook();
  markHookInstalled(SystemProperties);
  removeOnMainAndWait("initial");
  log(`hooks_installed version=${HOOK_VERSION} profile=${HOOK_PROFILE}`);
}

log(`pid=${Process.id} arch=${Process.arch}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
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

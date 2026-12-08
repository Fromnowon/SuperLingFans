import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SYSTEMUI_IDLE_OPT]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const GLOBAL_KEY = "__LINGFANS_SYSTEMUI_IDLE_OPT_VERSION__";

const STATE_PROP = "debug.lf.systemui_idle_opt_state";
const PID_PROP = "debug.lf.systemui_idle_opt_pid";
const VERSION_PROP = "debug.lf.systemui_idle_opt_version";
const METHODS_PROP = "debug.lf.systemui_idle_opt_methods";
const ENABLED_PROP = "debug.lf.systemui_idle_opt_enabled";

const FRAME_ANIMATION_VIEW_CLASS = "com.pateo.qs.view.anim.FrameAnimationView";
const STATUS_BAR_ANIMATION_WINDOW_CLASS = "com.pateo.systemui.ui.biz.statusbar.StatusBarAnimationWindow";

const installedMethods = new Set<string>();
const pausedFrames = new Set<string>();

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

function readHash(value: any): string {
  try {
    const System = Java.use("java.lang.System");
    return String(System.identityHashCode(value));
  } catch {
    return safeString(value);
  }
}

function readClassName(view: any): string {
  try {
    return safeString(view.getClass().getName());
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

function frameLabel(frame: any): string {
  return `${readClassName(frame)}#${readResourceName(frame)}@${readHash(frame)}`;
}

function getScreenY(view: any): number {
  try {
    const values = Java.array("int", [0, 0]);
    view.getLocationOnScreen(values);
    return Number(values[1]);
  } catch {
    return 0;
  }
}

function rootMatchesStatusBarAnimation(root: any): boolean {
  const className = readClassName(root);
  if (className === "com.pateo.qs.HiBoardView") {
    return true;
  }
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < Number(names.length); index += 1) {
      const name = safeString(names[index]);
      if (name.indexOf("StatusBarAnimation") < 0) {
        continue;
      }
      const candidate = global.getRootView(names[index]);
      if (readHash(candidate) === readHash(root)) {
        return true;
      }
    }
  } catch {
    // Class-name matching above is the primary path.
  }
  return false;
}

function isOffscreenStatusBarAnimationFrame(frame: any): boolean {
  try {
    const root = frame.getRootView();
    return rootMatchesStatusBarAnimation(root) && getScreenY(frame) < 0;
  } catch {
    return false;
  }
}

function markMethod(method: string): void {
  installedMethods.add(method);
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(METHODS_PROP, Array.from(installedMethods).sort().join(","));
  } catch (error) {
    log(`mark_method_failed method=${method} error=${error}`);
  }
}

function markInstalled(state: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(STATE_PROP, state);
    SystemProperties.set(PID_PROP, String(Process.id));
    SystemProperties.set(VERSION_PROP, VERSION);
    SystemProperties.set(ENABLED_PROP, "1");
    SystemProperties.set(METHODS_PROP, Array.from(installedMethods).sort().join(","));
  } catch (error) {
    log(`mark_installed_failed error=${error}`);
  }
}

function stopFrameIfOffscreen(frame: any, reason: string): boolean {
  if (!isOffscreenStatusBarAnimationFrame(frame)) {
    return false;
  }
  const label = frameLabel(frame);
  try {
    const FrameAnimationView = Java.use(FRAME_ANIMATION_VIEW_CLASS);
    Java.cast(frame, FrameAnimationView).stop();
    pausedFrames.add(readHash(frame));
    markMethod("fav.stop");
    log(`frame_stopped reason=${reason} label=${label} screenY=${getScreenY(frame)}`);
    return true;
  } catch (error) {
    log(`frame_stop_failed reason=${reason} label=${label} error=${error}`);
    return false;
  }
}

function visitViewTree(root: any, visitor: (view: any) => void): void {
  const ViewGroup = Java.use("android.view.ViewGroup");
  visitor(root);
  try {
    const group = Java.cast(root, ViewGroup);
    const count = Number(group.getChildCount());
    for (let index = 0; index < count; index += 1) {
      visitViewTree(group.getChildAt(index), visitor);
    }
  } catch {
    // Not a ViewGroup.
  }
}

function findStatusBarAnimationRoot(): any | null {
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < Number(names.length); index += 1) {
      const name = safeString(names[index]);
      if (name.indexOf("StatusBarAnimation") >= 0) {
        return global.getRootView(names[index]);
      }
    }
  } catch (error) {
    log(`find_status_root_failed error=${error}`);
  }
  return null;
}

function stopOffscreenFrames(reason: string): number {
  const root = findStatusBarAnimationRoot();
  if (root === null) {
    log(`stop_offscreen_frames_skipped reason=${reason} root_missing`);
    return 0;
  }
  let stopped = 0;
  visitViewTree(root, (view: any) => {
    if (readClassName(view) !== FRAME_ANIMATION_VIEW_CLASS) {
      return;
    }
    if (stopFrameIfOffscreen(view, reason)) {
      stopped += 1;
    }
  });
  log(`stop_offscreen_frames_done reason=${reason} stopped=${stopped}`);
  return stopped;
}

function restartFramesWhenVisible(reason: string): number {
  const root = findStatusBarAnimationRoot();
  if (root === null) {
    log(`restart_frames_skipped reason=${reason} root_missing`);
    return 0;
  }
  if (getScreenY(root) < 0) {
    log(`restart_frames_skipped reason=${reason} root_offscreen_y=${getScreenY(root)}`);
    return 0;
  }
  let restarted = 0;
  visitViewTree(root, (view: any) => {
    if (readClassName(view) !== FRAME_ANIMATION_VIEW_CLASS) {
      return;
    }
    try {
      const FrameAnimationView = Java.use(FRAME_ANIMATION_VIEW_CLASS);
      const frame = Java.cast(view, FrameAnimationView);
      if (Number(frame.getAnimResId()) === 0) {
        return;
      }
      frame.start();
      pausedFrames.delete(readHash(view));
      restarted += 1;
      markMethod("fav.restart");
      log(`frame_restarted reason=${reason} label=${frameLabel(view)} screenY=${getScreenY(view)}`);
    } catch (error) {
      log(`frame_restart_failed reason=${reason} label=${frameLabel(view)} error=${error}`);
    }
  });
  log(`restart_frames_done reason=${reason} restarted=${restarted}`);
  return restarted;
}

function scheduleRestartFrames(reason: string): void {
  Java.scheduleOnMainThread(() => {
    restartFramesWhenVisible(`${reason}:now`);
  });
  for (const delayMs of [150, 400, 900]) {
    setTimeout(() => {
      Java.scheduleOnMainThread(() => {
        restartFramesWhenVisible(`${reason}:${delayMs}ms`);
      });
    }, delayMs);
  }
}

function installFrameAnimationHooks(): boolean {
  const FrameAnimationView = Java.use(FRAME_ANIMATION_VIEW_CLASS) as any;

  const start = FrameAnimationView.start.overload();
  start.implementation = function (): any {
    const result = start.call(this);
    stopFrameIfOffscreen(this, "start");
    return result;
  };
  markMethod("fav.start");

  const showNextFrame = FrameAnimationView.showNextFrame.overload();
  showNextFrame.implementation = function (): any {
    if (stopFrameIfOffscreen(this, "showNextFrame")) {
      return;
    }
    return showNextFrame.call(this);
  };
  markMethod("fav.next");
  log("hook_installed FrameAnimationView.start/showNextFrame");
  return true;
}

function installStatusBarAnimationWindowHooks(): boolean {
  let installed = false;
  const StatusBarAnimationWindow = Java.use(STATUS_BAR_ANIMATION_WINDOW_CLASS) as any;

  try {
    const expand = StatusBarAnimationWindow.expand.overload();
    expand.implementation = function (): any {
      const result = expand.call(this);
      scheduleRestartFrames("expand");
      return result;
    };
    markMethod("sbaw.expand");
    installed = true;
    log("hook_installed StatusBarAnimationWindow.expand");
  } catch (error) {
    log(`hook_unavailable StatusBarAnimationWindow.expand error=${error}`);
  }

  try {
    const collapse = StatusBarAnimationWindow.collapse.overload();
    collapse.implementation = function (): any {
      const result = collapse.call(this);
      Java.scheduleOnMainThread(() => {
        stopOffscreenFrames("collapse");
      });
      return result;
    };
    markMethod("sbaw.collapse");
    installed = true;
    log("hook_installed StatusBarAnimationWindow.collapse");
  } catch (error) {
    log(`hook_unavailable StatusBarAnimationWindow.collapse error=${error}`);
  }

  return installed;
}

function installHooks(): void {
  const global = globalThis as any;
  if (global[GLOBAL_KEY] === VERSION) {
    log(`already_installed version=${VERSION}`);
    markInstalled("installed");
    stopOffscreenFrames("already_installed");
    return;
  }

  const BuildVersion = Java.use("android.os.Build$VERSION");
  log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id} arch=${Process.arch}`);

  let ok = false;
  try {
    ok = installFrameAnimationHooks() || ok;
  } catch (error) {
    log(`hook_unavailable FrameAnimationView error=${error}`);
  }

  try {
    ok = installStatusBarAnimationWindowHooks() || ok;
  } catch (error) {
    log(`hook_unavailable StatusBarAnimationWindow error=${error}`);
  }

  if (!ok) {
    markInstalled("unavailable");
    log(`hooks_unavailable version=${VERSION}`);
    return;
  }

  global[GLOBAL_KEY] = VERSION;
  markInstalled("installed");
  Java.scheduleOnMainThread(() => {
    stopOffscreenFrames("install");
  });
  log(`hooks_installed version=${VERSION}`);
}

function usePluginClassLoader(): boolean {
  try {
    Java.use(FRAME_ANIMATION_VIEW_CLASS);
    return true;
  } catch {
    // Try plugin loaders below.
  }

  let matched = false;
  Java.enumerateClassLoaders({
    onMatch(loader: any): void {
      if (matched) {
        return;
      }
      try {
        loader.loadClass(FRAME_ANIMATION_VIEW_CLASS);
        (Java.classFactory as any).loader = loader;
        matched = true;
        log(`class_loader_selected loader=${loader}`);
      } catch {
        // Not the plugin loader.
      }
    },
    onComplete(): void {
      if (!matched) {
        log(`class_loader_not_found class=${FRAME_ANIMATION_VIEW_CLASS}`);
      }
    },
  });
  return matched;
}

log(`pid=${Process.id} arch=${Process.arch}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    if (usePluginClassLoader()) {
      installHooks();
    } else {
      markInstalled("class_loader_missing");
    }
  });
}

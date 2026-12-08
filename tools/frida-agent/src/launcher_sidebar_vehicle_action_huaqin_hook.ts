import Java from "frida-java-bridge";

const TAG = "[LINGFANS_LAUNCHER_SIDEBAR_VEHICLE_ACTION_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "HUAQIN";
const LAUNCHER_PACKAGE = "com.sgmw.launcher";
const SIDEBAR_ENABLED_PROP = "debug.lf.systemui_sidebar_enabled";
const COMMAND_PROP = "debug.lf.systemui_sidebar_vehicle_command";
const ICON_GENERATION_PROP = "debug.lf.sidebar_vehicle_icon_generation";
const ICON_UPDATED_ACTION = "com.zzh.superlingfans.action.SIDEBAR_VEHICLE_ICON_UPDATED";
const SYSTEM_UI_PACKAGE = "com.android.systemui";
const STATE_PROP = "debug.lf.sidebar_vehicle_action_state";
const PID_PROP = "debug.lf.sidebar_vehicle_action_pid";
const VERSION_PROP = "debug.lf.sidebar_vehicle_action_version";
const PROFILE_PROP = "debug.lf.sidebar_vehicle_action_profile";
const RESULT_PROP = "debug.lf.sidebar_vehicle_action_result";
const ACTIONS = new Map<string, { containerId: string; iconId: string; iconPath: string }>([
  ["fog_lamp", {
    containerId: "car_model_fog_lamp_layout",
    iconId: "car_model_fog_lamp",
    iconPath: "/data/local/tmp/lingfans-sidebar-icons/fog_lamp.png",
  }],
  ["trunk", {
    containerId: "car_model_trunk_layout",
    iconId: "car_model_trunk",
    iconPath: "/data/local/tmp/lingfans-sidebar-icons/trunk.png",
  }],
]);

let SystemProperties: any = null;
let WindowManagerGlobal: any = null;
let View: any = null;
let ImageView: any = null;
let Bitmap: any = null;
let BitmapConfig: any = null;
let BitmapCompressFormat: any = null;
let Canvas: any = null;
let FileOutputStream: any = null;
let File: any = null;
let Intent: any = null;
let mainHandler: any = null;
let lastCommandToken = "";
let iconsExported = false;
let pendingIconExportAt = 0;
let iconSyncRunnable: any = null;
let fogStateHooksInstalled = false;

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

function markState(state: string): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
}

function findLauncherRoot(): any | null {
  try {
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    let fallback: any = null;
    for (let index = 0; index < Number(names.length); index += 1) {
      const root = global.getRootView(names[index]);
      if (root === null) continue;
      const context = root.getContext();
      if (context === null || safeString(context.getPackageName()) !== LAUNCHER_PACKAGE) continue;
      if (Boolean(root.isShown()) && Number(root.getWindowVisibility()) === Number(View.VISIBLE.value)) {
        return root;
      }
      fallback = root;
    }
    return fallback;
  } catch (error) {
    log(`launcher_root_failed error=${shortValue(error)}`);
    return null;
  }
}

function findView(root: any, idName: string): any | null {
  try {
    const id = Number(root.getResources().getIdentifier(idName, "id", LAUNCHER_PACKAGE));
    if (id <= 0) return null;
    const view = root.findViewById(id);
    return view === null ? null : view;
  } catch (error) {
    log(`view_find_failed id=${idName} error=${shortValue(error)}`);
    return null;
  }
}

function isFogLampIcon(view: any): boolean {
  try {
    const id = Number(view.getId());
    return id > 0 && safeString(view.getResources().getResourceEntryName(id))
      === ACTIONS.get("fog_lamp")?.iconId;
  } catch {
    return false;
  }
}

function requestFogLampIconSync(reason: string): void {
  pendingIconExportAt = Date.now() + 60;
  if (mainHandler !== null && iconSyncRunnable !== null) {
    try {
      mainHandler.removeCallbacks(iconSyncRunnable);
      mainHandler.postDelayed(iconSyncRunnable, 60);
    } catch (error) {
      log(`fog_icon_sync_schedule_failed error=${shortValue(error)}`);
    }
  }
  log(`fog_icon_sync_requested reason=${reason}`);
}

function installFogLampStateHooks(): void {
  if (fogStateHooksInstalled) return;
  const setImageResource = ImageView.setImageResource.overload("int");
  const setImageDrawable = ImageView.setImageDrawable.overload(
    "android.graphics.drawable.Drawable",
  );
  const setSelected = View.setSelected.overload("boolean");
  const setActivated = View.setActivated.overload("boolean");
  const refreshDrawableState = View.refreshDrawableState.overload();
  setImageResource.implementation = function (resourceId: number): void {
    const fogIcon = isFogLampIcon(this);
    setImageResource.call(this, resourceId);
    if (fogIcon) requestFogLampIconSync("image_resource");
  };
  setImageDrawable.implementation = function (drawable: any): void {
    const fogIcon = isFogLampIcon(this);
    setImageDrawable.call(this, drawable);
    if (fogIcon) requestFogLampIconSync("image_drawable");
  };
  setSelected.implementation = function (selected: boolean): void {
    const fogIcon = isFogLampIcon(this);
    setSelected.call(this, selected);
    if (fogIcon) requestFogLampIconSync("selected");
  };
  setActivated.implementation = function (activated: boolean): void {
    const fogIcon = isFogLampIcon(this);
    setActivated.call(this, activated);
    if (fogIcon) requestFogLampIconSync("activated");
  };
  refreshDrawableState.implementation = function (): void {
    const fogIcon = isFogLampIcon(this);
    refreshDrawableState.call(this);
    if (fogIcon) requestFogLampIconSync("drawable_state");
  };
  fogStateHooksInstalled = true;
  log("fog_state_hooks_installed");
}

function copyDrawable(drawable: any, state: any): any | null {
  if (drawable === null) return null;
  try {
    const constantState = drawable.getConstantState();
    if (constantState !== null) {
      const copy = constantState.newDrawable().mutate();
      copy.setState(state);
      copy.setLevel(drawable.getLevel());
      return copy;
    }
  } catch (error) {
    log(`drawable_copy_failed error=${shortValue(error)}`);
  }
  return null;
}

function exportIcon(root: any, action: string): boolean {
  const spec = ACTIONS.get(action);
  if (spec === undefined) return false;
  let output: any = null;
  try {
    const rawIcon = findView(root, spec.iconId);
    if (rawIcon === null) {
      log(`icon_export_missing action=${action} id=${spec.iconId}`);
      return false;
    }
    const icon = Java.cast(rawIcon, ImageView);
    const drawable = copyDrawable(icon.getDrawable(), icon.getDrawableState());
    if (drawable === null) {
      log(`icon_export_drawable_missing action=${action}`);
      return false;
    }
    const size = 96;
    const bitmap = Bitmap.createBitmap(size, size, BitmapConfig.ARGB_8888.value);
    const canvas = Canvas.$new(bitmap);
    drawable.setBounds(0, 0, size, size);
    drawable.draw(canvas);
    output = FileOutputStream.$new(spec.iconPath, false);
    const written = Boolean(bitmap.compress(BitmapCompressFormat.PNG.value, 100, output));
    output.flush();
    output.close();
    output = null;
    if (!written) {
      log(`icon_export_failed action=${action} reason=compress_false`);
      return false;
    }
    if (!Boolean(File.$new(spec.iconPath).setReadable(true, false))) {
      log(`icon_export_failed action=${action} reason=read_permission`);
      return false;
    }
    log(`icon_exported action=${action} path=${spec.iconPath}`);
    return true;
  } catch (error) {
    log(`icon_export_failed action=${action} error=${shortValue(error)}`);
    return false;
  } finally {
    try { if (output !== null) output.close(); } catch { /* 已关闭。 */ }
  }
}

function exportIcons(root: any): void {
  const fog = exportIcon(root, "fog_lamp");
  const trunk = exportIcon(root, "trunk");
  if (!fog && !trunk) return;
  iconsExported = fog && trunk;
  const generation = String(Date.now());
  writeProperty(ICON_GENERATION_PROP, generation);
  try {
    const context = root.getContext().getApplicationContext();
    if (context === null) throw new Error("application_context_missing");
    const intent = Intent.$new(ICON_UPDATED_ACTION);
    intent.setPackage(SYSTEM_UI_PACKAGE);
    intent.putExtra("generation", generation);
    context.sendBroadcast(intent);
    log(`icons_export_complete fog=${fog} trunk=${trunk} generation=${generation}`);
  } catch (error) {
    log(`icon_update_broadcast_failed generation=${generation} error=${shortValue(error)}`);
  }
}

function exportPendingIcons(): void {
  if (pendingIconExportAt <= 0 || Date.now() < pendingIconExportAt) return;
  pendingIconExportAt = 0;
  const root = findLauncherRoot();
  if (root === null) return;
  exportIcons(root);
}

function parseCommand(value: string): { token: string; action: string } | null {
  const match = /^(\d+)\|(fog_lamp|trunk)$/.exec(value);
  return match === null ? null : { token: match[1], action: match[2] };
}

function baselineExistingCommand(): void {
  const command = parseCommand(readProperty(COMMAND_PROP));
  if (command === null) return;
  lastCommandToken = command.token;
  log(`vehicle_command_baselined action=${command.action}`);
}

function performOriginalAction(root: any, command: { token: string; action: string }): void {
  const spec = ACTIONS.get(command.action);
  if (spec === undefined) return;
  const target = findView(root, spec.containerId);
  if (target === null) {
    writeProperty(RESULT_PROP, `${command.token}|${command.action}|missing`);
    log(`action_rejected action=${command.action} reason=original_view_missing`);
    return;
  }
  const originalContainer = Java.cast(target, View);
  const shown = Boolean(originalContainer.isShown());
  const enabled = Boolean(originalContainer.isEnabled());
  const clickable = Boolean(originalContainer.isClickable());
  if (!shown || !enabled || !clickable) {
    writeProperty(RESULT_PROP, `${command.token}|${command.action}|unavailable`);
    log(`action_rejected action=${command.action} shown=${shown}`
      + ` enabled=${enabled} clickable=${clickable}`);
    return;
  }
  try {
    const handled = Boolean(originalContainer.performClick());
    writeProperty(RESULT_PROP, `${command.token}|${command.action}|${handled ? "handled" : "ignored"}`);
    log(`action_complete action=${command.action} handled=${handled}`);
    requestFogLampIconSync(command.action === "fog_lamp" ? "sidebar_click" : "sidebar_action");
  } catch (error) {
    writeProperty(RESULT_PROP, `${command.token}|${command.action}|failed`);
    log(`action_failed action=${command.action} error=${shortValue(error)}`);
  }
}

function poll(): void {
  try {
    if (readProperty(SIDEBAR_ENABLED_PROP) !== "1") return;
    const root = findLauncherRoot();
    if (root === null) return;
    if (!iconsExported) {
      exportIcons(root);
    }
    exportPendingIcons();
    const command = parseCommand(readProperty(COMMAND_PROP));
    if (command === null || command.token === lastCommandToken) return;
    lastCommandToken = command.token;
    performOriginalAction(root, command);
  } catch (error) {
    log(`poll_failed error=${shortValue(error)}`);
  }
}

if (Java.available) {
  Java.perform(() => {
    try {
      log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
      if (safeString(Java.androidVersion) !== "13") {
        log("unsupported_android_version");
        return;
      }
      SystemProperties = Java.use("android.os.SystemProperties");
      WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
      View = Java.use("android.view.View");
      ImageView = Java.use("android.widget.ImageView");
      Bitmap = Java.use("android.graphics.Bitmap");
      BitmapConfig = Java.use("android.graphics.Bitmap$Config");
      BitmapCompressFormat = Java.use("android.graphics.Bitmap$CompressFormat");
      Canvas = Java.use("android.graphics.Canvas");
      FileOutputStream = Java.use("java.io.FileOutputStream");
      File = Java.use("java.io.File");
      Intent = Java.use("android.content.Intent");
      installFogLampStateHooks();
      mainHandler = Java.use("android.os.Handler").$new(
        Java.use("android.os.Looper").getMainLooper(),
      );
      markState("installed");
      baselineExistingCommand();
      const PollRunnable = Java.registerClass({
        name: `com.lingfans.frida.LauncherSidebarVehicle_${Process.id}`,
        implements: [Java.use("java.lang.Runnable")],
        methods: { run(): void { poll(); } },
      });
      const pollRunnable = PollRunnable.$new();
      const IconSyncRunnable = Java.registerClass({
        name: `com.lingfans.frida.LauncherSidebarVehicleIconSync_${Process.id}`,
        implements: [Java.use("java.lang.Runnable")],
        methods: { run(): void { exportPendingIcons(); } },
      });
      iconSyncRunnable = IconSyncRunnable.$new();
      mainHandler.post(pollRunnable);
      // frida-inject -e may detach immediately after evaluation. Give the main thread one
      // scheduling turn so the initial original icons are exported before that can happen.
      Java.use("java.lang.Thread").sleep(600);
      setInterval(() => {
        try { mainHandler.post(pollRunnable); } catch (error) {
          log(`poll_post_failed error=${shortValue(error)}`);
        }
      }, 300);
      log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`);
    } catch (error) {
      log(`install_failed error=${shortValue(error)}`);
    }
  });
} else {
  log("java_bridge_loaded_but_vm_unavailable");
}

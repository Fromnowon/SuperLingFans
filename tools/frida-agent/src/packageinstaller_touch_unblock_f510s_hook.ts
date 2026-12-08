import Java from "frida-java-bridge";

const TAG = "[LINGFANS_PACKAGEINSTALLER_TOUCH_UNBLOCK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROP_STATE = "debug.lf.packageinstaller_touch_unblock_state";
const PROP_PID = "debug.lf.packageinstaller_touch_unblock_pid";
const PROP_VERSION = "debug.lf.packageinstaller_touch_unblock_version";
const PROP_ENABLED = "debug.lf.packageinstaller_touch_unblock_enabled";
const PROP_MODE = "debug.lf.packageinstaller_touch_unblock_mode";
const PRIVATE_FLAG_HIDE_NON_SYSTEM_OVERLAY_WINDOWS = 0x80000;
const OK_BUTTON_ID = 0x7f0a014b;
const CANCEL_BUTTON_ID = 0x7f0a0060;
const PACKAGE_INSTALLER_PROCESS = "com.android.packageinstaller";
const SETTINGS_PROCESS = "com.android.settings";

const PERMISSION_FRAGMENT_CLASSES = [
  "com.android.settings.applications.appinfo.DrawOverlayDetails",
  "com.android.settings.applications.appinfo.WriteSettingsDetails",
  "com.android.settings.applications.appinfo.ExternalSourcesDetails",
  "com.android.settings.applications.appinfo.PictureInPictureDetails",
  "com.android.settings.applications.UsageAccessDetails",
  "com.android.settings.notification.NotificationAccessSettings",
  "com.android.settings.notification.ZenAccessSettings",
  "com.android.settings.applications.VrListenerSettings",
  "com.android.settings.accessibility.AccessibilitySettings",
  "com.android.settings.accessibility.ToggleAccessibilityServicePreferenceFragment",
  "com.android.settings.DeviceAdminSettings",
  "com.android.settings.fuelgauge.HighPowerDetail",
  "com.android.settings.datausage.UnrestrictedDataAccess",
  "com.android.settings.applications.PremiumSmsAccess",
  "com.android.settings.applications.DirectoryAccessDetails",
  "com.android.settings.wifi.ChangeWifiStateDetails",
];

const PERMISSION_ACTIVITY_CLASSES = [
  "com.android.settings.DeviceAdminAdd",
  "com.android.settings.notification.NotificationAccessConfirmationActivity",
];

const activePermissionScopes = new Set<string>();
let currentProcess = "";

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

function className(instance: any): string {
  try {
    return safeString(instance.getClass().getName());
  } catch {
    return "";
  }
}

function viewId(view: any): number {
  try {
    return Number(view.getId());
  } catch {
    return -1;
  }
}

function describeView(view: any): string {
  if (!view) {
    return "null";
  }
  return `${className(view)}#${viewId(view).toString(16)} ${Number(view.getWidth())}x${Number(view.getHeight())}`;
}

function setProp(key: string, value: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(key, value);
  } catch (error) {
    log(`setprop_failed key=${key} value=${value} error=${error}`);
  }
}

function getProp(key: string, fallback: string): string {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    return safeString(SystemProperties.get(key, fallback));
  } catch {
    return fallback;
  }
}

function resolveCurrentProcess(): string {
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    return safeString(ActivityThread.currentProcessName());
  } catch {
    return "";
  }
}

function isHookEnabled(): boolean {
  return getProp(PROP_ENABLED, "true") !== "false";
}

function isPermissionScopeClass(name: string): boolean {
  return PERMISSION_FRAGMENT_CLASSES.indexOf(name) >= 0
    || PERMISSION_ACTIVITY_CLASSES.indexOf(name) >= 0;
}

function shouldRelaxSecurity(): boolean {
  if (!isHookEnabled()) {
    return false;
  }
  return currentProcess === PACKAGE_INSTALLER_PROCESS
    || (currentProcess === SETTINGS_PROCESS && activePermissionScopes.size > 0);
}

function applyWindowProtectionClear(activity: any, reason: string): void {
  if (!activity || !shouldRelaxSecurity()) {
    return;
  }
  try {
    const window = activity.getWindow();
    const attrs = window.getAttributes();
    const current = Number(attrs.privateFlags.value ?? attrs.privateFlags);
    const stripped = current & ~PRIVATE_FLAG_HIDE_NON_SYSTEM_OVERLAY_WINDOWS;
    if (current !== stripped) {
      attrs.privateFlags.value = stripped;
      window.setAttributes(attrs);
      log(`window_protection_cleared reason=${reason} flags=0x${current.toString(16)}`);
    }
  } catch (error) {
    log(`window_protection_clear_failed reason=${reason} error=${error}`);
  }
}

function clearWindowProtection(activity: any, reason: string): void {
  try {
    const Looper = Java.use("android.os.Looper");
    if (Looper.myLooper() && Looper.myLooper().equals(Looper.getMainLooper())) {
      applyWindowProtectionClear(activity, reason);
      return;
    }
    Java.scheduleOnMainThread(() => applyWindowProtectionClear(activity, reason));
  } catch (error) {
    log(`window_protection_schedule_failed reason=${reason} error=${error}`);
  }
}

function activatePermissionScope(instance: any, reason: string): void {
  const name = className(instance);
  if (!isPermissionScopeClass(name)) {
    return;
  }
  activePermissionScopes.add(name);
  const activity = typeof instance.getActivity === "function" ? instance.getActivity() : instance;
  clearWindowProtection(activity, `${reason}:${name}`);
  log(`permission_scope_active reason=${reason} class=${name}`);
}

function deactivatePermissionScope(instance: any, reason: string): void {
  const name = className(instance);
  if (!isPermissionScopeClass(name)) {
    return;
  }
  activePermissionScopes.delete(name);
  log(`permission_scope_inactive reason=${reason} class=${name}`);
}

function markInstalled(): void {
  setProp(PROP_STATE, "installed");
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, HOOK_VERSION);
  setProp(PROP_ENABLED, "true");
  setProp(PROP_MODE, "install_confirm_assist");
}

function installWindowFlagHook(): void {
  const Window = Java.use("android.view.Window");
  const addPrivateFlags = Window.addPrivateFlags.overload("int");
  addPrivateFlags.implementation = function (flags: number): any {
    const requested = Number(flags);
    const applied = shouldRelaxSecurity()
      ? requested & ~PRIVATE_FLAG_HIDE_NON_SYSTEM_OVERLAY_WINDOWS
      : requested;
    if (requested !== applied) {
      log(`strip_private_flag process=${currentProcess} requested=0x${requested.toString(16)}`);
    }
    return addPrivateFlags.call(this, applied);
  };
  log("hook_installed Window.addPrivateFlags");
}

function installTouchSecurityHook(): void {
  const View = Java.use("android.view.View");
  const onFilter = View.onFilterTouchEventForSecurity.overload("android.view.MotionEvent");
  onFilter.implementation = function (event: any): boolean {
    const allowed = onFilter.call(this, event);
    if (!allowed && shouldRelaxSecurity()) {
      let flags = 0;
      try {
        flags = Number(event.getFlags());
      } catch {
        flags = -1;
      }
      log(`bypass_obscured_touch process=${currentProcess} view=${describeView(this)}`
        + ` eventFlags=0x${flags.toString(16)}`);
      return true;
    }
    return allowed;
  };
  log("hook_installed View.onFilterTouchEventForSecurity");
}

function relaxViewTree(view: any): void {
  if (!view) {
    return;
  }
  try {
    view.setFilterTouchesWhenObscured(false);
    const id = viewId(view);
    if (id === OK_BUTTON_ID || id === CANCEL_BUTTON_ID) {
      view.setEnabled(true);
      view.setClickable(true);
      log(`button_relaxed view=${describeView(view)}`);
    }
  } catch (error) {
    log(`relax_view_failed view=${describeView(view)} error=${error}`);
  }

  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    if (!Java.cast(view, ViewGroup)) {
      return;
    }
    const group = Java.cast(view, ViewGroup);
    const count = Number(group.getChildCount());
    for (let index = 0; index < count; index += 1) {
      relaxViewTree(group.getChildAt(index));
    }
  } catch {
    // Non-ViewGroup instances land here.
  }
}

function relaxActivityViews(activity: any, reason: string): void {
  if (!shouldRelaxSecurity()) {
    return;
  }
  try {
    const decor = activity.getWindow().getDecorView();
    relaxViewTree(decor);
    log(`activity_views_relaxed reason=${reason} activity=${className(activity)}`);
  } catch (error) {
    log(`activity_relax_failed reason=${reason} activity=${className(activity)} error=${error}`);
  }
}

function installSettingsPermissionLifecycleHooks(): void {
  const Fragment = Java.use("android.app.Fragment");
  const fragmentOnResume = Fragment.onResume.overload();
  fragmentOnResume.implementation = function (): any {
    activatePermissionScope(this, "fragment_onResume");
    return fragmentOnResume.call(this);
  };
  const fragmentOnPause = Fragment.onPause.overload();
  fragmentOnPause.implementation = function (): any {
    const result = fragmentOnPause.call(this);
    deactivatePermissionScope(this, "fragment_onPause");
    return result;
  };

  const Activity = Java.use("android.app.Activity");
  const activityOnResume = Activity.onResume.overload();
  activityOnResume.implementation = function (): any {
    activatePermissionScope(this, "activity_onResume");
    return activityOnResume.call(this);
  };
  const activityOnPause = Activity.onPause.overload();
  activityOnPause.implementation = function (): any {
    const result = activityOnPause.call(this);
    deactivatePermissionScope(this, "activity_onPause");
    return result;
  };
  log("hook_installed permission_scope_lifecycle");
}

function discoverCurrentPermissionScopes(): void {
  const Fragment = Java.use("android.app.Fragment");
  const visitFragments = (manager: any): void => {
    const fragments = manager.getFragments();
    for (let index = 0; index < fragments.size(); index += 1) {
      const item = fragments.get(index);
      if (!item) continue;
      const fragment = Java.cast(item, Fragment);
      if (fragment.isResumed()) {
        activatePermissionScope(fragment, "initial_fragment_scan");
      }
      // Read existing child managers without creating them on inactive fragments.
      const childManager = fragment.mChildFragmentManager.value;
      if (childManager) visitFragments(childManager);
    }
  };
  const ActivityThread = Java.use("android.app.ActivityThread");
  const Activity = Java.use("android.app.Activity");
  const Map = Java.use("java.util.Map");
  const activitiesField = ActivityThread.class.getDeclaredField("mActivities");
  activitiesField.setAccessible(true);
  const activities = Java.cast(activitiesField.get(ActivityThread.currentActivityThread()), Map);
  const records = activities.values().toArray();
  for (let index = 0; index < records.length; index += 1) {
    const record = records[index];
    const activityField = record.getClass().getDeclaredField("activity");
    activityField.setAccessible(true);
    const value = activityField.get(record);
    if (!value) continue;
    const activity = Java.cast(value, Activity);
    if (!activity.isFinishing() && activity.hasWindowFocus()) {
      activatePermissionScope(activity, "initial_activity_scan");
    }
    visitFragments(activity.getFragmentManager());
  }
  log(`initial_permission_scan_complete activities=${records.length} scopes=${activePermissionScopes.size}`);
}

function installActivityHooks(): void {
  const Activity = Java.use("android.app.Activity");

  const setContentViewInt = Activity.setContentView.overload("int");
  setContentViewInt.implementation = function (layoutResID: number): any {
    const result = setContentViewInt.call(this, layoutResID);
    relaxActivityViews(this, `setContentView_int_${Number(layoutResID).toString(16)}`);
    return result;
  };

  const setContentViewView = Activity.setContentView.overload("android.view.View");
  setContentViewView.implementation = function (view: any): any {
    const result = setContentViewView.call(this, view);
    relaxActivityViews(this, "setContentView_view");
    return result;
  };

  const setContentViewViewParams = Activity.setContentView.overload("android.view.View", "android.view.ViewGroup$LayoutParams");
  setContentViewViewParams.implementation = function (view: any, params: any): any {
    const result = setContentViewViewParams.call(this, view, params);
    relaxActivityViews(this, "setContentView_view_params");
    return result;
  };

  log("hook_installed Activity.setContentView");

  if (currentProcess !== PACKAGE_INSTALLER_PROCESS) {
    return;
  }

  try {
    const PackageInstallerActivity = Java.use("com.android.packageinstaller.PackageInstallerActivity");
    const onResume = PackageInstallerActivity.onResume.overload();
    onResume.implementation = function (): any {
      const result = onResume.call(this);
      relaxActivityViews(this, "packageinstaller_onResume");
      return result;
    };

    const onClick = PackageInstallerActivity.onClick.overload("android.view.View");
    onClick.implementation = function (view: any): any {
      log(`packageinstaller_onClick view=${describeView(view)}`);
      return onClick.call(this, view);
    };

    log("hook_installed PackageInstallerActivity.onResume_onClick");
  } catch (error) {
    log(`packageinstaller_activity_hook_failed error=${error}`);
  }
}

function main(): void {
  Java.perform(() => {
    try {
      const BuildVersion = Java.use("android.os.Build$VERSION");
      currentProcess = resolveCurrentProcess();
      log(`java_available android=${BuildVersion.SDK_INT.value} version=${HOOK_VERSION}`
        + ` process=${currentProcess} pid=${Process.id}`);
      if (Number(BuildVersion.SDK_INT.value) !== 28
        || (currentProcess !== PACKAGE_INSTALLER_PROCESS && currentProcess !== SETTINGS_PROCESS)) {
        log(`target_mismatch android=${BuildVersion.SDK_INT.value} process=${currentProcess}`);
        return;
      }
    } catch (error) {
      log(`java_available version=${HOOK_VERSION} pid=${Process.id} sdk_read_failed=${error}`);
    }
    installWindowFlagHook();
    installTouchSecurityHook();
    installActivityHooks();
    if (currentProcess === SETTINGS_PROCESS) {
      installSettingsPermissionLifecycleHooks();
    }
    if (currentProcess === SETTINGS_PROCESS) {
      try {
        discoverCurrentPermissionScopes();
      } catch (error) {
        setProp(PROP_STATE, "failed");
        log(`initial_permission_scan_failed error=${error}`);
        return;
      }
    }
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} process=${currentProcess}`);
  });
}

setImmediate(main);

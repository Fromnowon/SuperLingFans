import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ACTIVITYVIEW_PERMISSION] profile=F520M";
const HOOK_PROFILE = "F520M";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOST_PACKAGES = [
  "com.zzh.superlingfans"
];
const LAUNCHER_PACKAGES = [
  "com.zzh.launcher50s.alpha"
];
const FLOATING_DISPLAY_NAME = "LingFansSystemAlertActivityView";
const NATIVE_DISPLAY_NAME = "LegacyActivityView";
const SYSTEM_UID = 1000;
const SYSTEM_PACKAGE = "android";
const VIRTUAL_DISPLAY_FLAG_SUPPORTS_TOUCH = 64;
const VIRTUAL_DISPLAY_FLAG_TRUSTED = 1024;

const GLOBAL_INSTALLED_FLAG = "__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_VERSION__";
const GLOBAL_PROFILE_FLAG = "__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_PROFILE__";
const GLOBAL_METHODS_FLAG = "__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_METHODS__";
const NATIVE_ACTIVITYVIEW_GLOBAL_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__";
const NATIVE_ACTIVITYVIEW_PROFILE_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__";
const NATIVE_ACTIVITYVIEW_METHODS_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__";
const NATIVE_ACTIVITYVIEW_VERSION = HOOK_VERSION;
const NATIVE_ACTIVITYVIEW_PROFILE = "F520M";
const PROP_FLOATING_ENABLED = "debug.lf.floating_av_enabled";
const PROP_NATIVE_ENABLED = "debug.lf.floating_av_native_enabled";
const PROP_NATIVE_STATE = "debug.lf.av_hook_state";
const PROP_NATIVE_PID = "debug.lf.av_hook_pid";
const PROP_NATIVE_VERSION = "debug.lf.av_hook_version";
const PROP_NATIVE_METHODS = "debug.lf.av_hook_methods";
const PROP_NATIVE_PROFILE = "debug.lf.av_hook_profile";
const PROP_HOOK_STATE = "debug.lf.floating_av_permission_state";
const PROP_HOOK_PID = "debug.lf.floating_av_permission_pid";
const PROP_HOOK_VERSION = "debug.lf.floating_av_permission_version";
const PROP_HOOK_METHODS = "debug.lf.floating_av_permission_methods";
const PROP_HOOK_PROFILE = "debug.lf.floating_av_permission_profile";
const PROP_F520M_STATE = "debug.lf.av_f520m_hook_state";
const PROP_F520M_PID = "debug.lf.av_f520m_hook_pid";
const PROP_F520M_VERSION = "debug.lf.av_f520m_hook_version";
const PROP_F520M_METHODS = "debug.lf.av_f520m_hook_methods";
const PROP_F520M_PROFILE = "debug.lf.av_f520m_hook_profile";
const PROP_HOOK_VALUE_INSTALLED = "installed";
const PROP_FLOATING_DISPLAY_IDS = "debug.lf.floating_av_displays";
const PROP_FLOATING_TARGETS = "debug.lf.floating_av_targets";

const METHOD_DISPLAY_INTERNAL = "a13_display_createVirtualDisplayInternal";
const METHOD_DISPLAY_LOCKED = "a13_display_createVirtualDisplayLocked";
const METHOD_ATMS_START_ALLOWED = "a13_atms_isActivityStartAllowedOnDisplay";
const METHOD_ROOT_CAN_LAUNCH = "a13_root_canLaunchOnDisplay";
const METHOD_INPUT_INJECT = "a13_input_injectInputEvent";
const METHOD_INPUT_INJECT_TO_TARGET = "a13_input_injectInputEventToTarget";
const METHOD_DISPLAY_RELEASE = "a13_display_releaseVirtualDisplayLocked";
const METHOD_DISPLAY_BINDER_DIED = "a13_display_virtualDisplayDevice_binderDied";
const METHOD_AM_GET_TASKS = "a13_am_getTasks";
const METHOD_AM_REMOVE_TASK = "a13_am_removeTask";
const METHOD_SHORT_CODES: Record<string, string> = {
  di: METHOD_DISPLAY_INTERNAL,
  dl: METHOD_DISPLAY_LOCKED,
  at: METHOD_ATMS_START_ALLOWED,
  r: METHOD_ROOT_CAN_LAUNCH,
  i: METHOD_INPUT_INJECT,
  it: METHOD_INPUT_INJECT_TO_TARGET,
  dr: METHOD_DISPLAY_RELEASE,
  db: METHOD_DISPLAY_BINDER_DIED,
  gt: METHOD_AM_GET_TASKS,
  rt: METHOD_AM_REMOVE_TASK
};
const METHOD_PROP_CODES = ["di", "dl", "dr", "db", "at", "r", "i", "it", "gt", "rt"];

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansAVPermission", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
}

function methodMarker(methods: Set<string>): string {
  return Array.from(methods).sort().join(",");
}

function methodPropMarker(methods: Set<string>): string {
  return `a13:${METHOD_PROP_CODES.filter((code) => methods.has(METHOD_SHORT_CODES[code])).join(",")}`;
}

function hasRequiredMethods(methods: Set<string>): boolean {
  return methods.has(METHOD_DISPLAY_INTERNAL)
    && methods.has(METHOD_DISPLAY_LOCKED)
    && methods.has(METHOD_ATMS_START_ALLOWED)
    && methods.has(METHOD_ROOT_CAN_LAUNCH)
    && methods.has(METHOD_INPUT_INJECT)
    && methods.has(METHOD_INPUT_INJECT_TO_TARGET)
    && methods.has(METHOD_DISPLAY_RELEASE)
    && methods.has(METHOD_DISPLAY_BINDER_DIED)
    && methods.has(METHOD_AM_GET_TASKS)
    && methods.has(METHOD_AM_REMOVE_TASK);
}

function getMarkedMethods(): Set<string> {
  const raw = (globalThis as Record<string, unknown>)[GLOBAL_METHODS_FLAG];
  const methods = new Set<string>();
  if (typeof raw !== "string") {
    return methods;
  }
  let markerValue = raw.trim();
  if (markerValue.startsWith("a13:")) {
    markerValue = markerValue.substring(4);
  }
  markerValue.split(",").forEach((method) => {
    const normalized = method.trim();
    if (normalized.length > 0) {
      methods.add(METHOD_SHORT_CODES[normalized] || normalized);
    }
  });
  return methods;
}

function isHookMarkedInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  return globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION
    && globals[GLOBAL_PROFILE_FLAG] === HOOK_PROFILE
    && hasRequiredMethods(getMarkedMethods());
}

function writeHookProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`hook_mark_write_failed name=${name} error=${error}`);
  }
  try {
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`hook_mark_read_failed name=${name} error=${error}`);
  }
  log(`LF_LF_PROP:${name}=${value}`);
}

function markHookInstalled(SystemProperties: any, methods: Set<string>): void {
  const globals = globalThis as Record<string, unknown>;
  const methodsValue = methodPropMarker(methods);
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  globals[GLOBAL_PROFILE_FLAG] = HOOK_PROFILE;
  globals[GLOBAL_METHODS_FLAG] = methodsValue;
  writeHookProp(SystemProperties, PROP_HOOK_STATE, PROP_HOOK_VALUE_INSTALLED);
  writeHookProp(SystemProperties, PROP_HOOK_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_HOOK_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_HOOK_PROFILE, HOOK_PROFILE);
  writeHookProp(SystemProperties, PROP_HOOK_METHODS, methodsValue);
  writeHookProp(SystemProperties, PROP_F520M_STATE, PROP_HOOK_VALUE_INSTALLED);
  writeHookProp(SystemProperties, PROP_F520M_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_F520M_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_F520M_METHODS, methodsValue);
  writeHookProp(SystemProperties, PROP_F520M_PROFILE, HOOK_PROFILE);
}

function markNativeRuntimeAvailable(SystemProperties: any, methods: Set<string>): void {
  const globals = globalThis as Record<string, unknown>;
  const methodsValue = methodPropMarker(methods);
  globals[NATIVE_ACTIVITYVIEW_GLOBAL_FLAG] = NATIVE_ACTIVITYVIEW_VERSION;
  globals[NATIVE_ACTIVITYVIEW_PROFILE_FLAG] = NATIVE_ACTIVITYVIEW_PROFILE;
  globals[NATIVE_ACTIVITYVIEW_METHODS_FLAG] = methodsValue;
  SystemProperties.set(PROP_NATIVE_STATE, PROP_HOOK_VALUE_INSTALLED);
  SystemProperties.set(PROP_NATIVE_PID, String(Process.id));
  SystemProperties.set(PROP_NATIVE_VERSION, NATIVE_ACTIVITYVIEW_VERSION);
  SystemProperties.set(PROP_NATIVE_PROFILE, NATIVE_ACTIVITYVIEW_PROFILE);
  SystemProperties.set(PROP_NATIVE_METHODS, methodsValue);
}

function isNativeRuntimeEnabled(SystemProperties: any): boolean {
  return String(SystemProperties.get(PROP_NATIVE_ENABLED, "0")) === "1";
}

function isFloatingRuntimeEnabled(SystemProperties: any): boolean {
  return String(SystemProperties.get(PROP_FLOATING_ENABLED, "0")) === "1";
}

function containsHostPackage(packages: string[] | null): boolean {
  if (packages === null) {
    return false;
  }
  for (let index = 0; index < packages.length; index += 1) {
    if (HOST_PACKAGES.indexOf(String(packages[index])) >= 0) {
      return true;
    }
  }
  return false;
}

function containsLauncherPackage(packages: string[] | null): boolean {
  if (packages === null) return false;
  for (let index = 0; index < packages.length; index += 1) {
    if (LAUNCHER_PACKAGES.indexOf(String(packages[index])) >= 0) return true;
  }
  return false;
}

function isHostPackageName(value: unknown): boolean {
  return value !== null
    && value !== undefined
    && HOST_PACKAGES.indexOf(String(value)) >= 0;
}

function isLauncherPackageName(value: unknown): boolean {
  return value !== null && value !== undefined
    && LAUNCHER_PACKAGES.indexOf(String(value)) >= 0;
}

function isFloatingDisplayName(value: unknown): boolean {
  return String(value) === FLOATING_DISPLAY_NAME;
}

function getInputEventDisplayId(inputEvent: any): number {
  if (inputEvent === null || inputEvent === undefined) {
    return -1;
  }
  try {
    return Number(inputEvent.getDisplayId());
  } catch {
    return -1;
  }
}

function safeClassName(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  try {
    return String((value as any).getClass().getName());
  } catch {
    return "";
  }
}

function installHook(): void {
  const Binder = Java.use("android.os.Binder");
  const AppGlobals = Java.use("android.app.AppGlobals");
  const SystemProperties = Java.use("android.os.SystemProperties");
  const VirtualDisplayDeviceClass = Java.use(
    "com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").class;
  const VirtualDisplayUniqueIndexField = VirtualDisplayDeviceClass
    .getDeclaredField("mUniqueIndex");
  VirtualDisplayUniqueIndexField.setAccessible(true);

  if (isHookMarkedInstalled()) {
    const markedMethods = getMarkedMethods();
    markHookInstalled(SystemProperties, markedMethods);
    markNativeRuntimeAvailable(SystemProperties, markedMethods);
    log("hooks_already_installed");
    return;
  }
  const previousFloatingVersion = String(SystemProperties.get(PROP_HOOK_VERSION, ""));
  const previousFloatingPid = Number(SystemProperties.get(PROP_HOOK_PID, "0"));
  const previousNativeVersion = String(SystemProperties.get(PROP_NATIVE_VERSION, ""));
  const previousNativePid = Number(SystemProperties.get(PROP_NATIVE_PID, "0"));
  const currentPidHasSharedRuntime = (previousFloatingPid === Process.id
      && previousFloatingVersion === HOOK_VERSION)
    || (previousNativePid === Process.id && previousNativeVersion === HOOK_VERSION);
  if (currentPidHasSharedRuntime) {
    throw new Error("shared_activityview_runtime_already_installed");
  }
  const currentPidHasOldRuntime = (previousFloatingPid === Process.id
      && previousFloatingVersion.length > 0 && previousFloatingVersion !== HOOK_VERSION)
    || (previousNativePid === Process.id
      && previousNativeVersion.length > 0 && previousNativeVersion !== HOOK_VERSION);
  if (currentPidHasOldRuntime) {
    throw new Error("existing_activityview_runtime_requires_migration_restart");
  }
  if (String(SystemProperties.get(PROP_FLOATING_ENABLED, "")) === "") {
    SystemProperties.set(PROP_FLOATING_ENABLED, "0");
  }
  if (String(SystemProperties.get(PROP_NATIVE_ENABLED, "")) === "") {
    SystemProperties.set(PROP_NATIVE_ENABLED, "0");
  }

  const packageManager = AppGlobals.getPackageManager();
  const hostUidCache = new Set<number>();
  const checkedHostUidCache = new Map<number, boolean>();
  const launcherUidCache = new Set<number>();
  const checkedLauncherUidCache = new Map<number, boolean>();
  const floatingDisplayIds = new Set<number>();
  const nativeDisplayIds = new Set<number>();
  const floatingDisplayRegistrations: Array<{
    deviceUniqueIndex: number;
    displayId: number;
  }> = [];
  const managedTargetDisplays = new Map<string, number>();

  function publishFloatingDisplayIds(): void {
    SystemProperties.set(
      PROP_FLOATING_DISPLAY_IDS,
      Array.from(floatingDisplayIds).sort((left, right) => left - right).join(","));
  }

  function publishManagedTargets(): void {
    SystemProperties.set(
      PROP_FLOATING_TARGETS,
      Array.from(managedTargetDisplays.entries())
        .filter(([, displayId]) => floatingDisplayIds.has(displayId))
        .map(([packageName, displayId]) => `${packageName}=${displayId}`)
        .join(","));
  }

  function resolveHostUids(): void {
    for (let index = 0; index < HOST_PACKAGES.length; index += 1) {
      const packageName = HOST_PACKAGES[index];
      try {
        const uid = Number(packageManager.getPackageUid(packageName, 0, 0));
        if (uid >= 0) {
          hostUidCache.add(uid);
          checkedHostUidCache.set(uid, true);
        }
      } catch (error) {
        log(`host_uid_resolve_failed package=${packageName} error=${error}`);
      }
    }
    for (let index = 0; index < LAUNCHER_PACKAGES.length; index += 1) {
      const packageName = LAUNCHER_PACKAGES[index];
      try {
        const uid = Number(packageManager.getPackageUid(packageName, 0, 0));
        if (uid >= 0) {
          launcherUidCache.add(uid);
          checkedLauncherUidCache.set(uid, true);
        }
      } catch (error) {
        log(`launcher_uid_resolve_failed package=${packageName} error=${error}`);
      }
    }
  }

  function packagesForUid(uid: number): string[] | null {
    try {
      const packages = packageManager.getPackagesForUid(uid);
      if (packages === null) {
        return null;
      }
      const result: string[] = [];
      for (let index = 0; index < packages.length; index += 1) {
        result.push(String(packages[index]));
      }
      return result;
    } catch (error) {
      log(`packagesForUid_failed uid=${uid} error=${error}`);
      return null;
    }
  }

  function isHostUid(uid: number): boolean {
    if (hostUidCache.has(uid)) {
      return true;
    }
    const cached = checkedHostUidCache.get(uid);
    if (cached !== undefined) {
      return cached;
    }
    const matched = containsHostPackage(packagesForUid(uid));
    checkedHostUidCache.set(uid, matched);
    if (matched) {
      hostUidCache.add(uid);
    }
    return matched;
  }

  function isLauncherUid(uid: number): boolean {
    if (launcherUidCache.has(uid)) return true;
    const cached = checkedLauncherUidCache.get(uid);
    if (cached !== undefined) return cached;
    const matched = containsLauncherPackage(packagesForUid(uid));
    checkedLauncherUidCache.set(uid, matched);
    if (matched) launcherUidCache.add(uid);
    return matched;
  }

  function virtualDisplayDeviceUniqueIndex(device: any): number {
    try {
      return device === null || device === undefined
        ? -1 : Number(VirtualDisplayUniqueIndexField.getInt(device));
    } catch {
      return -1;
    }
  }

  function virtualDisplayDeviceIndices(adapter: any): Set<number> {
    const result = new Set<number>();
    try {
      const devices = adapter.mVirtualDisplayDevices.value;
      const size = Number(devices.size());
      for (let index = 0; index < size; index += 1) {
        const uniqueIndex = virtualDisplayDeviceUniqueIndex(devices.valueAt(index));
        if (uniqueIndex >= 0) {
          result.add(uniqueIndex);
        }
      }
    } catch (error) {
      log(`floating_display_device_snapshot_failed error=${error}`);
    }
    return result;
  }

  function findCreatedVirtualDisplayDevice(adapter: any, previousIndices: Set<number>): any {
    try {
      const devices = adapter.mVirtualDisplayDevices.value;
      const size = Number(devices.size());
      const createdDevices: any[] = [];
      for (let index = 0; index < size; index += 1) {
        const device = devices.valueAt(index);
        const uniqueIndex = virtualDisplayDeviceUniqueIndex(device);
        if (uniqueIndex >= 0 && !previousIndices.has(uniqueIndex)) {
          createdDevices.push(device);
        }
      }
      if (createdDevices.length === 1) {
        return createdDevices[0];
      }
      log(`floating_display_device_create_delta_invalid count=${createdDevices.length}`);
    } catch (error) {
      log(`floating_display_device_create_delta_failed error=${error}`);
    }
    return null;
  }

  function trackFloatingDisplayDevice(device: any, displayId: number): void {
    const deviceUniqueIndex = virtualDisplayDeviceUniqueIndex(device);
    if (deviceUniqueIndex < 0 || displayId <= 0) {
      log(`floating_display_device_track_skipped displayId=${displayId}`
        + ` uniqueIndex=${deviceUniqueIndex}`);
      return;
    }
    floatingDisplayRegistrations.push({ deviceUniqueIndex, displayId });
    log(`floating_display_device_tracked displayId=${displayId} uniqueIndex=${deviceUniqueIndex}`);
  }

  function cleanupFloatingDisplayDeviceIndex(deviceUniqueIndex: number, reason: string): void {
    const registrationIndex = floatingDisplayRegistrations.findIndex(
      (registration) => registration.deviceUniqueIndex === deviceUniqueIndex);
    if (registrationIndex < 0) {
      log(`floating_display_cleanup_miss reason=${reason} uniqueIndex=${deviceUniqueIndex}`
        + ` tracked=${floatingDisplayRegistrations.map(
          (item) => `${item.displayId}:${item.deviceUniqueIndex}`).join("|") || "none"}`);
      return;
    }
    const registration = floatingDisplayRegistrations.splice(registrationIndex, 1)[0];
    const displayId = registration.displayId;
    log(`floating_display_device_matched reason=${reason} displayId=${displayId}`
      + ` uniqueIndex=${deviceUniqueIndex}`);
    floatingDisplayIds.delete(displayId);
    for (const [packageName, managedDisplayId] of managedTargetDisplays.entries()) {
      if (managedDisplayId === displayId) {
        managedTargetDisplays.delete(packageName);
        log(`managed_target_unbound package=${packageName} displayId=${displayId}`);
      }
    }
    publishFloatingDisplayIds();
    publishManagedTargets();
    log(`untrack_floating_display reason=${reason} displayId=${displayId}`);
  }

  function cleanupFloatingDisplayDevice(device: any, reason: string): void {
    cleanupFloatingDisplayDeviceIndex(virtualDisplayDeviceUniqueIndex(device), reason);
  }

  function trackFloatingDisplayId(value: unknown, reason: string): void {
    try {
      const directDisplayId = Number(value);
      const displayId = Number.isFinite(directDisplayId)
        ? directDisplayId
        : Number((value as any).getDisplay().getDisplayId());
      if (displayId > 0) {
        floatingDisplayIds.add(displayId);
        publishFloatingDisplayIds();
        log(`track_floating_display reason=${reason} displayId=${displayId}`);
      }
    } catch (error) {
      log(`track_floating_display_failed reason=${reason} class=${safeClassName(value)} error=${error}`);
    }
  }

  function trackNativeDisplayId(value: unknown, reason: string): void {
    try {
      const directDisplayId = Number(value);
      const displayId = Number.isFinite(directDisplayId)
        ? directDisplayId
        : Number((value as any).getDisplay().getDisplayId());
      if (displayId > 0) {
        nativeDisplayIds.add(displayId);
        log(`track_native_display reason=${reason} displayId=${displayId}`);
      }
    } catch (error) {
      log(`track_native_display_failed reason=${reason} class=${safeClassName(value)} error=${error}`);
    }
  }

  function isTrackedFloatingDisplay(displayId: number): boolean {
    return displayId > 0 && floatingDisplayIds.has(displayId);
  }

  function isHostOnTrackedDisplay(displayId: number, uid: number): boolean {
    return isFloatingRuntimeEnabled(SystemProperties)
      && isHostUid(uid) && isTrackedFloatingDisplay(displayId);
  }

  function isLauncherOnTrackedDisplay(displayId: number, uid: number): boolean {
    return isNativeRuntimeEnabled(SystemProperties)
      && displayId > 0 && nativeDisplayIds.has(displayId) && isLauncherUid(uid);
  }

  function isManagedTargetOnTrackedDisplay(displayId: number, uid: number): boolean {
    if (!isFloatingRuntimeEnabled(SystemProperties)
      || !isTrackedFloatingDisplay(displayId)) {
      return false;
    }
    const packages = packagesForUid(uid) || [];
    for (const packageName of packages) {
      const managedDisplayId = managedTargetDisplays.get(packageName);
      if (managedDisplayId !== undefined && !floatingDisplayIds.has(managedDisplayId)) {
        managedTargetDisplays.delete(packageName);
        publishManagedTargets();
        continue;
      }
      if (managedDisplayId === displayId) {
        return true;
      }
    }
    return false;
  }

  function bindManagedTargetDisplay(packageName: string, displayId: number, reason: string): boolean {
    if (packageName.length === 0 || !isTrackedFloatingDisplay(displayId)) {
      return false;
    }
    const previousDisplayId = managedTargetDisplays.get(packageName);
    managedTargetDisplays.set(packageName, displayId);
    if (previousDisplayId !== displayId) {
      publishManagedTargets();
      log(`managed_target_bound package=${packageName} displayId=${displayId} reason=${reason}`);
    }
    return true;
  }

  function intentPackageName(intent: any): string {
    if (intent === null || intent === undefined) {
      return "";
    }
    try {
      const component = intent.getComponent();
      if (component !== null) {
        return String(component.getPackageName());
      }
      const packageName = intent.getPackage();
      return packageName === null ? "" : String(packageName);
    } catch (error) {
      log(`intent_package_resolve_failed error=${error}`);
      return "";
    }
  }

  function isAllowedOnTrackedDisplay(displayId: number, uid: number): boolean {
    return isHostOnTrackedDisplay(displayId, uid)
      || isLauncherOnTrackedDisplay(displayId, uid)
      || isManagedTargetOnTrackedDisplay(displayId, uid);
  }

  function recoverExistingDisplays(): void {
    try {
      const DisplayManagerGlobal = Java.use("android.hardware.display.DisplayManagerGlobal");
      const displayManager = DisplayManagerGlobal.getInstance();
      const displayIds = displayManager.getDisplayIds();
      for (let index = 0; index < displayIds.length; index += 1) {
        const displayId = Number(displayIds[index]);
        const displayInfo = displayManager.getDisplayInfo(displayId);
        if (displayInfo === null) continue;
        const displayName = String(displayInfo.name.value);
        if (displayName === FLOATING_DISPLAY_NAME) {
          floatingDisplayIds.add(displayId);
        } else if (displayName === NATIVE_DISPLAY_NAME) {
          nativeDisplayIds.add(displayId);
        }
      }
      log(`existing_displays_recovered floating=${Array.from(floatingDisplayIds).join("|") || "none"}`
        + ` native=${Array.from(nativeDisplayIds).join("|") || "none"}`);
      publishFloatingDisplayIds();
      publishManagedTargets();
    } catch (error) {
      log(`existing_displays_recover_failed error=${error}`);
    }
  }

  function installDisplayHooks(methods: Set<string>): void {
    const DisplayManagerService = Java.use("com.android.server.display.DisplayManagerService");
    const createVirtualDisplayInternal = DisplayManagerService.createVirtualDisplayInternal.overload(
      "android.hardware.display.VirtualDisplayConfig",
      "android.hardware.display.IVirtualDisplayCallback",
      "android.media.projection.IMediaProjection",
      "android.companion.virtual.IVirtualDevice",
      "android.window.DisplayWindowPolicyController",
      "java.lang.String"
    );
    createVirtualDisplayInternal.implementation = function (
      config: any,
      callback: unknown,
      projection: unknown,
      virtualDevice: unknown,
      displayWindowPolicyController: unknown,
      packageName: unknown
    ): number {
      const displayName = config === null ? "" : String(config.getName());
      const floatingRequest = isFloatingRuntimeEnabled(SystemProperties)
        && isHostPackageName(packageName)
        && isFloatingDisplayName(displayName);
      const nativeRequest = isNativeRuntimeEnabled(SystemProperties)
        && isLauncherPackageName(packageName) && displayName === NATIVE_DISPLAY_NAME;
      if (floatingRequest || nativeRequest) {
        const virtualDisplayAdapter = floatingRequest
          ? this.mVirtualDisplayAdapter.value : null;
        const previousDeviceIndices = floatingRequest
          ? virtualDisplayDeviceIndices(virtualDisplayAdapter) : new Set<number>();
        log(`patch_createVirtualDisplayInternal package=${String(packageName)} name=${displayName}`);
        const token = Binder.clearCallingIdentity();
        try {
          const displayId = Number(createVirtualDisplayInternal.call(
            this,
            config,
            callback,
            projection,
            virtualDevice,
            displayWindowPolicyController,
            SYSTEM_PACKAGE
          ));
          if (floatingRequest) {
            trackFloatingDisplayId(displayId, "createVirtualDisplayInternal");
            trackFloatingDisplayDevice(
              findCreatedVirtualDisplayDevice(virtualDisplayAdapter, previousDeviceIndices),
              displayId);
          } else {
            trackNativeDisplayId(displayId, "createVirtualDisplayInternal");
          }
          return displayId;
        } finally {
          Binder.restoreCallingIdentity(token);
        }
      }
      return Number(createVirtualDisplayInternal.call(
        this,
        config,
        callback,
        projection,
        virtualDevice,
        displayWindowPolicyController,
        packageName
      ));
    };
    methods.add(METHOD_DISPLAY_INTERNAL);
    log("hook_installed method=DisplayManagerService.createVirtualDisplayInternal");

    const createVirtualDisplayLocked = DisplayManagerService.createVirtualDisplayLocked.overload(
      "android.hardware.display.IVirtualDisplayCallback",
      "android.media.projection.IMediaProjection",
      "int",
      "java.lang.String",
      "android.view.Surface",
      "int",
      "android.hardware.display.VirtualDisplayConfig"
    );
    createVirtualDisplayLocked.implementation = function (
      callback: unknown,
      projection: unknown,
      ownerUid: number,
      packageName: unknown,
      surface: unknown,
      flags: number,
      config: any
    ): number {
      const displayName = config === null ? "" : String(config.getName());
      const floatingRequest = isFloatingRuntimeEnabled(SystemProperties)
        && isHostPackageName(packageName)
        && isFloatingDisplayName(displayName);
      const nativeRequest = isNativeRuntimeEnabled(SystemProperties)
        && isLauncherPackageName(packageName) && displayName === NATIVE_DISPLAY_NAME;
      if (floatingRequest || nativeRequest) {
        const patchedFlags = Number(flags) | VIRTUAL_DISPLAY_FLAG_SUPPORTS_TOUCH | VIRTUAL_DISPLAY_FLAG_TRUSTED;
        log(`patch_createVirtualDisplayLocked package=${String(packageName)} flags=${flags} patchedFlags=${patchedFlags}`);
        const displayId = Number(createVirtualDisplayLocked.call(
          this,
          callback,
          projection,
          SYSTEM_UID,
          SYSTEM_PACKAGE,
          surface,
          patchedFlags,
          config
        ));
        if (floatingRequest) {
          trackFloatingDisplayId(displayId, "createVirtualDisplayLocked");
        } else {
          trackNativeDisplayId(displayId, "createVirtualDisplayLocked");
        }
        return displayId;
      }
      return Number(createVirtualDisplayLocked.call(
        this,
        callback,
        projection,
        ownerUid,
        packageName,
        surface,
        flags,
        config
      ));
    };
    methods.add(METHOD_DISPLAY_LOCKED);
    log("hook_installed method=DisplayManagerService.createVirtualDisplayLocked");

    const VirtualDisplayAdapter = Java.use("com.android.server.display.VirtualDisplayAdapter");
    const releaseVirtualDisplayLocked = VirtualDisplayAdapter.releaseVirtualDisplayLocked.overload(
      "android.os.IBinder");
    releaseVirtualDisplayLocked.implementation = function (callbackToken: any): any {
      const device = releaseVirtualDisplayLocked.call(this, callbackToken);
      cleanupFloatingDisplayDevice(device, "releaseVirtualDisplayLocked");
      return device;
    };
    methods.add(METHOD_DISPLAY_RELEASE);
    log("hook_installed method=VirtualDisplayAdapter.releaseVirtualDisplayLocked");

    const VirtualDisplayDevice = Java.use(
      "com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice");
    const virtualDisplayBinderDied = VirtualDisplayDevice.binderDied.overload();
    virtualDisplayBinderDied.implementation = function (): void {
      const deviceUniqueIndex = virtualDisplayDeviceUniqueIndex(this);
      try {
        virtualDisplayBinderDied.call(this);
      } finally {
        cleanupFloatingDisplayDeviceIndex(
          deviceUniqueIndex, "VirtualDisplayDevice.binderDied");
      }
    };
    methods.add(METHOD_DISPLAY_BINDER_DIED);
    log("hook_installed method=VirtualDisplayDevice.binderDied");
  }

  function installActivityStartHooks(methods: Set<string>): void {
    const ActivityTaskManagerService = Java.use("com.android.server.wm.ActivityTaskManagerService");
    const isActivityStartAllowedOnDisplay = ActivityTaskManagerService.isActivityStartAllowedOnDisplay.overload(
      "int",
      "android.content.Intent",
      "java.lang.String",
      "int"
    );
    isActivityStartAllowedOnDisplay.implementation = function (
      displayId: number,
      intent: unknown,
      resolvedType: unknown,
      userId: number
    ): boolean {
      const callingUid = Number(Binder.getCallingUid());
      if (isHostUid(callingUid)) {
        bindManagedTargetDisplay(
          intentPackageName(intent), Number(displayId),
          "ActivityTaskManagerService.isActivityStartAllowedOnDisplay");
      }
      if (isActivityStartAllowedOnDisplay.call(this, displayId, intent, resolvedType, userId)) {
        return true;
      }
      if (isAllowedOnTrackedDisplay(Number(displayId), callingUid)) {
        log(`allow_atms_activity_start displayId=${displayId} uid=${callingUid} userId=${userId}`);
        return true;
      }
      return false;
    };
    methods.add(METHOD_ATMS_START_ALLOWED);
    log("hook_installed method=ActivityTaskManagerService.isActivityStartAllowedOnDisplay");

    const RootWindowContainer = Java.use("com.android.server.wm.RootWindowContainer");
    const canLaunchOnDisplay = RootWindowContainer.canLaunchOnDisplay.overload(
      "com.android.server.wm.ActivityRecord",
      "int"
    );
    canLaunchOnDisplay.implementation = function (activityRecord: any, displayId: number): boolean {
      try {
        const packageName = activityRecord === null
          ? "" : String(activityRecord.packageName.value);
        const launchedFromUid = activityRecord === null
          ? Number(Binder.getCallingUid()) : Number(activityRecord.launchedFromUid.value);
        if (isHostUid(launchedFromUid)) {
          bindManagedTargetDisplay(
            packageName, Number(displayId), "RootWindowContainer.canLaunchOnDisplay");
        }
      } catch (error) {
        log(`root_managed_target_bind_failed displayId=${displayId} error=${error}`);
      }
      if (canLaunchOnDisplay.call(this, activityRecord, displayId)) {
        return true;
      }
      let callingUid = Number(Binder.getCallingUid());
      try {
        const launchedFromUid = Number(activityRecord.launchedFromUid.value);
        if (launchedFromUid > 0) {
          callingUid = launchedFromUid;
        }
      } catch {
        // Keep Binder caller when launchedFromUid is unavailable.
      }
      if (isAllowedOnTrackedDisplay(Number(displayId), callingUid)) {
        log(`allow_root_launch displayId=${displayId} uid=${callingUid}`);
        return true;
      }
      return false;
    };
    methods.add(METHOD_ROOT_CAN_LAUNCH);
    log("hook_installed method=RootWindowContainer.canLaunchOnDisplay");
  }

  function installInputHooks(methods: Set<string>): void {
    const InputManagerService = Java.use("com.android.server.input.InputManagerService");
    const injectInputEvent = InputManagerService.injectInputEvent.overload(
      "android.view.InputEvent",
      "int"
    );
    injectInputEvent.implementation = function (inputEvent: any, mode: number): boolean {
      const displayId = getInputEventDisplayId(inputEvent);
      const callingUid = Number(Binder.getCallingUid());
      if (isHostOnTrackedDisplay(displayId, callingUid)
          || isLauncherOnTrackedDisplay(displayId, callingUid)) {
        const token = Binder.clearCallingIdentity();
        try {
          return Boolean(injectInputEvent.call(this, inputEvent, mode));
        } finally {
          Binder.restoreCallingIdentity(token);
        }
      }
      return Boolean(injectInputEvent.call(this, inputEvent, mode));
    };
    methods.add(METHOD_INPUT_INJECT);
    log("hook_installed method=InputManagerService.injectInputEvent");

    const injectInputEventToTarget = InputManagerService.injectInputEventToTarget.overload(
      "android.view.InputEvent",
      "int",
      "int"
    );
    injectInputEventToTarget.implementation = function (
      inputEvent: any,
      mode: number,
      targetUid: number
    ): boolean {
      const displayId = getInputEventDisplayId(inputEvent);
      const callingUid = Number(Binder.getCallingUid());
      if (isHostOnTrackedDisplay(displayId, callingUid)
          || isLauncherOnTrackedDisplay(displayId, callingUid)) {
        const token = Binder.clearCallingIdentity();
        try {
          return Boolean(injectInputEventToTarget.call(this, inputEvent, mode, targetUid));
        } finally {
          Binder.restoreCallingIdentity(token);
        }
      }
      return Boolean(injectInputEventToTarget.call(this, inputEvent, mode, targetUid));
    };
    methods.add(METHOD_INPUT_INJECT_TO_TARGET);
    log("hook_installed method=InputManagerService.injectInputEventToTarget");
  }

  function installTaskHooks(methods: Set<string>): void {
    const ActivityManagerService = Java.use("com.android.server.am.ActivityManagerService");
    const getTasks = ActivityManagerService.getTasks.overload("int");
    getTasks.implementation = function (maxNum: number): any {
      const callingUid = Number(Binder.getCallingUid());
      if (isFloatingRuntimeEnabled(SystemProperties) && isHostUid(callingUid)) {
        log(`allow_get_tasks uid=${callingUid} maxNum=${maxNum}`);
        const token = Binder.clearCallingIdentity();
        try {
          return getTasks.call(this, maxNum);
        } finally {
          Binder.restoreCallingIdentity(token);
        }
      }
      return getTasks.call(this, maxNum);
    };
    methods.add(METHOD_AM_GET_TASKS);
    log("hook_installed method=ActivityManagerService.getTasks");

    const removeTask = ActivityManagerService.removeTask.overload("int");
    removeTask.implementation = function (taskId: number): boolean {
      const callingUid = Number(Binder.getCallingUid());
      if (isFloatingRuntimeEnabled(SystemProperties) && isHostUid(callingUid)) {
        log(`allow_remove_task uid=${callingUid} taskId=${taskId}`);
        const token = Binder.clearCallingIdentity();
        try {
          return Boolean(removeTask.call(this, taskId));
        } finally {
          Binder.restoreCallingIdentity(token);
        }
      }
      return Boolean(removeTask.call(this, taskId));
    };
    methods.add(METHOD_AM_REMOVE_TASK);
    log("hook_installed method=ActivityManagerService.removeTask");
  }

  resolveHostUids();
  recoverExistingDisplays();
  const installedMethods = new Set<string>();
  installDisplayHooks(installedMethods);
  installActivityStartHooks(installedMethods);
  installInputHooks(installedMethods);
  installTaskHooks(installedMethods);

  if (!hasRequiredMethods(installedMethods)) {
    throw new Error(`ActivityView Android 13 hook methods incomplete: ${methodMarker(installedMethods)}`);
  }
  markHookInstalled(SystemProperties, installedMethods);
  markNativeRuntimeAvailable(SystemProperties, installedMethods);
  log(`shared_hooks_installed version=${HOOK_VERSION} methods=${methodMarker(installedMethods)}`);
  log(`runtime_switches floating=${isFloatingRuntimeEnabled(SystemProperties)}`
    + ` native=${isNativeRuntimeEnabled(SystemProperties)}`);
}

log(`pid=${Process.id} arch=${Process.arch}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    installHook();
  });
}

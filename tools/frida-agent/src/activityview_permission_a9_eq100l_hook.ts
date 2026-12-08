import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ACTIVITYVIEW_HOOK] profile=A9_EQ100L";
const HOOK_PROFILE = "A9_EQ100L";
const LAUNCHER_PACKAGES = [
  "com.zzh.launcher50s.alpha"
];
const FLOATING_HOST_PACKAGES = ["com.zzh.superlingfans"];
const LEGACY_DISPLAY_NAME = "LegacyActivityView";
const FLOATING_DISPLAY_NAME_PREFIX = "ActivityViewVirtualDisplay";
const SYSTEM_UID = 1000;
const SYSTEM_PACKAGE_NAME = "android";
const VIRTUAL_DISPLAY_FLAG_SUPPORTS_TOUCH = 0x40;
const VIRTUAL_DISPLAY_FLAG_TRUSTED = 0x400;
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__";
const GLOBAL_METHODS_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__";
const PROP_HOOK_STATE = "debug.lf.av_hook_state";
const PROP_HOOK_PID = "debug.lf.av_hook_pid";
const PROP_HOOK_VERSION = "debug.lf.av_hook_version";
const PROP_HOOK_METHODS = "debug.lf.av_hook_methods";
const PROP_HOOK_PROFILE = "debug.lf.av_hook_profile";
const PROP_HOOK_VALUE_INSTALLED = "installed";
const PROP_FLOATING_ENABLED = "debug.lf.floating_av_enabled";
const PROP_FLOATING_DISPLAY_IDS = "debug.lf.floating_av_displays";
const PROP_FLOATING_TARGETS = "debug.lf.floating_av_targets";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LINGFANS_AV_PERMISSION", `[A9_EQ100L] ${message}`);
  } catch (_error) {
    // stdout remains available during direct injection.
  }
}

function containsLauncherPackage(packages: string[] | null): boolean {
  if (packages === null) {
    return false;
  }
  for (let index = 0; index < packages.length; index += 1) {
    if (LAUNCHER_PACKAGES.indexOf(String(packages[index])) >= 0) {
      return true;
    }
  }
  return false;
}

function hasLauncherPackageName(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  return LAUNCHER_PACKAGES.indexOf(String(value)) >= 0;
}

function containsFloatingHostPackage(packages: string[] | null): boolean {
  return packages !== null
    && packages.some((packageName) => FLOATING_HOST_PACKAGES.indexOf(String(packageName)) >= 0);
}

function hasFloatingHostPackageName(value: unknown): boolean {
  return value !== null && value !== undefined
    && FLOATING_HOST_PACKAGES.indexOf(String(value)) >= 0;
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

function isLegacyDisplayName(value: unknown): boolean {
  return String(value) === LEGACY_DISPLAY_NAME;
}

function isFloatingDisplayName(value: unknown): boolean {
  return String(value).startsWith(FLOATING_DISPLAY_NAME_PREFIX);
}

function isHookMarkedInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  return globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION
    && globals["__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__"] === HOOK_PROFILE;
}

function methodMarkerForProp(methods: Set<string>): string {
  if (isAndroid9Runtime()) {
    const tokens: string[] = [];
    if (methods.has("d") || methods.has("a9_display_createVirtualDisplayInternal")) {
      tokens.push("d");
    }
    if (methods.has("bd") || methods.has("a9_display_handleBinderDiedLocked")) {
      tokens.push("bd");
    }
    if (methods.has("vbd") || methods.has("a9_display_virtualDisplayDevice_binderDied")) {
      tokens.push("vbd");
    }
    if (methods.has("a") || methods.has("a9_am_isCallerAllowedToLaunchOnDisplay")) {
      tokens.push("a");
    }
    if (methods.has("w") || methods.has("a9_wm_isCallerAllowedToLaunchOnDisplay")) {
      tokens.push("w");
    }
    if (methods.has("i") || methods.has("a9_input_createInputForwarder")) {
      tokens.push("i");
    }
    if (methods.has("ip") || methods.has("a9_input_checkInjectEventsPermission")) {
      tokens.push("ip");
    }
    if (methods.has("c") || methods.has("a9_activity_display_capability")) {
      tokens.push("c");
    }
    if (methods.has("t") || methods.has("a9_task_display_capability")) {
      tokens.push("t");
    }
    return `a9:${tokens.join(",")}`;
  }
  return Array.from(methods).sort().join(",");
}

function markHookInstalled(SystemProperties: any, methods: Set<string>): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  globals["__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__"] = HOOK_PROFILE;
  const methodMarker = methodMarkerForProp(methods);
  globals[GLOBAL_METHODS_FLAG] = methodMarker;
  try {
    SystemProperties.set(PROP_HOOK_STATE, PROP_HOOK_VALUE_INSTALLED);
    SystemProperties.set(PROP_HOOK_PID, String(Process.id));
    SystemProperties.set(PROP_HOOK_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_HOOK_METHODS, methodMarker);
    SystemProperties.set(PROP_HOOK_PROFILE, HOOK_PROFILE);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function getMarkedMethods(): Set<string> {
  const globals = globalThis as Record<string, unknown>;
  const raw = globals[GLOBAL_METHODS_FLAG];
  const methods = new Set<string>();
  if (typeof raw !== "string") {
    return methods;
  }
  raw.split(",").forEach((method) => {
    let normalized = method.trim();
    const colonIndex = normalized.indexOf(":");
    if (colonIndex >= 0 && colonIndex + 1 < normalized.length) {
      normalized = normalized.substring(colonIndex + 1);
    }
    if (normalized.length > 0) {
      methods.add(normalized);
    }
  });
  return methods;
}

function getAndroidMajorVersion(): number {
  const raw = String(Java.androidVersion || "");
  const first = raw.split(".")[0];
  const parsed = Number(first);
  return Number.isFinite(parsed) ? parsed : -1;
}

function isAndroid9Runtime(): boolean {
  return getAndroidMajorVersion() === 9;
}

function argumentTypeName(argumentType: unknown): string {
  try {
    const typed = argumentType as { className?: unknown; name?: unknown };
    if (typed.className !== undefined) {
      return String(typed.className);
    }
    if (typed.name !== undefined) {
      return String(typed.name);
    }
  } catch {
    // Fall through to the generic representation.
  }
  return String(argumentType);
}

function findAndroid9LaunchCheckArgs(argumentTypes: string[]): {
  callingPidIndex: number;
  callingUidIndex: number;
  launchDisplayIdIndex: number;
} | null {
  const activityInfoIndex = argumentTypes.indexOf("android.content.pm.ActivityInfo");
  if (activityInfoIndex < 0) {
    return null;
  }
  const intIndexes: number[] = [];
  for (let index = 0; index < activityInfoIndex; index += 1) {
    if (argumentTypes[index] === "int") {
      intIndexes.push(index);
    }
  }
  if (intIndexes.length < 3) {
    return null;
  }
  return {
    callingPidIndex: intIndexes[0],
    callingUidIndex: intIndexes[1],
    launchDisplayIdIndex: intIndexes[2]
  };
}

function hasAndroid9RequiredMethods(methods: Set<string>): boolean {
  return (methods.has("d") || methods.has("a9_display_createVirtualDisplayInternal"))
    && (methods.has("bd") || methods.has("a9_display_handleBinderDiedLocked"))
    && (methods.has("vbd") || methods.has("a9_display_virtualDisplayDevice_binderDied"))
    && (
      methods.has("a")
      || methods.has("w")
      || methods.has("a9_am_isCallerAllowedToLaunchOnDisplay")
      || methods.has("a9_wm_isCallerAllowedToLaunchOnDisplay")
    )
    && (methods.has("i") || methods.has("a9_input_createInputForwarder"))
    && (methods.has("ip") || methods.has("a9_input_checkInjectEventsPermission"));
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
    if (isAndroid9Runtime() && !hasAndroid9RequiredMethods(markedMethods)) {
      throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(markedMethods).sort().join(",")}`);
    }
    markHookInstalled(SystemProperties, markedMethods);
    log("hooks_already_installed");
    return;
  }

  const packageManager = AppGlobals.getPackageManager();
  const launcherUidCache = new Set<number>();
  const checkedLauncherUidCache = new Map<number, boolean>();
  const floatingHostUidCache = new Set<number>();
  const checkedFloatingHostUidCache = new Map<number, boolean>();
  const legacyDisplayIds = new Set<number>();
  const floatingDisplayIds = new Set<number>();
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

  function callbackBinder(value: any): any {
    if (value === null || value === undefined) {
      return null;
    }
    try {
      return value.asBinder !== undefined ? value.asBinder() : value;
    } catch {
      return null;
    }
  }

  function virtualDisplayDeviceForToken(adapter: any, callbackToken: any): any {
    try {
      const binder = callbackBinder(callbackToken);
      if (adapter === null || adapter === undefined || binder === null) {
        return null;
      }
      return adapter.mVirtualDisplayDevices.value.get(binder);
    } catch {
      return null;
    }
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

  function resolveAllowedUids(): void {
    for (let index = 0; index < LAUNCHER_PACKAGES.length; index += 1) {
      const packageName = LAUNCHER_PACKAGES[index];
      try {
        const uid = packageManager.getPackageUid(packageName, 0, 0);
        if (uid >= 0) {
          launcherUidCache.add(uid);
          checkedLauncherUidCache.set(uid, true);
        }
      } catch (error) {
        log(`launcher_uid_resolve_failed package=${packageName} error=${error}`);
      }
    }
    for (let index = 0; index < FLOATING_HOST_PACKAGES.length; index += 1) {
      const packageName = FLOATING_HOST_PACKAGES[index];
      try {
        const uid = packageManager.getPackageUid(packageName, 0, 0);
        if (uid >= 0) {
          floatingHostUidCache.add(uid);
          checkedFloatingHostUidCache.set(uid, true);
        }
      } catch (error) {
        log(`floating_host_uid_resolve_failed package=${packageName} error=${error}`);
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

  function isLauncherUid(uid: number): boolean {
    if (launcherUidCache.has(uid)) {
      return true;
    }
    const cached = checkedLauncherUidCache.get(uid);
    if (cached !== undefined) {
      return cached;
    }
    const matched = containsLauncherPackage(packagesForUid(uid));
    checkedLauncherUidCache.set(uid, matched);
    if (matched) {
      launcherUidCache.add(uid);
    }
    return matched;
  }

  function isFloatingHostUid(uid: number): boolean {
    if (floatingHostUidCache.has(uid)) {
      return true;
    }
    const cached = checkedFloatingHostUidCache.get(uid);
    if (cached !== undefined) {
      return cached;
    }
    const matched = containsFloatingHostPackage(packagesForUid(uid));
    checkedFloatingHostUidCache.set(uid, matched);
    if (matched) {
      floatingHostUidCache.add(uid);
    }
    return matched;
  }

  function floatingEnabled(): boolean {
    return String(SystemProperties.get(PROP_FLOATING_ENABLED, "0")) === "1";
  }

  function tryTrackDisplayId(value: unknown, reason: string): void {
    try {
      if (value === null || value === undefined) {
        return;
      }
      const directDisplayId = Number(value);
      const displayId = Number.isFinite(directDisplayId)
        ? directDisplayId
        : Number((value as any).getDisplay().getDisplayId());
      if (displayId > 0 && !legacyDisplayIds.has(displayId)) {
        legacyDisplayIds.add(displayId);
        log(`track_legacy_display reason=${reason} displayId=${displayId}`);
      }
    } catch (error) {
      log(`track_legacy_display_failed reason=${reason} class=${safeClassName(value)} error=${error}`);
    }
  }

  function tryTrackFloatingDisplayId(value: unknown, reason: string): void {
    try {
      if (value === null || value === undefined) {
        return;
      }
      const directDisplayId = Number(value);
      const displayId = Number.isFinite(directDisplayId)
        ? directDisplayId
        : Number((value as any).getDisplay().getDisplayId());
      if (displayId > 0 && !floatingDisplayIds.has(displayId)) {
        floatingDisplayIds.add(displayId);
        publishFloatingDisplayIds();
        log(`track_floating_display reason=${reason} displayId=${displayId}`);
      }
    } catch (error) {
      log(`track_floating_display_failed reason=${reason} class=${safeClassName(value)} error=${error}`);
    }
  }

  function isAllowedDisplay(displayId: number): boolean {
    return displayId > 0 && legacyDisplayIds.has(displayId);
  }

  function eventDisplayId(event: unknown): number {
    try {
      return Number((event as any).getDisplayId());
    } catch {
      return -1;
    }
  }

  function shouldAllowLauncherDisplay(displayId: number, uid: number): boolean {
    return isLauncherUid(uid) && isAllowedDisplay(displayId);
  }

  function shouldAllowFloatingHostDisplay(displayId: number, uid: number): boolean {
    return floatingEnabled() && isFloatingHostUid(uid)
      && displayId > 0 && floatingDisplayIds.has(displayId);
  }

  function managedTargetDisplayId(uid: number): number {
    for (const packageName of packagesForUid(uid) || []) {
      const displayId = managedTargetDisplays.get(packageName);
      if (displayId !== undefined && floatingDisplayIds.has(displayId)) {
        return displayId;
      }
    }
    return -1;
  }

  function shouldAllowManagedTargetDisplay(displayId: number, uid: number): boolean {
    return floatingEnabled() && displayId > 0 && managedTargetDisplayId(uid) === displayId;
  }

  function isManagedTargetForDisplay(packageName: string, displayId: number): boolean {
    if (packageName.length === 0) {
      return false;
    }
    if (!legacyDisplayIds.has(displayId) && !floatingDisplayIds.has(displayId)) {
      return false;
    }
    return managedTargetDisplays.get(packageName) === displayId;
  }

  function bindManagedTarget(activityInfo: any, displayId: number, callingUid: number): void {
    if (activityInfo === null) {
      return;
    }
    if (!shouldAllowLauncherDisplay(displayId, callingUid)
        && !shouldAllowFloatingHostDisplay(displayId, callingUid)) {
      return;
    }
    const packageName = String(activityInfo.packageName.value);
    if (packageName.length === 0) {
      return;
    }
    const previousDisplayId = managedTargetDisplays.get(packageName);
    managedTargetDisplays.set(packageName, displayId);
    publishManagedTargets();
    if (previousDisplayId !== displayId) {
      log(`managed_target_bound package=${packageName} displayId=${displayId}`);
    }
  }

  // Android 9 落屏判定 canPlaceEntityOnDisplay 要求 resizeable 或副屏配置与全局一致，
  // 高德地图手机版这类非 resizeable 应用会被静默改到主屏全屏。对已登记的托管目标放行。
  function installManagedTargetDisplayCapability(methods: Set<string>): void {
    if (methods.has("a9_activity_display_capability")) {
      return;
    }
    try {
      const ActivityRecord = Java.use("com.android.server.am.ActivityRecord");
      const canBeLaunchedOnDisplay = ActivityRecord.canBeLaunchedOnDisplay.overload("int");
      canBeLaunchedOnDisplay.implementation = function (displayId: number): boolean {
        if (canBeLaunchedOnDisplay.call(this, displayId)) {
          return true;
        }
        try {
          const packageName = String(this.packageName.value);
          if (isManagedTargetForDisplay(packageName, Number(displayId))) {
            log(`allow_managed_activity_on_display package=${packageName}`
              + ` displayId=${displayId}`);
            return true;
          }
        } catch (error) {
          log(`managed_activity_display_capability_failed error=${error}`);
        }
        return false;
      };
      methods.add("a9_activity_display_capability");
      log("hook_installed api=android9 method=ActivityRecord.canBeLaunchedOnDisplay");
    } catch (error) {
      log(`android9_activity_display_capability_unavailable error=${error}`);
    }
  }

  function installManagedTaskDisplayCapability(methods: Set<string>): void {
    if (methods.has("a9_task_display_capability")) {
      return;
    }
    try {
      const TaskRecord = Java.use("com.android.server.am.TaskRecord");
      const canBeLaunchedOnDisplay = TaskRecord.canBeLaunchedOnDisplay.overload("int");
      canBeLaunchedOnDisplay.implementation = function (displayId: number): boolean {
        if (canBeLaunchedOnDisplay.call(this, displayId)) {
          return true;
        }
        try {
          let packageName = "";
          const topActivity = this.getTopActivity();
          if (topActivity !== null) {
            packageName = String(topActivity.packageName.value);
          } else if (this.realActivity.value !== null) {
            packageName = String(this.realActivity.value.getPackageName());
          }
          if (isManagedTargetForDisplay(packageName, Number(displayId))) {
            log(`allow_managed_task_on_display package=${packageName}`
              + ` displayId=${displayId}`);
            return true;
          }
        } catch (error) {
          log(`managed_task_display_capability_failed error=${error}`);
        }
        return false;
      };
      methods.add("a9_task_display_capability");
      log("hook_installed api=android9 method=TaskRecord.canBeLaunchedOnDisplay");
    } catch (error) {
      log(`android9_task_display_capability_unavailable error=${error}`);
    }
  }

  function installAndroid9Hooks(methods: Set<string>): number {
    const beforeCount = methods.size;
    let DisplayManagerService: any;
    let ActivityStackSupervisor: any;
    let ActivityTaskSupervisor: any;
    let InputManagerService: any;
    try {
      DisplayManagerService = Java.use("com.android.server.display.DisplayManagerService");
    } catch (error) {
      log(`android9_display_service_unavailable error=${error}`);
    }
    try {
      ActivityStackSupervisor = Java.use("com.android.server.am.ActivityStackSupervisor");
    } catch (error) {
      log(`android9_activity_stack_supervisor_unavailable error=${error}`);
    }
    try {
      ActivityTaskSupervisor = Java.use("com.android.server.wm.ActivityTaskSupervisor");
    } catch (error) {
      log(`android9_activity_task_supervisor_unavailable error=${error}`);
    }
    try {
      InputManagerService = Java.use("com.android.server.input.InputManagerService");
    } catch (error) {
      log(`android9_input_service_unavailable error=${error}`);
    }

    if (DisplayManagerService !== undefined) {
      try {
        const createVirtualDisplayInternal = DisplayManagerService.createVirtualDisplayInternal.overload(
          "android.hardware.display.IVirtualDisplayCallback",
          "android.media.projection.IMediaProjection",
          "int",
          "java.lang.String",
          "java.lang.String",
          "int",
          "int",
          "int",
          "android.view.Surface",
          "int",
          "java.lang.String"
        );
        createVirtualDisplayInternal.implementation = function (
          callback: any,
          projection: unknown,
          callingUid: number,
          packageName: unknown,
          name: unknown,
          width: number,
          height: number,
          densityDpi: number,
          surface: unknown,
          flags: number,
          uniqueId: unknown
        ): number {
          const nativeRequest = hasLauncherPackageName(packageName) && isLegacyDisplayName(name);
          const floatingRequest = floatingEnabled()
            && hasFloatingHostPackageName(packageName) && isFloatingDisplayName(name);
          if (nativeRequest || floatingRequest) {
            const virtualDisplayAdapter = floatingRequest
              ? this.mVirtualDisplayAdapter.value : null;
            const previousDeviceIndices = floatingRequest
              ? virtualDisplayDeviceIndices(virtualDisplayAdapter) : new Set<number>();
            const patchedFlags = flags | VIRTUAL_DISPLAY_FLAG_SUPPORTS_TOUCH
              | VIRTUAL_DISPLAY_FLAG_TRUSTED;
            if (patchedFlags !== flags) {
              log(`patch_a9_create_virtual_display package=${packageName} name=${name} flags=${flags} patchedFlags=${patchedFlags}`);
            }
            const result = createVirtualDisplayInternal.call(
              this,
              callback,
              projection,
              SYSTEM_UID,
              SYSTEM_PACKAGE_NAME,
              name,
              width,
              height,
              densityDpi,
              surface,
              patchedFlags,
              uniqueId
            );
            if (floatingRequest) {
              tryTrackFloatingDisplayId(result, "a9_createVirtualDisplayInternal");
              trackFloatingDisplayDevice(
                findCreatedVirtualDisplayDevice(virtualDisplayAdapter, previousDeviceIndices),
                Number(result));
            } else {
              tryTrackDisplayId(result, "a9_createVirtualDisplayInternal");
            }
            return Number(result);
          }
          return Number(createVirtualDisplayInternal.call(
            this,
            callback,
            projection,
            callingUid,
            packageName,
            name,
            width,
            height,
            densityDpi,
            surface,
            flags,
            uniqueId
          ));
        };
        methods.add("a9_display_createVirtualDisplayInternal");
        log("hook_installed api=android9 method=createVirtualDisplayInternal");

        const VirtualDisplayAdapter = Java.use("com.android.server.display.VirtualDisplayAdapter");
        const releaseVirtualDisplayLocked = VirtualDisplayAdapter.releaseVirtualDisplayLocked.overload(
          "android.os.IBinder");
        releaseVirtualDisplayLocked.implementation = function (callbackToken: any): any {
          const device = releaseVirtualDisplayLocked.call(this, callbackToken);
          cleanupFloatingDisplayDevice(device, "releaseVirtualDisplayLocked");
          return device;
        };
        methods.add("a9_display_releaseVirtualDisplayLocked");
        log("hook_installed api=android9 method=VirtualDisplayAdapter.releaseVirtualDisplayLocked");

        const handleBinderDiedLocked = VirtualDisplayAdapter.handleBinderDiedLocked.overload(
          "android.os.IBinder");
        handleBinderDiedLocked.implementation = function (callbackToken: any): void {
          const device = virtualDisplayDeviceForToken(this, callbackToken);
          try {
            handleBinderDiedLocked.call(this, callbackToken);
          } finally {
            cleanupFloatingDisplayDevice(device, "handleBinderDiedLocked");
          }
        };
        methods.add("a9_display_handleBinderDiedLocked");
        log("hook_installed api=android9 method=VirtualDisplayAdapter.handleBinderDiedLocked");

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
        methods.add("a9_display_virtualDisplayDevice_binderDied");
        log("hook_installed api=android9 method=VirtualDisplayDevice.binderDied");
      } catch (error) {
        log(`android9_createVirtualDisplayInternal_hook_unavailable error=${error}`);
      }
    }

    if (ActivityStackSupervisor !== undefined) {
      try {
        const isCallerAllowedToLaunchOnDisplay = ActivityStackSupervisor.isCallerAllowedToLaunchOnDisplay.overload(
          "int",
          "int",
          "int",
          "android.content.pm.ActivityInfo"
        );
        isCallerAllowedToLaunchOnDisplay.implementation = function (
          callingPid: number,
          callingUid: number,
          launchDisplayId: number,
          activityInfo: any
        ): boolean {
          bindManagedTarget(activityInfo, launchDisplayId, callingUid);
          const original = isCallerAllowedToLaunchOnDisplay.call(
            this,
            callingPid,
            callingUid,
            launchDisplayId,
            activityInfo
          );
          if (original) {
            return true;
          }
          if (shouldAllowLauncherDisplay(launchDisplayId, callingUid)
              || shouldAllowFloatingHostDisplay(launchDisplayId, callingUid)
              || shouldAllowManagedTargetDisplay(launchDisplayId, callingUid)) {
            log(`allow_a9_am_activity_start displayId=${launchDisplayId} uid=${callingUid}`);
            return true;
          }
          return false;
        };
        methods.add("a9_am_isCallerAllowedToLaunchOnDisplay");
        log("hook_installed api=android9 method=isCallerAllowedToLaunchOnDisplay");
        log("android9_am_signature_installed signature=int,int,int,android.content.pm.ActivityInfo");
      } catch (error) {
        log(`android9_isCallerAllowedToLaunchOnDisplay_hook_unavailable error=${error}`);
      }
    }

    try {
      const ActivityManagerService = Java.use("com.android.server.am.ActivityManagerService");
      const getTasks = ActivityManagerService.getTasks.overload("int");
      getTasks.implementation = function (maxNum: number): any {
        if (floatingEnabled() && isFloatingHostUid(Number(Binder.getCallingUid()))) {
          const token = Binder.clearCallingIdentity();
          try {
            return getTasks.call(this, maxNum);
          } finally {
            Binder.restoreCallingIdentity(token);
          }
        }
        return getTasks.call(this, maxNum);
      };
      methods.add("a9_am_getTasks");
      log("hook_installed api=android9 method=ActivityManagerService.getTasks");

      const getAllStackInfos = ActivityManagerService.getAllStackInfos.overload();
      getAllStackInfos.implementation = function (): any {
        if (floatingEnabled() && isFloatingHostUid(Number(Binder.getCallingUid()))) {
          const token = Binder.clearCallingIdentity();
          try {
            return getAllStackInfos.call(this);
          } finally {
            Binder.restoreCallingIdentity(token);
          }
        }
        return getAllStackInfos.call(this);
      };
      methods.add("a9_am_getAllStackInfos");
      log("hook_installed api=android9 method=ActivityManagerService.getAllStackInfos");

      const enforceCallerPermission = ActivityManagerService
        .enforceCallerIsRecentsOrHasPermission.overload("java.lang.String", "java.lang.String");
      enforceCallerPermission.implementation = function (
        permission: unknown,
        functionName: unknown,
      ): void {
        const permissionName = String(permission);
        const callingUid = Number(Binder.getCallingUid());
        if (permissionName === "android.permission.REMOVE_TASKS"
            && floatingEnabled() && isFloatingHostUid(callingUid)) {
          log(`allow_remove_tasks uid=${callingUid} function=${String(functionName)}`);
          return;
        }
        enforceCallerPermission.call(this, permission, functionName);
      };
      methods.add("a9_am_removeTasksPermission");
      log("hook_installed api=android9 method=enforceCallerIsRecentsOrHasPermission");
    } catch (error) {
      log(`android9_task_query_hooks_unavailable error=${error}`);
    }

    if (ActivityTaskSupervisor !== undefined) {
      try {
        const overloads = ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay.overloads;
        let installed = false;
        for (let index = 0; index < overloads.length; index += 1) {
          const overload = overloads[index];
          const argumentTypes = overload.argumentTypes.map(argumentTypeName);
          const launchArgs = findAndroid9LaunchCheckArgs(argumentTypes);
          const signature = argumentTypes.join(",");
          if (launchArgs === null) {
            log(`android9_wm_signature_skip signature=${signature}`);
            continue;
          }
          overload.implementation = function (...args: unknown[]): boolean {
            const original = overload.call(this, ...args);
            if (original) {
              return true;
            }
            const callingUid = Number(args[launchArgs.callingUidIndex]);
            const launchDisplayId = Number(args[launchArgs.launchDisplayIdIndex]);
            if (shouldAllowLauncherDisplay(launchDisplayId, callingUid)
                || shouldAllowFloatingHostDisplay(launchDisplayId, callingUid)
                || shouldAllowManagedTargetDisplay(launchDisplayId, callingUid)) {
              log(`allow_a9_wm_activity_start displayId=${launchDisplayId} uid=${callingUid}`);
              return true;
            }
            return false;
          };
          installed = true;
          log(`android9_wm_signature_installed signature=${signature}`);
        }
        if (installed) {
          methods.add("a9_wm_isCallerAllowedToLaunchOnDisplay");
          log("hook_installed api=android9 method=wm.ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay");
        } else {
          log("android9_wm_signature_missing method=wm.ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay");
        }
      } catch (error) {
        log(`android9_wm_signature_missing error=${error}`);
      }
    }

    if (InputManagerService !== undefined) {
      try {
        const createInputForwarder = InputManagerService.createInputForwarder.overload("int");
        createInputForwarder.implementation = function (displayId: number): unknown {
          const callerUid = Binder.getCallingUid();
          if (shouldAllowLauncherDisplay(displayId, Number(callerUid))
              || shouldAllowFloatingHostDisplay(displayId, Number(callerUid))) {
            const token = Binder.clearCallingIdentity();
            try {
              return createInputForwarder.call(this, displayId);
            } finally {
              Binder.restoreCallingIdentity(token);
            }
          }
          return createInputForwarder.call(this, displayId);
        };
        methods.add("a9_input_createInputForwarder");
        log("hook_installed api=android9 method=createInputForwarder");
      } catch (error) {
        log(`android9_createInputForwarder_hook_unavailable error=${error}`);
      }

      try {
        const checkInjectEventsPermission = InputManagerService.checkInjectEventsPermission.overload("int", "int");
        checkInjectEventsPermission.implementation = function (injectorPid: number, injectorUid: number): boolean {
          const original = checkInjectEventsPermission.call(this, injectorPid, injectorUid);
          if (original) {
            return true;
          }
          if (isLauncherUid(injectorUid) || (floatingEnabled()
              && isFloatingHostUid(injectorUid))) {
            return true;
          }
          return false;
        };
        methods.add("a9_input_checkInjectEventsPermission");
        log("hook_installed api=android9 method=checkInjectEventsPermission");
      } catch (error) {
        log(`android9_checkInjectEventsPermission_hook_unavailable error=${error}`);
      }
    }

    installManagedTargetDisplayCapability(methods);
    installManagedTaskDisplayCapability(methods);

    const hasDisplayHook = methods.has("a9_display_createVirtualDisplayInternal");
    const hasAmStartHook = methods.has("a9_am_isCallerAllowedToLaunchOnDisplay");
    const hasWmStartHook = methods.has("a9_wm_isCallerAllowedToLaunchOnDisplay");
    const hasStartHook = hasAmStartHook || hasWmStartHook;
    const hasInputForwarderHook = methods.has("a9_input_createInputForwarder");
    const hasInjectPermissionHook = methods.has("a9_input_checkInjectEventsPermission");
    if (!hasDisplayHook || !hasStartHook || !hasInputForwarderHook || !hasInjectPermissionHook) {
      log(`android9_ready_incomplete display=${hasDisplayHook} start=${hasStartHook} amStart=${hasAmStartHook} wmStart=${hasWmStartHook} inputForwarder=${hasInputForwarderHook} injectPermission=${hasInjectPermissionHook}`);
    } else if (hasWmStartHook) {
      log("android9_start_profile_ready profile=wm_activity_task_supervisor");
    } else {
      log("android9_start_profile_ready profile=am_activity_stack_supervisor");
    }
    return methods.size - beforeCount;
  }

  resolveAllowedUids();
  publishFloatingDisplayIds();
  publishManagedTargets();
  const installedMethods = new Set<string>();
  const installedHookCount = installAndroid9Hooks(installedMethods);
  if (installedHookCount <= 0) {
    throw new Error("No ActivityView hook signatures were installed");
  }
  if (isAndroid9Runtime() && !hasAndroid9RequiredMethods(installedMethods)) {
    throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(installedMethods).sort().join(",")}`);
  }

  markHookInstalled(SystemProperties, installedMethods);
  log(`hooks_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION}`
    + ` count=${installedHookCount}`
    + ` methods=${Array.from(installedMethods).sort().join(",")}`);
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

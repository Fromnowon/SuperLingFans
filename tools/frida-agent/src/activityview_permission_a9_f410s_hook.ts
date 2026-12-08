import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ACTIVITYVIEW_HOOK] profile=A9_F410S";
const HOOK_PROFILE = "A9_F410S";
const LAUNCHER_HOST_PACKAGES = [
  "com.zzh.launcher50s.alpha"
];
const STANDALONE_HOST_PACKAGE = "com.zzh.superlingfans";
const LEGACY_DISPLAY_NAME = "LegacyActivityView";
const FLOATING_DISPLAY_NAME_PREFIX = "ActivityViewVirtualDisplay";
const SYSTEM_UID = 1000;
const SYSTEM_PACKAGE_NAME = "android";
const VIRTUAL_DISPLAY_FLAG_SUPPORTS_TOUCH = 0x40;
const VIRTUAL_DISPLAY_FLAG_DESTROY_CONTENT_ON_REMOVAL = 0x100;
const VIRTUAL_DISPLAY_FLAG_TRUSTED = 0x400;
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__";
const GLOBAL_METHODS_FLAG = "__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__";
const PROP_HOOK_STATE = "debug.lf.av_hook_state";
const PROP_HOOK_PID = "debug.lf.av_hook_pid";
const PROP_HOOK_VERSION = "debug.lf.av_hook_version";
const PROP_HOOK_METHODS = "debug.lf.av_hook_methods";
const PROP_HOOK_PROFILE = "debug.lf.av_hook_profile";
const PROP_FLOATING_ENABLED = "debug.lf.floating_av_enabled";
const PROP_NATIVE_ENABLED = "debug.lf.floating_av_native_enabled";
const PROP_FLOATING_TARGETS = "debug.lf.floating_av_targets";
const PROP_HOOK_VALUE_INSTALLED = "installed";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const LOG_TAG = "LINGFANS_ACTIVITYVIEW_HOOK";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i(LOG_TAG, message);
  } catch (_error) {
    // stdout remains available during direct injection.
  }
}

function containsPackage(packages: string[] | null, expectedPackage: string): boolean {
  if (packages === null) {
    return false;
  }
  for (let index = 0; index < packages.length; index += 1) {
    if (String(packages[index]) === expectedPackage) {
      return true;
    }
  }
  return false;
}

function isLauncherHostPackageName(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  return LAUNCHER_HOST_PACKAGES.indexOf(String(value)) >= 0;
}

function isStandaloneHostPackageName(value: unknown): boolean {
  return value !== null && value !== undefined
    && String(value) === STANDALONE_HOST_PACKAGE;
}

function isFloatingRuntimeEnabled(SystemProperties: any): boolean {
  return String(SystemProperties.get(PROP_FLOATING_ENABLED, "0")) === "1";
}

function isNativeRuntimeEnabled(SystemProperties: any): boolean {
  return String(SystemProperties.get(PROP_NATIVE_ENABLED, "0")) === "1";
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

function isManagedActivityViewDisplayName(value: unknown): boolean {
  const name = String(value);
  return name === LEGACY_DISPLAY_NAME || name.startsWith(FLOATING_DISPLAY_NAME_PREFIX);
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
    if (methods.has("u") || methods.has("a9_am_unregisterTaskStackListener")) {
      tokens.push("u");
    }
    if (methods.has("r") || methods.has("a9_display_releaseVirtualDisplayInternal")) {
      tokens.push("r");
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
    && (
      methods.has("a")
      || methods.has("w")
      || methods.has("a9_am_isCallerAllowedToLaunchOnDisplay")
      || methods.has("a9_wm_isCallerAllowedToLaunchOnDisplay")
    )
    && (methods.has("i") || methods.has("a9_input_createInputForwarder"))
    && (methods.has("ip") || methods.has("a9_input_checkInjectEventsPermission"))
    && (methods.has("u") || methods.has("a9_am_unregisterTaskStackListener"))
    && (methods.has("r") || methods.has("a9_display_releaseVirtualDisplayInternal"));
}

function installHook(): void {
  const Binder = Java.use("android.os.Binder");
  const AppGlobals = Java.use("android.app.AppGlobals");
  const SystemProperties = Java.use("android.os.SystemProperties");

  if (isHookMarkedInstalled()) {
    const markedMethods = getMarkedMethods();
    if (isAndroid9Runtime() && !hasAndroid9RequiredMethods(markedMethods)) {
      throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(markedMethods).sort().join(",")}`);
    }
    markHookInstalled(SystemProperties, markedMethods);
    log("hooks_already_installed");
    log(`hooks_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION} count=${markedMethods.size} methods=${Array.from(markedMethods).sort().join(",")}`);
    return;
  }

  const packageManager = AppGlobals.getPackageManager();
  if (String(SystemProperties.get(PROP_FLOATING_ENABLED, "")) === "") {
    SystemProperties.set(PROP_FLOATING_ENABLED, "0");
  }
  if (String(SystemProperties.get(PROP_NATIVE_ENABLED, "")) === "") {
    SystemProperties.set(PROP_NATIVE_ENABLED, "0");
  }
  const launcherHostUidCache = new Set<number>();
  const checkedLauncherHostUidCache = new Map<number, boolean>();
  const standaloneHostUidCache = new Set<number>();
  const checkedStandaloneHostUidCache = new Map<number, boolean>();
  const legacyDisplayIds = new Set<number>();
  const managedTargetDisplays = new Map<string, number>();

  function publishManagedTargets(): void {
    SystemProperties.set(
      PROP_FLOATING_TARGETS,
      Array.from(managedTargetDisplays.entries())
        .filter(([, displayId]) => legacyDisplayIds.has(displayId))
        .map(([packageName, displayId]) => `${packageName}=${displayId}`)
        .join(","));
  }

  function releaseManagedDisplay(displayId: number): void {
    legacyDisplayIds.delete(displayId);
    for (const [packageName, targetDisplayId] of managedTargetDisplays.entries()) {
      if (targetDisplayId === displayId) {
        managedTargetDisplays.delete(packageName);
      }
    }
    publishManagedTargets();
    log(`managed_display_released displayId=${displayId}`);
  }

  function bindManagedTargetDisplay(
    activityInfo: unknown,
    displayId: number,
    reason: string,
  ): void {
    if (activityInfo === null || activityInfo === undefined
        || !legacyDisplayIds.has(displayId)) {
      return;
    }
    try {
      const rawPackageName = (activityInfo as any).packageName;
      const packageName = String(rawPackageName.value === undefined
        ? rawPackageName : rawPackageName.value);
      if (packageName.length === 0) {
        return;
      }
      const previousDisplayId = managedTargetDisplays.get(packageName);
      managedTargetDisplays.set(packageName, displayId);
      if (previousDisplayId !== displayId) {
        publishManagedTargets();
        log(`managed_target_bound package=${packageName} displayId=${displayId} reason=${reason}`);
      }
    } catch (error) {
      log(`managed_target_bind_failed displayId=${displayId} reason=${reason} error=${error}`);
    }
  }

  function isManagedTargetForDisplay(packageName: string, displayId: number): boolean {
    if (packageName.length === 0 || !legacyDisplayIds.has(displayId)) {
      return false;
    }
    return managedTargetDisplays.get(packageName) === displayId;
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

  function resolveHostUids(): void {
    for (let index = 0; index < LAUNCHER_HOST_PACKAGES.length; index += 1) {
      const packageName = LAUNCHER_HOST_PACKAGES[index];
      try {
        const uid = packageManager.getPackageUid(packageName, 0, 0);
        if (uid >= 0) {
          launcherHostUidCache.add(uid);
          checkedLauncherHostUidCache.set(uid, true);
        }
      } catch (error) {
        log(`launcher_host_uid_resolve_failed package=${packageName} error=${error}`);
      }
    }
    try {
      const uid = packageManager.getPackageUid(STANDALONE_HOST_PACKAGE, 0, 0);
      if (uid >= 0) {
        standaloneHostUidCache.add(uid);
        checkedStandaloneHostUidCache.set(uid, true);
      }
    } catch (error) {
      log(`standalone_host_uid_resolve_failed package=${STANDALONE_HOST_PACKAGE} error=${error}`);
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

  function isLauncherHostUid(uid: number): boolean {
    if (launcherHostUidCache.has(uid)) {
      return true;
    }
    const cached = checkedLauncherHostUidCache.get(uid);
    if (cached !== undefined) {
      return cached;
    }
    const packages = packagesForUid(uid);
    const matched = LAUNCHER_HOST_PACKAGES.some(
      (packageName) => containsPackage(packages, packageName));
    checkedLauncherHostUidCache.set(uid, matched);
    if (matched) {
      launcherHostUidCache.add(uid);
    }
    return matched;
  }

  function isStandaloneHostUid(uid: number): boolean {
    if (standaloneHostUidCache.has(uid)) {
      return true;
    }
    const cached = checkedStandaloneHostUidCache.get(uid);
    if (cached !== undefined) {
      return cached;
    }
    const matched = containsPackage(packagesForUid(uid), STANDALONE_HOST_PACKAGE);
    checkedStandaloneHostUidCache.set(uid, matched);
    if (matched) {
      standaloneHostUidCache.add(uid);
    }
    return matched;
  }

  function isAuthorizedHostUid(uid: number): boolean {
    return (isLauncherHostUid(uid) && isNativeRuntimeEnabled(SystemProperties))
      || (isStandaloneHostUid(uid) && isFloatingRuntimeEnabled(SystemProperties));
  }

  function isAuthorizedHostPackage(packageName: unknown, uid: number): boolean {
    return (isLauncherHostPackageName(packageName) && isLauncherHostUid(uid)
        && isNativeRuntimeEnabled(SystemProperties))
      || (isStandaloneHostPackageName(packageName) && isStandaloneHostUid(uid)
        && isFloatingRuntimeEnabled(SystemProperties));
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

  function shouldAllowHostDisplay(displayId: number, uid: number): boolean {
    return isAuthorizedHostUid(uid) && isAllowedDisplay(displayId);
  }

  function installAndroid9Hooks(methods: Set<string>): number {
    const beforeCount = methods.size;
    let DisplayManagerService: any;
    let ActivityManagerService: any;
    let ActivityStackSupervisor: any;
    let ActivityTaskSupervisor: any;
    let InputManagerService: any;
    try {
      DisplayManagerService = Java.use("com.android.server.display.DisplayManagerService");
    } catch (error) {
      log(`android9_display_service_unavailable error=${error}`);
    }
    try {
      ActivityManagerService = Java.use("com.android.server.am.ActivityManagerService");
    } catch (error) {
      log(`android9_activity_manager_service_unavailable error=${error}`);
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
          callback: unknown,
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
          if (isAuthorizedHostPackage(packageName, Number(callingUid))
              && isManagedActivityViewDisplayName(name)) {
            const patchedFlags = flags | VIRTUAL_DISPLAY_FLAG_SUPPORTS_TOUCH
              | (isStandaloneHostPackageName(packageName)
                ? VIRTUAL_DISPLAY_FLAG_DESTROY_CONTENT_ON_REMOVAL : 0);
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
            tryTrackDisplayId(result, "a9_createVirtualDisplayInternal");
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
      } catch (error) {
        log(`android9_createVirtualDisplayInternal_hook_unavailable error=${error}`);
      }

      try {
        const releaseVirtualDisplayInternal = DisplayManagerService.releaseVirtualDisplayInternal
          .overload("android.os.IBinder");
        const getDisplayInfoInternal = DisplayManagerService.getDisplayInfoInternal
          .overload("int", "int");
        const cleanupReleasedDisplays = (service: any, reason: string): void => {
          const releasedDisplayIds: number[] = [];
          for (const displayId of legacyDisplayIds) {
            const displayInfo = getDisplayInfoInternal.call(service, displayId, SYSTEM_UID);
            if (displayInfo === null) {
              releasedDisplayIds.push(displayId);
            }
          }
          for (const displayId of releasedDisplayIds) {
            releaseManagedDisplay(displayId);
          }
          log(`managed_display_cleanup_checked reason=${reason}`
            + ` remaining=${Array.from(legacyDisplayIds).join(",") || "none"}`);
        };
        releaseVirtualDisplayInternal.implementation = function (token: unknown): void {
          releaseVirtualDisplayInternal.call(this, token);
          const service = Java.retain(this);
          cleanupReleasedDisplays(service, "immediate");
          setTimeout(() => {
            Java.perform(() => cleanupReleasedDisplays(service, "delayed"));
          }, 200);
        };
        methods.add("a9_display_releaseVirtualDisplayInternal");
        log("hook_installed api=android9 method=releaseVirtualDisplayInternal");
      } catch (error) {
        log(`android9_releaseVirtualDisplayInternal_hook_unavailable error=${error}`);
      }
    }

    if (ActivityManagerService !== undefined) {
      try {
        const unregisterTaskStackListener = ActivityManagerService.unregisterTaskStackListener
          .overload("android.app.ITaskStackListener");
        unregisterTaskStackListener.implementation = function (listener: unknown): void {
          const callerUid = Number(Binder.getCallingUid());
          if (isAuthorizedHostUid(callerUid)) {
            const token = Binder.clearCallingIdentity();
            try {
              unregisterTaskStackListener.call(this, listener);
              log(`allow_a9_am_unregister_task_stack_listener uid=${callerUid}`);
              return;
            } finally {
              Binder.restoreCallingIdentity(token);
            }
          }
          unregisterTaskStackListener.call(this, listener);
        };
        methods.add("a9_am_unregisterTaskStackListener");
        log("hook_installed api=android9 method=unregisterTaskStackListener");
      } catch (error) {
        log(`android9_unregisterTaskStackListener_hook_unavailable error=${error}`);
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
          activityInfo: unknown
        ): boolean {
          const original = isCallerAllowedToLaunchOnDisplay.call(
            this,
            callingPid,
            callingUid,
            launchDisplayId,
            activityInfo
          );
          if (shouldAllowHostDisplay(launchDisplayId, callingUid)) {
            bindManagedTargetDisplay(
              activityInfo, launchDisplayId, "ActivityStackSupervisor");
            if (!original) {
              log(`allow_a9_am_activity_start displayId=${launchDisplayId} uid=${callingUid}`);
            }
            return true;
          }
          return Boolean(original);
        };
        methods.add("a9_am_isCallerAllowedToLaunchOnDisplay");
        log("hook_installed api=android9 method=isCallerAllowedToLaunchOnDisplay");
        log("android9_am_signature_installed signature=int,int,int,android.content.pm.ActivityInfo");
      } catch (error) {
        log(`android9_isCallerAllowedToLaunchOnDisplay_hook_unavailable error=${error}`);
      }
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
            if (shouldAllowHostDisplay(launchDisplayId, callingUid)) {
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
          if (shouldAllowHostDisplay(displayId, callerUid)) {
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
          if (isAuthorizedHostUid(injectorUid)) {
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
    const hasTaskStackCleanupHook = methods.has("a9_am_unregisterTaskStackListener");
    const hasDisplayCleanupHook = methods.has("a9_display_releaseVirtualDisplayInternal");
    if (!hasDisplayHook || !hasStartHook || !hasInputForwarderHook
        || !hasInjectPermissionHook || !hasTaskStackCleanupHook || !hasDisplayCleanupHook) {
      log(`android9_ready_incomplete display=${hasDisplayHook} start=${hasStartHook}`
        + ` amStart=${hasAmStartHook} wmStart=${hasWmStartHook}`
        + ` inputForwarder=${hasInputForwarderHook}`
        + ` injectPermission=${hasInjectPermissionHook}`
        + ` taskStackCleanup=${hasTaskStackCleanupHook}`
        + ` displayCleanup=${hasDisplayCleanupHook}`);
    } else if (hasWmStartHook) {
      log("android9_start_profile_ready profile=wm_activity_task_supervisor");
    } else {
      log("android9_start_profile_ready profile=am_activity_stack_supervisor");
    }
    return methods.size - beforeCount;
  }

  resolveHostUids();
  const installedMethods = new Set<string>();
  const installedHookCount = installAndroid9Hooks(installedMethods);
  if (installedHookCount <= 0) {
    throw new Error("No ActivityView hook signatures were installed");
  }
  if (isAndroid9Runtime() && !hasAndroid9RequiredMethods(installedMethods)) {
    throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(installedMethods).sort().join(",")}`);
  }

  markHookInstalled(SystemProperties, installedMethods);
  log(`hooks_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION} count=${installedHookCount} methods=${Array.from(installedMethods).sort().join(",")}`);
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

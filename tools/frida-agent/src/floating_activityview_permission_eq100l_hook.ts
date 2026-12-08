import Java from "frida-java-bridge";


const TAG = "[LINGFANS_ACTIVITYVIEW_HOOK] profile=EQ100L_SHARED";
const PRIMARY_HOOK_PROFILE = "A9_EQ100L";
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
const GLOBAL_FLOATING_ROUTE_FLAG = "__LINGFANS_FLOATING_ACTIVITYVIEW_ROUTE_VERSION__";
const PROP_HOOK_STATE = "debug.lf.av_hook_state";
const PROP_HOOK_PID = "debug.lf.av_hook_pid";
const PROP_HOOK_VERSION = "debug.lf.av_hook_version";
const PROP_HOOK_METHODS = "debug.lf.av_hook_methods";
const PROP_HOOK_PROFILE = "debug.lf.av_hook_profile";
const PROP_HOOK_VALUE_INSTALLED = "installed";
const PROP_FLOATING_STATE = "debug.lf.floating_av_permission_state";
const PROP_FLOATING_PID = "debug.lf.floating_av_permission_pid";
const PROP_FLOATING_VERSION = "debug.lf.floating_av_permission_version";
const PROP_FLOATING_METHODS = "debug.lf.floating_av_permission_methods";
const PROP_FLOATING_PROFILE = "debug.lf.floating_av_permission_profile";
const PROP_FLOATING_ENABLED = "debug.lf.floating_av_enabled";
const PROP_NATIVE_ENABLED = "debug.lf.floating_av_native_enabled";
const PROP_FLOATING_DISPLAY_IDS = "debug.lf.floating_av_displays";
const PROP_FLOATING_TARGETS = "debug.lf.floating_av_targets";
const PRIMARY_RUNTIME_VERSION_PATTERN = /^(?:opensource-)?activityview_permission_a9_eq100l_hook@[0-9a-f]{16}$/;
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LINGFANS_AV_PERMISSION", message);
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
  if (packages === null) {
    return false;
  }
  return packages.some((packageName) => FLOATING_HOST_PACKAGES.indexOf(String(packageName)) >= 0);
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
    if (methods.has("r") || methods.has("a9_activity_starter_display_route")) {
      tokens.push("r");
    }
    if (methods.has("f") || methods.has("a9_find_task_display_filter")) {
      tokens.push("f");
    }
    if (methods.has("c") || methods.has("a9_activity_display_capability")) {
      tokens.push("c");
    }
    if (methods.has("t") || methods.has("a9_task_display_capability")) {
      tokens.push("t");
    }
    if (methods.has("m") || methods.has("a9_managed_multi_resume")) {
      tokens.push("m");
    }
    return `a9:${tokens.join(",")}`;
  }
  return Array.from(methods).sort().join(",");
}

function markFloatingHookInstalled(SystemProperties: any, methods: Set<string>): void {
  const methodMarker = methodMarkerForProp(methods);
  try {
    SystemProperties.set(PROP_FLOATING_STATE, PROP_HOOK_VALUE_INSTALLED);
    SystemProperties.set(PROP_FLOATING_PID, String(Process.id));
    SystemProperties.set(PROP_FLOATING_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_FLOATING_METHODS, methodMarker);
    SystemProperties.set(PROP_FLOATING_PROFILE, "EQ100L");
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function parseMethodMarker(raw: unknown): Set<string> {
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

function hasPrimaryAndroid9RequiredMethods(methods: Set<string>): boolean {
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

function hasAndroid9RequiredMethods(methods: Set<string>): boolean {
  return hasPrimaryAndroid9RequiredMethods(methods)
    && (methods.has("r") || methods.has("a9_activity_starter_display_route"))
    && (methods.has("f") || methods.has("a9_find_task_display_filter"))
    && (methods.has("c") || methods.has("a9_activity_display_capability"))
    && (methods.has("t") || methods.has("a9_task_display_capability"));
}

function installHook(): void {
  const Binder = Java.use("android.os.Binder");
  const AppGlobals = Java.use("android.app.AppGlobals");
  const SystemProperties = Java.use("android.os.SystemProperties");

  const primaryRuntimeVersion = String(SystemProperties.get(PROP_HOOK_VERSION, ""));
  const remoteHookMatches = String(SystemProperties.get(PROP_HOOK_PID, "")) === String(Process.id)
    && PRIMARY_RUNTIME_VERSION_PATTERN.test(primaryRuntimeVersion)
    && String(SystemProperties.get(PROP_HOOK_PROFILE, "")) === PRIMARY_HOOK_PROFILE;
  const existingMarkedMethods = remoteHookMatches
    ? parseMethodMarker(String(SystemProperties.get(PROP_HOOK_METHODS, "")))
    : null;
  if (existingMarkedMethods === null
      || !hasPrimaryAndroid9RequiredMethods(existingMarkedMethods)) {
    throw new Error("required_f510c_activityview_runtime_missing");
  }

  if (String(SystemProperties.get(PROP_FLOATING_ENABLED, "")) === "") {
    SystemProperties.set(PROP_FLOATING_ENABLED, "0");
  }
  if (String(SystemProperties.get(PROP_NATIVE_ENABLED, "")) === "") {
    SystemProperties.set(PROP_NATIVE_ENABLED, "0");
  }

  const packageManager = AppGlobals.getPackageManager();
  const launcherUidCache = new Set<number>();
  const checkedLauncherUidCache = new Map<number, boolean>();
  const floatingHostUidCache = new Set<number>();
  const checkedFloatingHostUidCache = new Map<number, boolean>();
  const nativeDisplayIds = new Set<number>();
  const floatingDisplayIds = new Set<number>();

  function resolveLauncherUids(): void {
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

  function nativeEnabled(): boolean {
    return String(SystemProperties.get(PROP_NATIVE_ENABLED, "0")) === "1";
  }

  function floatingEnabled(): boolean {
    return String(SystemProperties.get(PROP_FLOATING_ENABLED, "0")) === "1";
  }

  function isTrackedFloatingDisplay(displayId: number): boolean {
    if (displayId <= 0) {
      return false;
    }
    floatingDisplayIds.clear();
    String(SystemProperties.get(PROP_FLOATING_DISPLAY_IDS, ""))
      .split(",")
      .map((value) => Number(value.trim()))
      .filter((value) => value > 0)
      .forEach((value) => floatingDisplayIds.add(value));
    return floatingDisplayIds.has(displayId);
  }

  function managedTargetDisplayIdForPackage(packageName: string): number {
    if (!floatingEnabled()) {
      return -1;
    }
    for (const mapping of String(SystemProperties.get(PROP_FLOATING_TARGETS, "")).split(",")) {
      const separator = mapping.lastIndexOf("=");
      if (separator <= 0 || mapping.substring(0, separator) !== packageName) {
        continue;
      }
      const displayId = Number(mapping.substring(separator + 1));
      return isTrackedFloatingDisplay(displayId) ? displayId : -1;
    }
    return -1;
  }

  function managedTargetDisplayId(uid: number): number {
    const uidPackages = packagesForUid(uid) || [];
    for (const packageName of uidPackages) {
      const displayId = managedTargetDisplayIdForPackage(packageName);
      if (displayId > 0) {
        return displayId;
      }
    }
    return -1;
  }

  function isManagedTargetUid(displayId: number, uid: number): boolean {
    return managedTargetDisplayId(uid) === displayId;
  }

  function tryTrackDisplayId(value: unknown, floating: boolean, reason: string): void {
    try {
      if (value === null || value === undefined) {
        return;
      }
      const directDisplayId = Number(value);
      const displayId = Number.isFinite(directDisplayId)
        ? directDisplayId
        : Number((value as any).getDisplay().getDisplayId());
      const displayIds = floating ? floatingDisplayIds : nativeDisplayIds;
      if (displayId > 0 && !displayIds.has(displayId)) {
        displayIds.add(displayId);
        log(`track_${floating ? "floating" : "native"}_display reason=${reason} displayId=${displayId}`);
      }
    } catch (error) {
      log(`track_legacy_display_failed reason=${reason} class=${safeClassName(value)} error=${error}`);
    }
  }

  function shouldAllowCallerDisplay(displayId: number, uid: number): boolean {
    if (displayId <= 0) {
      return false;
    }
    if (nativeEnabled() && isLauncherUid(uid)) {
      return true;
    }
    return floatingEnabled() && isTrackedFloatingDisplay(displayId)
      && (isFloatingHostUid(uid) || isManagedTargetUid(displayId, uid));
  }

  function installActivityStarterDisplayRouting(methods: Set<string>): number {
    const globals = globalThis as Record<string, unknown>;
    if (methods.has("r") || methods.has("a9_activity_starter_display_route")
        || globals[GLOBAL_FLOATING_ROUTE_FLAG] === HOOK_VERSION) {
      methods.add("a9_activity_starter_display_route");
      return 0;
    }
    try {
      const ActivityStarter = Java.use("com.android.server.am.ActivityStarter");
      const ActivityOptions = Java.use("android.app.ActivityOptions");
      const setInitialState = ActivityStarter.setInitialState.overload(
        "com.android.server.am.ActivityRecord",
        "android.app.ActivityOptions",
        "com.android.server.am.TaskRecord",
        "boolean",
        "int",
        "com.android.server.am.ActivityRecord",
        "android.service.voice.IVoiceInteractionSession",
        "com.android.internal.app.IVoiceInteractor",
      );
      setInitialState.implementation = function (
        activityRecord: any,
        options: any,
        inTask: any,
        doResume: boolean,
        startFlags: number,
        sourceRecord: any,
        voiceSession: any,
        voiceInteractor: any,
      ): void {
        let routedOptions = options;
        let routedDisplayId = -1;
        try {
          const packageName = activityRecord === null
            ? "" : String(activityRecord.packageName.value);
          let displayId = -1;
          if (routedOptions !== null) {
            displayId = Number(routedOptions.getLaunchDisplayId());
          }
          displayId = managedTargetDisplayIdForPackage(packageName);
          if (displayId > 0) {
            routedDisplayId = displayId;
            if (routedOptions === null) {
              routedOptions = ActivityOptions.makeBasic();
            }
            routedOptions.setLaunchDisplayId(displayId);
          }
        } catch (error) {
          log(`activity_starter_route_failed error=${error}`);
        }
        setInitialState.call(this, activityRecord, routedOptions, inTask, doResume,
          startFlags, sourceRecord, voiceSession, voiceInteractor);
        if (routedDisplayId > 0) {
          try {
            this.mPreferredDisplayId.value = routedDisplayId;
            log(`force_a9_activity_starter_display package=${String(activityRecord.packageName.value)}`
              + ` displayId=${routedDisplayId} preferred=${Number(this.mPreferredDisplayId.value)}`);
          } catch (error) {
            log(`activity_starter_preferred_display_failed displayId=${routedDisplayId}`
              + ` error=${error}`);
          }
        }
      };
      globals[GLOBAL_FLOATING_ROUTE_FLAG] = HOOK_VERSION;
      methods.add("a9_activity_starter_display_route");
      log("hook_installed api=android9 method=ActivityStarter.setInitialState");
      return 1;
    } catch (error) {
      log(`android9_activity_starter_route_unavailable error=${error}`);
      return 0;
    }
  }

  function installCrossDisplayTaskReuseFilter(methods: Set<string>): number {
    if (methods.has("f") || methods.has("a9_find_task_display_filter")) {
      methods.add("a9_find_task_display_filter");
      return 0;
    }
    try {
      const ActivityStackSupervisor = Java.use(
        "com.android.server.am.ActivityStackSupervisor");
      const findTaskLocked = ActivityStackSupervisor.findTaskLocked.overload(
        "com.android.server.am.ActivityRecord", "int");
      findTaskLocked.implementation = function (
        activityRecord: any,
        requestedDisplayId: number,
      ): any {
        const reusedActivity = findTaskLocked.call(
          this, activityRecord, requestedDisplayId);
        if (activityRecord === null || reusedActivity === null) {
          return reusedActivity;
        }
        try {
          const packageName = String(activityRecord.packageName.value);
          const managedDisplayId = managedTargetDisplayIdForPackage(packageName);
          const reusedDisplayId = Number(reusedActivity.getDisplayId());
          if (managedDisplayId > 0 && reusedDisplayId !== managedDisplayId) {
            log(`reject_cross_display_task_reuse package=${packageName}`
              + ` requested=${requestedDisplayId} managed=${managedDisplayId}`
              + ` reused=${reusedDisplayId}`);
            return null;
          }
        } catch (error) {
          log(`cross_display_task_reuse_filter_failed error=${error}`);
        }
        return reusedActivity;
      };
      methods.add("a9_find_task_display_filter");
      log("hook_installed api=android9 method=ActivityStackSupervisor.findTaskLocked");
      return 1;
    } catch (error) {
      log(`android9_findTaskLocked_hook_unavailable error=${error}`);
      return 0;
    }
  }

  function installManagedActivityDisplayCapability(methods: Set<string>): number {
    if (methods.has("c") || methods.has("a9_activity_display_capability")) {
      methods.add("a9_activity_display_capability");
      return 0;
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
          const managedDisplayId = managedTargetDisplayIdForPackage(packageName);
          if (managedDisplayId > 0 && Number(displayId) === managedDisplayId) {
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
      return 1;
    } catch (error) {
      log(`android9_activity_display_capability_unavailable error=${error}`);
      return 0;
    }
  }

  function installManagedTaskDisplayCapability(methods: Set<string>): number {
    if (methods.has("t") || methods.has("a9_task_display_capability")) {
      methods.add("a9_task_display_capability");
      return 0;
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
          const managedDisplayId = managedTargetDisplayIdForPackage(packageName);
          if (managedDisplayId > 0 && Number(displayId) === managedDisplayId) {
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
      return 1;
    } catch (error) {
      log(`android9_task_display_capability_unavailable error=${error}`);
      return 0;
    }
  }

  function installManagedMultiResume(methods: Set<string>): number {
    if (methods.has("m") || methods.has("a9_managed_multi_resume")) {
      methods.add("a9_managed_multi_resume");
      return 0;
    }
    try {
      const ActivityStack = Java.use("com.android.server.am.ActivityStack");
      const startPausingLocked = ActivityStack.startPausingLocked.overload(
        "boolean",
        "boolean",
        "com.android.server.am.ActivityRecord",
        "boolean",
      );
      startPausingLocked.implementation = function (
        userLeaving: boolean,
        uiSleeping: boolean,
        resuming: any,
        pauseImmediately: boolean,
      ): boolean {
        try {
          const current = this.mResumedActivity.value;
          if (current !== null) {
            const currentPackage = String(current.packageName.value);
            const resumingPackage = resuming === null
              ? "none" : String(resuming.packageName.value);
            const currentManagedDisplay = managedTargetDisplayIdForPackage(currentPackage);
            const resumingManagedDisplay = resuming === null
              ? -1 : managedTargetDisplayIdForPackage(resumingPackage);
            const currentStackDisplay = Number(this.mDisplayId.value);
            if (currentManagedDisplay > 0
              && currentManagedDisplay === currentStackDisplay
              && !uiSleeping
              && resumingManagedDisplay !== currentManagedDisplay) {
              log(`retain_managed_activity_resumed package=${currentPackage}`
                + ` displayId=${currentManagedDisplay}`
                + ` nextPackage=${resumingPackage}`
                + ` nextDisplayId=${resumingManagedDisplay}`);
              return false;
            }
          }
        } catch (error) {
          log(`managed_multi_resume_check_failed error=${error}`);
        }
        return Boolean(startPausingLocked.call(
          this, userLeaving, uiSleeping, resuming, pauseImmediately));
      };
      methods.add("a9_managed_multi_resume");
      log("hook_installed api=android9 method=ActivityStack.startPausingLocked multi_resume");
      return 1;
    } catch (error) {
      log(`android9_managed_multi_resume_unavailable error=${error}`);
      return 0;
    }
  }

  resolveLauncherUids();
  const installedMethods = existingMarkedMethods;
  const installedHookCount = installActivityStarterDisplayRouting(installedMethods)
    + installCrossDisplayTaskReuseFilter(installedMethods)
    + installManagedActivityDisplayCapability(installedMethods)
    + installManagedTaskDisplayCapability(installedMethods)
    + installManagedMultiResume(installedMethods);
  if (isAndroid9Runtime() && !hasAndroid9RequiredMethods(installedMethods)) {
    throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(installedMethods).sort().join(",")}`);
  }

  markFloatingHookInstalled(SystemProperties, installedMethods);
  log(`hooks_adopted profile=${PRIMARY_HOOK_PROFILE} version=${primaryRuntimeVersion}`
    + ` count=${installedHookCount} methods=${Array.from(installedMethods).sort().join(",")}`);
  log(`shared_hooks_installed version=${HOOK_VERSION} methods=${methodMarkerForProp(installedMethods)}`);
  log(`runtime_switches floating=${floatingEnabled()} native=${nativeEnabled()}`);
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

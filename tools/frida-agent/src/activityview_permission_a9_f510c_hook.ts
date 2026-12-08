import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ACTIVITYVIEW_HOOK] profile=A9_F510C";
const HOOK_PROFILE = "A9_F510C";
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

let cachedLogClass: any = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    // 落在触摸/落屏检查里调用，每次都做一次 Java.use 会额外产生 wrapper。
    if (cachedLogClass === null) {
      cachedLogClass = Java.use("android.util.Log");
    }
    cachedLogClass.i("LINGFANS_AV_PERMISSION", `[A9_F510C] ${message}`);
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

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION
      && globals["__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__"] === HOOK_PROFILE) {
    return true;
  }
  // 跨 agent 判重：每次注入都是新的 JS 运行时，内存标记不共享，只有属性能拦住
  // 重复注入。version 参与比较，脚本升级后仍然重装（旧 agent 无法卸载）。
  try {
    return String(SystemProperties.get(PROP_HOOK_STATE, "")) === PROP_HOOK_VALUE_INSTALLED
      && String(SystemProperties.get(PROP_HOOK_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_HOOK_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_HOOK_PROFILE, "")) === HOOK_PROFILE;
  } catch (error) {
    log(`hook_marker_read_failed error=${error}`);
    return false;
  }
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
    if (methods.has("tr")) {
      tokens.push("tr");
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

function getMarkedMethods(SystemProperties: any): Set<string> {
  const globals = globalThis as Record<string, unknown>;
  let raw: unknown = globals[GLOBAL_METHODS_FLAG];
  if (typeof raw !== "string") {
    // 跨 agent 判重命中时内存标记为空，从属性还原上一位 agent 发布的方法集。
    try {
      raw = String(SystemProperties.get(PROP_HOOK_METHODS, ""));
    } catch (error) {
      raw = "";
    }
  }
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
    && (methods.has("ip") || methods.has("a9_input_checkInjectEventsPermission"))
    && methods.has("tr");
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

  if (isHookMarkedInstalled(SystemProperties)) {
    const markedMethods = getMarkedMethods(SystemProperties);
    if (isAndroid9Runtime() && !hasAndroid9RequiredMethods(markedMethods)) {
      throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(markedMethods).sort().join(",")}`);
    }
    markHookInstalled(SystemProperties, markedMethods);
    log("hooks_already_installed");
    return;
  }

  const packageManager = AppGlobals.getPackageManager();
  // Resolve every touch dependency before installing any new implementation.
  const mainDeviceAddress = Process.getModuleByName("libinputflinger.so")
    .getExportByName("_ZN7android10mainDeviceE");
  const initialMainDevice = mainDeviceAddress.readS32();
  const InputForwarder = Java.use("com.android.server.input.InputForwarder");
  const forwardEvent = InputForwarder.forwardEvent.overload("android.view.InputEvent");
  const forwardDisplayField = InputForwarder.class.getDeclaredField("mDisplayId");
  forwardDisplayField.setAccessible(true);
  if (String(forwardDisplayField.getType().getName()) !== "int") {
    throw new Error("InputForwarder.mDisplayId is not int");
  }
  const DisplayManagerGlobal = Java.use("android.hardware.display.DisplayManagerGlobal");
  const getDisplayInfo = DisplayManagerGlobal.getDisplayInfo.overload("int");
  const displayManager = DisplayManagerGlobal.getInstance();
  const DisplayInfo = Java.use("android.view.DisplayInfo");
  const displayNameField = DisplayInfo.class.getField("name");
  const displayOwnerField = DisplayInfo.class.getField("ownerUid");
  const MotionEvent = Java.use("android.view.MotionEvent");
  const PointerProperties = Java.use("android.view.MotionEvent$PointerProperties");
  const PointerCoords = Java.use("android.view.MotionEvent$PointerCoords");
  PointerProperties.$new.overload();
  PointerCoords.$new.overload();
  const obtainMotionEvent = MotionEvent.obtain.overload(
    "long", "long", "int", "int", "[Landroid.view.MotionEvent$PointerProperties;",
    "[Landroid.view.MotionEvent$PointerCoords;", "int", "int", "float", "float",
    "int", "int", "int", "int");
  const addMotionBatch = MotionEvent.addBatch.overload(
    "long", "[Landroid.view.MotionEvent$PointerCoords;", "int");
  // Resolve getters too: an incomplete vendor API must not publish installed.
  for (const name of ["getPointerCount", "getHistorySize", "getAction", "getDownTime",
    "getEventTime", "getMetaState", "getButtonState", "getXPrecision", "getYPrecision",
    "getEdgeFlags", "getSource", "getFlags", "getActionButton", "recycle"]) {
    MotionEvent[name].overload();
  }
  MotionEvent.getPointerProperties.overload("int", "android.view.MotionEvent$PointerProperties");
  MotionEvent.getPointerCoords.overload("int", "android.view.MotionEvent$PointerCoords");
  MotionEvent.getHistoricalPointerCoords.overload("int", "int", "android.view.MotionEvent$PointerCoords");
  MotionEvent.getHistoricalEventTime.overload("int");
  MotionEvent.setAction.overload("int");
  MotionEvent.setActionButton.overload("int");
  let touchRoutingAvailable = true;
  // MotionEvent.obtain/addBatch 会把 properties/coords 复制进 native，复用同一组
  // Java 数组不会串数据。触摸是几十到上百 Hz 的热路径，原来每个事件都新建
  // 2×pointerCount 个 Java 对象，改成按 pointerCount 复用到进程退出。
  const MAX_TOUCH_POINTERS = 16;
  const MAX_TOUCH_HISTORY = 256;
  let pointerBufferCount = 0;
  let pointerBufferProperties: any = null;
  let pointerBufferCoords: any = null;
  let pointerPropertyElements: any[] = [];
  let pointerCoordElements: any[] = [];

  function ensurePointerBuffers(pointerCount: number): void {
    if (pointerBufferCount === pointerCount
        && pointerBufferProperties !== null && pointerBufferCoords !== null) {
      return;
    }
    pointerPropertyElements = [];
    pointerCoordElements = [];
    for (let index = 0; index < pointerCount; index += 1) {
      pointerPropertyElements.push(PointerProperties.$new());
      pointerCoordElements.push(PointerCoords.$new());
    }
    pointerBufferProperties = Java.array(
      "android.view.MotionEvent$PointerProperties", pointerPropertyElements);
    pointerBufferCoords = Java.array(
      "android.view.MotionEvent$PointerCoords", pointerCoordElements);
    pointerBufferCount = pointerCount;
  }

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

  // 每次触摸、每次落屏判定都会问一次浮动开关；SystemProperties.get 每次都要
  // 造一个 Java String。开关是用户手动切的动作，500ms 节流不改变可观测行为。
  const FLOATING_ENABLED_TTL_MS = 500;
  let floatingEnabledValue = false;
  let floatingEnabledReadAt = 0;

  function floatingEnabled(): boolean {
    const now = Date.now();
    if (now - floatingEnabledReadAt < FLOATING_ENABLED_TTL_MS) {
      return floatingEnabledValue;
    }
    floatingEnabledReadAt = now;
    floatingEnabledValue = String(SystemProperties.get(PROP_FLOATING_ENABLED, "0")) === "1";
    return floatingEnabledValue;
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
        // 没有登记过任何副屏就直接返回，避免每次落屏检查都去读 packageName。
        const display = Number(displayId);
        if (!legacyDisplayIds.has(display) && !floatingDisplayIds.has(display)) {
          return false;
        }
        try {
          const packageName = String(this.packageName.value);
          if (isManagedTargetForDisplay(packageName, display)) {
            log(`allow_managed_activity_on_display package=${packageName}`
              + ` displayId=${display}`);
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
        // getTopActivity 比 packageName 读字段贵得多，先按 displayId 短路。
        const display = Number(displayId);
        if (!legacyDisplayIds.has(display) && !floatingDisplayIds.has(display)) {
          return false;
        }
        try {
          let packageName = "";
          const topActivity = this.getTopActivity();
          if (topActivity !== null) {
            packageName = String(topActivity.packageName.value);
          } else if (this.realActivity.value !== null) {
            packageName = String(this.realActivity.value.getPackageName());
          }
          if (isManagedTargetForDisplay(packageName, display)) {
            log(`allow_managed_task_on_display package=${packageName}`
              + ` displayId=${display}`);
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
        // 每次任务查询都会过这里：先做便宜的 uid 判定，再决定要不要把 permission
        // 转成字符串。
        const callingUid = Number(Binder.getCallingUid());
        if (floatingEnabled() && isFloatingHostUid(callingUid)
            && String(permission) === "android.permission.REMOVE_TASKS") {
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

    function failTouchRouting(error: unknown): void {
      if (!touchRoutingAvailable) {
        return;
      }
      touchRoutingAvailable = false;
      methods.delete("tr");
      const globals = globalThis as Record<string, unknown>;
      delete globals[GLOBAL_INSTALLED_FLAG];
      globals[GLOBAL_METHODS_FLAG] = methodMarkerForProp(methods);
      log(`touch_routing_unavailable error=${error}`);
      try {
        SystemProperties.set(PROP_HOOK_STATE, "failed");
        SystemProperties.set(PROP_HOOK_METHODS, methodMarkerForProp(methods));
      } catch (markerError) {
        log(`touch_routing_failure_mark_failed error=${markerError}`);
      }
    }

    forwardEvent.implementation = function (event: any): boolean {
      if (!isLauncherUid(Number(Binder.getCallingUid()))
          || event === null || !MotionEvent.class.isInstance(event)) {
        return forwardEvent.call(this, event);
      }
      let copiedEvent: any = null;
      try {
        const motion = Java.cast(event, MotionEvent);
        if ((Number(motion.getSource()) & 0x1002) !== 0x1002) {
          // Keep the original call outside this copy-error handler.
        } else {
          const displayId = Number(forwardDisplayField.getInt(this));
          if (displayId > 0 && !legacyDisplayIds.has(displayId)) {
            const info = getDisplayInfo.call(displayManager, displayId);
            if (info !== null && isLegacyDisplayName(displayNameField.get(info))
                && Number(displayOwnerField.getInt(info)) === SYSTEM_UID) {
              legacyDisplayIds.add(displayId);
            }
          }
          if (isAllowedDisplay(displayId)) {
            if (!touchRoutingAvailable) {
              return false;
            }
            const pointerCount = Number(motion.getPointerCount());
            const historySize = Number(motion.getHistorySize());
            // 这两个数字直接决定下面的内存分配量和 addBatch 循环次数。vendor 输入栈
            // 的 batch 事件或损坏事件给出异常值时，原来会按它去构造 Java 数组并
            // 反复扩容 MotionEvent，足以把 system_server 撑到 GB 级。异常就退回原路径。
            if (!Number.isInteger(pointerCount) || pointerCount <= 0
                || pointerCount > MAX_TOUCH_POINTERS
                || !Number.isInteger(historySize) || historySize < 0
                || historySize > MAX_TOUCH_HISTORY) {
              return forwardEvent.call(this, event);
            }
            const mainDevice = mainDeviceAddress.readS32();
            const deviceId = mainDevice === -1 ? -2 : -1;
            ensurePointerBuffers(pointerCount);
            const properties = pointerBufferProperties;
            const coords = pointerBufferCoords;
            const action = Number(motion.getAction());
            const metaState = Number(motion.getMetaState());
            for (let pointer = 0; pointer < pointerCount; pointer += 1) {
              motion.getPointerProperties(pointer, pointerPropertyElements[pointer]);
            }
            // Seed the oldest sample, append the rest and current sample in order.
            // addBatch only accepts MOVE/HOVER_MOVE, so restore the full action last.
            for (let sample = 0; sample <= historySize; sample += 1) {
              const historical = sample < historySize;
              for (let pointer = 0; pointer < pointerCount; pointer += 1) {
                if (historical) {
                  motion.getHistoricalPointerCoords(
                    pointer, sample, pointerCoordElements[pointer]);
                } else {
                  motion.getPointerCoords(pointer, pointerCoordElements[pointer]);
                }
              }
              const time = historical ? motion.getHistoricalEventTime(sample) : motion.getEventTime();
              if (copiedEvent === null) {
                copiedEvent = obtainMotionEvent.call(MotionEvent,
                  motion.getDownTime(), time, historySize > 0 ? 2 : action, pointerCount,
                  properties, coords, metaState, motion.getButtonState(),
                  motion.getXPrecision(), motion.getYPrecision(), deviceId,
                  motion.getEdgeFlags(), motion.getSource(), motion.getFlags());
              } else {
                addMotionBatch.call(copiedEvent, time, coords, metaState);
              }
            }
            copiedEvent.setAction(action);
            copiedEvent.setActionButton(motion.getActionButton());
          }
        }
      } catch (error) {
        failTouchRouting(error);
        if (copiedEvent !== null) {
          try { copiedEvent.recycle(); } catch (_) { /* Already unavailable. */ }
        }
        return false;
      }
      if (copiedEvent === null) {
        return forwardEvent.call(this, event);
      }
      try {
        return forwardEvent.call(this, copiedEvent);
      } finally {
        try { copiedEvent.recycle(); } catch (error) { failTouchRouting(error); }
      }
    };
    methods.add("tr");
    log(`hook_installed api=android9 method=InputForwarder.forwardEvent mainDevice=${initialMainDevice}`);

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

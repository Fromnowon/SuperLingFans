import Java from "frida-java-bridge";

const TAG = "[LINGFANS_F511S_DOOR_STATE]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f511s_kind_reminder";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_F511S_DOOR_STATE_INSTALLED_VERSION__";
const TARGET_CLASS = "com.sgmw.vehiclesettings.service.KindReminderServiceImpl";
const TARGET_METHOD = "handleDoorStatus";
const PROP_STATE = "debug.lf.f511s_door_hook_state";
const PROP_PID = "debug.lf.f511s_door_hook_pid";
const PROP_VERSION = "debug.lf.f511s_door_hook_version";
const PROP_MODE = "debug.lf.f511s_door_hook_mode";
const PROP_ENABLED = "debug.lf.f511s_door_hook_enabled";
const METHOD_PUBLISH = "publishDoorState";
const HEARTBEAT_INTERVAL_MS = 5_000;
const INSTANCE_RETRY_INTERVAL_MS = 1_000;
const AUTHORITIES = [
  "com.zzh.launcher50s.alpha.f511s-door-state",
];
const FIELD_NAMES = [
  "isDriverDoorOpen",
  "isPassengerDoorOpen",
  "isRearLeftDoorOpen",
  "isRearRightDoorOpen",
  "isTrailDoorOpen",
] as const;

type DoorSnapshot = {
  frontLeft: boolean;
  frontRight: boolean;
  rearLeft: boolean;
  rearRight: boolean;
  tailgate: boolean;
};

let SystemProperties: any = null;
let SystemClock: any = null;
let Bundle: any = null;
let Uri: any = null;
let ActivityThread: any = null;
let sequence = 0;
let lastPublishElapsedMs = 0;
let lastSnapshot: DoorSnapshot | null = null;
let lastEnabled = false;
let chooseInFlight = false;
let resolvedAuthority: string | null = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function markState(state: string): void {
  try {
    SystemProperties.set(PROP_STATE, state);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
  } catch (error) {
    log(`marker_write_failed state=${state} error=${error}`);
  }
}

function fail(reason: string, error?: unknown): void {
  const state = `failed_${reason}`;
  markState(state);
  log(`hook_install_failed reason=${reason}${error === undefined ? "" : ` error=${error}`}`);
}

function isEnabled(): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_prop_read_failed error=${error}`);
    return false;
  }
}

function validateFields(TargetClass: any): boolean {
  for (const fieldName of FIELD_NAMES) {
    try {
      const field = TargetClass.class.getDeclaredField(fieldName);
      const typeName = String(field.getType().getName());
      if (typeName !== "boolean") {
        fail(`field_type_${fieldName}`);
        return false;
      }
    } catch (error) {
      fail(`field_missing_${fieldName}`, error);
      return false;
    }
  }
  return true;
}

function readSnapshot(instance: any): DoorSnapshot {
  return {
    frontLeft: Boolean(instance.isDriverDoorOpen.value),
    frontRight: Boolean(instance.isPassengerDoorOpen.value),
    rearLeft: Boolean(instance.isRearLeftDoorOpen.value),
    rearRight: Boolean(instance.isRearRightDoorOpen.value),
    tailgate: Boolean(instance.isTrailDoorOpen.value),
  };
}

function sameSnapshot(left: DoorSnapshot | null, right: DoorSnapshot): boolean {
  return left !== null
    && left.frontLeft === right.frontLeft
    && left.frontRight === right.frontRight
    && left.rearLeft === right.rearLeft
    && left.rearRight === right.rearRight
    && left.tailgate === right.tailgate;
}

function resolveAuthority(context: any): string | null {
  if (resolvedAuthority !== null) {
    return resolvedAuthority;
  }
  const packageManager = context.getPackageManager();
  for (const authority of AUTHORITIES) {
    try {
      const providerInfo = packageManager.resolveContentProvider(authority, 0);
      if (providerInfo !== null) {
        resolvedAuthority = authority;
        log(`provider_resolved authority=${authority}`);
        return authority;
      }
    } catch (error) {
      log(`provider_resolve_failed authority=${authority} error=${error}`);
    }
  }
  return null;
}

function publish(snapshot: DoorSnapshot, available: boolean, reason: string): boolean {
  const application = ActivityThread.currentApplication();
  if (application === null) {
    log(`publish_skipped reason=application_unavailable trigger=${reason}`);
    return false;
  }
  const authority = resolveAuthority(application);
  if (authority === null) {
    log(`publish_skipped reason=provider_unavailable trigger=${reason}`);
    return false;
  }

  sequence += 1;
  const sourceElapsedMs = Number(SystemClock.elapsedRealtime());
  const extras = Bundle.$new();
  extras.putBoolean("available", available);
  extras.putInt("sourcePid", Process.id);
  extras.putLong("sequence", sequence);
  extras.putLong("sourceElapsedRealtimeMs", sourceElapsedMs);
  extras.putBoolean("frontLeft", snapshot.frontLeft);
  extras.putBoolean("frontRight", snapshot.frontRight);
  extras.putBoolean("rearLeft", snapshot.rearLeft);
  extras.putBoolean("rearRight", snapshot.rearRight);
  extras.putBoolean("tailgate", snapshot.tailgate);

  try {
    const result = application.getContentResolver().call(
      Uri.parse(`content://${authority}`),
      METHOD_PUBLISH,
      null,
      extras
    );
    const ok = result !== null && Boolean(result.getBoolean("ok", false));
    if (!ok) {
      const error = result === null ? "null_result" : String(result.getString("error", "unknown"));
      log(`publish_rejected trigger=${reason} seq=${sequence} error=${error}`);
      return false;
    }
    lastPublishElapsedMs = sourceElapsedMs;
    log(`publish_ok trigger=${reason} available=${available} seq=${sequence}`);
    return true;
  } catch (error) {
    resolvedAuthority = null;
    log(`publish_failed trigger=${reason} seq=${sequence} error=${error}`);
    return false;
  }
}

function publishFromInstance(instance: any, reason: string): void {
  const snapshot = readSnapshot(instance);
  lastSnapshot = snapshot;
  if (isEnabled()) {
    publish(snapshot, true, reason);
  }
}

function findExistingInstance(): void {
  if (chooseInFlight || lastSnapshot !== null || !isEnabled()) {
    return;
  }
  chooseInFlight = true;
  let found = false;
  Java.choose(TARGET_CLASS, {
    onMatch(instance: any): "stop" {
      found = true;
      try {
        publishFromInstance(instance, "initial_choose");
      } catch (error) {
        log(`initial_snapshot_failed error=${error}`);
      }
      return "stop";
    },
    onComplete(): void {
      chooseInFlight = false;
      if (!found) {
        log("initial_instance_not_found_retry_pending");
      }
    },
  });
}

function runHeartbeat(): void {
  const enabled = isEnabled();
  if (!enabled) {
    if (lastEnabled && lastSnapshot !== null) {
      publish(lastSnapshot, false, "disabled");
    }
    lastEnabled = false;
    return;
  }
  lastEnabled = true;
  if (lastSnapshot === null) {
    findExistingInstance();
    return;
  }
  const now = Number(SystemClock.elapsedRealtime());
  if (now - lastPublishElapsedMs >= HEARTBEAT_INTERVAL_MS) {
    publish(lastSnapshot, true, "heartbeat");
  }
}

function installHook(): void {
  SystemProperties = Java.use("android.os.SystemProperties");
  SystemClock = Java.use("android.os.SystemClock");
  Bundle = Java.use("android.os.Bundle");
  Uri = Java.use("android.net.Uri");
  ActivityThread = Java.use("android.app.ActivityThread");
  // 同一目标 PID 内重新注入时仍必须高于旧脚本已经发布的序号。
  sequence = Number(SystemClock.elapsedRealtime()) * 1_000;

  let TargetClass: any;
  try {
    TargetClass = Java.use(TARGET_CLASS);
  } catch (error) {
    fail("class_missing", error);
    return;
  }
  if (!validateFields(TargetClass)) {
    return;
  }
  if (TargetClass[TARGET_METHOD] === undefined) {
    fail("method_missing");
    return;
  }

  const globalState = globalThis as Record<string, unknown>;
  if (globalState[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    markState("installed");
    findExistingInstance();
    log("hooks_already_installed");
    return;
  }

  let original: any;
  try {
    original = TargetClass[TARGET_METHOD].overload();
  } catch (error) {
    fail("method_signature_missing", error);
    return;
  }
  original.implementation = function (): void {
    original.call(this);
    try {
      const snapshot = readSnapshot(this);
      const changed = !sameSnapshot(lastSnapshot, snapshot);
      lastSnapshot = snapshot;
      if (changed && isEnabled()) {
        publish(snapshot, true, "door_changed");
      }
    } catch (error) {
      log(`post_handle_snapshot_failed error=${error}`);
    }
  };

  globalState[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  markState("installed");
  lastEnabled = isEnabled();
  findExistingInstance();
  setInterval(runHeartbeat, INSTANCE_RETRY_INTERVAL_MS);
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
}

log(`pid=${Process.id} arch=${Process.arch}`);
if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      log(`java_available android=${Java.androidVersion}`);
      installHook();
    } catch (error) {
      fail("fatal", error);
    }
  });
}

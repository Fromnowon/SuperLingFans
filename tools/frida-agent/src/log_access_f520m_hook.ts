import Java from "frida-java-bridge";

const TAG = "[LINGFANS_LOG_ACCESS_F520M_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_LOG_ACCESS_F520M_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.log_access_hook_state";
const PROP_PID = "debug.lf.log_access_hook_pid";
const PROP_VERSION = "debug.lf.log_access_hook_version";
const PROP_ENABLED = "debug.lf.log_access_hook_enabled";
const PROP_F520M_STATE = "debug.lf.log_access_f520m_hook_state";
const PROP_F520M_PID = "debug.lf.log_access_f520m_hook_pid";
const PROP_F520M_VERSION = "debug.lf.log_access_f520m_hook_version";
const INSTALLED_STATE = "installed";
const SERVICE_CLASS = "com.android.server.logcat.LogcatManagerService";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFansLogAccess", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
}

function isHookEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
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
    return state === INSTALLED_STATE
      && pid === String(Process.id)
      && version === HOOK_VERSION;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function writeHookProp(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`hook_mark_write_failed name=${name} error=${error}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${value}`
    ]);
    const process = Runtime.getRuntime().exec(command);
    process.waitFor();
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`hook_mark_root_fallback_failed name=${name} error=${error}`);
  }
  console.log(`LF_LF_PROP:${name}=${value}`);
}

function markHookInstalled(SystemProperties: any): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  writeHookProp(SystemProperties, PROP_STATE, INSTALLED_STATE);
  writeHookProp(SystemProperties, PROP_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_VERSION, HOOK_VERSION);
  writeHookProp(SystemProperties, PROP_F520M_STATE, INSTALLED_STATE);
  writeHookProp(SystemProperties, PROP_F520M_PID, String(Process.id));
  writeHookProp(SystemProperties, PROP_F520M_VERSION, HOOK_VERSION);
}

function describeType(type: any): string {
  return String(type?.className ?? type?.name ?? type);
}

function describeSignature(overload: any): string {
  return overload.argumentTypes.map(describeType).join(",");
}

function logMethodSignatures(targetClass: any, methodNames: string[]): void {
  for (const methodName of methodNames) {
    const method = targetClass[methodName];
    if (method === null || method === undefined || method.overloads === undefined) {
      log(`method_missing ${methodName}`);
      continue;
    }
    for (const overload of method.overloads) {
      log(`method_signature ${methodName}(${describeSignature(overload)})`);
    }
  }
}

function hookBooleanDialogChecks(targetClass: any, methodName: string, SystemProperties: any): number {
  const method = targetClass[methodName];
  if (method === null || method === undefined || method.overloads === undefined) {
    log(`boolean_hook_missing ${methodName}`);
    return 0;
  }
  let hookCount = 0;
  for (const overload of method.overloads) {
    overload.implementation = function (...args: unknown[]): boolean {
      if (isHookEnabled(SystemProperties)) {
        log(`blocked_dialog_check method=${methodName} args=${args.length}`);
        return false;
      }
      return overload.call(this, ...args);
    };
    hookCount += 1;
  }
  return hookCount;
}

function approveRequest(service: any, request: any): boolean {
  if (request === null || request === undefined) {
    return false;
  }
  try {
    const approve = request.approveRequest;
    if (approve !== null && approve !== undefined) {
      approve.call(request);
      log("approved_request method=request.approveRequest");
      return true;
    }
  } catch (error) {
    log(`approve_request_failed error=${error}`);
  }
  try {
    const approveForClient = service.onAccessApprovedForClient;
    if (approveForClient !== null && approveForClient !== undefined) {
      for (const overload of approveForClient.overloads ?? []) {
        if (overload.argumentTypes.length === 1) {
          overload.call(service, request);
          log("approved_request method=service.onAccessApprovedForClient");
          return true;
        }
      }
    }
  } catch (error) {
    log(`service_approve_failed error=${error}`);
  }
  return false;
}

function hookProcessNewRequest(targetClass: any, SystemProperties: any): number {
  const method = targetClass.processNewLogAccessRequest;
  if (method === null || method === undefined || method.overloads === undefined) {
    log("process_hook_missing processNewLogAccessRequest");
    return 0;
  }
  let hookCount = 0;
  for (const overload of method.overloads) {
    overload.implementation = function (...args: unknown[]): unknown {
      if (!isHookEnabled(SystemProperties)) {
        return overload.call(this, ...args);
      }
      const request = args.length > 0 ? args[0] : null;
      if (approveRequest(this, request)) {
        log(`blocked_process_request args=${args.length}`);
        return undefined;
      }
      log("approve_method_missing_fallback_original");
      return overload.call(this, ...args);
    };
    hookCount += 1;
  }
  return hookCount;
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    log("hooks_already_installed");
    return;
  }
  const LogcatManagerService = Java.use(SERVICE_CLASS);
  log(`java_available android=${Java.androidVersion}`);
  logMethodSignatures(LogcatManagerService, [
    "shouldShowConfirmationDialog",
    "processNewLogAccessRequest",
    "onAccessApprovedForClient",
    "onAccessDeclinedForClient",
  ]);
  const dialogHooks = hookBooleanDialogChecks(
    LogcatManagerService,
    "shouldShowConfirmationDialog",
    SystemProperties
  );
  const processHooks = hookProcessNewRequest(LogcatManagerService, SystemProperties);
  markHookInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} dialogHooks=${dialogHooks} processHooks=${processHooks}`);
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

import Java from "frida-java-bridge";

const TAG = "[LINGFANS_AVM_SPEED_UNLOCK_F510C]";
const LOG_TAG = "LINGFANS_AVM_SPEED_UNLOCK_F510C";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f510c_inneravm";
const HOOK_PROFILE = "F510C";
const TARGET_PACKAGE = "com.desaysv.inneravmservice";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_AVM_SPEED_UNLOCK_F510C__";
const PROP_STATE = "debug.lf.avm_speed_unlock_state";
const PROP_PID = "debug.lf.avm_speed_unlock_pid";
const PROP_VERSION = "debug.lf.avm_speed_unlock_version";
const PROP_MODE = "debug.lf.avm_speed_unlock_mode";
const PROP_PROFILE = "debug.lf.avm_speed_unlock_profile";
const PROP_METHODS = "debug.lf.avm_speed_unlock_methods";
const STATE_INSTALLED = "installed";
const METHODS = "ConditionManager.manual_entry+speed_exit";

let AndroidLog: any = null;
let manualEntryDepth = 0;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    if (AndroidLog !== null) {
      AndroidLog.i(LOG_TAG, message.length > 3500 ? message.substring(0, 3500) : message);
    }
  } catch (_) {
    // stdout fallback.
  }
}

function safeString(value: unknown): string {
  try {
    return String(value);
  } catch (_) {
    return "<toString_failed>";
  }
}

function verifyTarget(): boolean {
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const application = ActivityThread.currentApplication();
    const packageName = application === null ? "" : safeString(application.getPackageName());
    if (packageName !== TARGET_PACKAGE) {
      log(`target_mismatch expected=${TARGET_PACKAGE} actual=${packageName}`);
      return false;
    }
    return true;
  } catch (error) {
    log(`target_check_failed error=${error}`);
    return false;
  }
}

function isAlreadyInstalled(systemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return safeString(systemProperties.get(PROP_STATE, "")) === STATE_INSTALLED
      && safeString(systemProperties.get(PROP_PID, "")) === String(Process.id)
      && safeString(systemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && safeString(systemProperties.get(PROP_MODE, "")) === HOOK_MODE
      && safeString(systemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function hookManualEntrySpeedRead(): number {
  const Repository = Java.use("com.desaysv.carapimodule.repository.CarPropertyRepository");
  const getCarSpeed = Repository.getCarSpeed.overload();
  getCarSpeed.implementation = function () {
    const actualSpeed = Number(getCarSpeed.call(this));
    if (manualEntryDepth > 0) {
      log(`manual_entry_speed_rewritten actual=${actualSpeed} effective=0`);
      return 0;
    }
    return actualSpeed;
  };

  const ConditionManager = Java.use("com.desaysv.inneravmservice.manager.ConditionManager");
  let hookedCount = 1;
  ["isEnterByActivityMode", "isEnterBySquareControlKey"].forEach((methodName) => {
    const method = ConditionManager[methodName];
    if (!method || !method.overloads || method.overloads.length !== 1) {
      throw new Error(`${methodName}_signature_mismatch`);
    }
    const overload = method.overloads[0];
    overload.implementation = function (...args: any[]) {
      manualEntryDepth += 1;
      try {
        return overload.call(this, ...args);
      } finally {
        manualEntryDepth -= 1;
      }
    };
    hookedCount += 1;
    log(`hooked ConditionManager.${methodName}`);
  });
  log("hooked CarPropertyRepository.getCarSpeed scoped_to_manual_entry");
  return hookedCount;
}

function hookSpeedExitChecks(): number {
  const ConditionManager = Java.use("com.desaysv.inneravmservice.manager.ConditionManager");
  let hookedCount = 0;
  ["isExitByCarSpeedMoreThen15", "isExitByCarSpeedMoreThen30"].forEach((methodName) => {
    const method = ConditionManager[methodName];
    if (!method || !method.overloads || method.overloads.length !== 1) {
      throw new Error(`${methodName}_signature_mismatch`);
    }
    const overload = method.overloads[0];
    overload.implementation = function (...args: any[]) {
      const speed = args.length > 0 ? safeString(args[0]) : "unknown";
      const callback = args.length > 1 ? args[1] : null;
      if (callback === null) {
        throw new Error(`${methodName}_callback_missing`);
      }
      const BooleanClass = Java.use("java.lang.Boolean");
      callback.invoke((BooleanClass.valueOf as any)(false));
      log(`speed_exit_suppressed method=${methodName} speed=${speed}`);
    };
    hookedCount += 1;
    log(`hooked ConditionManager.${methodName}`);
  });
  return hookedCount;
}

function allocateUninitializedConditionManager(ConditionManager: any): any {
  const Unsafe = Java.use("sun.misc.Unsafe");
  const field = Unsafe.class.getDeclaredField("theUnsafe");
  field.setAccessible(true);
  const unsafe = Java.cast(field.get(null), Unsafe);
  const raw = unsafe.allocateInstance(ConditionManager.class);
  return Java.cast(raw, ConditionManager);
}

function runInstallationSelfTest(): void {
  const ConditionManager = Java.use("com.desaysv.inneravmservice.manager.ConditionManager");
  const Function1 = Java.use("kotlin.jvm.functions.Function1");
  const results: string[] = [];
  const Callback = Java.registerClass({
    name: `com.lingfans.avm.SpeedExitSelfTest${Process.id}${Date.now()}`,
    implements: [Function1],
    methods: {
      invoke: [{
        returnType: "java.lang.Object",
        argumentTypes: ["java.lang.Object"],
        implementation(value: any) {
          results.push(safeString(value));
          return null;
        },
      }],
    },
  });
  // 使用 Unsafe.allocateInstance 跳过 ConditionManager 构造函数，避免自检触发真实业务初始化副作用。
  const manager = allocateUninitializedConditionManager(ConditionManager);
  ConditionManager.isExitByCarSpeedMoreThen15
    .overload("double", "kotlin.jvm.functions.Function1")
    .call(manager, 99, Callback.$new());
  ConditionManager.isExitByCarSpeedMoreThen30
    .overload("double", "kotlin.jvm.functions.Function1")
    .call(manager, 99, Callback.$new());
  if (results.length !== 2 || results.some((value) => value !== "false")) {
    throw new Error(`self_test_failed callbacks=${results.join(",")}`);
  }
  log("self_test_pass speed=99 callbacks=false,false");
}

function markInstalled(systemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  systemProperties.set(PROP_STATE, STATE_INSTALLED);
  systemProperties.set(PROP_PID, String(Process.id));
  systemProperties.set(PROP_VERSION, HOOK_VERSION);
  systemProperties.set(PROP_MODE, HOOK_MODE);
  systemProperties.set(PROP_PROFILE, HOOK_PROFILE);
  systemProperties.set(PROP_METHODS, METHODS);
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  if (isAlreadyInstalled(SystemProperties)) {
    log("already_installed");
    return;
  }
  if (!verifyTarget()) {
    log("install_failed target_check");
    return;
  }
  try {
    const entryHooks = hookManualEntrySpeedRead();
    const exitHooks = hookSpeedExitChecks();
    if (entryHooks !== 3 || exitHooks !== 2) {
      throw new Error(`hook_count_mismatch entry=${entryHooks} exit=${exitHooks}`);
    }
    runInstallationSelfTest();
    markInstalled(SystemProperties);
    log(`hooks_installed version=${HOOK_VERSION} profile=${HOOK_PROFILE} entry=${entryHooks} exit=${exitHooks}`);
  } catch (error) {
    log(`install_failed error=${error}`);
  }
}

log(`pid=${Process.id} arch=${Process.arch}`);
if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    AndroidLog = Java.use("android.util.Log");
    log(`java_available android=${Java.androidVersion}`);
    installHooks();
  });
}

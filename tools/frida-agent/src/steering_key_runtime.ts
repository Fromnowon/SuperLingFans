import Java from "frida-java-bridge";

const PROP_STATE = "debug.lf.steering_hook_state";
const PROP_PID = "debug.lf.steering_hook_pid";
const PROP_VERSION = "debug.lf.steering_hook_version";
const PROP_PROFILE = "debug.lf.steering_hook_profile";
const PROP_ENABLED = "debug.lf.steering_hook_enabled";
const PROP_CAPTURE_ENABLED = "debug.lf.steering_hook_capture_enabled";
const PROP_LAST_RAW_CODE = "debug.lf.steering_hook_last_raw_code";
const PROP_LAST_RAW_ACTION = "debug.lf.steering_hook_last_raw_action";
const PROP_LAST_SOURCE = "debug.lf.steering_hook_last_source";
const RULES_FILE = "/data/local/tmp/js/steering_hardkey_rules.json";
const ACTION_CAPTURED = "com.zzh.superlingfans.action.STEERING_KEY_CAPTURED";
const CAPTURE_RECEIVER_PACKAGE = "com.zzh.superlingfans";
const EXTRA_RAW_CODE = "raw_code";
const EXTRA_RAW_ACTION = "raw_action";
const EXTRA_EVENT_TIME_MILLIS = "event_time_millis";
const PHONE_WINDOW_MANAGER = "com.android.server.policy.PhoneWindowManager";
const TARGET_LABEL = "system_server";

export type SteeringKeyRuntimeOptions = {
  hookVersion: string;
  tag: string;
  installedFlag: string;
  profile?: string;
};

type Rule = {
  rawCode: number;
  targetKeyCode: number;
  interceptOriginalAction: boolean;
};

/**
 * Android 9 通用方向盘按键采集：挂钩 system_server 的按键队列入口，
 * 按规则文件把 source keyCode 映射成目标 KeyEvent 并通过 InputManager 回放。
 */
export function startSteeringKeyRuntime(options: SteeringKeyRuntimeOptions): void {
  const log = (message: string): void => console.log(`${options.tag} ${message}`);

  function isPropEnabled(SystemProperties: any, propName: string): boolean {
    try {
      const value = String(SystemProperties.get(propName, "0")).trim().toLowerCase();
      return value === "1" || value === "true";
    } catch (error) {
      log(`prop_read_failed prop=${propName} error=${error}`);
      return false;
    }
  }

  function markHookState(SystemProperties: any, state: string): void {
    (globalThis as Record<string, unknown>)[options.installedFlag] = options.hookVersion;
    try {
      SystemProperties.set(PROP_STATE, state);
      SystemProperties.set(PROP_PID, String(Process.id));
      SystemProperties.set(PROP_VERSION, options.hookVersion);
      if (options.profile !== undefined) {
        SystemProperties.set(PROP_PROFILE, options.profile);
      }
    } catch (error) {
      log(`hook_mark_write_failed error=${error}`);
    }
  }

  function isHookInstalledInCurrentRuntime(): boolean {
    return (globalThis as Record<string, unknown>)[options.installedFlag]
      === options.hookVersion;
  }

  function readUtf8File(path: string): string {
    const File = Java.use("java.io.File");
    const FileInputStream = Java.use("java.io.FileInputStream");
    const ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
    const StringClass = Java.use("java.lang.String");
    const file = File.$new(path);
    if (!file.isFile()) {
      return "[]";
    }
    const input = FileInputStream.$new(file);
    const output = ByteArrayOutputStream.$new();
    const buffer = Java.array("byte", new Array(4096).fill(0));
    try {
      let read = input.read(buffer);
      while (read > 0) {
        output.write(buffer, 0, read);
        read = input.read(buffer);
      }
      return StringClass.$new(output.toByteArray(), "UTF-8").toString();
    } finally {
      try {
        input.close();
      } catch (error) {
        log(`rules_input_close_failed error=${error}`);
      }
      try {
        output.close();
      } catch (error) {
        log(`rules_output_close_failed error=${error}`);
      }
    }
  }

  function loadRules(): Rule[] {
    try {
      const parsed = JSON.parse(readUtf8File(RULES_FILE));
      if (!Array.isArray(parsed)) {
        log("rules_load_failed reason=not_array");
        return [];
      }
      const rules: Rule[] = [];
      for (const object of parsed) {
        if (object === null || typeof object !== "object") {
          continue;
        }
        const record = object as Record<string, unknown>;
        const rawCode = Number(record.rawCode ?? 0);
        const targetKeyCode = Number(record.targetKeyCode ?? 0);
        const interceptOriginalAction = record.interceptOriginalAction === true;
        if (rawCode > 0 && targetKeyCode > 0) {
          rules.push({ rawCode, targetKeyCode, interceptOriginalAction });
        }
      }
      return rules;
    } catch (error) {
      log(`rules_load_failed error=${error}`);
      return [];
    }
  }

  function findRule(rawCode: number): Rule | null {
    for (const rule of loadRules()) {
      if (rule.rawCode === rawCode) {
        return rule;
      }
    }
    return null;
  }

  function resolveSystemContext(): any | null {
    try {
      const ActivityThread = Java.use("android.app.ActivityThread");
      const currentThread = ActivityThread.currentActivityThread();
      if (currentThread !== null && currentThread !== undefined) {
        const context = currentThread.getSystemContext();
        if (context !== null && context !== undefined) {
          return context;
        }
      }
    } catch (error) {
      log(`system_context_resolve_failed error=${error}`);
    }
    return null;
  }

  function writeLastCaptured(SystemProperties: any, rawCode: number, rawAction: number): void {
    try {
      SystemProperties.set(PROP_LAST_RAW_CODE, String(rawCode));
      SystemProperties.set(PROP_LAST_RAW_ACTION, String(rawAction));
      SystemProperties.set(PROP_LAST_SOURCE, "system_server_key_queueing");
    } catch (error) {
      log(`last_capture_write_failed error=${error}`);
    }
  }

  function sendCaptureBroadcast(SystemProperties: any, rawCode: number, rawAction: number): void {
    const eventTimeMillis = Date.now();
    writeLastCaptured(SystemProperties, rawCode, rawAction);
    const context = resolveSystemContext();
    if (context === null) {
      log(`capture_broadcast_skipped reason=context_null rawCode=${rawCode}`);
      return;
    }
    try {
      const Intent = Java.use("android.content.Intent");
      const intent = Intent.$new(ACTION_CAPTURED);
      intent.setPackage(CAPTURE_RECEIVER_PACKAGE);
      intent.putExtra.overload("java.lang.String", "int").call(intent, EXTRA_RAW_CODE, rawCode);
      intent.putExtra.overload("java.lang.String", "int").call(intent, EXTRA_RAW_ACTION, rawAction);
      intent.putExtra.overload("java.lang.String", "long").call(intent, EXTRA_EVENT_TIME_MILLIS, eventTimeMillis);
      context.sendBroadcast(intent);
      log(`capture_broadcast rawCode=${rawCode} rawAction=${rawAction}`);
    } catch (error) {
      log(`capture_broadcast_failed rawCode=${rawCode} error=${error}`);
    }
  }

  let injecting = false;
  const injectedEchoUntil = new Map<number, number>();
  const consumedKeys = new Set<number>();

  function isInjectedEcho(keyCode: number): boolean {
    const until = injectedEchoUntil.get(keyCode);
    if (until === undefined) {
      return false;
    }
    if (Date.now() > until) {
      injectedEchoUntil.delete(keyCode);
      return false;
    }
    return true;
  }

  function injectKeyEvent(targetKeyCode: number, action: number): boolean {
    try {
      const KeyEvent = Java.use("android.view.KeyEvent");
      const InputManager = Java.use("android.hardware.input.InputManager");
      const event = KeyEvent.$new(action, targetKeyCode);
      injecting = true;
      try {
        const result = InputManager.getInstance().injectInputEvent(event, 0);
        log(`mapped_key_injected action=${action} targetKeyCode=${targetKeyCode} result=${result}`);
        return !!result;
      } finally {
        injecting = false;
        injectedEchoUntil.set(targetKeyCode, Date.now() + 1200);
      }
    } catch (error) {
      log(`mapped_key_inject_failed action=${action} targetKeyCode=${targetKeyCode} error=${error}`);
      return false;
    }
  }

  function installKeyQueueingHook(SystemProperties: any): boolean {
    try {
      const PhoneWindowManager = Java.use(PHONE_WINDOW_MANAGER);
      const method = PhoneWindowManager.interceptKeyBeforeQueueing.overload(
          "android.view.KeyEvent", "int");
      log(`method_signature ${method}`);
      method.implementation = function (event: any, policyFlags: number) {
        const keyCode = Number(event.getKeyCode());
        const action = Number(event.getAction());
        const repeat = Number(event.getRepeatCount());
        if (injecting || isInjectedEcho(keyCode)) {
          return method.call(this, event, policyFlags);
        }
        if (isPropEnabled(SystemProperties, PROP_CAPTURE_ENABLED)) {
          if (action === 0 && repeat === 0) {
            sendCaptureBroadcast(SystemProperties, keyCode, action);
          }
          return method.call(this, event, policyFlags);
        }
        if (!isPropEnabled(SystemProperties, PROP_ENABLED)) {
          return method.call(this, event, policyFlags);
        }
        if (action === 0 && repeat > 0 && consumedKeys.has(keyCode)) {
          return 0;
        }
        if (action === 0 && repeat === 0) {
          const rule = findRule(keyCode);
          if (rule !== null) {
            if (rule.interceptOriginalAction) {
              consumedKeys.add(keyCode);
            }
            injectKeyEvent(rule.targetKeyCode, 0);
            injectKeyEvent(rule.targetKeyCode, 1);
            if (rule.interceptOriginalAction) {
              log(`mapped source=system_server_key_queueing rawCode=${keyCode} targetKeyCode=${rule.targetKeyCode} intercept=true`);
              return 0;
            }
            log(`mapped source=system_server_key_queueing rawCode=${keyCode} targetKeyCode=${rule.targetKeyCode} intercept=false`);
          }
        }
        if (action === 1 && consumedKeys.delete(keyCode)) {
          return 0;
        }
        return method.call(this, event, policyFlags);
      };
      return true;
    } catch (error) {
      log(`hook_failed error=${error}`);
      return false;
    }
  }

  function installHooks(): void {
    const SystemProperties = Java.use("android.os.SystemProperties");
    log(`java_available android=${Java.androidVersion}`);
    if (isHookInstalledInCurrentRuntime()) {
      markHookState(SystemProperties, "installed");
      log("already_installed_runtime");
      return;
    }
    markHookState(SystemProperties, "installing");
    if (!installKeyQueueingHook(SystemProperties)) {
      markHookState(SystemProperties, "failed_no_methods");
      throw new Error("steering_key_queueing_hook_unavailable");
    }
    markHookState(SystemProperties, "installed");
    log(`hooks_installed version=${options.hookVersion} target=${TARGET_LABEL}`);
  }

  log(`pid=${Process.id} arch=${Process.arch}`);

  if (!Java.available) {
    log("java_bridge_loaded_but_vm_unavailable");
    return;
  }
  Java.perform(() => {
    try {
      installHooks();
    } catch (error) {
      log(`fatal error=${error}`);
      throw error;
    }
  });
}

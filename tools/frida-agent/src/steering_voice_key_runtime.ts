import Java from "frida-java-bridge";

const DEFAULT_TAG = "[LINGFANS_STEERING_VOICE_HOOK]";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_STEERING_VOICE_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.steering_voice_hook_state";
const PROP_PID = "debug.lf.steering_voice_hook_pid";
const PROP_VERSION = "debug.lf.steering_voice_hook_version";
const PROP_BLOCK_COUNT = "debug.lf.steering_voice_hook_block_count";
const PROP_LAST_BLOCK_ACTION = "debug.lf.steering_voice_hook_last_block_action";
const PROP_ENABLED = "debug.lf.steering_hook_enabled";
const RULES_FILE = "/data/local/tmp/js/steering_hardkey_rules.json";
const INSTALLING_STATE = "installing";
const INSTALLED_STATE = "installed";
const CAR_INPUT_SERVICE_CLASS = "com.android.car.CarInputService";
const KEYCODE_VOICE_ASSIST = 231;
const VOICE_RAW_CODE = 6;
const ACTION_DOWN = 0;
const ACTION_UP = 1;

export type SteeringVoiceRule = {
  rawCode: number;
  targetKeyCode: number;
  interceptOriginalAction: boolean;
};

export type SteeringVoiceRuntimeStats = {
  blockCount: number;
};

export type SteeringVoiceRuntimeOptions = {
  hookVersion: string;
  tag?: string;
  enabledProvider?: () => boolean;
  ruleProvider?: () => SteeringVoiceRule[];
  originalKeyDispatcher?: (receiver: any, event: any) => void;
  originalLongPressDispatcher?: (receiver: any) => void;
  onOriginalKeyDispatch?: (keyCode: number, action: number) => void;
  onOriginalLongPressDispatch?: () => void;
  onReady?: (stats: () => SteeringVoiceRuntimeStats) => void;
};

function isPropEnabled(SystemProperties: any,
                       propName: string,
                       log: (message: string) => void): boolean {
  try {
    const value = String(SystemProperties.get(propName, "0")).trim().toLowerCase();
    return value === "1" || value === "true";
  } catch (error) {
    log(`prop_read_failed prop=${propName} error=${error}`);
    return false;
  }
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
    } catch (_) {
      // Best effort close in an injected system process.
    }
    try {
      output.close();
    } catch (_) {
      // Best effort close in an injected system process.
    }
  }
}

function normalizeRules(value: unknown): SteeringVoiceRule[] {
  if (!Array.isArray(value)) {
    throw new Error("rules_not_array");
  }
  const normalized = new Map<number, SteeringVoiceRule>();
  for (const object of value) {
    if (object === null || typeof object !== "object") {
      continue;
    }
    const record = object as Record<string, unknown>;
    const rawCode = Number(record.rawCode ?? 0);
    const targetKeyCode = Number(record.targetKeyCode ?? 0);
    if (!Number.isInteger(rawCode) || !Number.isInteger(targetKeyCode)
        || rawCode <= 0 || targetKeyCode <= 0) {
      continue;
    }
    normalized.set(rawCode, {
      rawCode,
      targetKeyCode,
      interceptOriginalAction: record.interceptOriginalAction === true,
    });
  }
  return Array.from(normalized.values());
}

function createCachedFileRuleProvider(log: (message: string) => void): () => SteeringVoiceRule[] {
  let signature = "";
  let cachedRules: SteeringVoiceRule[] = [];
  return () => {
    const File = Java.use("java.io.File");
    const file = File.$new(RULES_FILE);
    const nextSignature = file.isFile()
      ? `${Number(file.length())}:${Number(file.lastModified())}` : "missing";
    if (nextSignature === signature) {
      return cachedRules;
    }
    try {
      cachedRules = normalizeRules(JSON.parse(readUtf8File(RULES_FILE)));
      signature = nextSignature;
      log(`rules_reloaded count=${cachedRules.length} signature=${nextSignature}`);
      return cachedRules;
    } catch (error) {
      log(`rules_load_failed signature=${nextSignature} error=${error}`);
      throw error;
    }
  };
}

function notify(observer: (() => void) | undefined,
                log: (message: string) => void): void {
  if (observer === undefined) {
    return;
  }
  try {
    observer();
  } catch (error) {
    log(`dispatch_observer_failed error=${error}`);
  }
}

function resolveCarInputClassFactory(log: (message: string) => void): any {
  try {
    Java.use(CAR_INPUT_SERVICE_CLASS);
    log("class_loader_selected default");
    return Java.classFactory;
  } catch (_) {
    // Android 13 loads the updatable CarService implementation separately.
  }
  const loaders = Java.enumerateClassLoadersSync();
  for (let index = 0; index < loaders.length; index += 1) {
    const loader = loaders[index];
    try {
      const factory = Java.ClassFactory.get(loader);
      factory.use(CAR_INPUT_SERVICE_CLASS);
      log(`class_loader_selected index=${index} loader=${String(loader)}`);
      return factory;
    } catch (_) {
      // Continue until the updatable CarService loader is found.
    }
  }
  throw new Error(`class_loader_not_found class=${CAR_INPUT_SERVICE_CLASS}`);
}

export function startSteeringVoiceKeyRuntime(options: SteeringVoiceRuntimeOptions): void {
  const tag = options.tag ?? DEFAULT_TAG;
  const log = (message: string): void => console.log(`${tag} ${message}`);
  log(`pid=${Process.id} arch=${Process.arch}`);
  if (!Java.available) {
    log("java_bridge_loaded_but_vm_unavailable");
    return;
  }

  Java.perform(() => {
    const SystemProperties = Java.use("android.os.SystemProperties");
    const state = globalThis as Record<string, unknown>;
    if (state[GLOBAL_INSTALLED_FLAG] === options.hookVersion) {
      SystemProperties.set(PROP_STATE, INSTALLED_STATE);
      SystemProperties.set(PROP_PID, String(Process.id));
      SystemProperties.set(PROP_VERSION, options.hookVersion);
      log("already_installed_runtime");
      return;
    }
    try {
      SystemProperties.set(PROP_STATE, INSTALLING_STATE);
      SystemProperties.set(PROP_PID, String(Process.id));
      SystemProperties.set(PROP_VERSION, options.hookVersion);
    } catch (error) {
      log(`hook_mark_installing_failed error=${error}`);
    }

    const classFactory = resolveCarInputClassFactory(log);
    const CarInputService = classFactory.use(CAR_INPUT_SERVICE_CLASS);
    const keyMethod = CarInputService.handleVoiceAssistKey.overload("android.view.KeyEvent");
    const longPressMethod = CarInputService.handleVoiceAssistLongPress.overload();
    const enabledProvider = options.enabledProvider
      ?? (() => isPropEnabled(SystemProperties, PROP_ENABLED, log));
    const ruleProvider = options.ruleProvider ?? createCachedFileRuleProvider(log);
    const originalKeyDispatcher = options.originalKeyDispatcher
      ?? ((receiver: any, event: any) => keyMethod.call(receiver, event));
    const originalLongPressDispatcher = options.originalLongPressDispatcher
      ?? ((receiver: any) => longPressMethod.call(receiver));
    let activeVoiceBlocked = false;
    let blockCount = 0;

    const recordBlocked = (action: string): void => {
      blockCount += 1;
      if (blockCount <= 5 || blockCount % 20 === 0) {
        try {
          SystemProperties.set(PROP_BLOCK_COUNT, String(blockCount));
          SystemProperties.set(PROP_LAST_BLOCK_ACTION, action);
        } catch (error) {
          log(`block_count_write_failed action=${action} error=${error}`);
        }
      }
    };
    const shouldStartBlocking = (): boolean => {
      let enabled = false;
      try {
        enabled = !!enabledProvider();
      } catch (error) {
        log(`enabled_provider_failed error=${error}`);
      }
      if (!enabled) {
        return false;
      }
      try {
        return normalizeRules(ruleProvider()).some((rule) =>
          rule.rawCode === VOICE_RAW_CODE && rule.interceptOriginalAction);
      } catch (error) {
        log(`rules_provider_failed error=${error}`);
        return false;
      }
    };
    const dispatchOriginalKey = (receiver: any, event: any,
                                 keyCode: number, action: number): void => {
      if (options.onOriginalKeyDispatch !== undefined) {
        try {
          options.onOriginalKeyDispatch(keyCode, action);
        } catch (error) {
          log(`key_dispatch_observer_failed error=${error}`);
        }
      }
      originalKeyDispatcher(receiver, event);
    };

    keyMethod.implementation = function (event: any): void {
      let keyCode = -1;
      let action = -1;
      try {
        const KeyEvent = Java.use("android.view.KeyEvent");
        const typedEvent = Java.cast(event, KeyEvent);
        keyCode = Number(typedEvent.getKeyCode());
        action = Number(typedEvent.getAction());
      } catch (error) {
        log(`voice_event_parse_failed error=${error}`);
        return dispatchOriginalKey(this, event, keyCode, action);
      }
      if (keyCode !== KEYCODE_VOICE_ASSIST) {
        return dispatchOriginalKey(this, event, keyCode, action);
      }
      if (action === ACTION_UP && activeVoiceBlocked) {
        activeVoiceBlocked = false;
        recordBlocked(String(action));
        return;
      }
      if (action !== ACTION_DOWN) {
        return dispatchOriginalKey(this, event, keyCode, action);
      }
      if (!activeVoiceBlocked) {
        activeVoiceBlocked = shouldStartBlocking();
      }
      if (!activeVoiceBlocked) {
        return dispatchOriginalKey(this, event, keyCode, action);
      }
      recordBlocked(String(action));
    };

    longPressMethod.implementation = function (): void {
      if (!activeVoiceBlocked) {
        notify(options.onOriginalLongPressDispatch, log);
        return originalLongPressDispatcher(this);
      }
      recordBlocked("long_press");
    };

    state[GLOBAL_INSTALLED_FLAG] = options.hookVersion;
    try {
      SystemProperties.set(PROP_STATE, INSTALLED_STATE);
      SystemProperties.set(PROP_PID, String(Process.id));
      SystemProperties.set(PROP_VERSION, options.hookVersion);
    } catch (error) {
      log(`hook_mark_write_failed error=${error}`);
    }
    log(`java_available android=${Java.androidVersion}`);
    log(`hooks_installed version=${options.hookVersion} state=${INSTALLED_STATE}`);
    if (options.onReady !== undefined) {
      options.onReady(() => ({ blockCount }));
    }
  });
}

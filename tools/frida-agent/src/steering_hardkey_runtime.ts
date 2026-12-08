import Java from "frida-java-bridge";

const DEFAULT_TAG = "[LINGFANS_STEERING_HARDKEY_HOOK]";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_STEERING_HARDKEY_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.steering_hook_state";
const PROP_PID = "debug.lf.steering_hook_pid";
const PROP_VERSION = "debug.lf.steering_hook_version";
const PROP_ENABLED = "debug.lf.steering_hook_enabled";
const PROP_CAPTURE_ENABLED = "debug.lf.steering_hook_capture_enabled";
const PROP_ENTRY_COUNT = "debug.lf.steering_hook_entry_count";
const PROP_LAST_ENTRY_TIME = "debug.lf.steering_hook_last_entry_time";
const PROP_LAST_ENTRY_SOURCE = "debug.lf.steering_hook_last_entry_source";
const PROP_LAST_RAW_CODE = "debug.lf.steering_hook_last_raw_code";
const PROP_LAST_RAW_ACTION = "debug.lf.steering_hook_last_raw_action";
const PROP_LAST_EVENT_TIME = "debug.lf.steering_hook_last_event_time";
const PROP_LAST_SOURCE = "debug.lf.steering_hook_last_source";
const PROP_MAP_COUNT = "debug.lf.steering_hook_map_count";
const PROP_BLOCK_COUNT = "debug.lf.steering_hook_block_count";
const PROP_LAST_BLOCK_SOURCE = "debug.lf.steering_hook_last_block_source";
const PROP_LAST_BLOCK_CODE = "debug.lf.steering_hook_last_block_code";
const PROP_LAST_BLOCK_ACTION = "debug.lf.steering_hook_last_block_action";
const PROP_INJECT_FAIL_COUNT = "debug.lf.steering_hook_inject_fail_count";
const INSTALLING_STATE = "installing";
const INSTALLED_STATE = "installed";
const HARDKEY_SERVICE_CLASS = "com.sgmw.hardkeyservice.HardKeyService";
const RULES_FILE = "/data/local/tmp/js/steering_hardkey_rules.json";
const ACTION_CAPTURED = "com.zzh.superlingfans.action.STEERING_KEY_CAPTURED";
const CAPTURE_RECEIVER_PACKAGE = "com.zzh.superlingfans";
const EXTRA_RAW_CODE = "raw_code";
const EXTRA_RAW_ACTION = "raw_action";
const EXTRA_EVENT_TIME_MILLIS = "event_time_millis";
const BOOTANIM_PROPERTY = "init.svc.bootanim";
const BOOTANIM_STATE_STOPPED = "stopped";
const MAX_EVENTS_PER_CALLBACK = 128;

export type SteeringRule = {
  rawCode: number;
  targetKeyCode: number;
  interceptOriginalAction: boolean;
};

export type SteeringEvent = {
  rawCode: number;
  rawAction: number;
};

type ParsedEvent = SteeringEvent & {
  original: any;
};

type ActiveSequence = {
  targetKeyCode: number;
  injectTarget: boolean;
  suppressOriginal: boolean;
};

export type SteeringRuntimeStats = {
  entryCount: number;
  mapCount: number;
  blockCount: number;
  injectFailCount: number;
};

export type SteeringRuntimeOptions = {
  hookVersion: string;
  tag?: string;
  ruleProvider?: () => SteeringRule[];
  injector?: (targetKeyCode: number, action: number) => boolean;
  enabledProvider?: () => boolean;
  captureEnabledProvider?: () => boolean;
  bootReadyProvider?: () => boolean;
  originalDispatcher?: (receiver: any, targetDisplayType: number, events: any) => void;
  onOriginalDispatch?: (events: SteeringEvent[]) => void;
  onReady?: (stats: () => SteeringRuntimeStats) => void;
};

type RuntimeCounters = SteeringRuntimeStats;

type HardKeyServiceClassMatch = {
  target: any;
  loaderText: string;
};

function describeType(type: any): string {
  return String(type?.className ?? type?.name ?? type);
}

function describeSignature(overload: any): string {
  return overload.argumentTypes.map(describeType).join(",");
}

function resolveHardKeyService(log: (message: string) => void): HardKeyServiceClassMatch | null {
  try {
    return { target: Java.use(HARDKEY_SERVICE_CLASS), loaderText: "default" };
  } catch (error) {
    log(`hardkey_default_loader_unavailable error=${error}`);
  }
  let match: HardKeyServiceClassMatch | null = null;
  try {
    Java.enumerateClassLoaders({
      onMatch(loader: any): void {
        if (match !== null) {
          return;
        }
        try {
          const factory = Java.ClassFactory.get(loader);
          match = {
            target: factory.use(HARDKEY_SERVICE_CLASS),
            loaderText: String(loader),
          };
        } catch (_) {
          // 当前进程可能承载多个共享 UID 应用，忽略不含目标类的加载器。
        }
      },
      onComplete(): void {},
    });
  } catch (error) {
    log(`hardkey_class_loader_scan_failed error=${error}`);
  }
  return match;
}

function elapsedRealtime(log: (message: string) => void): number {
  try {
    const SystemClock = Java.use("android.os.SystemClock");
    return Number(SystemClock.elapsedRealtime());
  } catch (error) {
    log(`elapsed_realtime_failed error=${error}`);
    return Date.now();
  }
}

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

function writeCounter(SystemProperties: any,
                      propName: string,
                      value: number,
                      log: (message: string) => void): void {
  try {
    SystemProperties.set(propName, String(value));
  } catch (error) {
    log(`counter_write_failed prop=${propName} value=${value} error=${error}`);
  }
}

function shouldFlushCounter(value: number): boolean {
  return value <= 5 || value % 20 === 0;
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

function normalizeRules(value: unknown): SteeringRule[] {
  if (!Array.isArray(value)) {
    throw new Error("rules_not_array");
  }
  const normalized = new Map<number, SteeringRule>();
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

function createCachedFileRuleProvider(log: (message: string) => void): () => SteeringRule[] {
  let signature = "";
  let cachedRules: SteeringRule[] = [];
  return () => {
    const File = Java.use("java.io.File");
    const file = File.$new(RULES_FILE);
    const nextSignature = file.isFile()
      ? `${Number(file.length())}:${Number(file.lastModified())}` : "missing";
    if (nextSignature === signature) {
      return cachedRules;
    }
    try {
      const parsed = JSON.parse(readUtf8File(RULES_FILE));
      cachedRules = normalizeRules(parsed);
      signature = nextSignature;
      log(`rules_reloaded count=${cachedRules.length} signature=${nextSignature}`);
      return cachedRules;
    } catch (error) {
      log(`rules_load_failed signature=${nextSignature} error=${error}`);
      throw error;
    }
  };
}

export function injectSystemKeyEvent(targetKeyCode: number,
                                     action: number,
                                     log: (message: string) => void = () => {}): boolean {
  try {
    const KeyEvent = Java.use("android.view.KeyEvent");
    const InputManager = Java.use("android.hardware.input.InputManager");
    const event = KeyEvent.$new(action, targetKeyCode);
    const result = InputManager.getInstance().injectInputEvent(event, 0);
    log(`mapped_key_injected action=${action} targetKeyCode=${targetKeyCode} result=${result}`);
    return !!result;
  } catch (error) {
    log(`mapped_key_inject_failed action=${action} targetKeyCode=${targetKeyCode} error=${error}`);
    return false;
  }
}

function parseCustomInputEvents(events: any,
                                log: (message: string) => void): ParsedEvent[] | null {
  try {
    if (events === null || events === undefined) {
      return null;
    }
    let typedEvents: any = events;
    try {
      const List = Java.use("java.util.List");
      typedEvents = Java.cast(events, List);
    } catch (error) {
      log(`custom_event_list_cast_failed error=${error}`);
    }
    let size: number;
    try {
      size = Number(typedEvents.size());
    } catch (error) {
      log(`custom_event_size_failed error=${error}`);
      return null;
    }
    if (!Number.isInteger(size) || size < 0 || size > MAX_EVENTS_PER_CALLBACK) {
      log(`custom_event_parse_failed reason=invalid_size size=${size}`);
      return null;
    }
    const parsed: ParsedEvent[] = [];
    for (let index = 0; index < size; index += 1) {
      let object: any;
      try {
        object = typedEvents.get(index);
      } catch (error) {
        log(`custom_event_get_failed index=${index} error=${error}`);
        return null;
      }
      if (object === null || object === undefined) {
        log(`custom_event_parse_failed reason=null_event index=${index}`);
        return null;
      }
      let event: any = object;
      try {
        const CustomInputEvent = Java.use("android.car.input.CustomInputEvent");
        event = Java.cast(object, CustomInputEvent);
      } catch (error) {
        log(`custom_event_cast_failed index=${index} error=${error}`);
      }
      let rawCode: number;
      let rawAction: number;
      try {
        rawCode = Number(event.getInputCode());
        rawAction = Number(event.getRepeatCounter());
      } catch (error) {
        log(`custom_event_fields_failed index=${index} error=${error}`);
        return null;
      }
      if (!Number.isInteger(rawCode) || !Number.isInteger(rawAction)
          || rawCode <= 0 || rawCode === 255) {
        log(`custom_event_parse_failed index=${index} rawCode=${rawCode} rawAction=${rawAction}`);
        return null;
      }
      parsed.push({ rawCode, rawAction, original: event });
    }
    return parsed;
  } catch (error) {
    log(`custom_event_parse_failed error=${error}`);
    return null;
  }
}

function isBootAnimationStopped(SystemProperties: any,
                                log: (message: string) => void): boolean {
  try {
    return String(SystemProperties.get(BOOTANIM_PROPERTY, "")) === BOOTANIM_STATE_STOPPED;
  } catch (error) {
    log(`bootanim_read_failed error=${error}`);
    return false;
  }
}

function sendCaptureBroadcast(SystemProperties: any,
                              context: any,
                              event: SteeringEvent,
                              log: (message: string) => void): void {
  const eventTimeMillis = elapsedRealtime(log);
  try {
    SystemProperties.set(PROP_LAST_RAW_CODE, String(event.rawCode));
    SystemProperties.set(PROP_LAST_RAW_ACTION, String(event.rawAction));
    SystemProperties.set(PROP_LAST_EVENT_TIME, String(eventTimeMillis));
    SystemProperties.set(PROP_LAST_SOURCE, "carinput");
  } catch (error) {
    log(`last_capture_write_failed rawCode=${event.rawCode} rawAction=${event.rawAction} error=${error}`);
  }
  try {
    const Intent = Java.use("android.content.Intent");
    const intent = Intent.$new(ACTION_CAPTURED);
    intent.setPackage(CAPTURE_RECEIVER_PACKAGE);
    intent.putExtra.overload("java.lang.String", "int")
      .call(intent, EXTRA_RAW_CODE, event.rawCode);
    intent.putExtra.overload("java.lang.String", "int")
      .call(intent, EXTRA_RAW_ACTION, event.rawAction);
    intent.putExtra.overload("java.lang.String", "long")
      .call(intent, EXTRA_EVENT_TIME_MILLIS, eventTimeMillis);
    context.sendBroadcast(intent);
  } catch (error) {
    log(`capture_broadcast_failed rawCode=${event.rawCode} rawAction=${event.rawAction} error=${error}`);
  }
}

function notifyOriginalDispatch(observer: SteeringRuntimeOptions["onOriginalDispatch"],
                                parsed: ParsedEvent[],
                                log: (message: string) => void): void {
  if (observer === undefined) {
    return;
  }
  try {
    observer(parsed.map((event) => ({
      rawCode: event.rawCode,
      rawAction: event.rawAction,
    })));
  } catch (error) {
    log(`original_dispatch_observer_failed error=${error}`);
  }
}

export function startSteeringHardKeyRuntime(options: SteeringRuntimeOptions): void {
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
      try {
        SystemProperties.set(PROP_STATE, INSTALLED_STATE);
        SystemProperties.set(PROP_PID, String(Process.id));
        SystemProperties.set(PROP_VERSION, options.hookVersion);
      } catch (error) {
        log(`hook_mark_write_failed error=${error}`);
      }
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

    const hardKeyService = resolveHardKeyService(log);
    if (hardKeyService === null) {
      try {
        SystemProperties.set(PROP_STATE, "class_unavailable");
      } catch (error) {
        log(`hardkey_unavailable_state_write_failed error=${error}`);
      }
      log(`hardkey_class_unavailable class=${HARDKEY_SERVICE_CLASS}`);
      return;
    }
    const method = hardKeyService.target.onCustomInputEvents.overload("int", "java.util.List");
    const signature = describeSignature(method);
    const ruleProvider = options.ruleProvider ?? createCachedFileRuleProvider(log);
    const injector = options.injector
      ?? ((targetKeyCode: number, action: number) => injectSystemKeyEvent(targetKeyCode, action, log));
    const enabledProvider = options.enabledProvider
      ?? (() => isPropEnabled(SystemProperties, PROP_ENABLED, log));
    const captureEnabledProvider = options.captureEnabledProvider
      ?? (() => isPropEnabled(SystemProperties, PROP_CAPTURE_ENABLED, log));
    const bootReadyProvider = options.bootReadyProvider
      ?? (() => isBootAnimationStopped(SystemProperties, log));
    const originalDispatcher = options.originalDispatcher
      ?? ((receiver: any, targetDisplayType: number, events: any) => {
        method.call(receiver, targetDisplayType, events);
      });
    const activeSequences = new Map<number, ActiveSequence>();
    // 录入开始后首次按下的实体键会在 UI 自动退出前后跨越一次属性切换，
    // 必须一直拦截到对应抬起，不能把孤立的 up 交回原车处理。
    const captureSuppressedSequences = new Set<number>();
    const counters: RuntimeCounters = {
      entryCount: 0,
      mapCount: 0,
      blockCount: 0,
      injectFailCount: 0,
    };

    const snapshotStats = (): SteeringRuntimeStats => ({ ...counters });
    const incrementEntry = (): void => {
      counters.entryCount += 1;
      if (!shouldFlushCounter(counters.entryCount)) {
        return;
      }
      writeCounter(SystemProperties, PROP_ENTRY_COUNT, counters.entryCount, log);
      try {
        SystemProperties.set(PROP_LAST_ENTRY_SOURCE, "carinput");
        SystemProperties.set(PROP_LAST_ENTRY_TIME, String(elapsedRealtime(log)));
      } catch (error) {
        log(`entry_telemetry_write_failed error=${error}`);
      }
    };
    const recordMapped = (): void => {
      counters.mapCount += 1;
      if (shouldFlushCounter(counters.mapCount)) {
        writeCounter(SystemProperties, PROP_MAP_COUNT, counters.mapCount, log);
      }
    };
    const recordInjectionFailure = (event: SteeringEvent, targetKeyCode: number): void => {
      counters.injectFailCount += 1;
      writeCounter(SystemProperties, PROP_INJECT_FAIL_COUNT, counters.injectFailCount, log);
      log(`inject_failed_fail_open rawCode=${event.rawCode} rawAction=${event.rawAction} targetKeyCode=${targetKeyCode}`);
    };
    const recordBlocked = (event: SteeringEvent): void => {
      counters.blockCount += 1;
      if (!shouldFlushCounter(counters.blockCount)) {
        return;
      }
      writeCounter(SystemProperties, PROP_BLOCK_COUNT, counters.blockCount, log);
      try {
        SystemProperties.set(PROP_LAST_BLOCK_SOURCE, "carinput");
        SystemProperties.set(PROP_LAST_BLOCK_CODE, String(event.rawCode));
        SystemProperties.set(PROP_LAST_BLOCK_ACTION, String(event.rawAction));
      } catch (error) {
        log(`block_telemetry_write_failed error=${error}`);
      }
    };
    const inject = (event: SteeringEvent, targetKeyCode: number): boolean => {
      let success = false;
      try {
        success = !!injector(targetKeyCode, event.rawAction);
      } catch (error) {
        log(`injector_failed rawCode=${event.rawCode} rawAction=${event.rawAction} error=${error}`);
      }
      if (success) {
        recordMapped();
      } else {
        recordInjectionFailure(event, targetKeyCode);
      }
      return success;
    };

    const closeCapturedSequence = (event: SteeringEvent): boolean => {
      if (event.rawAction !== 1) {
        return false;
      }
      const active = activeSequences.get(event.rawCode);
      if (active === undefined) {
        return false;
      }
      const passOriginalRelease = !active.suppressOriginal;
      if (active.injectTarget && !inject(event, active.targetKeyCode)) {
        log(`capture_release_inject_retry rawCode=${event.rawCode}`
          + ` targetKeyCode=${active.targetKeyCode}`);
        inject(event, active.targetKeyCode);
      }
      activeSequences.delete(event.rawCode);
      return passOriginalRelease;
    };

    const shouldPassOriginal = (event: ParsedEvent,
                                ruleByCode: Map<number, SteeringRule>,
                                enabled: boolean): boolean => {
      if (captureSuppressedSequences.has(event.rawCode)) {
        if (event.rawAction === 1) {
          captureSuppressedSequences.delete(event.rawCode);
        }
        recordBlocked(event);
        return false;
      }
      if (event.rawAction !== 0 && event.rawAction !== 1) {
        return true;
      }
      const active = activeSequences.get(event.rawCode);
      if (event.rawAction === 1 && active !== undefined) {
        if (active.injectTarget) {
          if (!inject(event, active.targetKeyCode)) {
            log(`release_inject_retry rawCode=${event.rawCode} targetKeyCode=${active.targetKeyCode}`);
            inject(event, active.targetKeyCode);
          }
        }
        activeSequences.delete(event.rawCode);
        if (active.suppressOriginal) {
          recordBlocked(event);
          return false;
        }
        return true;
      }
      if (!enabled) {
        return true;
      }
      if (event.rawAction === 1) {
        return true;
      }
      if (active !== undefined) {
        if (active.injectTarget) {
          inject(event, active.targetKeyCode);
        }
        if (active.suppressOriginal) {
          recordBlocked(event);
          return false;
        }
        return true;
      }
      const rule = ruleByCode.get(event.rawCode);
      if (rule === undefined) {
        return true;
      }
      const injected = inject(event, rule.targetKeyCode);
      const suppressOriginal = rule.interceptOriginalAction && injected;
      activeSequences.set(event.rawCode, {
        targetKeyCode: rule.targetKeyCode,
        injectTarget: injected,
        suppressOriginal,
      });
      if (suppressOriginal) {
        recordBlocked(event);
        return false;
      }
      return true;
    };

    method.implementation = function (targetDisplayType: number, events: any): void {
      incrementEntry();
      let captureEnabled = false;
      let mappingEnabled = false;
      try {
        captureEnabled = !!captureEnabledProvider();
        mappingEnabled = !!enabledProvider();
      } catch (error) {
        log(`state_provider_failed error=${error}`);
      }
      if (!captureEnabled && !mappingEnabled && activeSequences.size === 0
          && captureSuppressedSequences.size === 0) {
        return originalDispatcher(this, targetDisplayType, events);
      }
      const parsed = parseCustomInputEvents(events, log);
      if (parsed === null) {
        log("custom_events_fallback_original reason=parse_failed");
        return originalDispatcher(this, targetDisplayType, events);
      }
      if (captureEnabled) {
        const passthrough: ParsedEvent[] = [];
        for (const event of parsed) {
          if (event.rawAction === 0 || event.rawAction === 1) {
            sendCaptureBroadcast(SystemProperties, this, event, log);
          }
          if (event.rawAction === 0) {
            captureSuppressedSequences.add(event.rawCode);
            recordBlocked(event);
            continue;
          }
          if (captureSuppressedSequences.has(event.rawCode)) {
            if (event.rawAction === 1) {
              captureSuppressedSequences.delete(event.rawCode);
            }
            recordBlocked(event);
            continue;
          }
          if (closeCapturedSequence(event)) {
            passthrough.push(event);
          } else {
            recordBlocked(event);
          }
        }
        if (passthrough.length === 0) return;
        notifyOriginalDispatch(options.onOriginalDispatch, passthrough, log);
        if (passthrough.length === parsed.length) {
          return originalDispatcher(this, targetDisplayType, events);
        }
        const ArrayList = Java.use("java.util.ArrayList");
        const filteredEvents = ArrayList.$new();
        for (const event of passthrough) {
          filteredEvents.add(event.original);
        }
        return originalDispatcher(this, targetDisplayType, filteredEvents);
      }
      if (parsed.length === 0) {
        notifyOriginalDispatch(options.onOriginalDispatch, parsed, log);
        return originalDispatcher(this, targetDisplayType, events);
      }
      let bootReady = false;
      try {
        bootReady = !!bootReadyProvider();
      } catch (error) {
        log(`boot_state_provider_failed error=${error}`);
      }
      if ((!mappingEnabled && activeSequences.size === 0
              && captureSuppressedSequences.size === 0)
          || (!bootReady && activeSequences.size === 0
              && captureSuppressedSequences.size === 0)) {
        notifyOriginalDispatch(options.onOriginalDispatch, parsed, log);
        return originalDispatcher(this, targetDisplayType, events);
      }

      let rules: SteeringRule[];
      try {
        rules = normalizeRules(ruleProvider());
      } catch (error) {
        log(`rules_provider_failed error=${error}`);
        rules = [];
        if (activeSequences.size === 0) {
          notifyOriginalDispatch(options.onOriginalDispatch, parsed, log);
          return originalDispatcher(this, targetDisplayType, events);
        }
      }
      const ruleByCode = new Map<number, SteeringRule>();
      for (const rule of rules) {
        ruleByCode.set(rule.rawCode, rule);
      }
      const passthrough: ParsedEvent[] = [];
      for (const event of parsed) {
        if (shouldPassOriginal(event, ruleByCode, mappingEnabled)) {
          passthrough.push(event);
        }
      }
      if (passthrough.length === 0) {
        return;
      }
      notifyOriginalDispatch(options.onOriginalDispatch, passthrough, log);
      if (passthrough.length === parsed.length) {
        return originalDispatcher(this, targetDisplayType, events);
      }
      const ArrayList = Java.use("java.util.ArrayList");
      const filteredEvents = ArrayList.$new();
      for (const event of passthrough) {
        filteredEvents.add(event.original);
      }
      return originalDispatcher(this, targetDisplayType, filteredEvents);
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
    log(`hooked ${HARDKEY_SERVICE_CLASS}.onCustomInputEvents(${signature}) loader=${hardKeyService.loaderText}`);
    log(`hooks_installed version=${options.hookVersion} state=${INSTALLED_STATE}`);
    if (options.onReady !== undefined) {
      options.onReady(snapshotStats);
    }
  });
}

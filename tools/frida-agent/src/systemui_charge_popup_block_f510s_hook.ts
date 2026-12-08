import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_F510S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_F510S_VERSION__";
const GLOBAL_PROFILE_KEY = "__LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_F510S_PROFILE__";
const GLOBAL_METHODS_KEY = "__LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_F510S_METHODS__";
const PROP_STATE = "debug.lf.systemui_charge_popup_block_f510s_state";
const PROP_PID = "debug.lf.systemui_charge_popup_block_f510s_pid";
const PROP_VERSION = "debug.lf.systemui_charge_popup_block_f510s_version";
const PROP_PROFILE = "debug.lf.systemui_charge_popup_block_f510s_profile";
const PROP_METHODS = "debug.lf.systemui_charge_popup_block_f510s_methods";
const INSTALLED_STATE = "installed";
const PROFILE_F510S_PATEO = "f510s_pateo";
const METHODS_F510S_PATEO = "p=pateo;tacit";
const TACIT_MANAGER_CLASS = "com.pateo.tacit.domain.TacitManager";
const TACIT_DATA_CLASS = "com.pateo.tacit.data.TacitData";
const TACIT_CARD_TYPE_CLASS = "com.pateo.tacit.data.TacitData$CardType";
const INTENT_CLASS = "android.content.Intent";
const CHARGE_CARD_TYPE_NAME = "CHARGE";
const FORCE_HIDE_RETRY_DELAYS_MS = [250, 1000, 2500];

let tacitClassFactory: any | null = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safeString(value: unknown): string {
  if (value === null || value === undefined) return "";
  try {
    return String(value);
  } catch (error) {
    return `string_error:${error}`;
  }
}

function readEnumName(value: any): string {
  if (value === null || value === undefined) return "";
  try {
    return safeString(value.name());
  } catch {
    return safeString(value);
  }
}

function isChargeCardType(cardType: any): boolean {
  return readEnumName(cardType) === CHARGE_CARD_TYPE_NAME;
}

function blockedReturnValue(method: any): any {
  let returnType = "";
  try {
    returnType = safeString(method.returnType.name);
  } catch {
    returnType = "";
  }
  if (returnType === "void") return;
  if (returnType === "boolean") return false;
  if (returnType === "byte" || returnType === "short" || returnType === "int"
      || returnType === "long" || returnType === "float" || returnType === "double"
      || returnType === "char") {
    return 0;
  }
  return null;
}

function readTacitDataCardType(tacitData: any): any {
  if (tacitData === null || tacitData === undefined) return null;
  try {
    return tacitData.getCardType();
  } catch {
    // Continue with known field/method names below.
  }
  try {
    return tacitData.getType();
  } catch {
    // Continue with known field names below.
  }
  try {
    return tacitData.cardType.value;
  } catch {
    return null;
  }
}

function useTacitClass(className: string): any {
  const factory = tacitClassFactory;
  if (factory !== null) {
    return factory.use(className);
  }
  return Java.use(className);
}

function resolveTacitClassFactory(): boolean {
  if (tacitClassFactory !== null) {
    return true;
  }

  try {
    Java.use(TACIT_MANAGER_CLASS);
    Java.use(TACIT_CARD_TYPE_CLASS);
    tacitClassFactory = Java.classFactory;
    log("class_loader_selected default");
    return true;
  } catch {
    // Continue with explicit loader scan below.
  }

  const loaders = Java.enumerateClassLoadersSync();
  for (let index = 0; index < loaders.length; index += 1) {
    const loader = loaders[index];
    try {
      const factory = Java.ClassFactory.get(loader);
      factory.use(TACIT_MANAGER_CLASS);
      factory.use(TACIT_CARD_TYPE_CLASS);
      tacitClassFactory = factory;
      log(`class_loader_selected index=${index} loader=${safeString(loader)}`);
      return true;
    } catch {
      // Ignore loaders that cannot resolve TacitManager.
    }
  }

  log(`class_loader_not_found class=${TACIT_MANAGER_CLASS}`);
  return false;
}

function markInstalled(profile: string, methods: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_STATE, INSTALLED_STATE);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_PROFILE, profile);
    SystemProperties.set(PROP_METHODS, methods);
  } catch (error) {
    log(`mark_installed_failed error=${error}`);
  }
}

function markUnavailable(reason: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_STATE, "unavailable");
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_PROFILE, "");
    SystemProperties.set(PROP_METHODS, "");
  } catch (error) {
    log(`mark_unavailable_failed reason=${reason} error=${error}`);
  }
}

function getChargeCardType(): any {
  const CardType = useTacitClass(TACIT_CARD_TYPE_CLASS) as any;
  return CardType.CHARGE.value;
}

function getTacitManagerInstance(): any {
  const TacitManager = useTacitClass(TACIT_MANAGER_CLASS) as any;
  return TacitManager.getInstance();
}

function forceHideChargePopup(reason: string): void {
  try {
    const manager = getTacitManagerInstance();
    const chargeCardType = getChargeCardType();
    manager.removeTacitData(chargeCardType);
    log(`force_hide_called reason=${reason} TacitData.CardType.CHARGE`);
  } catch (error) {
    log(`force_hide_failed reason=${reason} error=${error}`);
  }
}

function forceHideChargePopupWithRetries(): void {
  forceHideChargePopup("install");
  Java.scheduleOnMainThread(() => forceHideChargePopup("main"));
  FORCE_HIDE_RETRY_DELAYS_MS.forEach((delayMs) => {
    setTimeout(() => {
      Java.perform(() => {
        Java.scheduleOnMainThread(() => forceHideChargePopup(`main_retry_${delayMs}`));
      });
    }, delayMs);
  });
}

function installAddTacitDataCardTypeHook(TacitManager: any): boolean {
  try {
    const addTacitData = TacitManager.addTacitData.overload(TACIT_CARD_TYPE_CLASS);
    addTacitData.implementation = function (cardType: any): any {
      if (isChargeCardType(cardType)) {
        log("blocked TacitManager.addTacitData(CardType.CHARGE)");
        forceHideChargePopup("blocked_card_type");
        return blockedReturnValue(addTacitData);
      }
      return addTacitData.call(this, cardType);
    };
    log("hook_installed TacitManager.addTacitData(TacitData.CardType)");
    return true;
  } catch (error) {
    log(`hook_unavailable TacitManager.addTacitData(TacitData.CardType) error=${error}`);
    return false;
  }
}

function installAddTacitDataCardTypeIntentHook(TacitManager: any): boolean {
  try {
    const addTacitData = TacitManager.addTacitData.overload(TACIT_CARD_TYPE_CLASS, INTENT_CLASS);
    addTacitData.implementation = function (cardType: any, intent: any): any {
      if (isChargeCardType(cardType)) {
        log("blocked TacitManager.addTacitData(CardType.CHARGE, Intent)");
        forceHideChargePopup("blocked_card_type_intent");
        return blockedReturnValue(addTacitData);
      }
      return addTacitData.call(this, cardType, intent);
    };
    log("hook_installed TacitManager.addTacitData(TacitData.CardType, Intent)");
    return true;
  } catch (error) {
    log(`hook_unavailable TacitManager.addTacitData(TacitData.CardType, Intent) error=${error}`);
    return false;
  }
}

function installAddTacitDataObjectHook(TacitManager: any): boolean {
  try {
    const addTacitData = TacitManager.addTacitData.overload(TACIT_DATA_CLASS, "boolean");
    addTacitData.implementation = function (tacitData: any, immediate: boolean): any {
      const cardType = readTacitDataCardType(tacitData);
      if (isChargeCardType(cardType)) {
        log("blocked TacitManager.addTacitData(TacitData.CHARGE, boolean)");
        forceHideChargePopup("blocked_tacit_data");
        return blockedReturnValue(addTacitData);
      }
      return addTacitData.call(this, tacitData, immediate);
    };
    log("hook_installed TacitManager.addTacitData(TacitData, boolean)");
    return true;
  } catch (error) {
    log(`hook_unavailable TacitManager.addTacitData(TacitData, boolean) error=${error}`);
    return false;
  }
}

function installTacitManagerHooks(): boolean {
  if (!resolveTacitClassFactory()) {
    return false;
  }

  let TacitManager: any;
  try {
    TacitManager = useTacitClass(TACIT_MANAGER_CLASS) as any;
  } catch (error) {
    log(`hook_unavailable TacitManager class error=${error}`);
    return false;
  }

  let installedCount = 0;
  if (installAddTacitDataCardTypeHook(TacitManager)) installedCount += 1;
  if (installAddTacitDataCardTypeIntentHook(TacitManager)) installedCount += 1;
  if (installAddTacitDataObjectHook(TacitManager)) installedCount += 1;
  return installedCount > 0;
}

function install(): void {
  Java.perform(() => {
    const globals = globalThis as Record<string, unknown>;
    if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
      log(`already_installed version=${HOOK_VERSION}`);
      const profile = safeString(globals[GLOBAL_PROFILE_KEY]);
      const methods = safeString(globals[GLOBAL_METHODS_KEY]);
      markInstalled(profile, methods);
      forceHideChargePopupWithRetries();
      return;
    }

    const BuildVersion = Java.use("android.os.Build$VERSION");
    log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id} arch=${Process.arch}`);

    if (installTacitManagerHooks()) {
      globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
      globals[GLOBAL_PROFILE_KEY] = PROFILE_F510S_PATEO;
      globals[GLOBAL_METHODS_KEY] = METHODS_F510S_PATEO;
      markInstalled(PROFILE_F510S_PATEO, METHODS_F510S_PATEO);
      forceHideChargePopupWithRetries();
      log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE_F510S_PATEO}`);
      return;
    }

    markUnavailable("no_supported_profile");
    log(`hook_unavailable version=${HOOK_VERSION}`);
  });
}

if (!Java.available) {
  log(`java_unavailable pid=${Process.id}`);
} else {
  install();
}

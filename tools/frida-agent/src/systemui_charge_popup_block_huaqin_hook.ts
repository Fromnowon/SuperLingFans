import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_HUAQIN_VERSION__";
const GLOBAL_PROFILE_KEY = "__LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_HUAQIN_PROFILE__";
const GLOBAL_METHODS_KEY = "__LINGFANS_SYSTEMUI_CHARGE_POPUP_BLOCK_HUAQIN_METHODS__";
const PROP_STATE = "debug.lf.systemui_charge_popup_block_huaqin_state";
const PROP_PID = "debug.lf.systemui_charge_popup_block_huaqin_pid";
const PROP_VERSION = "debug.lf.systemui_charge_popup_block_huaqin_version";
const PROP_PROFILE = "debug.lf.systemui_charge_popup_block_huaqin_profile";
const PROP_METHODS = "debug.lf.systemui_charge_popup_block_huaqin_methods";
const INSTALLED_STATE = "installed";
const PROFILE_HUAQIN_SGMW = "huaqin_sgmw";
const METHODS_HUAQIN_SGMW = "p=huaqin;show,sec,idata,isend,icheck";
const SGMW_CHARGE_MANAGER_CLASS = "com.sgmw.statusbar.charge.ChargeViewPopupManager";
const SGMW_ISLAND_CONTROLLER_CLASS = "com.sgmw.island.IslandController";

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

function installHuaqinSgmwHooks(): boolean {
  let ChargeViewPopupManager: any;
  let IslandController: any;
  try {
    ChargeViewPopupManager = Java.use(SGMW_CHARGE_MANAGER_CLASS) as any;
    IslandController = Java.use(SGMW_ISLAND_CONTROLLER_CLASS) as any;
  } catch (error) {
    log(`hook_unavailable huaqin_classes error=${error}`);
    return false;
  }

  let installedCount = 0;

  try {
    const show = ChargeViewPopupManager.show.overload();
    show.implementation = function (): void {
      return;
    };
    installedCount += 1;
  } catch (error) {
    log(`hook_unavailable huaqin ChargeViewPopupManager.show error=${error}`);
  }

  try {
    const showSecondaryView = ChargeViewPopupManager.showSecondaryView.overload();
    showSecondaryView.implementation = function (): void {
      return;
    };
    installedCount += 1;
  } catch (error) {
    log(`hook_unavailable huaqin ChargeViewPopupManager.showSecondaryView error=${error}`);
  }

  try {
    const onDataChange = IslandController.onDataChange.overload("int", "int");
    onDataChange.implementation = function (type: number, state: number): void {
      if (Number(type) === 0 && Number(state) !== 1) {
        return;
      }
      return onDataChange.call(this, type, state);
    };
    installedCount += 1;
  } catch (error) {
    log(`hook_unavailable huaqin IslandController.onDataChange error=${error}`);
  }

  try {
    const sendUpdateIslandHandler = IslandController.sendUpdateIslandHandler.overload("int", "int");
    try {
      const controller = IslandController.getInstance();
      sendUpdateIslandHandler.call(controller, 0, 1);
      log("force_hide_huaqin_called phase=before_hook");
    } catch (error) {
      log(`force_hide_huaqin_failed phase=before_hook error=${error}`);
    }
    sendUpdateIslandHandler.implementation = function (type: number, state: number): void {
      if (Number(type) === 0 && Number(state) !== 1) {
        return;
      }
      return sendUpdateIslandHandler.call(this, type, state);
    };
    installedCount += 1;
  } catch (error) {
    log(`hook_unavailable huaqin IslandController.sendUpdateIslandHandler error=${error}`);
  }

  try {
    const checkChargeStateIsShow = IslandController.checkChargeStateIsShow.overload();
    checkChargeStateIsShow.implementation = function (): boolean {
      return false;
    };
    installedCount += 1;
  } catch (error) {
    log(`hook_unavailable huaqin IslandController.checkChargeStateIsShow error=${error}`);
  }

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
      return;
    }

    const BuildVersion = Java.use("android.os.Build$VERSION");
    log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id} arch=${Process.arch}`);

    if (installHuaqinSgmwHooks()) {
      globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
      globals[GLOBAL_PROFILE_KEY] = PROFILE_HUAQIN_SGMW;
      globals[GLOBAL_METHODS_KEY] = METHODS_HUAQIN_SGMW;
      markInstalled(PROFILE_HUAQIN_SGMW, METHODS_HUAQIN_SGMW);
      log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE_HUAQIN_SGMW}`);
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

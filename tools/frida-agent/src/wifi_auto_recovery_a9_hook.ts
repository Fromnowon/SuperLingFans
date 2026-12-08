import Java from "frida-java-bridge";

const TAG = "[LINGFANS_WIFI_AUTO_RECOVERY_A9]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "spm8666p1_64_pq2a190405_09101616";
const TARGET_BOARD = "spm8666p1_64";
const TARGET_FINGERPRINT = "alps/full_spm8666p2_64_mce/spm8666p2_64_mce:9/PQ2A.190405.003/09101616:userdebug/test-keys";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_WIFI_AUTO_RECOVERY_A9_INSTALLED_VERSION__";

const PROP_STATE = "debug.lf.wifi_a9_state";
const PROP_PID = "debug.lf.wifi_a9_pid";
const PROP_VERSION = "debug.lf.wifi_a9_version";
const PROP_PROFILE = "debug.lf.wifi_a9_profile";
const PROP_ENABLED = "debug.lf.wifi_a9_enabled";
const PROP_LAST_RECOVERED = "debug.lf.wifi_a9_recovered";
const PROP_LAST_REASON = "debug.lf.wifi_a9_reason";
const PROP_LAST_SCAN = "debug.lf.wifi_a9_scan";
const PROP_LAST_NETWORK_ID = "debug.lf.wifi_a9_last_id";
const PROP_LAST_ORIGINAL_RESULT = "debug.lf.wifi_a9_original";
const PROP_LAST_RESULT = "debug.lf.wifi_a9_result";

const DISABLED_BY_NO_INTERNET = 6;
const DISABLED_BY_WIFI_MANAGER = 7;
const NETWORK_SELECTION_ENABLE = 0;
const CONNECTION_STATE_DISCONNECTED = 2;
const EVENT_NETWORK_TESTED = 532482;
const NETWORK_TEST_RESULT_VALID = 0;
const NETWORK_TEST_RESULT_INVALID = 1;
const TRANSPORT_WIFI = 1;

let wifiHandler: any = null;
let wifiHandlerPost: any = null;
let wifiTaskRunnable: any = null;
const wifiTaskQueue: Array<{ reason: string; callback: () => void }> = [];

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function setProperty(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value);
  } catch (error) {
    log(`property_write_failed name=${name} error=${error}`);
  }
}

function isEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function sameArgumentTypes(overload: any, expectedTypes: string[]): boolean {
  if (overload.argumentTypes.length !== expectedTypes.length) {
    return false;
  }
  for (let index = 0; index < expectedTypes.length; index += 1) {
    const type = overload.argumentTypes[index];
    const actual = String(type.className ?? type.name ?? type);
    if (actual !== expectedTypes[index]) {
      return false;
    }
  }
  return true;
}

function requireOverload(instance: any, methodName: string, expectedTypes: string[]): any {
  try {
    const overload = instance[methodName].overloads.find((candidate: any) =>
      sameArgumentTypes(candidate, expectedTypes));
    if (overload === undefined) {
      throw new Error(`missing signature ${methodName}(${expectedTypes.join(",")})`);
    }
    return overload;
  } catch (error) {
    throw new Error(`signature_check_failed ${methodName}(${expectedTypes.join(",")}) error=${error}`);
  }
}

function requireTargetBuild(): void {
  const Build = Java.use("android.os.Build");
  const board = String(Build.BOARD.value);
  const fingerprint = String(Build.FINGERPRINT.value);
  if (board !== TARGET_BOARD || fingerprint !== TARGET_FINGERPRINT) {
    throw new Error(`target_mismatch board=${board} fingerprint=${fingerprint}`);
  }
  const major = Number(String(Java.androidVersion).split(".")[0]);
  if (major !== 9) {
    throw new Error(`android_version_mismatch actual=${Java.androidVersion}`);
  }
}

function markInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  setProperty(SystemProperties, PROP_STATE, "installed");
  setProperty(SystemProperties, PROP_PID, String(Process.id));
  setProperty(SystemProperties, PROP_VERSION, HOOK_VERSION);
  setProperty(SystemProperties, PROP_PROFILE, HOOK_PROFILE);
}

function isMarkedInstalled(SystemProperties: any): boolean {
  if ((globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === "installed"
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function fieldValue(instance: any, fieldName: string): any | null {
  try {
    const field = instance[fieldName];
    if (field === null || field === undefined) {
      return null;
    }
    return field.value !== undefined ? field.value : field;
  } catch {
    return null;
  }
}

function readIntegerField(instance: any, fieldName: string): number {
  const value = fieldValue(instance, fieldName);
  const integer = Number(value);
  return Number.isInteger(integer) ? integer : -1;
}

function writeIntegerField(instance: any, fieldName: string, value: number): boolean {
  try {
    const field = instance[fieldName];
    if (field === null || field === undefined || field.value === undefined) {
      return false;
    }
    field.value = value;
    return true;
  } catch {
    return false;
  }
}

function readBooleanField(instance: any, fieldName: string): boolean | null {
  const value = fieldValue(instance, fieldName);
  return typeof value === "boolean" ? value : null;
}

function readStringField(instance: any, fieldName: string): string | null {
  const value = fieldValue(instance, fieldName);
  return value === null || value === undefined ? null : String(value);
}

function readNetworkId(config: any): number {
  const networkId = readIntegerField(config, "networkId");
  return networkId >= 0 ? networkId : -1;
}

function castWifiConfiguration(rawConfig: any, WifiConfiguration: any): any | null {
  try {
    return Java.cast(rawConfig, WifiConfiguration);
  } catch (error) {
    log(`wifi_configuration_cast_failed error=${error}`);
    return null;
  }
}

function isPinnedBssid(config: any): boolean {
  const bssid = readStringField(config, "BSSID");
  if (bssid === null) {
    return false;
  }
  const normalized = bssid.trim().toLowerCase();
  return normalized.length > 0 && normalized !== "any";
}

function isOrdinarySavedNetwork(config: any, isPasspoint: any): boolean {
  if (config === null || config === undefined || readNetworkId(config) < 0) {
    return false;
  }
  if (readBooleanField(config, "ephemeral") !== false) {
    return false;
  }
  try {
    if (Boolean(isPasspoint.call(config))) {
      return false;
    }
  } catch {
    return false;
  }
  return !isPinnedBssid(config);
}

function ensureWifiTaskRunner(handler: any): void {
  if (wifiTaskRunnable !== null && wifiHandler !== null && wifiHandlerPost !== null) {
    return;
  }
  const Runnable = Java.use("java.lang.Runnable");
  const TaskRunnable = Java.registerClass({
    name: `com.zzh.superlingfans.frida.WifiAutoRecoveryA9Runner_${Process.id}_${Date.now()}`,
    implements: [Runnable],
    methods: {
      run(): void {
        const tasks = wifiTaskQueue.splice(0, wifiTaskQueue.length);
        for (const task of tasks) {
          try {
            task.callback();
          } catch (error) {
            log(`wifi_task_failed reason=${task.reason} error=${error}`);
          }
        }
      },
    },
  });
  wifiHandler = handler;
  wifiHandlerPost = requireOverload(handler, "post", ["java.lang.Runnable"]);
  wifiTaskRunnable = TaskRunnable.$new();
}

function postToWifiThread(reason: string, callback: () => void): boolean {
  if (wifiHandler === null || wifiHandlerPost === null || wifiTaskRunnable === null) {
    log(`wifi_task_rejected reason=${reason} handler_unavailable`);
    return false;
  }
  const task = { reason, callback };
  wifiTaskQueue.push(task);
  try {
    if (Boolean(wifiHandlerPost.call(wifiHandler, wifiTaskRunnable))) {
      return true;
    }
  } catch (error) {
    log(`wifi_task_post_failed reason=${reason} error=${error}`);
  }
  const index = wifiTaskQueue.indexOf(task);
  if (index >= 0) {
    wifiTaskQueue.splice(index, 1);
  }
  return false;
}

function findUniqueInstance(className: string): any {
  const instances: any[] = [];
  Java.choose(className, {
    onMatch(instance: any): void {
      instances.push(instance);
    },
    onComplete(): void {},
  });
  if (instances.length !== 1) {
    throw new Error(`instance_count_mismatch class=${className} count=${instances.length}`);
  }
  return instances[0];
}

function recoverEligibleNetworks(SystemProperties: any,
                                 configManager: any,
                                 getConfiguredNetworks: any,
                                 updateNetworkSelectionStatus: any,
                                 getNetworkSelectionStatus: any,
                                 getNetworkSelectionDisableReason: any,
                                 WifiConfiguration: any,
                                 isPasspoint: any,
                                 reason: string): number {
  if (!isEnabled(SystemProperties)) {
    return 0;
  }
  let recovered = 0;
  try {
    const configurations = getConfiguredNetworks.call(configManager);
    const count = Number(configurations.size());
    for (let index = 0; index < count; index += 1) {
      const config = castWifiConfiguration(configurations.get(index), WifiConfiguration);
      if (config === null || !isOrdinarySavedNetwork(config, isPasspoint)) {
        continue;
      }
      const status = getNetworkSelectionStatus.call(config);
      const disableReason = Number(getNetworkSelectionDisableReason.call(status));
      if (disableReason !== DISABLED_BY_NO_INTERNET && disableReason !== DISABLED_BY_WIFI_MANAGER) {
        continue;
      }
      const networkId = readNetworkId(config);
      if (Boolean(updateNetworkSelectionStatus.call(configManager, networkId, NETWORK_SELECTION_ENABLE))) {
        recovered += 1;
        log(`network_reenabled networkId=${networkId} previousReason=${disableReason} trigger=${reason}`);
      }
    }
  } catch (error) {
    log(`network_recovery_failed trigger=${reason} error=${error}`);
  }
  setProperty(SystemProperties, PROP_LAST_RECOVERED, String(recovered));
  setProperty(SystemProperties, PROP_LAST_REASON, reason);
  return recovered;
}

function shouldForceValidated(SystemProperties: any,
                              message: any,
                              connectivityService: any,
                              getNetworkAgentInfoForNetId: any,
                              hasTransport: any,
                              wifiStateMachine: any,
                              syncRequestConnectionInfo: any,
                              getNetworkId: any,
                              configManager: any,
                              getConfiguredNetwork: any,
                              WifiConfiguration: any,
                              isPasspoint: any): number {
  if (!isEnabled(SystemProperties)
      || readIntegerField(message, "what") !== EVENT_NETWORK_TESTED
      || readIntegerField(message, "arg1") !== NETWORK_TEST_RESULT_INVALID) {
    return -1;
  }
  try {
    const networkAgentInfo = getNetworkAgentInfoForNetId.call(
      connectivityService, readIntegerField(message, "arg2"));
    const capabilities = fieldValue(networkAgentInfo, "networkCapabilities");
    if (capabilities === null || !Boolean(hasTransport.call(capabilities, TRANSPORT_WIFI))) {
      return -1;
    }
    const connectionInfo = syncRequestConnectionInfo.call(wifiStateMachine);
    const networkId = Number(getNetworkId.call(connectionInfo));
    if (!Number.isInteger(networkId) || networkId < 0) {
      return -1;
    }
    const config = castWifiConfiguration(getConfiguredNetwork.call(configManager, networkId),
      WifiConfiguration);
    return config !== null && isOrdinarySavedNetwork(config, isPasspoint) ? networkId : -1;
  } catch (error) {
    log(`validation_eligibility_check_failed error=${error}`);
    return -1;
  }
}

Java.perform(() => {
  let SystemProperties: any = null;
  try {
    SystemProperties = Java.use("android.os.SystemProperties");
    log(`java_available android=${Java.androidVersion}`);
    requireTargetBuild();
    const alreadyInstalled = isMarkedInstalled(SystemProperties);

    const WifiInjector = Java.use("com.android.server.wifi.WifiInjector");
    const WifiConfigManager = Java.use("com.android.server.wifi.WifiConfigManager");
    const WifiConnectivityManager = Java.use("com.android.server.wifi.WifiConnectivityManager");
    const WifiStateMachine = Java.use("com.android.server.wifi.WifiStateMachine");
    const WifiConfiguration = Java.use("android.net.wifi.WifiConfiguration");
    const NetworkSelectionStatus = Java.use("android.net.wifi.WifiConfiguration$NetworkSelectionStatus");
    const WifiInfo = Java.use("android.net.wifi.WifiInfo");
    const Handler = Java.use("android.os.Handler");
    const WorkSource = Java.use("android.os.WorkSource");
    const ConnectivityService = Java.use("com.android.server.ConnectivityService");
    const NetworkStateTrackerHandler = Java.use(
      "com.android.server.ConnectivityService$NetworkStateTrackerHandler");
    const NetworkCapabilities = Java.use("android.net.NetworkCapabilities");

    const getInjectorInstance = requireOverload(WifiInjector, "getInstance", []);
    const getWifiConfigManager = requireOverload(WifiInjector, "getWifiConfigManager", []);
    const getWifiStateMachine = requireOverload(WifiInjector, "getWifiStateMachine", []);
    const getWifiStateMachineHandler = requireOverload(WifiInjector,
      "getWifiStateMachineHandler", []);
    const getConfiguredNetworks = requireOverload(WifiConfigManager, "getConfiguredNetworks", []);
    const getConfiguredNetwork = requireOverload(WifiConfigManager, "getConfiguredNetwork", ["int"]);
    const updateNetworkSelectionStatus = requireOverload(WifiConfigManager,
      "updateNetworkSelectionStatus", ["int", "int"]);
    const handleConnectionStateChanged = requireOverload(WifiConnectivityManager,
      "handleConnectionStateChanged", ["int"]);
    const forceConnectivityScan = requireOverload(WifiConnectivityManager,
      "forceConnectivityScan", ["android.os.WorkSource"]);
    const syncRequestConnectionInfo = requireOverload(WifiStateMachine,
      "syncRequestConnectionInfo", []);
    const getNetworkSelectionStatus = requireOverload(WifiConfiguration,
      "getNetworkSelectionStatus", []);
    const getNetworkSelectionDisableReason = requireOverload(NetworkSelectionStatus,
      "getNetworkSelectionDisableReason", []);
    const isPasspoint = requireOverload(WifiConfiguration, "isPasspoint", []);
    const getNetworkId = requireOverload(WifiInfo, "getNetworkId", []);
    requireOverload(Handler, "post", ["java.lang.Runnable"]);
    const getNetworkAgentInfoForNetId = requireOverload(ConnectivityService,
      "getNetworkAgentInfoForNetId", ["int"]);
    const hasTransport = requireOverload(NetworkCapabilities, "hasTransport", ["int"]);
    const handleMessage = requireOverload(NetworkStateTrackerHandler, "handleMessage",
      ["android.os.Message"]);

    const injector = getInjectorInstance.call(WifiInjector);
    const configManager = getWifiConfigManager.call(injector);
    const wifiStateMachine = getWifiStateMachine.call(injector);
    const stateMachineHandler = getWifiStateMachineHandler.call(injector);
    const connectivityManager = findUniqueInstance("com.android.server.wifi.WifiConnectivityManager");
    const connectivityService = findUniqueInstance("com.android.server.ConnectivityService");
    if (configManager === null || wifiStateMachine === null || stateMachineHandler === null) {
      throw new Error("wifi_injector_dependency_missing");
    }
    ensureWifiTaskRunner(stateMachineHandler);

    if (!alreadyInstalled) {
      handleConnectionStateChanged.implementation = function (state: number): void {
        if (Number(state) !== CONNECTION_STATE_DISCONNECTED || !isEnabled(SystemProperties)) {
          return handleConnectionStateChanged.call(this, state);
        }
        const hookedConnectivityManager = this;
        const posted = postToWifiThread("disconnect", () => {
          recoverEligibleNetworks(SystemProperties, configManager, getConfiguredNetworks,
            updateNetworkSelectionStatus, getNetworkSelectionStatus,
            getNetworkSelectionDisableReason, WifiConfiguration, isPasspoint, "disconnect");
          handleConnectionStateChanged.call(hookedConnectivityManager, state);
        });
        if (!posted) {
          log("disconnect_recovery_not_posted passing_to_native");
          return handleConnectionStateChanged.call(this, state);
        }
        return;
      };

      handleMessage.implementation = function (message: any): void {
        const networkId = shouldForceValidated(SystemProperties, message, connectivityService,
          getNetworkAgentInfoForNetId, hasTransport, wifiStateMachine,
          syncRequestConnectionInfo, getNetworkId, configManager, getConfiguredNetwork,
          WifiConfiguration, isPasspoint);
        if (networkId >= 0 && writeIntegerField(message, "arg1", NETWORK_TEST_RESULT_VALID)) {
          setProperty(SystemProperties, PROP_LAST_NETWORK_ID, String(networkId));
          setProperty(SystemProperties, PROP_LAST_ORIGINAL_RESULT,
            String(NETWORK_TEST_RESULT_INVALID));
          setProperty(SystemProperties, PROP_LAST_RESULT, String(NETWORK_TEST_RESULT_VALID));
          log(`validation_forced networkId=${networkId} originalResult=${NETWORK_TEST_RESULT_INVALID}`);
        }
        return handleMessage.call(this, message);
      };
    }

    markInstalled(SystemProperties);
    if (alreadyInstalled) {
      log(`hooks_already_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION}`);
    }
    log(`hooks_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION}`);
    if (isEnabled(SystemProperties)) {
      const initialPosted = postToWifiThread("initial_enable", () => {
        recoverEligibleNetworks(SystemProperties, configManager, getConfiguredNetworks,
          updateNetworkSelectionStatus, getNetworkSelectionStatus,
          getNetworkSelectionDisableReason, WifiConfiguration, isPasspoint, "initial_enable");
        if (!isEnabled(SystemProperties)) {
          return;
        }
        try {
          forceConnectivityScan.call(connectivityManager, WorkSource.$new());
          setProperty(SystemProperties, PROP_LAST_SCAN, "initial_enable");
          log("connectivity_scan_forced trigger=initial_enable");
        } catch (error) {
          setProperty(SystemProperties, PROP_LAST_SCAN, "failed");
          log(`connectivity_scan_force_failed error=${error}`);
        }
      });
      if (!initialPosted) {
        throw new Error("initial_recovery_post_failed");
      }
    }
  } catch (error) {
    if (SystemProperties !== null) {
      setProperty(SystemProperties, PROP_STATE, "rejected");
      setProperty(SystemProperties, PROP_PID, String(Process.id));
      setProperty(SystemProperties, PROP_VERSION, HOOK_VERSION);
      setProperty(SystemProperties, PROP_PROFILE, "rejected");
    }
    log(`fatal error=${error}`);
    throw error;
  }
});

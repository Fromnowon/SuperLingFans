import Java from "frida-java-bridge";

const TAG = "[LINGFANS_WIFI_AUTO_RECOVERY]";
const DIAGNOSTIC_TAG = "LF_WIFI_RECOVERY";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "trinket_tkq1_231110_001";
const TARGET_BOARD = "trinket";
const TARGET_FINGERPRINT = "qti/trinket/trinket:13/TKQ1.231110.001/1032:user/test-keys";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_WIFI_AUTO_RECOVERY_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.wifi_auto_recovery_state";
const PROP_PID = "debug.lf.wifi_auto_recovery_pid";
const PROP_VERSION = "debug.lf.wifi_auto_recovery_version";
const PROP_PROFILE = "debug.lf.wifi_auto_recovery_profile";
const PROP_ENABLED = "debug.lf.wifi_auto_recovery_enabled";
const PROP_LAST_RECOVERED = "debug.lf.wifi_auto_recovery_last_recovered";
const PROP_LAST_REASON = "debug.lf.wifi_auto_recovery_last_reason";
const PROP_LAST_SCAN = "debug.lf.wifi_auto_recovery_last_scan";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_wifi_auto_recovery_interval";
const PROP_ELIGIBLE_NETWORK_IDS_PREFIX = "debug.lf.wifi_auto_recovery_ids";
const ELIGIBLE_NETWORK_ID_PROP_COUNT = 4;
const PROPERTY_VALUE_MAX_LENGTH = 91;
const DISABLED_BY_NO_INTERNET = 6;
const DISABLED_BY_WIFI_MANAGER = 7;
const NETWORK_SELECTION_ENABLE = 0;
const CONNECTION_STATE_CONNECTED = 1;
const CONNECTION_STATE_DISCONNECTED = 2;
const DEFAULT_SCAN_INTERVAL_SECONDS = 10;
const MIN_SCAN_INTERVAL_SECONDS = 5;
const MAX_SCAN_INTERVAL_SECONDS = 15;

let wifiThreadRunner: any = null;
let wifiThreadPost: any = null;
let wifiTaskRunnable: any = null;
const wifiTaskQueue: Array<{ reason: string; callback: () => void }> = [];
let AndroidLog: any = null;
let disconnectedScanActive = false;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  if (AndroidLog !== null) {
    try {
      const safe = message.replace(/(password|psk|bssid|mac)=([^\s,}]*)/gi, "$1=[redacted]");
      AndroidLog.i(DIAGNOSTIC_TAG, safe);
    } catch {}
  }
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

function readDisconnectedScanIntervalMs(): number {
  try {
    const File = Java.use("java.io.File");
    const file = File.$new(CONFIG_PATH);
    if (!file.exists()) {
      return DEFAULT_SCAN_INTERVAL_SECONDS * 1_000;
    }
    const FileReader = Java.use("java.io.FileReader");
    const BufferedReader = Java.use("java.io.BufferedReader");
    const reader = BufferedReader.$new(FileReader.$new(file));
    let line: any = null;
    try {
      line = reader.readLine();
    } finally {
      reader.close();
    }
    const seconds = Number(line === null ? "" : String(line).trim());
    if (!Number.isInteger(seconds)
        || seconds < MIN_SCAN_INTERVAL_SECONDS
        || seconds > MAX_SCAN_INTERVAL_SECONDS) {
      log(`scan_interval_invalid value=${line} fallbackSeconds=${DEFAULT_SCAN_INTERVAL_SECONDS}`);
      return DEFAULT_SCAN_INTERVAL_SECONDS * 1_000;
    }
    return seconds * 1_000;
  } catch (error) {
    log(`scan_interval_read_failed error=${error} fallbackSeconds=${DEFAULT_SCAN_INTERVAL_SECONDS}`);
    return DEFAULT_SCAN_INTERVAL_SECONDS * 1_000;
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
  if (major !== 13) {
    throw new Error(`android_version_mismatch actual=${Java.androidVersion}`);
  }
}

function getWifiClassFactory(): any {
  const loaders = Java.enumerateClassLoadersSync();
  for (let index = 0; index < loaders.length; index += 1) {
    const loader = loaders[index];
    try {
      const factory = Java.ClassFactory.get(loader);
      factory.use("com.android.server.wifi.WifiInjector");
      factory.use("com.android.server.wifi.WifiConfigManager");
      factory.use("com.android.server.wifi.WifiConnectivityManager");
      factory.use("com.android.server.wifi.WifiThreadRunner");
      log(`wifi_class_loader_matched index=${index} loader=${loader}`);
      return factory;
    } catch {
      // Only the Wi-Fi APEX loader may resolve every required class.
    }
  }
  throw new Error("wifi_class_loader_not_found");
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

function ensureWifiTaskRunner(runner: any): void {
  if (wifiTaskRunnable !== null && wifiThreadRunner !== null && wifiThreadPost !== null) {
    return;
  }
  const Runnable = Java.use("java.lang.Runnable");
  const TaskRunnable = Java.registerClass({
    name: `com.zzh.superlingfans.frida.WifiAutoRecoveryRunner_${Process.id}_${Date.now()}`,
    implements: [Runnable],
    methods: {
      run(): void {
        const tasks = wifiTaskQueue.splice(0, wifiTaskQueue.length);
        for (const task of tasks) {
          const startedAt = Date.now();
          log(`wifi_task_started reason=${task.reason}`);
          try {
            task.callback();
            log(`wifi_task_finished reason=${task.reason} elapsedMs=${Date.now() - startedAt}`);
          } catch (error) {
            log(`wifi_task_failed reason=${task.reason} error=${error}`);
          }
        }
      },
    },
  });
  wifiThreadRunner = runner;
  wifiThreadPost = requireOverload(runner, "post", ["java.lang.Runnable"]);
  wifiTaskRunnable = TaskRunnable.$new();
}

function postToWifiThread(reason: string, callback: () => void): boolean {
  if (wifiThreadRunner === null || wifiThreadPost === null || wifiTaskRunnable === null) {
    log(`wifi_task_rejected reason=${reason} runner_unavailable`);
    return false;
  }
  const task = { reason, callback };
  wifiTaskQueue.push(task);
  log(`wifi_task_queued reason=${reason} queueSize=${wifiTaskQueue.length}`);
  try {
    if (Boolean(wifiThreadPost.call(wifiThreadRunner, wifiTaskRunnable))) {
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

function readBooleanField(instance: any, fieldName: string): boolean | null {
  try {
    const candidate = instance[fieldName];
    const value = candidate !== null && candidate !== undefined && candidate.value !== undefined
      ? candidate.value
      : candidate;
    return typeof value === "boolean" ? value : null;
  } catch {
    return null;
  }
}

function readStringField(instance: any, fieldName: string): string | null {
  try {
    const candidate = instance[fieldName];
    const value = candidate !== null && candidate !== undefined && candidate.value !== undefined
      ? candidate.value
      : candidate;
    return value === null || value === undefined ? null : String(value);
  } catch {
    return null;
  }
}

function readNetworkId(config: any): number {
  try {
    const candidate = config.networkId;
    const value = candidate !== null && candidate !== undefined && candidate.value !== undefined
      ? candidate.value
      : candidate;
    const networkId = Number(value);
    return Number.isInteger(networkId) ? networkId : -1;
  } catch {
    return -1;
  }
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
  if (readBooleanField(config, "allowAutojoin") !== true) {
    return false;
  }
  if (readBooleanField(config, "ephemeral") !== false) {
    return false;
  }
  if (readBooleanField(config, "fromWifiNetworkSuggestion") !== false) {
    return false;
  }
  if (readBooleanField(config, "fromWifiNetworkSpecifier") !== false) {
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

function publishEligibleNetworkIds(SystemProperties: any,
                                   configurations: any,
                                   WifiConfiguration: any,
                                   isPasspoint: any): void {
  const chunks: string[] = [];
  let currentChunk = "";
  let eligibleCount = 0;
  let overflow = false;
  const count = Number(configurations.size());
  for (let index = 0; index < count; index += 1) {
    const config = castWifiConfiguration(configurations.get(index), WifiConfiguration);
    if (config === null || !isOrdinarySavedNetwork(config, isPasspoint)) {
      continue;
    }
    const encodedNetworkId = readNetworkId(config).toString(36);
    const candidate = currentChunk.length === 0
      ? encodedNetworkId
      : `${currentChunk},${encodedNetworkId}`;
    if (candidate.length > PROPERTY_VALUE_MAX_LENGTH) {
      if (chunks.length >= ELIGIBLE_NETWORK_ID_PROP_COUNT - 1) {
        overflow = true;
        break;
      }
      chunks.push(currentChunk);
      currentChunk = encodedNetworkId;
    } else {
      currentChunk = candidate;
    }
    eligibleCount += 1;
  }
  if (currentChunk.length > 0 && !overflow) {
    chunks.push(currentChunk);
  }
  for (let index = 0; index < ELIGIBLE_NETWORK_ID_PROP_COUNT; index += 1) {
    setProperty(SystemProperties, `${PROP_ELIGIBLE_NETWORK_IDS_PREFIX}${index}`,
      overflow ? "" : (chunks[index] ?? ""));
  }
  setProperty(SystemProperties, `${PROP_ELIGIBLE_NETWORK_IDS_PREFIX}_state`,
    overflow ? "overflow" : "ready");
  log(`eligible_network_ids_published count=${eligibleCount} chunks=${chunks.length} overflow=${overflow}`);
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
    log(`feature_off skipped=recover trigger=${reason}`);
    return 0;
  }
  let recovered = 0;
  try {
    const configurations = getConfiguredNetworks.call(configManager);
    publishEligibleNetworkIds(SystemProperties, configurations, WifiConfiguration, isPasspoint);
    const count = Number(configurations.size());
    log(`configured_networks count=${count} trigger=${reason}`);
    for (let index = 0; index < count; index += 1) {
      const config = castWifiConfiguration(configurations.get(index), WifiConfiguration);
      if (config === null) {
        log(`saved_network index=${index} eligible=false excluded=cast_failed`);
        continue;
      }
      const networkId = readNetworkId(config);
      const ssid = readStringField(config, "SSID") ?? "<unknown>";
      const ordinary = isOrdinarySavedNetwork(config, isPasspoint);
      if (!ordinary) {
        log(`saved_network ssid=${ssid} networkId=${networkId} eligible=false excluded=not_ordinary`);
        continue;
      }
      const status = getNetworkSelectionStatus.call(config);
      const disableReason = Number(getNetworkSelectionDisableReason.call(status));
      log(`saved_network ssid=${ssid} networkId=${networkId} eligible=true disableReason=${disableReason}`);
      if (disableReason !== DISABLED_BY_NO_INTERNET && disableReason !== DISABLED_BY_WIFI_MANAGER) {
        continue;
      }
      const updated = Boolean(updateNetworkSelectionStatus.call(configManager, networkId,
        NETWORK_SELECTION_ENABLE));
      log(`network_reenable_result ssid=${ssid} networkId=${networkId} result=${updated} previousReason=${disableReason} trigger=${reason}`);
      if (updated) {
        recovered += 1;
        log(`network_reenabled networkId=${networkId} previousReason=${disableReason} trigger=${reason}`);
      }
    }
  } catch (error) {
    log(`network_recovery_failed trigger=${reason} error=${error}`);
  }
  setProperty(SystemProperties, PROP_LAST_RECOVERED, String(recovered));
  setProperty(SystemProperties, PROP_LAST_REASON, reason);
  log(`recovery_complete trigger=${reason} recovered=${recovered}`);
  return recovered;
}

Java.perform(() => {
  let SystemProperties: any = null;
  try {
    SystemProperties = Java.use("android.os.SystemProperties");
    AndroidLog = Java.use("android.util.Log");
    log(`java_available android=${Java.androidVersion}`);
    requireTargetBuild();
    const alreadyInstalled = isMarkedInstalled(SystemProperties);

    const wifiFactory = getWifiClassFactory();
    const WifiInjector = wifiFactory.use("com.android.server.wifi.WifiInjector");
    const WifiConfigManager = wifiFactory.use("com.android.server.wifi.WifiConfigManager");
    const WifiConnectivityManager = wifiFactory.use("com.android.server.wifi.WifiConnectivityManager");
    const WifiThreadRunner = wifiFactory.use("com.android.server.wifi.WifiThreadRunner");
    const WifiConfiguration = Java.use("android.net.wifi.WifiConfiguration");
    const NetworkSelectionStatus = Java.use("android.net.wifi.WifiConfiguration$NetworkSelectionStatus");

    const getInjectorInstance = requireOverload(WifiInjector, "getInstance", []);
    const getWifiConfigManager = requireOverload(WifiInjector, "getWifiConfigManager", []);
    const getWifiConnectivityManager = requireOverload(WifiInjector, "getWifiConnectivityManager", []);
    const getWifiThreadRunner = requireOverload(WifiInjector, "getWifiThreadRunner", []);
    const getConfiguredNetworks = requireOverload(WifiConfigManager, "getConfiguredNetworks", []);
    const updateNetworkSelectionStatus = requireOverload(WifiConfigManager,
      "updateNetworkSelectionStatus", ["int", "int"]);
    const handleConnectionStateChanged = requireOverload(WifiConnectivityManager,
      "handleConnectionStateChanged", ["com.android.server.wifi.ConcreteClientModeManager", "int"]);
    const schedulePeriodicScanTimer = requireOverload(WifiConnectivityManager,
      "schedulePeriodicScanTimer", ["int"]);
    const forceConnectivityScan = requireOverload(WifiConnectivityManager,
      "forceConnectivityScan", ["android.os.WorkSource"]);
    requireOverload(WifiThreadRunner, "post", ["java.lang.Runnable"]);
    const getNetworkSelectionStatus = requireOverload(WifiConfiguration,
      "getNetworkSelectionStatus", []);
    const getNetworkSelectionDisableReason = requireOverload(NetworkSelectionStatus,
      "getNetworkSelectionDisableReason", []);
    const isPasspoint = requireOverload(WifiConfiguration, "isPasspoint", []);

    const injector = getInjectorInstance.call(WifiInjector);
    const configManager = getWifiConfigManager.call(injector);
    const connectivityManager = getWifiConnectivityManager.call(injector);
    const threadRunner = getWifiThreadRunner.call(injector);
    if (configManager === null || connectivityManager === null || threadRunner === null) {
      throw new Error("wifi_injector_dependency_missing");
    }
    ensureWifiTaskRunner(threadRunner);

    if (!alreadyInstalled) {
      schedulePeriodicScanTimer.implementation = function (requestedIntervalMs: number): void {
        const requestedMs = Number(requestedIntervalMs);
        if (!disconnectedScanActive || !isEnabled(SystemProperties)) {
          return schedulePeriodicScanTimer.call(this, requestedIntervalMs);
        }
        const appliedMs = readDisconnectedScanIntervalMs();
        log(`periodic_scan_interval_adjusted requestedMs=${requestedMs} appliedMs=${appliedMs}`);
        return schedulePeriodicScanTimer.call(this, appliedMs);
      };

      handleConnectionStateChanged.implementation = function (clientModeManager: any, state: number): void {
        const numericState = Number(state);
        if (numericState === CONNECTION_STATE_DISCONNECTED) {
          disconnectedScanActive = true;
        } else if (numericState === CONNECTION_STATE_CONNECTED) {
          disconnectedScanActive = false;
        }
        log(`connection_state state=${state} enabled=${isEnabled(SystemProperties)}`);
        if (numericState !== CONNECTION_STATE_DISCONNECTED || !isEnabled(SystemProperties)) {
          return handleConnectionStateChanged.call(this, clientModeManager, state);
        }
        try {
          recoverEligibleNetworks(SystemProperties, configManager, getConfiguredNetworks,
            updateNetworkSelectionStatus, getNetworkSelectionStatus,
            getNetworkSelectionDisableReason, WifiConfiguration, isPasspoint, "disconnect");
        } finally {
          log("native_disconnect_enter");
          handleConnectionStateChanged.call(this, clientModeManager, state);
          log("native_disconnect_complete");
        }
      };
    }

    markInstalled(SystemProperties);
    if (alreadyInstalled) {
      log(`hooks_already_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION}`);
    }
    log(`hooks_installed profile=${HOOK_PROFILE} version=${HOOK_VERSION} pid=${Process.id}`);
    if (isEnabled(SystemProperties)) {
      const initialPosted = postToWifiThread("initial_enable", () => {
        recoverEligibleNetworks(SystemProperties, configManager, getConfiguredNetworks,
          updateNetworkSelectionStatus, getNetworkSelectionStatus,
          getNetworkSelectionDisableReason, WifiConfiguration, isPasspoint, "initial_enable");
        if (!isEnabled(SystemProperties)) {
          return;
        }
        try {
          const WorkSource = Java.use("android.os.WorkSource");
          log("connectivity_scan_call trigger=initial_enable");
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
    } else {
      log("feature_off skipped=initial_enable");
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

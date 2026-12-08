import Java from "frida-java-bridge";
import { computeF510cPowerKilowatts } from "./systemui_topbar_f510c_metrics.mjs";
import {
  TOPBAR_DYNAMIC_RANGE_TOKEN,
  TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN,
  TOPBAR_TRIP_ENERGY_TOKEN,
  parseTopbarConfig,
  topbarMetricGroup,
  topbarConfigHash,
  topbarSelectionMask,
  topbarValueHash,
} from "./systemui_topbar_config.mjs";
import { isGeneralVehicleCharging } from "./systemui_topbar_trip_metrics.mjs";
import {
  TRIP_METRIC_TOKEN,
  currentTripMetrics,
  loadTripState,
  registerTripWakeupReceiver,
  tripStateInit,
  tripStateSummary,
  tripChargingTick,
  tripTick,
} from "./systemui_topbar_trip_state.mjs";

const TAG = "[LINGFANS_SYSTEMUI_TOPBAR_EQ100L]";
const LOG_TAG = "LINGFANS_SYSTEMUI_TOPBAR_EQ100L";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "EQ100L";
const STATUS_BAR_CLASS = "com.android.systemui.plugin.statusbar.StatusBarView";
const OVERLAY_CLASS = "com.android.systemui.plugin.SampleOverlayPlugin";
const PLUGIN_CAR_SERVICE_CLASS = "com.android.systemui.plugin.manager.CarServiceManager";
const CAR_PROPERTY_MANAGER_CLASS = "android.car.hardware.property.CarPropertyManager";
const CAR_PROPERTY_LISTENER_CLASS =
  "android.car.hardware.property.CarPropertyManager$CarPropertyEventListener";
const VIEW_GROUP_LAYOUT_PARAMS_CLASS = "android.view.ViewGroup$LayoutParams";
const STATE_PROP = "debug.lf.systemui_topbar_eq100l_state";
const PID_PROP = "debug.lf.systemui_topbar_eq100l_pid";
const VERSION_PROP = "debug.lf.systemui_topbar_eq100l_version";
const PROFILE_PROP = "debug.lf.systemui_topbar_profile";
const ERROR_PROP = "debug.lf.systemui_topbar_last_error";
const GONE = 8;
const RIGHT_MARGIN_DP = 24;
const CLUSTER_GAP_DP = 8;
const HIDDEN_ENTRIES = ["usercenter_panel", "messagebox"];
const TIME_ENTRY = "time";
const WEATHER_ICON_ENTRY = "weather_icon";
const WEATHER_TEMP_ENTRY = "weather_temp";
const ICON_PANEL_ENTRY = "icon_panel";
const ROOT_PANEL_ENTRY = "root_panel";
const METRICS_TAG = "lingfans_systemui_topbar_metrics_eq100l";
const METRICS_PROP = "debug.lf.systemui_topbar_metrics";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_topbar_config";
const CONFIG_PROP = "debug.lf.systemui_topbar_config";
const CONFIG_HASH_PROP = "debug.lf.systemui_topbar_config_hash";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED";
const ELEMENTS_PROP = "debug.lf.systemui_topbar_elements";
const METRICS_ERROR_PROP = "debug.lf.systemui_topbar_metrics_error";
const LAYOUT_PROP = "debug.lf.systemui_topbar_layout";
const TRIP_STATE_PROP = "debug.lf.systemui_topbar_trip";
const TRIP_RENDER_PROP = "debug.lf.systemui_topbar_trip_render";
const TRIP_ENERGY_RENDER_PROP = "debug.lf.systemui_topbar_trip_energy";
const TRIP_AVERAGE_ENERGY_RENDER_PROP = "debug.lf.systemui_topbar_trip_average_energy";
const DYNAMIC_RANGE_RENDER_PROP = "debug.lf.systemui_topbar_dynamic_range";
const XG_BATTERAY_VOLTAGE = 0x21405156;
const XG_BATTERY_ENRG_AVAIL = 0x21605366;
const XG_BATTERY_EXT_VOL = 0x21605364;
const XG_BATTERY_TAL_CURR = 0x21605362;
const XG_PERF_ODOMETER = 0x21605138;
const PM_CHARGE_REMAIN_TIME = 0x21405083;
const VEC_CHRGING_STATE = 0x21405178;
const METRIC_PROPERTY_IDS = [
  XG_BATTERY_ENRG_AVAIL,
  XG_BATTERAY_VOLTAGE,
  XG_BATTERY_EXT_VOL,
  XG_BATTERY_TAL_CURR,
  XG_PERF_ODOMETER,
  PM_CHARGE_REMAIN_TIME,
  VEC_CHRGING_STATE,
];
const METRIC_TOKENS = [
  "metric_power",
  "metric_energy",
  TOPBAR_TRIP_ENERGY_TOKEN,
  TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN,
  TOPBAR_DYNAMIC_RANGE_TOKEN,
  "metric_voltage",
  TRIP_METRIC_TOKEN,
];
const CONFIG_ALLOWED_TOKENS = [...METRIC_TOKENS, "hide_user_center", "hide_message"];
const DEFAULT_CONFIG = JSON.stringify({ schemaVersion: 2,
  residentMetrics: ["metric_power", "metric_energy", "metric_voltage"],
  popupAutoCloseSeconds: 5, showDateWeekday: true,
  hiddenElements: ["hide_user_center", "hide_message"] });
let activeMetricTokens = ["metric_power", "metric_energy", "metric_voltage"];
let activeConfigHash = "";
let activeDisabled = false;
let renderedMetricTokens = "";
let activeConfig: any = null;
let popupWindow: any = null;
let popupTimer: any = null;
let popupClickListener: any = null;
let popupTouchListener: any = null;
let popupDismissListener: any = null;
let popupColorSource: any = null;
let runtimeConfigReceiver: any = null;
let popupRoot: any = null;
const popupTextViews: any[] = [];
const popupValueViews = new Map<string, any>();
const fixedHiddenOriginalVisibility = new Map<string, number>();
const POPUP_LABELS: Record<string, string> = {
  metric_power: "实时功率", metric_energy: "剩余电量",
  [TOPBAR_TRIP_ENERGY_TOKEN]: "本次能耗",
  [TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN]: "百公里能耗",
  [TOPBAR_DYNAMIC_RANGE_TOKEN]: "动态续航", metric_voltage: "小电瓶电压",
  [TRIP_METRIC_TOKEN]: "本次行驶里程",
};
const METRIC_UNITS: Record<string, string> = {
  metric_power: "kW",
  metric_energy: "kWh",
  [TOPBAR_TRIP_ENERGY_TOKEN]: "kWh",
  [TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN]: "kWh/100km",
  [TOPBAR_DYNAMIC_RANGE_TOKEN]: "km",
  metric_voltage: "V",
  [TRIP_METRIC_TOKEN]: "km",
};
const CAR_SUBSCRIPTION_RETRY_MS = 5_000;

let pluginFactory: any = null;
let StatusBarView: any = null;
let OverlayPlugin: any = null;
let ViewGroupLayoutParams: any = null;
let View: any = null;
let ViewGroup: any = null;
let SystemProperties: any = null;
let retainedStatusBar: any = null;
let overlayStatusBarField: any = null;
let applying = false;
let lastError = "";
let lastRenderedSignature = "";
let pluginCarServiceManager: any = null;
let carPropertyManager: any = null;
let carPropertyListener: any = null;
let carPropertySubscriptionReady = false;
let lastCarSubscriptionAttemptAt = 0;
let tripState: any = null;
let metricsContainer: any = null;
let metricsTextViews: Array<any> = [];
let metricsDividerViews: Array<any> = [];
let lastMetricsSignature = "";
let metricsPositionText = "";
let lastTripSummary = "";
let cachedPowerManager: any = null;
const cachedCarPropertyValues = new Map<number, number>();
const subscribedCarPropertyIds = new Set<number>();

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i(LOG_TAG, message);
  } catch (_error) {
    // stdout fallback.
  }
}

function safeString(value: unknown): string {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch {
    return "";
  }
}

function shortValue(error: unknown): string {
  const text = safeString(error);
  const lines = text.split("\n");
  return lines.length > 1 ? `${lines[0]} (${lines.length} lines)` : text;
}

function stableErrorCode(error: unknown, fallback: string): string {
  const text = shortValue(error).replace(/^(?:Error|RangeError):\s*/, "").trim();
  return text || fallback;
}

function writeMetricsError(errors: readonly string[]): void {
  writeProperty(METRICS_ERROR_PROP, errors.filter(Boolean).join("|").slice(0, 91));
}

function writeProperty(name: string, value: unknown): void {
  try {
    SystemProperties.set(name, safeString(value));
  } catch (error) {
    log(`property_write_failed name=${name} error=${shortValue(error)}`);
  }
}

function markState(state: string, error = ""): void {
  readV2Config();
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, Process.id);
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(ERROR_PROP, error);
  if (activeConfigHash) writeProperty(CONFIG_HASH_PROP, activeConfigHash);
  const selectedTokens = activeDisabled || activeConfig === null ? []
    : [...activeMetricTokens, ...activeConfig.hiddenElements];
  writeProperty(CONFIG_PROP, topbarSelectionMask(selectedTokens, CONFIG_ALLOWED_TOKENS));
  writeProperty(ELEMENTS_PROP, "3");
}

function locatePluginFactory(): any {
  for (const loader of Java.enumerateClassLoadersSync()) {
    try {
      const factory = Java.ClassFactory.get(loader);
      factory.use(STATUS_BAR_CLASS);
      factory.use(OVERLAY_CLASS);
      log(`plugin_loader=${safeString(loader)}`);
      return factory;
    } catch {
      // 继续查找 SystemUI 插件 ClassLoader。
    }
  }
  throw new Error("plugin_class_loader_not_found");
}

function resourceEntry(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceEntryName(id)) : "";
  } catch {
    return "";
  }
}

function findByEntry(root: any, entry: string): any | null {
  const view = Java.cast(root, View);
  if (resourceEntry(view) === entry) return view;
  let group: any;
  try {
    group = Java.cast(view, ViewGroup);
  } catch {
    return null;
  }
  const count = Number(group.getChildCount());
  for (let index = 0; index < count; index += 1) {
    const found = findByEntry(group.getChildAt(index), entry);
    if (found !== null) return found;
  }
  return null;
}

function density(statusBar: any): number {
  try {
    return Number(statusBar.getContext().getResources().getDisplayMetrics().density.value);
  } catch {
    return 1;
  }
}

function dp(statusBar: any, value: number): number {
  return Math.round(value * density(statusBar));
}

function displayWidth(context: any): number {
  return Number(context.getResources().getDisplayMetrics().widthPixels.value);
}

function isScreenInteractive(): boolean {
  try {
    if (cachedPowerManager === null && retainedStatusBar !== null) {
      cachedPowerManager = Java.cast(retainedStatusBar.getContext().getSystemService("power"),
        Java.use("android.os.PowerManager"));
    }
    return cachedPowerManager === null || cachedPowerManager.isInteractive();
  } catch { return true; }
}

function metricGap(context: any): number {
  return dp(context, 10);
}

function metricDivider(context: any, source: any): any {
  const divider = Java.use("android.view.View").$new(context);
  const LayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const params = LayoutParams.$new(dp(context, 1), dp(context, 22));
  const horizontalMargin = dp(context, 6);
  params.leftMargin.value = horizontalMargin;
  params.rightMargin.value = horizontalMargin;
  divider.setLayoutParams(params);
  divider.setBackgroundColor((Number(source.getCurrentTextColor()) & 0x00ffffff) | 0x59000000);
  return divider;
}

function needsMetricDivider(previousToken: string, token: string): boolean {
  return previousToken.length > 0
    && topbarMetricGroup(previousToken) !== topbarMetricGroup(token);
}

function metricUnit(token: string, compact: boolean): string {
  if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
    return "kWh/100km";
  }
  return METRIC_UNITS[token];
}

function readV2Config(): boolean {
  const previousHash = activeConfigHash;
  try {
    const file = Java.use("java.io.File").$new(CONFIG_PATH);
    let line = "";
    if (file.exists()) {
      const reader = Java.use("java.io.BufferedReader").$new(
        Java.use("java.io.FileReader").$new(file));
      line = safeString(reader.readLine());
      reader.close();
    }
    if (!line) line = DEFAULT_CONFIG;
    if (line.trim() === "off") {
      activeDisabled = true;
      activeConfig = null;
      activeMetricTokens = [];
      activeConfigHash = topbarValueHash("off");
    } else {
      const config = parseTopbarConfig(line, CONFIG_ALLOWED_TOKENS);
      if (!config.showDateWeekday
          || config.hiddenElements.join(",") !== "hide_user_center,hide_message") {
        throw new Error("fixed_f510c_config_mismatch");
      }
      activeDisabled = false;
      activeConfig = config;
      activeMetricTokens = METRIC_TOKENS.filter(
        (token) => config.residentMetrics.includes(token));
      activeConfigHash = topbarConfigHash(config, CONFIG_ALLOWED_TOKENS);
    }
  } catch (error) {
    log(`config_v2_read_failed error=${shortValue(error)}`);
    return false;
  }
  const changed = previousHash !== activeConfigHash;
  if (changed && popupWindow !== null) closeTopbarPopup("config_changed");
  return changed;
}

function registerRuntimeConfigReceiver(context: any): void {
  if (runtimeConfigReceiver !== null) return;
  runtimeConfigReceiver = Java.registerClass({
    name: `com.lingfans.topbar.F510cConfigReceiver${Process.id}`,
    superClass: Java.use("android.content.BroadcastReceiver"),
    methods: { onReceive: { returnType: "void",
      argumentTypes: ["android.content.Context", "android.content.Intent"],
      implementation(_context: any, intent: any): void {
        const expectedHash = safeString(intent.getStringExtra("config_hash")).trim();
        if (!/^[0-9a-f]{8}$/.test(expectedHash)) return;
        readV2Config();
        writeProperty(CONFIG_HASH_PROP, activeConfigHash);
        if (activeConfigHash !== expectedHash) {
          markState("error", "config_hash_mismatch");
          return;
        }
        scheduleApply("broadcast");
      } } },
  }).$new();
  context.registerReceiver(runtimeConfigReceiver,
    Java.use("android.content.IntentFilter").$new(CONFIG_CHANGED_ACTION));
  log(`runtime_receiver_registered action=${CONFIG_CHANGED_ACTION}`);
}

type LayoutSnapshot = {
  timeX: number;
  timeW: number;
  iconX: number;
  iconW: number;
  tempX: number;
  tempW: number;
  panelX: number;
  panelW: number;
};

function readLayoutSnapshot(timeView: any, weatherIcon: any,
                            weatherTemp: any, iconPanel: any): LayoutSnapshot {
  return {
    timeX: Number(timeView.getX()),
    timeW: Number(timeView.getWidth()),
    iconX: Number(weatherIcon.getX()),
    iconW: Number(weatherIcon.getWidth()),
    tempX: Number(weatherTemp.getX()),
    tempW: Number(weatherTemp.getWidth()),
    panelX: Number(iconPanel.getX()),
    panelW: Number(iconPanel.getWidth()),
  };
}

function snapshotSignature(snapshot: LayoutSnapshot): string {
  return [
    snapshot.timeX, snapshot.timeW,
    snapshot.iconX, snapshot.iconW,
    snapshot.tempX, snapshot.tempW,
    snapshot.panelX, snapshot.panelW,
  ].join("|");
}

function layoutSnapshotOk(statusBar: any, snapshot: LayoutSnapshot): boolean {
  const rootWidth = Number(statusBar.getWidth());
  if (rootWidth <= 0) return false;
  if (snapshot.timeW <= 0 || snapshot.iconW <= 0
      || snapshot.tempW <= 0 || snapshot.panelW <= 0) {
    return false;
  }
  const tolerance = Math.max(dp(statusBar, 5), 8);
  const gap = dp(statusBar, CLUSTER_GAP_DP);
  const timeRight = snapshot.timeX + snapshot.timeW;
  const desiredTimeRight = rootWidth - dp(statusBar, RIGHT_MARGIN_DP);
  if (Math.abs(timeRight - desiredTimeRight) > tolerance) {
    return false;
  }
  const panelRight = snapshot.panelX + snapshot.panelW;
  const iconRight = snapshot.iconX + snapshot.iconW;
  const tempRight = snapshot.tempX + snapshot.tempW;
  if (panelRight > snapshot.iconX - gap + tolerance) return false;
  if (iconRight > snapshot.tempX - gap + tolerance) return false;
  if (tempRight > snapshot.timeX - gap + tolerance) return false;
  return true;
}

function readDeclaredField(instance: any, name: string): any {
  const field = instance.getClass().getDeclaredField(name);
  field.setAccessible(true);
  return field.get(instance);
}

function pluginCarManagerInstance(): any {
  if (pluginCarServiceManager === null) {
    const managerClass = pluginFactory.use(PLUGIN_CAR_SERVICE_CLASS);
    pluginCarServiceManager = managerClass.getInstance();
  }
  if (pluginCarServiceManager === null) {
    throw new Error("car_service_manager_null");
  }
  return pluginCarServiceManager;
}

function resolveCarPropertyManager(): any {
  if (carPropertyManager !== null) return carPropertyManager;
  const raw = readDeclaredField(pluginCarManagerInstance(), "mCarPropertyManager");
  if (raw === null) throw new Error("car_property_manager_missing");
  carPropertyManager = Java.cast(raw, Java.use(CAR_PROPERTY_MANAGER_CLASS));
  log(`car_property_manager_ready class=${safeString(carPropertyManager.getClass())}`);
  return carPropertyManager;
}

function numericCarPropertyValue(rawValue: any): number {
  let numeric = Number.NaN;
  try {
    numeric = Number(Java.cast(rawValue, Java.use("java.lang.Number")).doubleValue());
  } catch {
    const className = rawValue === null ? "" : safeString(rawValue.getClass().getName());
    if ((className === "[B" || className === "[I"
        || className === "[S" || className === "[J")
        && Number(rawValue.length) > 0) {
      numeric = Number(rawValue[0]);
      if (className === "[B") numeric &= 0xff;
    } else if (className === "java.lang.Boolean") {
      numeric = Java.cast(rawValue, Java.use("java.lang.Boolean")).booleanValue() ? 1 : 0;
    } else {
      numeric = Number(safeString(rawValue));
    }
  }
  if (!Number.isFinite(numeric)) throw new Error("car_property_value_not_numeric");
  return numeric;
}

function readCarPropertyOnce(propertyId: number): number {
  const manager = resolveCarPropertyManager();
  for (const area of [1, 0]) {
    try {
      const value = manager.getProperty.overload("int", "int")
        .call(manager, propertyId, area);
      if (value !== null && value.getValue() !== null) {
        return numericCarPropertyValue(value.getValue());
      }
    } catch {
      // 尝试下一个 area。
    }
  }
  throw new Error(`property_unavailable_0x${propertyId.toString(16)}`);
}

function cacheCarPropertyEvent(propertyValue: any): void {
  try {
    const propertyId = Number(propertyValue.getPropertyId());
    if (!METRIC_PROPERTY_IDS.includes(propertyId)
        || propertyValue.getValue() === null) {
      return;
    }
    cachedCarPropertyValues.set(propertyId,
      numericCarPropertyValue(propertyValue.getValue()));
  } catch (error) {
    log(`property_event_ignored error=${shortValue(error)}`);
  }
}

function ensureCarPropertySubscription(): void {
  if (carPropertySubscriptionReady
      || Date.now() - lastCarSubscriptionAttemptAt < CAR_SUBSCRIPTION_RETRY_MS) {
    return;
  }
  lastCarSubscriptionAttemptAt = Date.now();
  const manager = resolveCarPropertyManager();
  if (carPropertyListener === null) {
    const Listener = Java.registerClass({
      name: `com.lingfans.systemui.EQ100LTopbarCarPropertyListener_`
        + `${Process.id}_${Date.now()}`,
      implements: [Java.use(CAR_PROPERTY_LISTENER_CLASS)],
      methods: {
        onChangeEvent: [{
          returnType: "void",
          argumentTypes: ["android.car.hardware.CarPropertyValue"],
          implementation(propertyValue: any): void {
            cacheCarPropertyEvent(propertyValue);
          },
        }],
        onErrorEvent: [{
          returnType: "void",
          argumentTypes: ["int", "int"],
          implementation(propertyId: number, areaId: number): void {
            log(`property_event_error id=0x${Number(propertyId).toString(16)} area=${areaId}`);
          },
        }],
      },
    });
    carPropertyListener = Java.retain(Listener.$new());
  }
  const register = manager.registerListener.overload(
    CAR_PROPERTY_LISTENER_CLASS, "int", "float");
  for (const propertyId of METRIC_PROPERTY_IDS) {
    if (subscribedCarPropertyIds.has(propertyId)) continue;
    try {
      if (register.call(manager, carPropertyListener, propertyId, 1.0)) {
        subscribedCarPropertyIds.add(propertyId);
      }
    } catch (error) {
      log(`property_subscribe_failed id=0x${propertyId.toString(16)}`
        + ` error=${shortValue(error)}`);
    }
  }
  for (const propertyId of METRIC_PROPERTY_IDS) {
    if (cachedCarPropertyValues.has(propertyId)) continue;
    try {
      cachedCarPropertyValues.set(propertyId, readCarPropertyOnce(propertyId));
    } catch (error) {
      log(`property_seed_failed id=0x${propertyId.toString(16)}`
        + ` error=${shortValue(error)}`);
    }
  }
  carPropertySubscriptionReady = subscribedCarPropertyIds.size
    === METRIC_PROPERTY_IDS.length;
}

function cachedCarProperty(propertyId: number): number {
  const value = cachedCarPropertyValues.get(propertyId);
  if (value === undefined) throw new Error(`property_unavailable_0x${propertyId.toString(16)}`);
  return value;
}

function chargingSignal(): boolean | null {
  const hasRemainTime = cachedCarPropertyValues.has(PM_CHARGE_REMAIN_TIME);
  const hasChargingState = cachedCarPropertyValues.has(VEC_CHRGING_STATE);
  if (!hasRemainTime && !hasChargingState) return null;
  return isGeneralVehicleCharging(
    hasRemainTime
      ? cachedCarPropertyValues.get(PM_CHARGE_REMAIN_TIME)! : Number.NaN,
    hasChargingState
      ? cachedCarPropertyValues.get(VEC_CHRGING_STATE)! : Number.NaN,
  );
}

function voltageMetricValue(): number {
  const raw = cachedCarProperty(XG_BATTERAY_VOLTAGE);
  const voltage = raw > 100 ? raw / 1000 : raw;
  if (!(voltage > 1 && voltage < 100)) throw new Error("voltage_invalid");
  return voltage;
}

function energyMetricValue(): number {
  const energy = cachedCarProperty(XG_BATTERY_ENRG_AVAIL);
  if (!(energy >= 0 && energy <= 300)) throw new Error("energy_invalid");
  return energy;
}

function powerMetricValue(): number {
  const extVoltage = cachedCarProperty(XG_BATTERY_EXT_VOL);
  const totalCurrent = cachedCarProperty(XG_BATTERY_TAL_CURR);
  return computeF510cPowerKilowatts(extVoltage, totalCurrent);
}

function odometerMetricValue(): number {
  const odometer = cachedCarProperty(XG_PERF_ODOMETER);
  if (!(odometer >= 0 && odometer < 2000000)) throw new Error("odometer_invalid");
  return odometer;
}

type MetricValueResult = { text: string; error: string };

function metricValuePlainText(token: string): MetricValueResult {
  try {
    if (token === "metric_power") {
      return { text: powerMetricValue().toFixed(1), error: "" };
    }
    if (token === "metric_energy") {
      return { text: energyMetricValue().toFixed(1), error: "" };
    }
    if (token === "metric_voltage") {
      return { text: voltageMetricValue().toFixed(1), error: "" };
    }
    if (token === TRIP_METRIC_TOKEN || token === TOPBAR_TRIP_ENERGY_TOKEN
        || token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN
        || token === TOPBAR_DYNAMIC_RANGE_TOKEN) {
      const metrics = currentTripMetrics(
        tripState, odometerMetricValue(), energyMetricValue());
      if (token === TRIP_METRIC_TOKEN) {
        return { text: Number.isFinite(metrics.distanceKm)
          ? metrics.distanceKm.toFixed(1) : "--.-", error: "" };
      }
      if (token === TOPBAR_TRIP_ENERGY_TOKEN) {
        return { text: Number.isFinite(metrics.energyKwh)
          ? metrics.energyKwh.toFixed(1) : "--.-", error: "" };
      }
      if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
        return { text: Number.isFinite(metrics.averageKwhPer100Km)
          ? metrics.averageKwhPer100Km.toFixed(1) : "--.-", error: "" };
      }
      return { text: Number.isFinite(metrics.dynamicRangeKm)
        ? metrics.dynamicRangeKm.toFixed(0) : "--", error: "" };
    }
    return { text: "--.-", error: "metric_token_invalid" };
  } catch (error) {
    return { text: "--.-", error: stableErrorCode(error, "metric_read_failed") };
  }
}

function styledMetricText(value: string, unit: string, compact: boolean): any {
  const SpannableString = Java.use("android.text.SpannableString");
  const Spanned = Java.use("android.text.Spanned");
  const RelativeSizeSpan = Java.use("android.text.style.RelativeSizeSpan");
  const TypefaceSpan = Java.use("android.text.style.TypefaceSpan");
  const text = `${value}${compact ? "" : " "}${unit}`;
  const spannable = SpannableString.$new(Java.use("java.lang.String").$new(text));
  const flags = Spanned.SPAN_EXCLUSIVE_EXCLUSIVE.value;
  const unitStart = value.length + (compact ? 0 : 1);
  spannable.setSpan(RelativeSizeSpan.$new(0.7), unitStart, text.length, flags);
  spannable.setSpan(TypefaceSpan.$new("sans-serif-light"), unitStart, text.length, flags);
  return spannable;
}

function metricTextView(context: any, source: any, token: string,
                        hasLeadingItem: boolean, compact: boolean): any {
  const TextView = Java.use("android.widget.TextView");
  const LinearLayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const TypedValue = Java.use("android.util.TypedValue");
  const Gravity = Java.use("android.view.Gravity");
  const unit = metricUnit(token, compact);
  const view = TextView.$new(context);
  view.setText(styledMetricText("--.-", unit, compact));
  view.setTextColor(source.getCurrentTextColor());
  view.setTypeface(source.getTypeface());
  view.setTextSize.overload("int", "float")
    .call(view, TypedValue.COMPLEX_UNIT_PX.value, Number(source.getTextSize()));
  view.setSingleLine(true);
  view.setIncludeFontPadding(false);
  view.setGravity(Gravity.LEFT.value | Gravity.CENTER_VERTICAL.value);
  const params = LinearLayoutParams.$new(-2, -2);
  params.leftMargin.value = hasLeadingItem ? metricGap(context) : 0;
  view.setLayoutParams(params);
  return view;
}

function removeMetrics(statusBar: any): void {
  if (popupWindow !== null) closeTopbarPopup("rebuild");
  try {
    const FrameLayout = Java.use("android.widget.FrameLayout");
    const group = Java.cast(statusBar, FrameLayout);
    for (let index = Number(group.getChildCount()) - 1; index >= 0; index -= 1) {
      const child = group.getChildAt(index);
      try {
        if (safeString(child.getTag()) === METRICS_TAG) {
          group.removeView(child);
        }
      } catch {
        // 无 tag 节点跳过。
      }
    }
  } catch (error) {
    log(`remove_metrics_failed error=${shortValue(error)}`);
  }
  metricsContainer = null;
  metricsTextViews = [];
  metricsDividerViews = [];
}

function closeTopbarPopup(reason: string): void {
  if (popupTimer !== null) { clearTimeout(popupTimer); popupTimer = null; }
  if (popupWindow !== null) { try { popupWindow.dismiss(); } catch {} popupWindow = null; }
  popupRoot = null;
  popupTextViews.length = 0;
  popupValueViews.clear();
  log(`popup_closed reason=${reason}`);
}

function popupText(context: any, text: string, sizeSp: number, color: number): any {
  const view = Java.use("android.widget.TextView").$new(context);
  view.setText(Java.use("java.lang.String").$new(text));
  view.setTextColor(color);
  view.setTextSize(sizeSp);
  view.setSingleLine(true);
  view.setIncludeFontPadding(false);
  popupTextViews.push(view);
  return view;
}

function refreshTopbarPopup(source: any): void {
  if (popupWindow === null || popupRoot === null) return;
  const textColor = Number(source.getCurrentTextColor());
  for (const view of popupTextViews) view.setTextColor(textColor);
  const red = (textColor >> 16) & 0xff;
  const green = (textColor >> 8) & 0xff;
  const blue = textColor & 0xff;
  const surface = (red * 299 + green * 587 + blue * 114) / 1000 > 150
    ? 0xee202124 : 0xeef8f9fa;
  const background = Java.use("android.graphics.drawable.GradientDrawable").$new();
  background.setColor(surface);
  background.setCornerRadius(dp(source.getContext(), 8));
  popupRoot.setBackground(background);
  popupWindow.setBackgroundDrawable(background);
  for (const [token, view] of popupValueViews.entries()) {
    const value = `${metricValuePlainText(token).text} ${metricUnit(token, false)}`;
    view.setText(Java.use("java.lang.String").$new(
      value.startsWith("--") ? "数据准备中" : value));
  }
}

function showTopbarPopup(source: any): void {
  if (metricsContainer === null || activeConfig === null) return;
  if (popupWindow !== null) { closeTopbarPopup("toggle"); return; }
  const context = source.getContext();
  const LinearLayout = Java.use("android.widget.LinearLayout");
  const LayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const root = LinearLayout.$new(context);
  popupRoot = root;
  popupTextViews.length = 0;
  popupValueViews.clear();
  root.setOrientation(LinearLayout.VERTICAL.value);
  root.setPadding(dp(context, 18), dp(context, 14), dp(context, 18), dp(context, 14));
  const textColor = Number(source.getCurrentTextColor());
  const red = (textColor >> 16) & 0xff;
  const green = (textColor >> 8) & 0xff;
  const blue = textColor & 0xff;
  const surface = (red * 299 + green * 587 + blue * 114) / 1000 > 150
    ? 0xee202124 : 0xeef8f9fa;
  const background = Java.use("android.graphics.drawable.GradientDrawable").$new();
  background.setColor(surface);
  background.setCornerRadius(dp(context, 8));
  root.setBackground(background);
  const details = METRIC_TOKENS.filter((token) => !activeMetricTokens.includes(token));
  for (let rowIndex = 0; rowIndex < Math.min(3, Math.ceil(details.length / 2)); rowIndex += 1) {
    const row = LinearLayout.$new(context);
    row.setOrientation(LinearLayout.HORIZONTAL.value);
    for (let column = 0; column < 2; column += 1) {
      const token = details[rowIndex * 2 + column];
      const cell = LinearLayout.$new(context);
      cell.setOrientation(LinearLayout.VERTICAL.value);
      const cellParams = LayoutParams.$new(0, -2, 1);
      cellParams.setMargins(column === 0 ? 0 : dp(context, 10), dp(context, 6), 0, dp(context, 6));
      if (token) {
        cell.addView.overload("android.view.View").call(cell,
          popupText(context, POPUP_LABELS[token], 14, textColor));
        const value = `${metricValuePlainText(token).text} ${metricUnit(token, false)}`;
        const valueView = popupText(context,
          value.startsWith("--") ? "数据准备中" : value, 20, textColor);
        cell.addView.overload("android.view.View").call(cell, valueView);
        popupValueViews.set(token, valueView);
      }
      row.addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams")
        .call(row, cell, cellParams);
    }
    root.addView.overload("android.view.View").call(root, row);
  }
  const width = Math.min(dp(context, 520), displayWidth(context) - dp(context, 32));
  const popup = Java.use("android.widget.PopupWindow").$new(root, width, -2, false);
  popup.setOutsideTouchable(true);
  popup.setBackgroundDrawable(background);
  if (popupDismissListener === null) popupDismissListener = Java.registerClass({
    name: `com.lingfans.topbar.F510cPopupDismiss${Process.id}`,
    implements: [Java.use("android.widget.PopupWindow$OnDismissListener")],
    methods: { onDismiss() { popupWindow = null; popupRoot = null;
      popupTextViews.length = 0; popupValueViews.clear();
      if (popupTimer !== null) { clearTimeout(popupTimer); popupTimer = null; } } },
  }).$new();
  popup.setOnDismissListener(popupDismissListener);
  popupWindow = popup;
  const anchorView = Java.cast(metricsContainer, Java.use("android.view.View"));
  const anchorLocation = Java.array("int", [0, 0]);
  anchorView.getLocationOnScreen(anchorLocation);
  const anchorRight = Number(anchorLocation[0]) + Number(anchorView.getWidth());
  const anchorBottom = Number(anchorLocation[1]) + Number(anchorView.getHeight());
  popup.showAtLocation.overload("android.view.View", "int", "int", "int")
    .call(popup, anchorView, Gravity.TOP.value | Gravity.LEFT.value,
      Math.max(dp(context, 16), anchorRight - width), anchorBottom);
  popupTimer = setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(
    () => closeTopbarPopup("timeout"))), activeConfig.popupAutoCloseSeconds * 1000);
}

function attachPopupClickListener(container: any, source: any): void {
  popupColorSource = source;
  if (popupClickListener === null) popupClickListener = Java.registerClass({
    name: `com.lingfans.topbar.F510cPopupClick${Process.id}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick() { if (popupColorSource !== null) showTopbarPopup(popupColorSource); } },
  }).$new();
  if (popupTouchListener === null) popupTouchListener = Java.registerClass({
    name: `com.lingfans.topbar.F510cPopupTouch${Process.id}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(view: any, event: any): boolean {
        if (Number(event.getActionMasked()) !== 1) return true;
        if (popupColorSource !== null) showTopbarPopup(popupColorSource);
        return true;
      },
    },
  }).$new();
  container.setClickable(true);
  container.bringToFront();
  container.setOnClickListener(popupClickListener);
  container.setOnTouchListener(popupTouchListener);
}

function ensureMetrics(statusBar: any, timeView: any): void {
  if (metricsContainer !== null) {
    try {
      const parent = metricsContainer.getParent();
      const parentView = parent === null
        ? null
        : Java.cast(parent, Java.use("android.view.View"));
      const parentHash = parentView === null ? -1 : Number(parentView.hashCode());
      const statusHash = Number(statusBar.hashCode());
      if (parent !== null && parentHash === statusHash
          && renderedMetricTokens === activeMetricTokens.join(",")) {
        return;
      }
    } catch (error) {
      log(`metrics_owner_check_failed error=${shortValue(error)}`);
    }
  }
  removeMetrics(statusBar);
  const LinearLayout = Java.use("android.widget.LinearLayout");
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const context = timeView.getContext();
  const container = LinearLayout.$new(context);
  container.setTag(Java.use("java.lang.String").$new(METRICS_TAG));
  container.setOrientation(LinearLayout.VERTICAL.value);
  container.setGravity(Gravity.RIGHT.value | Gravity.CENTER_VERTICAL.value);
  const compact = true;
  const tokenRows = [activeMetricTokens];
  const views: Array<any> = [];
  for (let rowIndex = 0; rowIndex < tokenRows.length; rowIndex += 1) {
    const row = LinearLayout.$new(context);
    row.setOrientation(LinearLayout.HORIZONTAL.value);
    row.setGravity(Gravity.RIGHT.value | Gravity.CENTER_VERTICAL.value);
    const rowParams = Java.use("android.widget.LinearLayout$LayoutParams").$new(-2, -2);
    container.addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams")
      .call(container, row, rowParams);
    const rowTokens = tokenRows[rowIndex];
    for (let index = 0; index < rowTokens.length; index += 1) {
      const token = rowTokens[index];
      const divided = index > 0 && needsMetricDivider(rowTokens[index - 1], token);
      if (divided) {
        const divider = metricDivider(context, timeView);
        row.addView.overload("android.view.View").call(row, divider);
        metricsDividerViews.push(divider);
      }
      const child = metricTextView(context, timeView, token,
        index > 0 && !divided, compact);
      row.addView.overload("android.view.View").call(row, child);
      views.push(child);
    }
  }
  const params = FrameLayoutParams.$new(
    -2, ViewGroupLayoutParams.MATCH_PARENT.value);
  params.gravity.value = Gravity.LEFT.value | Gravity.TOP.value;
  params.leftMargin.value = 0;
  params.topMargin.value = 0;
  Java.cast(statusBar, Java.use("android.widget.FrameLayout"))
    .addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams")
    .call(statusBar, container, params);
  metricsContainer = container;
  attachPopupClickListener(container, timeView);
  metricsTextViews = views;
  renderedMetricTokens = activeMetricTokens.join(",");
  lastMetricsSignature = "";
  log(`metrics_container_created views=${views.length} mode=single_row`);
}

function positionMetrics(statusBar: any, iconPanel: any): string {
  if (metricsContainer === null) return "metrics_container_missing";
  try {
    const View = Java.use("android.view.View");
    const MeasureSpec = Java.use("android.view.View$MeasureSpec");
    const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
    const containerView = Java.cast(metricsContainer, View);
    const gap = dp(statusBar, CLUSTER_GAP_DP);
    const iconLeft = Number(iconPanel.getX());
    containerView.measure(
      MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED.value),
      MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED.value),
    );
    const measuredWidth = Number(containerView.getMeasuredWidth());
    const width = measuredWidth;
    if (width <= 0) return "metrics_width_invalid";
    const left = Math.max(0, iconLeft - gap - width);
    const params = Java.cast(metricsContainer.getLayoutParams(), FrameLayoutParams);
    params.width.value = width;
    params.height.value = ViewGroupLayoutParams.MATCH_PARENT.value;
    params.leftMargin.value = Math.round(left);
    params.topMargin.value = 0;
    metricsContainer.setLayoutParams(params);
    metricsPositionText = `s1,${Math.round(left)},${width},${measuredWidth}`
      + `,${Math.round(iconLeft)}`;
    return "";
  } catch (error) {
    log(`metrics_position_failed error=${shortValue(error)}`);
    return stableErrorCode(error, "metrics_position_failed");
  }
}

function updateMetrics(statusBar: any, timeView: any, iconPanel: any): void {
  try {
    const timeText = Java.cast(timeView, Java.use("android.widget.TextView"));
    ensureMetrics(statusBar, timeText);
    ensureCarPropertySubscription();
    if (tripState === null) {
      tripState = loadTripState();
      tripStateInit(tripState);
    }
    try {
      const odometer = odometerMetricValue();
      const availableEnergy = energyMetricValue();
      tripTick(tripState, odometer, availableEnergy);
      tripChargingTick(
        tripState, odometer, availableEnergy, chargingSignal());
    } catch (error) {
      log(`trip_metrics_update_deferred error=${shortValue(error)}`);
    }
    let changed = false;
    const plainTexts: Array<string> = [];
    const metricErrors: Array<string> = [];
    const sourceColor = timeText.getCurrentTextColor();
    const sourceTypeface = timeText.getTypeface();
    const compact = displayWidth(timeText.getContext()) <= dp(timeText.getContext(), 1280)
      || activeMetricTokens.length >= 7;
    const dividerColor = (Number(sourceColor) & 0x00ffffff) | 0x59000000;
    for (const divider of metricsDividerViews) divider.setBackgroundColor(dividerColor);
    for (let index = 0; index < activeMetricTokens.length; index += 1) {
      const token = activeMetricTokens[index];
      const view = metricsTextViews[index];
      if (view === undefined) {
        metricErrors.push(`${token}:view_missing`);
        continue;
      }
      const unit = metricUnit(token, compact);
      const result = metricValuePlainText(token);
      const valueText = result.text;
      if (result.error) metricErrors.push(`${token}:${result.error}`);
      plainTexts.push(`${valueText}${unit}`);
      const nextText = `${valueText}${compact ? "" : " "}${unit}`;
      view.setTextColor(sourceColor);
      view.setTypeface(sourceTypeface);
      if (safeString(view.getText()) !== nextText) {
        view.setText(styledMetricText(valueText, unit, compact));
        changed = true;
      }
      if (token === TRIP_METRIC_TOKEN) writeProperty(TRIP_RENDER_PROP, nextText);
      if (token === TOPBAR_TRIP_ENERGY_TOKEN) {
        writeProperty(TRIP_ENERGY_RENDER_PROP, nextText);
      }
      if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
        writeProperty(TRIP_AVERAGE_ENERGY_RENDER_PROP, nextText);
      }
      if (token === TOPBAR_DYNAMIC_RANGE_TOKEN) {
        writeProperty(DYNAMIC_RANGE_RENDER_PROP, nextText);
      }
    }
    const signature = plainTexts.join("|");
    if (changed || signature !== lastMetricsSignature) lastMetricsSignature = signature;
    const positionError = positionMetrics(statusBar, iconPanel);
    if (positionError) metricErrors.push(`layout:${positionError}`);
    writeProperty(METRICS_PROP, `values=${signature}`);
    writeProperty(LAYOUT_PROP, metricsPositionText);
    refreshTopbarPopup(timeText);
    const summary = tripStateSummary(tripState);
    if (summary !== lastTripSummary) {
      writeProperty(TRIP_STATE_PROP, summary);
      lastTripSummary = summary;
    }
    writeMetricsError(metricErrors);
  } catch (error) {
    writeMetricsError([`update:${stableErrorCode(error, "metrics_update_failed")}`]);
    log(`metrics_update_failed error=${shortValue(error)}`);
  }
}

function applyToStatusBar(statusBar: any, reason: string): boolean {
  try {
    readV2Config();
    const rootPanel = findByEntry(statusBar, ROOT_PANEL_ENTRY);
    if (rootPanel === null) throw new Error("root_panel_missing");
    const timeView = findByEntry(statusBar, TIME_ENTRY);
    const weatherIcon = findByEntry(statusBar, WEATHER_ICON_ENTRY);
    const weatherTemp = findByEntry(statusBar, WEATHER_TEMP_ENTRY);
    const iconPanel = findByEntry(statusBar, ICON_PANEL_ENTRY);
    if (timeView === null || weatherIcon === null || weatherTemp === null || iconPanel === null) {
      throw new Error("topbar_views_incomplete");
    }

    let hidden = 0;
    for (const entry of HIDDEN_ENTRIES) {
      const target = findByEntry(statusBar, entry);
      if (target === null) continue;
      const targetKey = `${entry}:${Number(target.hashCode())}`;
      const shouldHide = !activeDisabled;
      if (shouldHide) {
        if (!fixedHiddenOriginalVisibility.has(targetKey)) {
          fixedHiddenOriginalVisibility.set(targetKey, Number(target.getVisibility()));
        }
        if (Number(target.getVisibility()) !== GONE) target.setVisibility(GONE);
      } else if (fixedHiddenOriginalVisibility.has(targetKey)) {
        const originalVisibility = fixedHiddenOriginalVisibility.get(targetKey);
        if (originalVisibility !== undefined) target.setVisibility(originalVisibility);
        fixedHiddenOriginalVisibility.delete(targetKey);
      }
      if (shouldHide) hidden += 1;
    }

    if (activeDisabled) {
      removeMetrics(statusBar);
      markState("installed");
      return true;
    }

    const renderedSignature = snapshotSignature(readLayoutSnapshot(
      timeView, weatherIcon, weatherTemp, iconPanel));
    const renderedOk = layoutSnapshotOk(statusBar, readLayoutSnapshot(
      timeView, weatherIcon, weatherTemp, iconPanel));
    if (!(renderedOk && renderedSignature === lastRenderedSignature)) {
      const wrapContent = Number(ViewGroupLayoutParams.WRAP_CONTENT.value);
      const panelParams = iconPanel.getLayoutParams();
      if (panelParams !== null && Number(panelParams.width.value) !== wrapContent) {
        panelParams.width.value = wrapContent;
        iconPanel.setLayoutParams(panelParams);
      }

      const rootWidth = Number(statusBar.getWidth());
      const rightMargin = dp(statusBar, RIGHT_MARGIN_DP);
      const gap = dp(statusBar, CLUSTER_GAP_DP);
      const timeW = Number(timeView.getWidth());
      const tempW = Number(weatherTemp.getWidth());
      const iconW = Number(weatherIcon.getWidth());
      const panelW = Number(iconPanel.getWidth());
      if (rootWidth <= 0 || timeW <= 0 || tempW <= 0 || iconW <= 0 || panelW <= 0) {
        log(`topbar_apply_deferred reason=${reason} hidden=${hidden}`
          + ` rootWidth=${rootWidth} timeW=${timeW} tempW=${tempW}`
          + ` iconW=${iconW} panelW=${panelW}`);
        updateMetrics(statusBar, timeView, iconPanel);
        return false;
      }

      const timeTargetLeft = rootWidth - rightMargin - timeW;
      const tempTargetLeft = timeTargetLeft - gap - tempW;
      const iconTargetLeft = tempTargetLeft - gap - iconW;
      const panelTargetLeft = iconTargetLeft - gap - panelW;
      const placements: Array<[any, number]> = [
        [timeView, timeTargetLeft],
        [weatherTemp, tempTargetLeft],
        [weatherIcon, iconTargetLeft],
        [iconPanel, panelTargetLeft],
      ];
      let moved = 0;
      for (const [view, targetLeft] of placements) {
        const currentX = Number(view.getX());
        if (Math.abs(currentX - targetLeft) > 0.5) {
          view.setX(targetLeft);
          moved += 1;
        }
      }

      const after = readLayoutSnapshot(timeView, weatherIcon, weatherTemp, iconPanel);
      lastRenderedSignature = snapshotSignature(after);
      log(`topbar_applied reason=${reason} hidden=${hidden}`
        + ` timeX=${after.timeX} timeW=${after.timeW}`
        + ` iconX=${after.iconX} iconW=${after.iconW}`
        + ` tempX=${after.tempX} tempW=${after.tempW}`
        + ` panelX=${after.panelX} panelW=${after.panelW}`
        + ` moved=${moved} renderedOk=${layoutSnapshotOk(statusBar, after)}`);
    }

    updateMetrics(statusBar, timeView, iconPanel);
    return true;
  } catch (error) {
    lastError = shortValue(error);
    log(`topbar_apply_failed reason=${reason} error=${shortValue(error)}`);
    return false;
  }
}

function applyCurrentStatusBar(reason: string): boolean {
  if (retainedStatusBar === null) {
    log(`topbar_apply_skip reason=${reason} retained_null`);
    return false;
  }
  let statusBarView: any;
  try {
    statusBarView = Java.cast(retainedStatusBar, StatusBarView);
    if (statusBarView.getParent() === null) {
      log(`topbar_apply_skip reason=${reason} parent_null`);
      retainedStatusBar = null;
      return false;
    }
  } catch (error) {
    log(`topbar_apply_skip reason=${reason} parent_check_failed error=${shortValue(error)}`);
    retainedStatusBar = null;
    return false;
  }
  registerRuntimeConfigReceiver(statusBarView.getContext());
  return applyToStatusBar(statusBarView, reason);
}

function readOverlayStatusBar(): any | null {
  try {
    const overlay = OverlayPlugin.getInstance();
    if (overlay === null) {
      log("overlay_singleton_null");
      return null;
    }
    if (overlayStatusBarField === null) {
      overlayStatusBarField = overlay.getClass().getDeclaredField("mStatusBarView");
      overlayStatusBarField.setAccessible(true);
    }
    const statusBar = overlayStatusBarField.get(overlay);
    log(`overlay_status_bar_read statusBar=${statusBar === null ? "null" : safeString(statusBar.getClass())}`);
    return statusBar;
  } catch (error) {
    log(`overlay_status_bar_read_failed error=${shortValue(error)}`);
    return null;
  }
}

function scheduleApply(reason: string): void {
  Java.scheduleOnMainThread(() => {
    try {
      applying = true;
      applyCurrentStatusBar(reason);
    } finally {
      applying = false;
    }
  });
  for (const delay of [100, 400]) {
    setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(() => {
      try {
        applying = true;
        applyCurrentStatusBar(`${reason}_settle${delay}`);
      } finally {
        applying = false;
      }
    })), delay);
  }
}

function registerStatusBarHooks(): void {
  const init = StatusBarView.init.overload("android.content.Context");
  init.implementation = function (context: any) {
    init.call(this, context);
    log("status_bar_init_hooked_fired");
    retainedStatusBar = Java.retain(this);
    scheduleApply("init");
  };

  const onAttached = StatusBarView.onAttachedToWindow.overload();
  onAttached.implementation = function () {
    onAttached.call(this);
    log("status_bar_attached_hooked_fired");
    retainedStatusBar = Java.retain(this);
    scheduleApply("onAttachedToWindow");
  };

  try {
    const onDetached = StatusBarView.onDetachedFromWindow.overload();
    onDetached.implementation = function () {
      closeTopbarPopup("detached");
      onDetached.call(this);
      retainedStatusBar = null;
    };
  } catch (error) {
    log(`detached_hook_skip error=${shortValue(error)}`);
  }

  try {
    const onConfigurationChanged = StatusBarView.onConfigurationChanged.overload(
      "android.content.res.Configuration",
    );
    onConfigurationChanged.implementation = function (configuration: any) {
      onConfigurationChanged.call(this, configuration);
      retainedStatusBar = Java.retain(this);
      scheduleApply("onConfigurationChanged");
    };
  } catch (error) {
    log(`configuration_hook_skip error=${shortValue(error)}`);
  }
  log("status_bar_hooks_installed init/onAttachedToWindow/onConfigurationChanged");
}

function registerOverlaySetupHook(): void {
  try {
    const Overlay = pluginFactory.use(OVERLAY_CLASS);
    const setup = Overlay.setup.overload("android.view.View", "android.view.View");
    setup.implementation = function (statusBarContainer: any, navBarContainer: any) {
      setup.call(this, statusBarContainer, navBarContainer);
      const statusBar = readOverlayStatusBar();
      if (statusBar !== null) {
        retainedStatusBar = Java.retain(Java.cast(statusBar, StatusBarView));
        scheduleApply("overlaySetup");
      }
    };
    log("overlay_setup_hook_installed");
  } catch (error) {
    log(`overlay_setup_hook_failed error=${shortValue(error)}`);
  }
}

function install(): void {
  SystemProperties = Java.use("android.os.SystemProperties");
  View = Java.use("android.view.View");
  ViewGroup = Java.use("android.view.ViewGroup");
  pluginFactory = locatePluginFactory();
  StatusBarView = pluginFactory.use(STATUS_BAR_CLASS);
  OverlayPlugin = pluginFactory.use(OVERLAY_CLASS);
  ViewGroupLayoutParams = Java.use(VIEW_GROUP_LAYOUT_PARAMS_CLASS);

  tripState = loadTripState();
  tripStateInit(tripState);
  registerTripWakeupReceiver(tripState, []);

  const existing = readOverlayStatusBar();
  if (existing !== null) {
    retainedStatusBar = Java.retain(Java.cast(existing, StatusBarView));
  }
  registerStatusBarHooks();
  registerOverlaySetupHook();
  scheduleApply("install");
  setInterval(() => {
    try {
      if (!isScreenInteractive() && popupWindow !== null) closeTopbarPopup("screen_off");
      if (!applying) {
        Java.scheduleOnMainThread(() => {
          try {
            applying = true;
            applyCurrentStatusBar("poll");
          } finally {
            applying = false;
          }
        });
      }
    } catch (error) {
      log(`poll_failed error=${shortValue(error)}`);
    }
  }, 1000);
  markState("installed");
  log(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`);
}

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
      if (safeString(Java.androidVersion) !== "9") {
        log("unsupported_android_version");
        return;
      }
      install();
    } catch (error) {
      lastError = shortValue(error);
      markState("error", lastError);
      log(`install_failed error=${lastError}`);
    }
  });
}

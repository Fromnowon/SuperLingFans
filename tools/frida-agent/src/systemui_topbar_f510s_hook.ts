import Java from "frida-java-bridge";
import {
  parseTopbarConfig,
  formatTopbarDateWeekday,
  TOPBAR_DYNAMIC_RANGE_TOKEN,
  TOPBAR_DATA_TOKENS,
  TOPBAR_DATE_WEEKDAY_TOKEN,
  TOPBAR_METRIC_TOKENS,
  TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN,
  TOPBAR_TRIP_ENERGY_TOKEN,
  topbarMetricGroup,
  topbarSelectionMask,
  topbarConfigHash,
  topbarValueHash,
} from "./systemui_topbar_config.mjs";
import {
  shouldRebuildMetrics,
  timeAreaStateMatches,
} from "./systemui_topbar_apply_state.mjs";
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

const TAG = "[LINGFANS_SYSTEMUI_TOPBAR_F510S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_topbar_config";
const STATUS_BAR_CLASS = "com.pateo.systemui.ui.biz.statusbar.StatusBarView";
const STATUS_BAR_IMPL_CLASS = "com.pateo.systemui.ui.biz.statusbar.StatusBarView$1";
const CAR_SERVICE_HOLDER_CLASS = "com.pateo.systemui.ui.havc.CarServiceHolder";
const CONTAINER_TAG = "lingfans_systemui_topbar_metrics_f510s";
const STATE_PROP = "debug.lf.systemui_topbar_state";
const PID_PROP = "debug.lf.systemui_topbar_pid";
const VERSION_PROP = "debug.lf.systemui_topbar_version";
const PROFILE_PROP = "debug.lf.systemui_topbar_profile";
const CONFIG_PROP = "debug.lf.systemui_topbar_config";
const ELEMENTS_PROP = "debug.lf.systemui_topbar_elements";
const ERROR_PROP = "debug.lf.systemui_topbar_last_error";
const TIME_RECOVERY_PROP = "debug.lf.systemui_topbar_time_recoveries";
const REBUILDS_PROP = "debug.lf.systemui_topbar_rebuilds";
const APPLY_COUNT_PROP = "debug.lf.systemui_topbar_apply_count";
const CACHE_HEALTH_INTERVAL_MS = 30_000;
const LAYOUT_WATCH_INTERVAL_MS = 1_000;
const CAR_SUBSCRIPTION_RETRY_MS = 5_000;
const DATE_LEADING_GAP_DP = 32;
const LOW_BATTERY_VOLTAGE = 0x2160e336;
const CURRENT_POWER = 0x21605046;
const CURRENT_VOLTAGE = 0x21605057;
const INSTANT_CURRENT = 0x21605058;
const AVAILABLE_ENERGY = 559960370;
const PERF_ODOMETER = 0x21605138;
const PM_CHARGE_REMAIN_TIME = 0x21405083;
const VEC_CHRGING_STATE = 0x21405178;
const CAR_PROPERTY_IDS = [
  LOW_BATTERY_VOLTAGE,
  CURRENT_POWER,
  CURRENT_VOLTAGE,
  INSTANT_CURRENT,
  AVAILABLE_ENERGY,
  PERF_ODOMETER,
  PM_CHARGE_REMAIN_TIME,
  VEC_CHRGING_STATE,
];
const BOOT_HU_ACTION = "android.intent.action.ACTION_BOOT_HU";
const TRIP_STATE_PROP = "debug.lf.systemui_topbar_trip";
const TRIP_RENDER_PROP = "debug.lf.systemui_topbar_trip_render";
const TRIP_ENERGY_RENDER_PROP = "debug.lf.systemui_topbar_trip_energy";
const TRIP_AVERAGE_ENERGY_RENDER_PROP = "debug.lf.systemui_topbar_trip_average_energy";
const DYNAMIC_RANGE_RENDER_PROP = "debug.lf.systemui_topbar_dynamic_range";
const CONFIG_HASH_PROP = "debug.lf.systemui_topbar_config_hash";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED";
const POPUP_DEBUG_PROP = "debug.lf.systemui_topbar_popup";

const ELEMENT_ENTRIES = new Map<string, string>([
  ["upload", "hide_upload"],
  ["location", "hide_location"],
  ["voice", "hide_voice"],
  ["usb", "hide_usb"],
  ["dvr", "hide_dvr"],
  ["messagebox", "hide_message"],
  ["bt", "hide_bluetooth"],
  ["wifi", "hide_wifi"],
  ["signal", "hide_traffic"],
  ["time", "hide_time"],
]);
const ALLOWED_TOKENS = [
  ...TOPBAR_DATA_TOKENS,
  ...Array.from(ELEMENT_ENTRIES.values()),
];
const ELEMENT_TOKENS = Array.from(ELEMENT_ENTRIES.values());
const DEFAULT_SELECTION = JSON.stringify({ schemaVersion: 2,
  residentMetrics: ["metric_power", "metric_energy", "metric_voltage"], popupAutoCloseSeconds: 5,
  showDateWeekday: true, hiddenElements: ["hide_location", "hide_voice", "hide_message"] });
const POPUP_LABELS: Record<string, string> = {
  metric_power: "实时功率", metric_energy: "剩余电量",
  [TOPBAR_TRIP_ENERGY_TOKEN]: "本次能耗",
  [TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN]: "百公里能耗",
  [TOPBAR_DYNAMIC_RANGE_TOKEN]: "动态续航", metric_voltage: "小电瓶电压",
  [TRIP_METRIC_TOKEN]: "本次行驶里程",
};

let pluginFactory: any = null;
let selected = new Set<string>();
let selectionValue = "";
const requestedVisibility = new Map<string, number>();
const forcedHidden = new Set<string>();
const originalTimeLayout = new Map<string, {
  width: number;
  maxLines: number;
  gravity: number;
  translationX: number;
  paddingLeft: number;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
}>();
type TimeAreaState = {
  dateWeekdaySelected: boolean;
  compact: boolean;
  text: string;
  maxLines: number;
  singleLine: boolean;
  gravity: number;
  width: number;
  paddingLeft: number;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
};
const boundaryElementViews = new Map<string, any>();
const metricTextViews = new Map<string, any>();
const metricDividerViews: Array<any> = [];
let cachedStatusBar: any | null = null;
let cachedTimeText: any | null = null;
let metricsContainer: any | null = null;
let renderedMetricSelection = "";
let compactMetricsLayout = false;
let textRefreshPending = false;
let lastStateSignature = "";
let lastMetricsLayoutSignature = "";
let applyCount = 0;
let rebuildMetricsCount = 0;
let lastAppliedTimeState: TimeAreaState | null = null;
let cachedConfigFile: any | null = null;
let cachedConfigSignature = "";
let cachedConfigValue = "";
let cachedCarPropertyManager: any | null = null;
let cachedNumberClass: any | null = null;
let lastRenderedTimeText = "";
let timeRecoveryCount = 0;
const lastRenderedMetricValues = new Map<string, string>();
let lastCacheHealthCheckAt = 0;
let lastLayoutWatchAt = 0;
let metricsLayoutGeneration = 0;
let metricsPositionAttemptsRemaining = 0;
let lastTripSummary = "";
let cachedPowerManager: any = null;
let popupWindowManager: any = null;
let popupTimer: any = null;
let popupClickListener: any = null;
let popupTouchListener: any = null;
let popupDispatchInstalled = false;
let popupOpenPending = false;
let popupOutsideListener: any = null;
let popupLayoutListener: any = null;
let popupTargetLeft = 0;
let popupTargetTop = 0;
let popupPositionAttempts = 0;
let popupOutsideDownTime = -1;
const popupValueViews = new Map<string, any>();
const popupTextViews: any[] = [];
let popupRoot: any = null;
let carPropertyListener: any | null = null;
let carPropertySubscriptionReady = false;
let lastCarSubscriptionAttemptAt = 0;
const subscribedCarPropertyIds = new Set<number>();
const cachedCarPropertyValues = new Map<number, number>();
let tripState: any = null;
let activeConfig: any = null;
let activeConfigHash = "";
let runtimeConfigReceiver: any = null;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safeString(value: unknown): string {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch {
    return "";
  }
}

function className(value: any): string {
  try {
    return safeString(value.getClass().getName());
  } catch {
    return "";
  }
}

function resourceEntry(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceEntryName(id)) : "";
  } catch {
    return "";
  }
}

function viewKey(view: any): string {
  try {
    return `${className(view)}#${safeString(view.hashCode())}`;
  } catch {
    return className(view);
  }
}

function dp(context: any, value: number): number {
  return Math.round(value * Number(context.getResources().getDisplayMetrics().density.value));
}

function displayWidth(context: any): number {
  return Number(context.getResources().getDisplayMetrics().widthPixels.value);
}

function isScreenInteractive(): boolean {
  try {
    if (cachedPowerManager === null && cachedStatusBar !== null) {
      const View = Java.use("android.view.View");
      const context = Java.cast(cachedStatusBar, View).getContext();
      cachedPowerManager = Java.cast(context.getSystemService("power"),
        Java.use("android.os.PowerManager"));
    }
    return cachedPowerManager === null || cachedPowerManager.isInteractive();
  } catch { return true; }
}

function readDeclaredField(instance: any, name: string): any {
  const field = instance.getClass().getDeclaredField(name);
  field.setAccessible(true);
  return field.get(instance);
}

function readStaticField(javaClass: any, name: string): any {
  const field = javaClass.getDeclaredField(name);
  field.setAccessible(true);
  return field.get(null);
}

function setProperty(name: string, value: unknown): void {
  try {
    Java.use("android.os.SystemProperties").set(name, safeString(value));
  } catch (error) {
    log(`property_write_failed name=${name} error=${safeString(error)}`);
  }
}

function markState(state: string, error: string): void {
  const signature = `${state}\n${error}\n${selectionValue}`;
  if (signature === lastStateSignature) return;
  setProperty(STATE_PROP, state);
  setProperty(PID_PROP, Process.id);
  setProperty(VERSION_PROP, HOOK_VERSION);
  setProperty(PROFILE_PROP, "f510s");
  setProperty(CONFIG_PROP, topbarSelectionMask(Array.from(selected), ALLOWED_TOKENS));
  if (activeConfigHash) setProperty(CONFIG_HASH_PROP, activeConfigHash);
  setProperty(ERROR_PROP, error);
  lastStateSignature = signature;
}

function markDiscoveredElements(tokens: Set<string>): void {
  let mask = 0;
  for (let index = 0; index < ELEMENT_TOKENS.length; index += 1) {
    if (tokens.has(ELEMENT_TOKENS[index])) mask |= 1 << index;
  }
  setProperty(ELEMENTS_PROP, mask.toString(16));
}

function readConfigFile(): string {
  try {
    if (cachedConfigFile === null) {
      cachedConfigFile = Java.use("java.io.File").$new(CONFIG_PATH);
    }
    if (!cachedConfigFile.exists()) {
      cachedConfigSignature = "missing";
      cachedConfigValue = DEFAULT_SELECTION;
      return cachedConfigValue;
    }
    const signature = `${safeString(cachedConfigFile.lastModified())}`
      + `:${safeString(cachedConfigFile.length())}`;
    if (signature === cachedConfigSignature) return cachedConfigValue;
    const reader = Java.use("java.io.BufferedReader").$new(
      Java.use("java.io.FileReader").$new(cachedConfigFile));
    const line = reader.readLine();
    reader.close();
    cachedConfigSignature = signature;
    cachedConfigValue = line === null ? "" : safeString(line);
    return cachedConfigValue;
  } catch (error) {
    log(`config_read_failed error=${safeString(error)}`);
    return selectionValue || DEFAULT_SELECTION;
  }
}

function refreshSelection(): boolean {
  const raw = readConfigFile().trim();
  let next = "";
  let nextConfig: any = null;
  let nextHash = "";
  try {
    if (raw === "off") {
      nextHash = topbarValueHash("off");
    } else {
      nextConfig = parseTopbarConfig(raw, ALLOWED_TOKENS);
      nextHash = topbarConfigHash(nextConfig, ALLOWED_TOKENS);
    }
    activeConfig = nextConfig;
    if (activeConfig !== null) {
    next = [...activeConfig.residentMetrics,
      ...(activeConfig.showDateWeekday ? [TOPBAR_DATE_WEEKDAY_TOKEN] : []),
      ...activeConfig.hiddenElements].join(",");
    }
  } catch (error) {
    log(`config_v2_parse_failed error=${safeString(error)}`);
    activeConfig = null;
    return false;
  }
  if (next === selectionValue && nextHash === activeConfigHash) return false;
  if (popupRoot !== null) closeTopbarPopup("config_changed");
  activeConfigHash = nextHash;
  selectionValue = next;
  selected = new Set(next ? next.split(",") : []);
  log(`config_changed mask=${topbarSelectionMask(Array.from(selected), ALLOWED_TOKENS)}`
    + ` selected=${next || "none"}`);
  return true;
}

function registerRuntimeConfigReceiver(context: any): void {
  if (runtimeConfigReceiver !== null) return;
  runtimeConfigReceiver = Java.registerClass({
    name: `com.lingfans.topbar.F510sConfigReceiver${Process.id}`,
    superClass: Java.use("android.content.BroadcastReceiver"),
    methods: { onReceive: { returnType: "void",
      argumentTypes: ["android.content.Context", "android.content.Intent"],
      implementation(_context: any, intent: any): void {
        const expectedHash = safeString(intent.getStringExtra("config_hash")).trim();
        if (!/^[0-9a-f]{8}$/.test(expectedHash)) return;
        cachedConfigSignature = "";
        refreshSelection();
        setProperty(CONFIG_HASH_PROP, activeConfigHash);
        if (activeConfigHash !== expectedHash) {
          markState("unavailable", "config_hash_mismatch");
          return;
        }
        requestApply("broadcast");
      } } },
  }).$new();
  context.registerReceiver(runtimeConfigReceiver,
    Java.use("android.content.IntentFilter").$new(CONFIG_CHANGED_ACTION));
  log(`runtime_receiver_registered action=${CONFIG_CHANGED_ACTION}`);
}

function closeTopbarPopup(reason: string): void {
  if (popupTimer !== null) { clearTimeout(popupTimer); popupTimer = null; }
  const view = popupRoot;
  const wm = popupWindowManager;
  popupRoot = null;
  popupWindowManager = null;
  popupTextViews.length = 0;
  popupValueViews.clear();
  if (view !== null && wm !== null) {
    try {
      if (popupLayoutListener !== null) {
        view.getViewTreeObserver().removeOnGlobalLayoutListener(popupLayoutListener);
      }
      wm.removeView.overload("android.view.View").call(wm, view);
    } catch {
      // 窗口已被系统回收（SystemUI 重建）时无需重复移除。
    }
  }
  log(`popup_closed reason=${reason}`);
}

function popupSurfaceColor(textColor: number): number {
  const red = (textColor >> 16) & 0xff;
  const green = (textColor >> 8) & 0xff;
  const blue = textColor & 0xff;
  return (red * 299 + green * 587 + blue * 114) / 1000 > 150
    ? 0xee202124 : 0xeef8f9fa;
}

function popupBackground(context: any, textColor: number): any {
  const background = Java.use("android.graphics.drawable.GradientDrawable").$new();
  background.setColor.overload("int").call(background, popupSurfaceColor(textColor));
  background.setCornerRadius(dp(context, 10));
  return background;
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

function refreshTopbarPopup(): void {
  if (popupRoot === null || cachedTimeText === null) return;
  const textColor = Number(cachedTimeText.getCurrentTextColor());
  for (const view of popupTextViews) view.setTextColor(textColor);
  popupRoot.setBackground(popupBackground(popupRoot.getContext(), textColor));
  for (const [token, view] of popupValueViews.entries()) {
    let value = "数据准备中";
    try { value = `${metricValue(token)} ${metricUnit(token)}`; } catch {}
    view.setText(Java.use("java.lang.String").$new(value));
  }
}

function positionTopbarPopup(): void {
  if (popupRoot === null || popupWindowManager === null) return;
  const location = Java.array("int", [0, 0]);
  popupRoot.getLocationOnScreen(location);
  const left = Number(location[0]), top = Number(location[1]);
  const dx = popupTargetLeft - left, dy = popupTargetTop - top;
  // 原车侧栏会改变窗口坐标原点。用首次布局的真实屏幕位置补差，
  // 不把侧栏宽度或状态栏高度写成固定偏移；最多补正两次。
  if ((dx !== 0 || dy !== 0) && popupPositionAttempts < 2) {
    popupPositionAttempts += 1;
    const params = Java.cast(popupRoot.getLayoutParams(),
      Java.use("android.view.WindowManager$LayoutParams"));
    params.x.value = Number(params.x.value) + dx;
    params.y.value = Number(params.y.value) + dy;
    popupWindowManager.updateViewLayout
      .overload("android.view.View", "android.view.ViewGroup$LayoutParams")
      .call(popupWindowManager, popupRoot, params);
    return;
  }
  popupRoot.getViewTreeObserver().removeOnGlobalLayoutListener(popupLayoutListener);
  setProperty(POPUP_DEBUG_PROP,
    `opened:${popupRoot.getWidth()}:${popupValueViews.size}:${left},${top}`);
  log(`popup_position left=${left} top=${top} width=${popupRoot.getWidth()}`
    + ` height=${popupRoot.getHeight()} target=${popupTargetLeft},${popupTargetTop}`);
}

function showTopbarPopup(): void {
  if (metricsContainer === null || activeConfig === null) {
    setProperty(POPUP_DEBUG_PROP, "open_skipped_no_metrics_or_config");
    log(`popup_open_skipped metrics=${metricsContainer !== null} config=${activeConfig !== null}`);
    return;
  }
  if (popupRoot !== null) {
    closeTopbarPopup("toggle");
    return;
  }
  const source = cachedTimeText;
  if (source === null) {
    setProperty(POPUP_DEBUG_PROP, "open_skipped_no_time");
    log("popup_open_skipped time_source=false");
    return;
  }
  const sourceView = Java.cast(source, Java.use("android.view.View"));
  const context = sourceView.getContext();
  const LinearLayout = Java.use("android.widget.LinearLayout");
  const LayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const root = LinearLayout.$new(context);
  root.setOrientation(LinearLayout.VERTICAL.value);
  root.setPadding(dp(context, 28), dp(context, 22), dp(context, 28), dp(context, 24));
  const textColor = Number(source.getCurrentTextColor());
  root.setBackground(popupBackground(context, textColor));
  popupValueViews.clear();
  popupTextViews.length = 0;
  const details = TOPBAR_METRIC_TOKENS.filter(
    (token) => !activeConfig.residentMetrics.includes(token));
  const rowCount = Math.min(4, Math.ceil(details.length / 2));
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const row = LinearLayout.$new(context);
    row.setOrientation(LinearLayout.HORIZONTAL.value);
    row.setGravity(Gravity.TOP.value);
    if (rowIndex > 0) row.setPadding(0, dp(context, 14), 0, 0);
    for (let column = 0; column < 2; column += 1) {
      const token = details[rowIndex * 2 + column];
      const cell = LinearLayout.$new(context);
      cell.setOrientation(LinearLayout.VERTICAL.value);
      const cellParams = LayoutParams.$new(0, -2, 1);
      cellParams.setMargins(column === 0 ? 0 : dp(context, 24), 0, 0, 0);
      if (token) {
        cell.addView.overload("android.view.View").call(cell,
          popupText(context, POPUP_LABELS[token], 16, textColor));
        let value = "数据准备中";
        try { value = `${metricValue(token)} ${metricUnit(token)}`; } catch {}
        const valueView = popupText(context, value, 26, textColor);
        cell.addView.overload("android.view.View").call(cell, valueView);
        popupValueViews.set(token, valueView);
      }
      row.addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams")
        .call(row, cell, cellParams);
    }
    root.addView.overload("android.view.View").call(root, row);
  }
  const anchorView = Java.cast(metricsContainer, Java.use("android.view.View"));
  const anchorLocation = Java.array("int", [0, 0]);
  anchorView.getLocationOnScreen(anchorLocation);
  const anchorLeft = Number(anchorLocation[0]);
  const anchorTop = Number(anchorLocation[1]);
  const anchorWidth = Number(anchorView.getWidth());
  const anchorHeight = Number(anchorView.getHeight());
  // 触摸容器预留了最长数值宽度；按实际可见数据居中，避免把左侧空白算入锚点。
  let dataLeft = Number.POSITIVE_INFINITY, dataRight = Number.NEGATIVE_INFINITY;
  for (const metric of metricTextViews.values()) {
    const view = Java.cast(metric, Java.use("android.view.View"));
    if (Number(view.getVisibility()) !== 0 || Number(view.getWidth()) <= 0) continue;
    const location = Java.array("int", [0, 0]);
    view.getLocationOnScreen(location);
    dataLeft = Math.min(dataLeft, Number(location[0]));
    dataRight = Math.max(dataRight, Number(location[0]) + Number(view.getWidth()));
  }
  if (!Number.isFinite(dataLeft) || !Number.isFinite(dataRight)) return;
  const screenWidth = displayWidth(context);
  const width = Math.min(screenWidth - dp(context, 32),
    Math.max(dp(context, 700), dataRight - dataLeft + dp(context, 120)));
  const desiredLeft = Math.round((dataLeft + dataRight - width) / 2);
  const left = Math.min(Math.max(dp(context, 16), desiredLeft),
    screenWidth - width - dp(context, 16));
  const top = anchorTop + anchorHeight + dp(context, 6);
  const WMParams = Java.use("android.view.WindowManager$LayoutParams");
  const params = WMParams.$new();
  // TYPE_STATUS_BAR_PANEL：独立父窗口之外的窗口。PopupWindow 依附状态栏窗口
  // 时会被限制在 80dp 高的状态栏窗口里，详情只能露出第一行。
  params.type.value = 2014;
  params.flags.value = 8 | 0x20 | 0x40000 | 0x100 | 0x1000000;
  params.format.value = -2;
  params.gravity.value = Gravity.TOP.value | Gravity.LEFT.value;
  params.x.value = left;
  params.y.value = top;
  params.width.value = width;
  params.height.value = -2;
  params.setTitle(Java.use("java.lang.String").$new("LingFansTopbarPopup"));
  if (popupOutsideListener === null) popupOutsideListener = Java.registerClass({
    name: `com.lingfans.topbar.F510sPopupOutside${Process.id}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(_view: any, event: any): boolean {
        if (Number(event.getActionMasked()) === 4) {
          // 顶栏数据也在详情窗口外；该次按下已经关闭，后续同一触摸的
          // ACTION_UP 不应被数据点击再次当成打开请求。
          popupOutsideDownTime = Number(event.getDownTime());
          Java.scheduleOnMainThread(() => closeTopbarPopup("outside"));
        }
        return true;
      },
    },
  }).$new();
  root.setOnTouchListener(popupOutsideListener);
  if (popupLayoutListener === null) popupLayoutListener = Java.registerClass({
    name: `com.lingfans.topbar.F510sPopupLayout${Process.id}`,
    implements: [Java.use("android.view.ViewTreeObserver$OnGlobalLayoutListener")],
    methods: { onGlobalLayout() { positionTopbarPopup(); } },
  }).$new();
  popupTargetLeft = left;
  popupTargetTop = top;
  popupPositionAttempts = 0;
  root.getViewTreeObserver().addOnGlobalLayoutListener(popupLayoutListener);
  const wm = Java.cast(
    context.getSystemService.overload("java.lang.String").call(context, "window"),
    Java.use("android.view.WindowManagerImpl"));
  wm.addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams")
    .call(wm, root, params);
  popupRoot = root;
  popupWindowManager = wm;
  setProperty(POPUP_DEBUG_PROP, "opening");
  log(`popup_opened width=${width} details=${details.length} left=${left} top=${top}`
    + ` data=${dataLeft},${dataRight} anchor=${anchorLeft},${anchorTop},${anchorWidth},${anchorHeight}`);
  popupTimer = setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(
    () => closeTopbarPopup("timeout"))), activeConfig.popupAutoCloseSeconds * 1000);
}

function requestTopbarPopup(touchDownTime = 0): void {
  if (touchDownTime > 0 && touchDownTime === popupOutsideDownTime) return;
  if (popupOpenPending) return;
  popupOpenPending = true;
  Java.perform(() => Java.scheduleOnMainThread(() => {
    try { showTopbarPopup(); }
    catch (error) {
      setProperty(POPUP_DEBUG_PROP, `open_failed:${safeString(error)}`);
      log(`popup_open_failed error=${safeString(error)}`);
    } finally {
      popupOpenPending = false;
    }
  }));
}

function attachPopupClickListener(container: any): void {
  if (popupClickListener === null) popupClickListener = Java.registerClass({
    name: `com.lingfans.topbar.F510sPopupClick${Process.id}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick() {
      setProperty(POPUP_DEBUG_PROP, "click");
      log("popup_click");
      requestTopbarPopup();
    } },
  }).$new();
  if (popupTouchListener === null) popupTouchListener = Java.registerClass({
    name: `com.lingfans.topbar.F510sPopupTouch${Process.id}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(view: any, event: any): boolean {
        if (Number(event.getActionMasked()) !== 1) return true;
        setProperty(POPUP_DEBUG_PROP, "click");
        log("popup_touch_up");
        requestTopbarPopup(Number(event.getDownTime()));
        return true;
      },
    },
  }).$new();
  container.setClickable(true);
  container.bringToFront();
  container.setOnClickListener(popupClickListener);
  container.setOnTouchListener(popupTouchListener);
  setProperty(POPUP_DEBUG_PROP, `listener:${container.getWidth()}:${container.getHeight()}`);
  log(`popup_listener_attached width=${container.getWidth()} height=${container.getHeight()}`);
}

function installPopupDispatchHook(statusBarClass: any): void {
  if (popupDispatchInstalled) return;
  const dispatch = statusBarClass.dispatchTouchEvent.overload("android.view.MotionEvent");
  dispatch.implementation = function (event: any): boolean {
    const handled = dispatch.call(this, event);
    if (Number(event.getActionMasked()) !== 1 || metricsContainer === null) return handled;
    try {
      const location = Java.array("int", [0, 0]);
      Java.cast(metricsContainer, Java.use("android.view.View")).getLocationOnScreen(location);
      const x = Number(event.getRawX());
      const y = Number(event.getRawY());
      const width = Number(metricsContainer.getWidth());
      const height = Number(metricsContainer.getHeight());
      if (x >= Number(location[0]) && x < Number(location[0]) + width
          && y >= Number(location[1]) && y < Number(location[1]) + height) {
        setProperty(POPUP_DEBUG_PROP, "click");
        log("popup_dispatch_touch_up");
        requestTopbarPopup(Number(event.getDownTime()));
        return true;
      }
    } catch (error) {
      log(`popup_dispatch_failed error=${safeString(error)}`);
    }
    return handled;
  };
  popupDispatchInstalled = true;
}

function findPluginFactory(): any {
  if (pluginFactory !== null) return pluginFactory;
  // 只使用已经加载 StatusBarView 的 ClassLoader，避免刚启动时在所有
  // ClassLoader（含 BootClassLoader）上逐一 Class.forName 触发厂商插件加载。
  const groups = Java.enumerateMethods(`${STATUS_BAR_CLASS}!onAttachedToWindow`);
  for (const group of groups) {
    if (group.loader === null
        || !group.classes.some((entry) => entry.name === STATUS_BAR_CLASS)) continue;
    try {
      const factory = Java.ClassFactory.get(group.loader);
      factory.use(STATUS_BAR_CLASS);
      factory.use(STATUS_BAR_IMPL_CLASS);
      factory.use(CAR_SERVICE_HOLDER_CLASS);
      pluginFactory = factory;
      log("classloader_matched loaded=true");
      return factory;
    } catch {
      // 插件其余类还没准备好，由有界初始化重试等待。
    }
  }
  throw new Error("plugin_classloader_not_found");
}

function statusBarInstance(): any | null {
  const StatusBarView = findPluginFactory().use(STATUS_BAR_CLASS);
  return readStaticField(StatusBarView.class, "instance");
}

function visitViews(root: any, visitor: (view: any) => void): void {
  const ViewGroup = Java.use("android.view.ViewGroup");
  visitor(root);
  try {
    const group = Java.cast(root, ViewGroup);
    for (let index = 0; index < Number(group.getChildCount()); index += 1) {
      visitViews(group.getChildAt(index), visitor);
    }
  } catch {
    // 普通 View 没有子节点。
  }
}

function elementToken(view: any): string | null {
  return ELEMENT_ENTRIES.get(resourceEntry(view)) || null;
}

function applyElementVisibilityToView(view: any, token: string): void {
  const key = viewKey(view);
  const current = Number(view.getVisibility());
  if (selected.has(token)) {
    if (!forcedHidden.has(key) || current !== 8) requestedVisibility.set(key, current);
    if (current !== 8) view.setVisibility(8);
    forcedHidden.add(key);
    return;
  }
  if (forcedHidden.has(key)) {
    view.setVisibility(requestedVisibility.get(key) ?? 0);
    forcedHidden.delete(key);
  }
}

function applyElementVisibility(statusBar: any): Set<string> {
  const found = new Set<string>();
  boundaryElementViews.clear();
  visitViews(statusBar, (view) => {
    const token = elementToken(view);
    if (token === null) return;
    found.add(token);
    if (!boundaryElementViews.has(token)) boundaryElementViews.set(token, view);
    applyElementVisibilityToView(view, token);
  });
  return found;
}

function reapplyCachedPrivacyVisibility(): void {
  for (const token of ["hide_location", "hide_voice"]) {
    const view = boundaryElementViews.get(token);
    if (view !== undefined && view.getParent() !== null) {
      applyElementVisibilityToView(view, token);
    }
  }
}

function findTaggedChild(parent: any): any | null {
  const ViewGroup = Java.use("android.view.ViewGroup");
  const group = Java.cast(parent, ViewGroup);
  for (let index = 0; index < Number(group.getChildCount()); index += 1) {
    const child = group.getChildAt(index);
    if (safeString(child.getTag()) === CONTAINER_TAG) return child;
  }
  return null;
}

function removeMetrics(parent: any): void {
  const existing = findTaggedChild(parent);
  if (existing !== null) Java.cast(parent, Java.use("android.view.ViewGroup")).removeView(existing);
}

function findTimeText(statusBar: any): any {
  let result: any = null;
  visitViews(statusBar, (view) => {
    if (result === null && resourceEntry(view) === "time") result = view;
  });
  if (result === null) throw new Error("time_missing");
  return Java.cast(result, Java.use("android.widget.TextView"));
}

function setText(textView: any, text: any): void {
  textView.setText.overload("java.lang.CharSequence")
    .call(textView, text);
}

function setTextIfChanged(textView: any, text: any, plainText: string): void {
  if (safeString(textView.getText()) === plainText) return;
  setText(textView, text);
}

function clockTexts(): { date: string; clock: string } {
  const now = new Date();
  const minute = now.getMinutes();
  return {
    date: formatTopbarDateWeekday(
      now.getMonth() + 1,
      now.getDate(),
      now.getDay() + 1,
    ),
    clock: `${now.getHours()}:${minute < 10 ? "0" : ""}${minute}`,
  };
}

function dynamicTimeText(textView: any): string {
  if (!selected.has(TOPBAR_DATE_WEEKDAY_TOKEN)) return "";
  const texts = clockTexts();
  const context = textView.getContext();
  return displayWidth(context) <= dp(context, 1280)
    ? `${texts.date}\n${texts.clock}` : `${texts.date} ${texts.clock}`;
}

function applyTimeArea(statusBar: any): boolean {
  const timeText = findTimeText(statusBar);
  cachedTimeText = timeText;
  const key = viewKey(timeText);
  const params = timeText.getLayoutParams();
  if (!originalTimeLayout.has(key) && params !== null) {
    originalTimeLayout.set(key, {
      width: Number(params.width.value),
      maxLines: Number(timeText.getMaxLines()),
      gravity: Number(timeText.getGravity()),
      translationX: Number(timeText.getTranslationX()),
      paddingLeft: Number(timeText.getPaddingLeft()),
      paddingTop: Number(timeText.getPaddingTop()),
      paddingRight: Number(timeText.getPaddingRight()),
      paddingBottom: Number(timeText.getPaddingBottom()),
    });
  }
  const texts = clockTexts();
  const context = timeText.getContext();
  const compact = displayWidth(context) <= dp(context, 1280);
  if (selected.has(TOPBAR_DATE_WEEKDAY_TOKEN)) {
    const Gravity = Java.use("android.view.Gravity");
    const gravity = Gravity.RIGHT.value | Gravity.CENTER_VERTICAL.value;
    const original = originalTimeLayout.get(key);
    const paddingLeft = original === undefined
      ? Number(timeText.getPaddingLeft()) + dp(context, DATE_LEADING_GAP_DP)
      : original.paddingLeft + dp(context, DATE_LEADING_GAP_DP);
    const text = compact ? `${texts.date}\n${texts.clock}` : `${texts.date} ${texts.clock}`;
    const target: TimeAreaState = {
      dateWeekdaySelected: true,
      compact,
      text,
      maxLines: compact ? 2 : 1,
      singleLine: !compact,
      gravity,
      width: -2,
      paddingLeft,
      paddingTop: original?.paddingTop ?? Number(timeText.getPaddingTop()),
      paddingRight: original?.paddingRight ?? Number(timeText.getPaddingRight()),
      paddingBottom: original?.paddingBottom ?? Number(timeText.getPaddingBottom()),
    };
    if (timeAreaStateMatches(target, lastAppliedTimeState)) return false;
    if (params !== null) {
      params.width.value = -2;
      timeText.setLayoutParams(params);
    }
    timeText.setSingleLine(!compact);
    timeText.setMaxLines(compact ? 2 : 1);
    timeText.setGravity(gravity);
    if (original !== undefined) {
      timeText.setPadding(target.paddingLeft, target.paddingTop,
        target.paddingRight, target.paddingBottom);
    }
    setTextIfChanged(timeText, Java.use("java.lang.String").$new(text), text);
    lastRenderedTimeText = text;
    timeText.setTranslationX(original?.translationX ?? 0);
    lastAppliedTimeState = target;
    return true;
  }
  const original = originalTimeLayout.get(key);
  let text = safeString(timeText.getText());
  if (lastRenderedTimeText && text === lastRenderedTimeText) {
    const hour = texts.clock.split(":", 1)[0];
    text = `${hour.length < 2 ? "0" : ""}${texts.clock}`;
  }
  const target: TimeAreaState = {
    dateWeekdaySelected: false,
    compact,
    text,
    maxLines: original === undefined ? Number(timeText.getMaxLines()) : original.maxLines,
    singleLine: original === undefined
      ? Number(timeText.getSingleLine()) !== 0 : original.maxLines === 1,
    gravity: original === undefined ? Number(timeText.getGravity()) : original.gravity,
    width: original === undefined
      ? (params === null ? -1 : Number(params.width.value)) : original.width,
    paddingLeft: original === undefined
      ? Number(timeText.getPaddingLeft()) : original.paddingLeft,
    paddingTop: original === undefined
      ? Number(timeText.getPaddingTop()) : original.paddingTop,
    paddingRight: original === undefined
      ? Number(timeText.getPaddingRight()) : original.paddingRight,
    paddingBottom: original === undefined
      ? Number(timeText.getPaddingBottom()) : original.paddingBottom,
  };
  if (timeAreaStateMatches(target, lastAppliedTimeState)) return false;
  if (original !== undefined) {
    if (params !== null) {
      params.width.value = original.width;
      timeText.setLayoutParams(params);
    }
    timeText.setSingleLine(original.maxLines === 1);
    timeText.setMaxLines(original.maxLines);
    timeText.setGravity(original.gravity);
    timeText.setTranslationX(original.translationX);
    timeText.setPadding(original.paddingLeft, original.paddingTop,
      original.paddingRight, original.paddingBottom);
  }
  if (text !== safeString(timeText.getText())) {
    setTextIfChanged(timeText, Java.use("java.lang.String").$new(text), text);
  }
  lastRenderedTimeText = "";
  lastAppliedTimeState = target;
  return true;
}

function positionTimeArea(reason: string): boolean {
  if (cachedTimeText === null || !selected.has(TOPBAR_DATE_WEEKDAY_TOKEN)
      || cachedTimeText.getParent() === null) return false;
  const width = Number(cachedTimeText.getWidth());
  if (width <= 0) return false;
  const location = Java.array("int", [0, 0]);
  cachedTimeText.getLocationOnScreen(location);
  const desiredRight = displayWidth(cachedTimeText.getContext())
    - dp(cachedTimeText.getContext(), 24);
  const currentRight = Number(location[0]) + width;
  const delta = desiredRight - currentRight;
  if (delta !== 0) {
    cachedTimeText.setTranslationX(Number(cachedTimeText.getTranslationX()) + delta);
  }
  log(`time_position reason=${reason} width=${width} right=${desiredRight}`);
  return true;
}

function scheduleTimeLayoutSettlement(reason: string): void {
  for (const delay of [50, 200]) {
    setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(() => {
      try {
        positionTimeArea(`${reason}_${delay}`);
      } catch (error) {
        log(`time_position_failed reason=${reason} delay=${delay}`
          + ` error=${safeString(error)}`);
      }
    })), delay);
  }
}

function metricGap(context: any, compact: boolean): number {
  return dp(context, compact ? 10 : 18);
}

function useCompactMetricSpacing(context: any, tokenCount: number): boolean {
  return displayWidth(context) <= dp(context, 1280) || tokenCount >= 7;
}

function metricPlainText(value: string, unit: string, compact: boolean): string {
  return unit ? `${value}${compact ? "" : " "}${unit}` : value;
}

function styledMetricText(value: string, unit: string, compact: boolean): any {
  const SpannableString = Java.use("android.text.SpannableString");
  const Spanned = Java.use("android.text.Spanned");
  const RelativeSizeSpan = Java.use("android.text.style.RelativeSizeSpan");
  const TypefaceSpan = Java.use("android.text.style.TypefaceSpan");
  const text = metricPlainText(value, unit, compact);
  const unitStart = value.length + (compact ? 0 : 1);
  const spannable = SpannableString.$new(Java.use("java.lang.String").$new(text));
  const flags = Spanned.SPAN_EXCLUSIVE_EXCLUSIVE.value;
  if (unit) {
    spannable.setSpan(RelativeSizeSpan.$new(0.7), unitStart, text.length, flags);
    spannable.setSpan(TypefaceSpan.$new("sans-serif-light"), unitStart, text.length, flags);
  }
  return spannable;
}

function metricWidthSample(token: string, compact: boolean): string {
  const separator = compact ? "" : " ";
  if (token === "metric_energy" || token === TOPBAR_TRIP_ENERGY_TOKEN) {
    return `99.9${separator}kWh`;
  }
  if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
    return `99.9${separator}kWh/100km`;
  }
  if (token === "metric_voltage") return `99.9${separator}V`;
  if (token === TRIP_METRIC_TOKEN) return `999.9${separator}km`;
  if (token === TOPBAR_DYNAMIC_RANGE_TOKEN) return `999${separator}km`;
  return `-999.9${separator}kW`;
}

function metricDividerWidth(context: any, compact: boolean): number {
  return dp(context, compact ? 13 : 21);
}

function needsMetricDivider(previousToken: string, token: string): boolean {
  return previousToken.length > 0
    && topbarMetricGroup(previousToken) !== topbarMetricGroup(token);
}

function metricDivider(context: any, source: any, compact: boolean): any {
  const View = Java.use("android.view.View");
  const LayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const divider = View.$new(context);
  const params = LayoutParams.$new(dp(context, 1), dp(context, compact ? 22 : 26));
  const horizontalMargin = dp(context, compact ? 6 : 10);
  params.leftMargin.value = horizontalMargin;
  params.rightMargin.value = horizontalMargin;
  divider.setLayoutParams(params);
  divider.setBackgroundColor((Number(source.getCurrentTextColor()) & 0x00ffffff) | 0x59000000);
  return divider;
}

function metricText(context: any, source: any, value: string, unit: string,
                    compact: boolean, hasLeadingItem: boolean): any {
  const TextView = Java.use("android.widget.TextView");
  const LayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const TypedValue = Java.use("android.util.TypedValue");
  const Gravity = Java.use("android.view.Gravity");
  const view = TextView.$new(context);
  setText(view, styledMetricText(value, unit, compact));
  view.setTextColor(source.getCurrentTextColor());
  view.setTypeface(source.getTypeface());
  view.setTextSize.overload("int", "float")
    .call(view, TypedValue.COMPLEX_UNIT_PX.value, Number(source.getTextSize()));
  view.setSingleLine(true);
  view.setIncludeFontPadding(false);
  view.setGravity(Gravity.LEFT.value | Gravity.CENTER_VERTICAL.value);
  const params = LayoutParams.$new(-2, -2);
  params.leftMargin.value = hasLeadingItem ? metricGap(context, compact) : 0;
  view.setLayoutParams(params);
  return view;
}

function stableMetricsWidth(context: any, source: any, tokens: string[], compact: boolean): number {
  let width = 0;
  for (let index = 0; index < tokens.length; index += 1) {
    const divided = index > 0 && needsMetricDivider(tokens[index - 1], tokens[index]);
    width += (index === 0 || divided ? 0 : metricGap(context, compact))
      + (divided ? metricDividerWidth(context, compact) : 0)
      + Math.ceil(Number(source.getPaint()
        .measureText(metricWidthSample(tokens[index], compact))));
  }
  return width + dp(context, 2);
}

function carPropertyManager(): any {
  if (cachedCarPropertyManager === null) {
    const Holder = findPluginFactory().use(CAR_SERVICE_HOLDER_CLASS);
    const rawManager = readDeclaredField(Holder.getInstance(), "mCarPropertyManager");
    if (rawManager === null) throw new Error("car_property_manager_missing");
    cachedCarPropertyManager = Java.cast(rawManager,
      Java.use("android.car.hardware.property.CarPropertyManager"));
  }
  return cachedCarPropertyManager;
}

function numericCarPropertyValue(rawValue: any): number {
  let numeric = Number.NaN;
  try {
    if (cachedNumberClass === null) cachedNumberClass = Java.use("java.lang.Number");
    numeric = Number(Java.cast(rawValue, cachedNumberClass).doubleValue());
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
  const manager = carPropertyManager();
  for (const area of [1, 0]) {
    try {
      const value = manager.getProperty.overload("int", "int")
        .call(manager, propertyId, area);
      if (value !== null && value.getValue() !== null) {
        return numericCarPropertyValue(value.getValue());
      }
    } catch {
      // 继续读取下一 area。
    }
  }
  throw new Error(`property_unavailable_0x${propertyId.toString(16)}`);
}

function cacheCarPropertyEvent(propertyValue: any): void {
  try {
    const propertyId = Number(propertyValue.getPropertyId());
    if (!CAR_PROPERTY_IDS.includes(propertyId) || propertyValue.getValue() === null) return;
    cachedCarPropertyValues.set(propertyId,
      numericCarPropertyValue(propertyValue.getValue()));
  } catch (error) {
    log(`property_event_ignored error=${safeString(error)}`);
  }
}

function ensureCarPropertySubscription(): void {
  if (carPropertySubscriptionReady
      || Date.now() - lastCarSubscriptionAttemptAt < CAR_SUBSCRIPTION_RETRY_MS) return;
  lastCarSubscriptionAttemptAt = Date.now();
  const manager = carPropertyManager();
  if (carPropertyListener === null) {
    const Listener = Java.registerClass({
      name: `com.lingfans.systemui.F510STopbarCarPropertyListenerV6_`
        + `${Process.id}_${Date.now()}`,
      implements: [Java.use(
        "android.car.hardware.property.CarPropertyManager$CarPropertyEventListener")],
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
    "android.car.hardware.property.CarPropertyManager$CarPropertyEventListener",
    "int", "float");
  for (const propertyId of CAR_PROPERTY_IDS) {
    if (subscribedCarPropertyIds.has(propertyId)) continue;
    try {
      register.call(manager, carPropertyListener, propertyId, 1.0);
      subscribedCarPropertyIds.add(propertyId);
    } catch (error) {
      log(`property_subscribe_failed id=0x${propertyId.toString(16)}`
        + ` error=${safeString(error)}`);
    }
  }
  for (const propertyId of CAR_PROPERTY_IDS) {
    if (cachedCarPropertyValues.has(propertyId)) continue;
    try {
      cachedCarPropertyValues.set(propertyId, readCarPropertyOnce(propertyId));
    } catch (error) {
      log(`property_seed_failed id=0x${propertyId.toString(16)}`
        + ` error=${safeString(error)}`);
    }
  }
  carPropertySubscriptionReady = subscribedCarPropertyIds.size === CAR_PROPERTY_IDS.length;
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

function metricUnit(token: string): string {
  if (token === "metric_energy" || token === TOPBAR_TRIP_ENERGY_TOKEN) return "kWh";
  if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
    return "kWh/100km";
  }
  if (token === "metric_voltage") return "V";
  if (token === TRIP_METRIC_TOKEN || token === TOPBAR_DYNAMIC_RANGE_TOKEN) return "km";
  return "kW";
}

function metricValue(token: string): string {
  if (token === "metric_voltage") {
    return cachedCarProperty(LOW_BATTERY_VOLTAGE).toFixed(1);
  }
  if (token === "metric_energy" || token === TRIP_METRIC_TOKEN
      || token === TOPBAR_TRIP_ENERGY_TOKEN
      || token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN
      || token === TOPBAR_DYNAMIC_RANGE_TOKEN) {
    const availableEnergy = cachedCarProperty(AVAILABLE_ENERGY);
    if (token === "metric_energy") return availableEnergy.toFixed(1);
    if (tripState === null) throw new Error("trip_state_missing");
    const odometer = cachedCarProperty(PERF_ODOMETER);
    const metrics = currentTripMetrics(tripState, odometer, availableEnergy);
    if (token === TRIP_METRIC_TOKEN) {
      return Number.isFinite(metrics.distanceKm) ? metrics.distanceKm.toFixed(1) : "--.-";
    }
    if (token === TOPBAR_TRIP_ENERGY_TOKEN) {
      return Number.isFinite(metrics.energyKwh) ? metrics.energyKwh.toFixed(1) : "--.-";
    }
    if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
      return Number.isFinite(metrics.averageKwhPer100Km)
        ? metrics.averageKwhPer100Km.toFixed(1) : "--.-";
    }
    return Number.isFinite(metrics.dynamicRangeKm)
      ? metrics.dynamicRangeKm.toFixed(0) : "--";
  }
  try {
    const voltage = cachedCarProperty(CURRENT_VOLTAGE);
    const current = cachedCarProperty(INSTANT_CURRENT);
    return ((voltage * current) / 1000).toFixed(1);
  } catch {
    return cachedCarProperty(CURRENT_POWER).toFixed(1);
  }
}

function enabledMetricTokens(): string[] {
  return TOPBAR_METRIC_TOKENS.filter((token) => selected.has(token));
}

function metricPlaceholder(token: string): string {
  return "--.-";
}

function clearMetricViewCache(): void {
  if (popupRoot !== null) closeTopbarPopup("rebuild");
  metricsLayoutGeneration += 1;
  metricsPositionAttemptsRemaining = 0;
  metricTextViews.clear();
  metricDividerViews.length = 0;
  lastRenderedMetricValues.clear();
  metricsContainer = null;
  renderedMetricSelection = "";
  lastMetricsLayoutSignature = "";
  lastLayoutWatchAt = 0;
}

function createMetrics(statusBar: any): number {
  let stage = "remove";
  try {
    removeMetrics(statusBar);
    clearMetricViewCache();
    stage = "selection";
    const enabledMetrics = enabledMetricTokens();
    if (enabledMetrics.length === 0) return 0;
    stage = "source";
    const source = findTimeText(statusBar);
    const context = source.getContext();
    const LinearLayout = Java.use("android.widget.LinearLayout");
    const FrameParams = Java.use("android.widget.FrameLayout$LayoutParams");
    const Gravity = Java.use("android.view.Gravity");
    const compact = useCompactMetricSpacing(context, enabledMetrics.length);
    compactMetricsLayout = compact;
    const container = LinearLayout.$new(context);
    container.setTag(Java.use("java.lang.String").$new(CONTAINER_TAG));
    container.setOrientation(LinearLayout.HORIZONTAL.value);
    container.setGravity(Gravity.RIGHT.value | Gravity.CENTER_VERTICAL.value);
    stage = "children";
    for (let index = 0; index < enabledMetrics.length; index += 1) {
      const token = enabledMetrics[index];
      const divided = index > 0
        && needsMetricDivider(enabledMetrics[index - 1], token);
      if (divided) {
        stage = `divider_${token}`;
        const divider = metricDivider(context, source, compact);
        container.addView.overload("android.view.View").call(container, divider);
        metricDividerViews.push(divider);
      }
      let initialValue = metricPlaceholder(token);
      try {
        initialValue = metricValue(token);
        lastRenderedMetricValues.set(token, initialValue);
        if (token === TRIP_METRIC_TOKEN) {
          setProperty(TRIP_RENDER_PROP,
            metricPlainText(initialValue, metricUnit(token), compact));
        }
      } catch {
        // 订阅初值尚未就绪时先显示占位符，由后续事件刷新。
      }
      stage = `view_${token}`;
      const child = metricText(context, source, initialValue,
        metricUnit(token), compact, index > 0 && !divided);
      stage = `add_${token}`;
      container.addView.overload("android.view.View").call(container, child);
      metricTextViews.set(token, child);
    }
    stage = "attach";
    const params = FrameParams.$new(
      stableMetricsWidth(context, source, enabledMetrics, compact), dp(context, 80));
    params.gravity.value = Gravity.LEFT.value | Gravity.TOP.value;
    Java.cast(statusBar, Java.use("android.widget.FrameLayout"))
      .addView.overload("android.view.View", "android.view.ViewGroup$LayoutParams")
      .call(statusBar, container, params);
    const minimumLeft = displayWidth(context) <= dp(context, 1280) ? 432 : 470;
    params.leftMargin.value = dp(context, minimumLeft);
    params.topMargin.value = 0;
    container.setLayoutParams(params);
    metricsContainer = container;
    attachPopupClickListener(container);
    renderedMetricSelection = enabledMetrics.join(",");
    metricsPositionAttemptsRemaining = 3;
    return enabledMetrics.length;
  } catch (error) {
    clearMetricViewCache();
    throw new Error(`${stage}:${safeString(error)}`);
  }
}

function ensureMetrics(statusBar: any): boolean {
  const enabledMetrics = enabledMetricTokens();
  if (enabledMetrics.length === 0 && metricsContainer === null
      && renderedMetricSelection === "") {
    return false;
  }
  const View = Java.use("android.view.View");
  const context = Java.cast(statusBar, View).getContext();
  const compact = useCompactMetricSpacing(context, enabledMetrics.length);
  const attached = metricsContainer !== null && metricsContainer.getParent() !== null;
  if (!shouldRebuildMetrics({
    enabledTokens: enabledMetrics,
    renderedSelection: renderedMetricSelection,
    containerAttached: attached,
    compact: compactMetricsLayout,
    currentCompact: compact,
  })) {
    return false;
  }
  createMetrics(statusBar);
  rebuildMetricsCount += 1;
  setProperty(REBUILDS_PROP, rebuildMetricsCount);
  log(`metrics_rebuilt count=${rebuildMetricsCount}`);
  return true;
}

function positionMetrics(reason: string): boolean {
  let stage = "parent";
  try {
    if (cachedStatusBar === null || metricsContainer === null
        || metricsContainer.getParent() === null) return false;
    stage = "status_location";
    const View = Java.use("android.view.View");
    const statusView = Java.cast(cachedStatusBar, View);
    const containerView = Java.cast(metricsContainer, View);
    applyElementVisibility(cachedStatusBar);
    const statusLocation = Java.array("int", [0, 0]);
    statusView.getLocationOnScreen(statusLocation);
    stage = "anchors";
    let leftBoundary = displayWidth(containerView.getContext());
    let anchorCount = 0;
    for (const view of boundaryElementViews.values()) {
      const anchorView = Java.cast(view, View);
      if (Number(anchorView.getVisibility()) !== 0 || Number(anchorView.getWidth()) <= 0
          || anchorView.getParent() === null) continue;
      const location = Java.array("int", [0, 0]);
      anchorView.getLocationOnScreen(location);
      const relativeLeft = Number(location[0]) - Number(statusLocation[0]);
      if (relativeLeft < 0) continue;
      leftBoundary = Math.min(leftBoundary, relativeLeft);
      anchorCount += 1;
    }
    stage = "container_width";
    const width = Number(containerView.getWidth());
    if (anchorCount === 0 || width <= 0) return false;
    stage = "layout_params";
    const params = Java.cast(metricsContainer.getLayoutParams(),
      Java.use("android.widget.FrameLayout$LayoutParams"));
    const nextLeft = Math.max(0, leftBoundary - width
      - dp(metricsContainer.getContext(), 24));
    const nextHeight = dp(metricsContainer.getContext(), 80);
    if (Number(params.leftMargin.value) !== nextLeft
        || Number(params.height.value) !== nextHeight) {
      params.leftMargin.value = nextLeft;
      params.height.value = nextHeight;
      metricsContainer.setLayoutParams(params);
    }
    const layoutSignature = `${nextLeft}:${width}:${leftBoundary}:${anchorCount}:${nextHeight}`;
    if (layoutSignature !== lastMetricsLayoutSignature) {
      setProperty("debug.lf.systemui_topbar_layout",
        `left=${nextLeft} width=${width} boundary=${leftBoundary} anchors=${anchorCount}`);
      log(`metrics_position reason=${reason} anchors=${anchorCount}`
        + ` boundary=${leftBoundary} width=${width} left=${nextLeft}`);
      lastMetricsLayoutSignature = layoutSignature;
    }
    if (popupRoot === null) {
      setProperty(POPUP_DEBUG_PROP,
        `listener:${width}:${Number(containerView.getHeight())}`);
    }
    lastLayoutWatchAt = Date.now();
    return true;
  } catch (error) {
    throw new Error(`${stage}:${safeString(error)}`);
  }
}

function attemptMetricsPosition(reason: string): void {
  if (metricsPositionAttemptsRemaining <= 0) return;
  const positioned = positionMetrics(reason);
  metricsPositionAttemptsRemaining = positioned
    ? 0 : metricsPositionAttemptsRemaining - 1;
}

function scheduleMetricsLayoutSettlement(): void {
  const generation = metricsLayoutGeneration;
  for (const delay of [100, 400, 1000]) {
    setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(() => {
      try {
        if (generation === metricsLayoutGeneration) {
          positionTimeArea(`settle_${delay}`);
          attemptMetricsPosition(`settle_${delay}`);
        }
      } catch (error) {
        log(`metrics_position_failed delay=${delay} error=${safeString(error)}`);
      }
    })), delay);
  }
}

type DynamicTextSnapshot = {
  timeText: string;
  metricValues: Map<string, string>;
  error: string;
};

function readDynamicTextSnapshot(): DynamicTextSnapshot {
  const metricValues = new Map<string, string>();
  let error = "";
  for (const token of enabledMetricTokens()) {
    try {
      metricValues.set(token, metricValue(token));
    } catch (readError) {
      if (!error) error = safeString(readError);
    }
  }
  return {
    timeText: cachedTimeText === null ? "" : dynamicTimeText(cachedTimeText),
    metricValues,
    error,
  };
}

function cachedViewsReady(): boolean {
  if (cachedStatusBar === null || cachedTimeText === null) return false;
  if (renderedMetricSelection !== enabledMetricTokens().join(",")) return false;
  try {
    if (!Java.cast(cachedStatusBar, Java.use("android.view.View")).isAttachedToWindow()
        || cachedTimeText.getParent() === null) return false;
    if (metricTextViews.size > 0
        && (metricsContainer === null || metricsContainer.getParent() === null)) return false;
    for (const view of metricTextViews.values()) {
      if (view.getParent() === null) return false;
    }
    return true;
  } catch {
    return false;
  }
}

function updateDynamicTexts(snapshot: DynamicTextSnapshot): void {
  if (cachedTimeText !== null && snapshot.timeText) {
    const timeChanged = safeString(cachedTimeText.getText()) !== snapshot.timeText;
    setTextIfChanged(cachedTimeText,
      Java.use("java.lang.String").$new(snapshot.timeText), snapshot.timeText);
    lastRenderedTimeText = snapshot.timeText;
    if (timeChanged) scheduleTimeLayoutSettlement("text_update");
    if (lastAppliedTimeState !== null
        && lastAppliedTimeState.text !== snapshot.timeText) {
      lastAppliedTimeState = { ...lastAppliedTimeState, text: snapshot.timeText };
    }
  }
  for (const [token, value] of snapshot.metricValues.entries()) {
    const view = metricTextViews.get(token);
    if (view === undefined) continue;
    const unit = metricUnit(token);
    const plainText = metricPlainText(value, unit, compactMetricsLayout);
    setTextIfChanged(view, styledMetricText(value, unit, compactMetricsLayout), plainText);
    lastRenderedMetricValues.set(token, value);
    if (token === TRIP_METRIC_TOKEN) setProperty(TRIP_RENDER_PROP, plainText);
    if (token === TOPBAR_TRIP_ENERGY_TOKEN) {
      setProperty(TRIP_ENERGY_RENDER_PROP, plainText);
    }
    if (token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN) {
      setProperty(TRIP_AVERAGE_ENERGY_RENDER_PROP, plainText);
    }
    if (token === TOPBAR_DYNAMIC_RANGE_TOKEN) {
      setProperty(DYNAMIC_RANGE_RENDER_PROP, plainText);
    }
  }
  refreshTopbarPopup();
}

function syncCachedMetricStyle(): void {
  if (cachedTimeText === null) return;
  const TypedValue = Java.use("android.util.TypedValue");
  for (const view of metricTextViews.values()) {
    view.setTextColor(cachedTimeText.getCurrentTextColor());
    view.setTypeface(cachedTimeText.getTypeface());
    view.setTextSize.overload("int", "float").call(
      view, TypedValue.COMPLEX_UNIT_PX.value, Number(cachedTimeText.getTextSize()));
  }
  const dividerColor = (Number(cachedTimeText.getCurrentTextColor()) & 0x00ffffff)
    | 0x59000000;
  for (const divider of metricDividerViews) divider.setBackgroundColor(dividerColor);
}

function dynamicTextsChanged(snapshot: DynamicTextSnapshot): boolean {
  if (snapshot.timeText) {
    if (snapshot.timeText !== lastRenderedTimeText || cachedTimeText === null) return true;
    const currentTimeText = safeString(cachedTimeText.getText());
    if (currentTimeText !== snapshot.timeText) {
      timeRecoveryCount += 1;
      setProperty(TIME_RECOVERY_PROP, timeRecoveryCount);
      log(`time_text_overwritten actual=${currentTimeText} expected=${snapshot.timeText}`);
      return true;
    }
  }
  for (const [token, value] of snapshot.metricValues.entries()) {
    if (lastRenderedMetricValues.get(token) !== value) return true;
    const view = metricTextViews.get(token);
    if (view !== undefined
        && safeString(view.getText())
          !== metricPlainText(value, metricUnit(token), compactMetricsLayout)) return true;
  }
  return false;
}

function displayLayoutChanged(): boolean {
  if (metricsContainer === null) return false;
  try {
    const context = metricsContainer.getContext();
    return compactMetricsLayout !== useCompactMetricSpacing(
      context, enabledMetricTokens().length);
  } catch {
    return false;
  }
}

function apply(reason: string): void {
  let stage = "config";
  try {
    refreshSelection();
    stage = "statusbar";
    const statusBar = statusBarInstance();
    if (statusBar === null) {
      markState("waiting", "statusbar_missing");
      return;
    }
    cachedStatusBar = statusBar;
    const View = Java.use("android.view.View");
    registerRuntimeConfigReceiver(Java.cast(statusBar, View).getContext());
    stage = "elements";
    const found = applyElementVisibility(statusBar);
    markDiscoveredElements(found);
    stage = "time_area";
    const timeAreaChanged = applyTimeArea(statusBar);
    stage = "metrics";
    const metricsRebuilt = ensureMetrics(statusBar);
    if (metricsRebuilt || timeAreaChanged) scheduleMetricsLayoutSettlement();
    syncCachedMetricStyle();
    lastCacheHealthCheckAt = Date.now();
    applyCount += 1;
    setProperty(APPLY_COUNT_PROP, applyCount);
    const complete = found.size > 0;
    markState(complete ? "installed" : "unavailable",
      complete ? "" : `incomplete:${found.size}`);
    log(`apply reason=${reason} found=${Array.from(found).join(",")}`
      + ` metrics=${enabledMetricTokens().length}`
      + ` rebuildMetrics=${metricsRebuilt ? "yes" : "no"}`
      + ` timeAreaChanged=${timeAreaChanged ? "yes" : "no"}`
      + ` applyCount=${applyCount}`
      + ` mask=${topbarSelectionMask(Array.from(selected), ALLOWED_TOKENS)} complete=${complete}`);
  } catch (error) {
    throw new Error(`${stage}:${safeString(error)}`);
  }
}

function requestApply(reason: string): void {
  Java.scheduleOnMainThread(() => {
    try { apply(reason); }
    catch (error) {
      markState("unavailable", `apply_${reason}:${safeString(error)}`);
      log(`apply_failed reason=${reason} error=${safeString(error)}`);
    }
  });
}

function recoverTopbar(): void {
  const View = Java.use("android.view.View");
  if (cachedStatusBar === null
      || !Java.cast(cachedStatusBar, View).isAttachedToWindow()
      || cachedTimeText === null || cachedTimeText.getParent() === null
      || renderedMetricSelection !== enabledMetricTokens().join(",")) {
    if (popupRoot !== null) closeTopbarPopup("detached");
    apply("recover");
    return;
  }
  let containerLost = metricsContainer === null
    || metricsContainer.getParent() === null;
  if (!containerLost && metricTextViews.size > 0) {
    for (const view of metricTextViews.values()) {
      if (view.getParent() === null) {
        containerLost = true;
        break;
      }
    }
  }
  if (!containerLost) return;
  try {
    const rebuilt = ensureMetrics(cachedStatusBar);
    if (rebuilt) scheduleMetricsLayoutSettlement();
  } catch (error) {
    log(`metrics_recover_failed error=${safeString(error)}`);
  }
}

function pollDynamicTexts(): void {
  try {
    if (!isScreenInteractive() && popupRoot !== null) closeTopbarPopup("screen_off");
    if (tripState !== null) {
      try {
        const odometer = cachedCarProperty(PERF_ODOMETER);
        const availableEnergy = cachedCarProperty(AVAILABLE_ENERGY);
        tripTick(tripState, odometer, availableEnergy);
        tripChargingTick(
          tripState, odometer, availableEnergy, chargingSignal());
        const summary = tripStateSummary(tripState);
        if (summary !== lastTripSummary) {
          setProperty(TRIP_STATE_PROP, summary);
          lastTripSummary = summary;
        }
      } catch (error) {
        log(`trip_tick_skipped error=${safeString(error)}`);
      }
    }
    if (refreshSelection()) {
      requestApply("config");
      return;
    }
    if (displayLayoutChanged()) {
      requestApply("display");
      return;
    }
    ensureCarPropertySubscription();
    if (textRefreshPending) return;
    const snapshot = readDynamicTextSnapshot();
    const healthCheckDue = Date.now() - lastCacheHealthCheckAt >= CACHE_HEALTH_INTERVAL_MS;
    const layoutWatchDue = metricsContainer !== null
      && Date.now() - lastLayoutWatchAt >= LAYOUT_WATCH_INTERVAL_MS;
    if (!dynamicTextsChanged(snapshot) && !healthCheckDue
        && !layoutWatchDue && metricsPositionAttemptsRemaining <= 0) {
      markState(snapshot.error ? "unavailable" : "installed", snapshot.error);
      return;
    }
    textRefreshPending = true;
    Java.scheduleOnMainThread(() => {
      let refreshStage = "cache_health";
      try {
        if (!cachedViewsReady()) recoverTopbar();
        refreshStage = "text_update";
        if (cachedViewsReady()) updateDynamicTexts(snapshot);
        refreshStage = "metrics_position";
        if (layoutWatchDue) {
          const positioned = positionMetrics("layout_watch");
          if (positioned) metricsPositionAttemptsRemaining = 0;
        } else {
          attemptMetricsPosition("poll_settle");
        }
        refreshStage = "state";
        lastCacheHealthCheckAt = Date.now();
        markState(snapshot.error ? "unavailable" : "installed", snapshot.error);
      } catch (error) {
        markState("unavailable", `text_refresh_${refreshStage}:${safeString(error)}`);
        log(`text_refresh_failed stage=${refreshStage} error=${safeString(error)}`);
      } finally {
        textRefreshPending = false;
      }
    });
  } catch (error) {
    markState("unavailable", `text_read:${safeString(error)}`);
    log(`text_read_failed error=${safeString(error)}`);
  }
}

function installLifecycleHooks(): void {
  const StatusBarView = findPluginFactory().use(STATUS_BAR_CLASS);
  installPopupDispatchHook(StatusBarView);
  const attached = StatusBarView.onAttachedToWindow.overload();
  attached.implementation = function (): void {
    attached.call(this);
    requestApply("attached");
  };
  const theme = StatusBarView.onThemeUpdate.overload("java.lang.String");
  theme.implementation = function (path: string): void {
    theme.call(this, path);
    Java.scheduleOnMainThread(() => {
      if (cachedViewsReady()) {
        syncCachedMetricStyle();
        lastRenderedTimeText = "";
      } else {
        requestApply("theme_recover");
      }
    });
  };
  const Impl = findPluginFactory().use(STATUS_BAR_IMPL_CLASS);
  const privacy = Impl.handlePrivacy.overload("boolean", "boolean");
  privacy.implementation = function (voice: boolean, location: boolean): void {
    privacy.call(this, voice, location);
    reapplyCachedPrivacyVisibility();
  };
}

function initializeTopbar(attempt: number): void {
  try {
    findPluginFactory();
    const statusBar = statusBarInstance();
    if (statusBar === null
        || !Java.cast(statusBar, Java.use("android.view.View")).isAttachedToWindow()) {
      throw new Error("statusbar_not_ready");
    }
    refreshSelection();
    tripState = loadTripState();
    tripStateInit(tripState);
    registerTripWakeupReceiver(tripState, [BOOT_HU_ACTION]);
    try {
      ensureCarPropertySubscription();
    } catch (error) {
      log(`property_subscription_deferred error=${safeString(error)}`);
    }
    setProperty(ELEMENTS_PROP, "");
    setProperty(TIME_RECOVERY_PROP, "0");
    setProperty(REBUILDS_PROP, "0");
    setProperty(APPLY_COUNT_PROP, "0");
    installLifecycleHooks();
    markState("waiting", "initial_apply_pending");
    requestApply("initial");
    setInterval(() => Java.perform(pollDynamicTexts), 1000);
    log(`hooks_installed version=${HOOK_VERSION} profile=f510s`
      + ` trip=${tripStateSummary(tripState)}`);
  } catch (error) {
    const reason = safeString(error);
    if (attempt < 20 && (reason.includes("plugin_classloader_not_found")
        || reason.includes("statusbar_not_ready"))) {
      markState("waiting", "systemui_initializing");
      log(`initialization_wait attempt=${attempt + 1} reason=${reason}`);
      setTimeout(() => Java.perform(() => initializeTopbar(attempt + 1)), 500);
      return;
    }
    markState("unavailable", reason);
    log(`install_failed error=${reason}`);
  }
}

function main(): void {
  log(`loaded version=${HOOK_VERSION} pid=${Process.id} arch=${Process.arch}`);
  if (!Java.available) {
    log("java_bridge_loaded_but_vm_unavailable");
    return;
  }
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    initializeTopbar(0);
  });
}

setImmediate(main);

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
  chooseTopbarMetricSlot,
  TopbarLayoutStatus,
  TopbarNodeKind,
} from "./systemui_topbar_layout_avoidance.mjs";
import {
  shouldRebuildMetrics,
  timeAreaStateMatches,
} from "./systemui_topbar_apply_state.mjs";
import { buildTopbarMethodMarkers, TopbarLayoutMethod } from "./systemui_topbar_method_state.mjs";
import { shouldRestoreTimeText } from "./systemui_topbar_time_guard.mjs";
import { isHuaqinVehicleCharging } from "./systemui_topbar_trip_metrics.mjs";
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

const TAG = "[LINGFANS_SYSTEMUI_TOPBAR_HUAQIN]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_topbar_config";
const STATUS_BAR_CLASS = "com.sgmw.statusbar.StatusBarView";
const DIALOG_MANAGER_CLASS = "com.sgmw.statusbar.dialog.SystemDialogManager";
const CONTAINER_TAG = "lingfans_systemui_topbar_metrics_f511s";
const STATE_PROP = "debug.lf.systemui_topbar_state";
const PID_PROP = "debug.lf.systemui_topbar_pid";
const VERSION_PROP = "debug.lf.systemui_topbar_version";
const PROFILE_PROP = "debug.lf.systemui_topbar_profile";
const CONFIG_PROP = "debug.lf.systemui_topbar_config";
const ELEMENTS_PROP = "debug.lf.systemui_topbar_elements";
const ERROR_PROP = "debug.lf.systemui_topbar_last_error";
const METHODS_PROP = "debug.lf.systemui_topbar_methods";
const LAYOUT_PROP = "debug.lf.systemui_topbar_layout";
const LAYOUT_NODES_PROP = "debug.lf.systemui_topbar_layout_nodes";
const REBUILDS_PROP = "debug.lf.systemui_topbar_rebuilds";
const APPLY_COUNT_PROP = "debug.lf.systemui_topbar_apply_count";
const RUNTIME_OWNER_PROP = "debug.lf.systemui_topbar_owner";
const RUNTIME_OWNER_ID = `${Process.id}:${Date.now()}:`
  + `${Math.floor(Math.random() * 0x1000000).toString(16)}`;
const CACHE_HEALTH_INTERVAL_MS = 10_000;
const WAKE_SETTLE_MS = 5_000;
const WAKE_SETTLED_POSITION_DELAYS_MS = [6_000, 14_000];
// 右侧锚点与正常态基线偏移超过该阈值视为“收缩态/瞬态”（华勤睡眠时
// 顶栏时间变窄、图标组整体右移约 268px；真实图标增减位移约 102px）。
const ANCHOR_SHIFT_TOLERANCE_PX = 150;
const ACTUAL_POWER = 559939672;
const TOTAL_VOLTAGE = 559939677;
const TOTAL_CURRENT = 559939675;
const AVAILABLE_ENERGY = 559939601;
const VEHICLE_ODOMETER = 559939738;
const PM_CHARGE_REMAIN_TIME = 559939646;
const CHARGE_STATE = 557842451;
const BOOT_HU_ACTION = "android.intent.action.ACTION_BOOT_HU";
const TRIP_STATE_PROP = "debug.lf.systemui_topbar_trip";
const TRIP_RENDER_PROP = "debug.lf.systemui_topbar_trip_render";
const TRIP_ENERGY_RENDER_PROP = "debug.lf.systemui_topbar_trip_energy";
const TRIP_AVERAGE_ENERGY_RENDER_PROP = "debug.lf.systemui_topbar_trip_average_energy";
const DYNAMIC_RANGE_RENDER_PROP = "debug.lf.systemui_topbar_dynamic_range";
const CONFIG_HASH_PROP = "debug.lf.systemui_topbar_config_hash";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED";

const ELEMENT_CLASSES = new Map<string, string>([
  ["com.sgmw.statusbar.time.TimeView", "hide_time"],
  ["com.sgmw.statusbar.traffic.TrafficIconView", "hide_traffic"],
  ["com.sgmw.statusbar.wifi.WifiIconView", "hide_wifi"],
  ["com.sgmw.statusbar.bt.BtIconView", "hide_bluetooth"],
  ["com.sgmw.statusbar.message.MessageIconView", "hide_message"],
  ["com.sgmw.statusbar.dvr.DvrIconView", "hide_dvr"],
  ["com.sgmw.statusbar.usb.UsbIconView", "hide_usb"],
  ["com.sgmw.statusbar.mic.MicIconView", "hide_microphone"],
  ["com.sgmw.statusbar.location.LocationIconView", "hide_location"],
  ["com.sgmw.statusbar.wirelessCharging.WirelessChargingIconView", "hide_wireless_charging"],
  ["com.sgmw.statusbar.upload.UploadIconView", "hide_upload"],
  ["com.sgmw.statusbar.adas.AdasIconView", "hide_adas"],
]);
const ALLOWED_TOKENS = [
  ...TOPBAR_DATA_TOKENS,
  ...Array.from(ELEMENT_CLASSES.values()),
];
const ELEMENT_TOKENS = Array.from(ELEMENT_CLASSES.values());
const DEFAULT_SELECTION = JSON.stringify({ schemaVersion: 2,
  residentMetrics: ["metric_power", "metric_energy", "metric_voltage"], popupAutoCloseSeconds: 5,
  showDateWeekday: true, hiddenElements: ["hide_message", "hide_microphone", "hide_location"] });
const POPUP_LABELS: Record<string, string> = {
  metric_power: "实时功率", metric_energy: "剩余电量",
  [TOPBAR_TRIP_ENERGY_TOKEN]: "本次能耗",
  [TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN]: "百公里能耗",
  [TOPBAR_DYNAMIC_RANGE_TOKEN]: "动态续航", metric_voltage: "小电瓶电压",
  [TRIP_METRIC_TOKEN]: "本次行驶里程",
};

let selected = new Set<string>();
let selectionValue = "";
const requestedVisibility = new Map<string, number>();
const forcedHidden = new Set<string>();
const originalTimeLayout = new Map<string, {
  width: number;
  maxLines: number;
  gravity: number;
}>();
const originalTimeContainerWidths = new Map<string, number>();
type Rect = { left: number; top: number; right: number; bottom: number };
type ElementGeometry = {
  token: string;
  className: string;
  key: string;
  visibility: number;
  alpha: number;
  rect: Rect;
  parentRect: Rect | null;
  parentClass: string;
  layoutWidth: number;
  layoutHeight: number;
  leftMargin: number;
  rightMargin: number;
  hasContent: boolean;
  childCount: number;
};
const originalElementGeometry = new Map<string, ElementGeometry>();
type TimeAreaState = {
  dateWeekdaySelected: boolean;
  compact: boolean;
  text: string;
  textWidth: number;
  containerWidth: number;
  maxLines: number;
  singleLine: boolean;
  gravity: number;
};
let currentLayoutNodes: Array<{ kind: string; token: string; rect: Rect }> = [];
let layoutMethod: string = TopbarLayoutMethod.NORMAL;
let metricsPreferredLeft = 0;
let metricsLayoutWidth = 0;
let metricsLayoutHeight = 0;
let metricsHiddenForSpace = false;
const metricTextViews = new Map<string, any>();
const metricDividerViews: Array<any> = [];
let cachedStatusBar: any | null = null;
let cachedTimeText: any | null = null;
let guardedTimeText: any | null = null;
let guardedTimeTextKey = "";
let timeTextWatcher: any | null = null;
let timeTextWatcherClass: any | null = null;
let timeTextWriteDepth = 0;
let metricsContainer: any | null = null;
let renderedMetricSelection = "";
let compactMetricsLayout = false;
let textRefreshPending = false;
let lastStateSignature = "";
let applyCount = 0;
let rebuildMetricsCount = 0;
let lastAppliedTimeState: TimeAreaState | null = null;
let cachedConfigFile: any | null = null;
let cachedConfigSignature = "";
let cachedConfigValue = "";
let cachedCarPropertyService: any | null = null;
let cachedNumberClass: any | null = null;
let cachedDialogManager: any | null = null;
let lastRenderedTimeText = "";
const lastRenderedMetricValues = new Map<string, string>();
let lastCacheHealthCheckAt = 0;
let metricsLayoutGeneration = 0;
let lastTripSummary = "";
let tripState: any = null;
let activeConfig: any = null;
let activeConfigHash = "";
let runtimeConfigReceiver: any = null;
let popupWindow: any = null;
let popupTimer: any = null;
let popupClickListener: any = null;
let popupTouchListener: any = null;
let popupDismissListener: any = null;
let popupRoot: any = null;
const popupTextViews: any[] = [];
const popupValueViews = new Map<string, any>();
let cachedPowerManager: any | null = null;
let lastScreenOnAt = 0;
let lastScreenInteractive = true;
let lastScreenOffSkipLoggedAt = 0;
let pollTimerId: any | null = null;
let runtimeOwnershipLost = false;
// 右侧锚点（时间/蓝牙/WiFi/4G）正常态左缘基线；睡眠收缩态下整体右移，
// 与基线偏差超过阈值时按基线计算右边界，避免数据组跟随瞬态跳位。
const anchorBaseline = new Map<string, number>();

function isScreenInteractive(): boolean {
  try {
    if (cachedPowerManager === null) {
      const View = Java.use("android.view.View");
      const context = cachedStatusBar === null
        ? null : Java.cast(cachedStatusBar, View).getContext();
      if (context === null) return true;
      cachedPowerManager = Java.cast(
        context.getSystemService("power"),
        Java.use("android.os.PowerManager"));
    }
    return cachedPowerManager.isInteractive();
  } catch {
    return true;
  }
}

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

function viewKey(view: any): string {
  try {
    return `${className(view)}#${safeString(view.hashCode())}`;
  } catch {
    return className(view);
  }
}

function sameJavaView(left: any | null, right: any | null): boolean {
  if (left === null || right === null) return false;
  try {
    return Boolean(left.equals(right));
  } catch {
    return false;
  }
}

function dp(context: any, value: number): number {
  return Math.round(value * Number(context.getResources().getDisplayMetrics().density.value));
}

function displayWidth(context: any): number {
  return Number(context.getResources().getDisplayMetrics().widthPixels.value);
}

function setProperty(name: string, value: unknown): void {
  try {
    Java.use("android.os.SystemProperties").set(name, safeString(value));
  } catch (error) {
    log(`property_write_failed name=${name} error=${safeString(error)}`);
  }
}

function readProperty(name: string): string | null {
  try {
    return safeString(Java.use("android.os.SystemProperties").get(name, ""));
  } catch (error) {
    log(`property_read_failed name=${name} error=${safeString(error)}`);
    return null;
  }
}

function claimRuntimeOwnership(): void {
  setProperty(RUNTIME_OWNER_PROP, RUNTIME_OWNER_ID);
  const claimedOwner = readProperty(RUNTIME_OWNER_PROP);
  if (claimedOwner !== null && claimedOwner !== RUNTIME_OWNER_ID) {
    throw new Error(`runtime_owner_claim_failed current=${claimedOwner || "empty"}`);
  }
  runtimeOwnershipLost = false;
  log(`runtime_owner_claimed id=${RUNTIME_OWNER_ID}`);
}

function isRuntimeOwner(): boolean {
  if (runtimeOwnershipLost) return false;
  const currentOwner = readProperty(RUNTIME_OWNER_PROP);
  return currentOwner === null || currentOwner === RUNTIME_OWNER_ID;
}

function stopAfterOwnershipLoss(reason: string): void {
  if (runtimeOwnershipLost) return;
  runtimeOwnershipLost = true;
  if (pollTimerId !== null) {
    clearInterval(pollTimerId);
    pollTimerId = null;
  }
  Java.scheduleOnMainThread(() => removeTimeTextGuard("ownership_lost"));
  log(`runtime_owner_lost reason=${reason} id=${RUNTIME_OWNER_ID}`);
}

function markState(state: string, error: string): void {
  if (!isRuntimeOwner()) return;
  const signature = `${state}\n${error}\n${selectionValue}`;
  if (signature === lastStateSignature) return;
  setProperty(STATE_PROP, state);
  setProperty(PID_PROP, Process.id);
  setProperty(VERSION_PROP, HOOK_VERSION);
  setProperty(PROFILE_PROP, "HUAQIN");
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
  if (popupWindow !== null) closeTopbarPopup("config_changed");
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
    name: `com.lingfans.topbar.HuaqinConfigReceiver${Process.id}`,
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
  context.registerReceiver.overload(
    "android.content.BroadcastReceiver", "android.content.IntentFilter", "int",
  ).call(context, runtimeConfigReceiver,
    Java.use("android.content.IntentFilter").$new(CONFIG_CHANGED_ACTION), 2);
  log(`runtime_receiver_registered action=${CONFIG_CHANGED_ACTION}`);
}

function closeTopbarPopup(reason: string): void {
  if (popupTimer !== null) { clearTimeout(popupTimer); popupTimer = null; }
  if (popupWindow !== null) { try { popupWindow.dismiss(); } catch {} popupWindow = null; }
  popupRoot = null;
  popupTextViews.length = 0;
  popupValueViews.clear();
  log(`popup_closed reason=${reason}`);
}

function popupSurfaceColor(textColor: number): number {
  const red = (textColor >> 16) & 0xff;
  const green = (textColor >> 8) & 0xff;
  const blue = textColor & 0xff;
  return (red * 299 + green * 587 + blue * 114) / 1000 > 150
    ? 0xee202124 : 0xeef8f9fa;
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
  if (popupWindow === null || popupRoot === null || cachedTimeText === null) return;
  const textColor = Number(cachedTimeText.getCurrentTextColor());
  for (const view of popupTextViews) view.setTextColor(textColor);
  const background = Java.use("android.graphics.drawable.GradientDrawable").$new();
  background.setColor(popupSurfaceColor(textColor));
  background.setCornerRadius(dp(cachedTimeText.getContext(), 8));
  popupRoot.setBackground(background);
  popupWindow.setBackgroundDrawable(background);
  for (const [token, view] of popupValueViews.entries()) {
    let value = "数据准备中";
    try { value = `${metricValue(token)} ${metricUnit(token)}`; } catch {}
    view.setText(Java.use("java.lang.String").$new(value));
  }
}

function showTopbarPopup(): void {
  if (metricsContainer === null || activeConfig === null) return;
  if (popupWindow !== null) { closeTopbarPopup("toggle"); return; }
  if (cachedTimeText === null || !isScreenInteractive()) return;
  const context = cachedTimeText.getContext();
  const LinearLayout = Java.use("android.widget.LinearLayout");
  const LayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const root = LinearLayout.$new(context);
  popupRoot = root;
  popupTextViews.length = 0;
  popupValueViews.clear();
  root.setOrientation(LinearLayout.VERTICAL.value);
  root.setPadding(dp(context, 18), dp(context, 14), dp(context, 18), dp(context, 14));
  const textColor = Number(cachedTimeText.getCurrentTextColor());
  const background = Java.use("android.graphics.drawable.GradientDrawable").$new();
  background.setColor(popupSurfaceColor(textColor));
  background.setCornerRadius(dp(context, 8));
  root.setBackground(background);
  const details = TOPBAR_METRIC_TOKENS.filter(
    (token) => !activeConfig.residentMetrics.includes(token));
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
        let value = "数据准备中";
        try { value = `${metricValue(token)} ${metricUnit(token)}`; } catch {}
        const valueView = popupText(context, value, 20, textColor);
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
    name: `com.lingfans.topbar.HuaqinPopupDismiss${Process.id}`,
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

function attachPopupClickListener(container: any): void {
  if (popupClickListener === null) popupClickListener = Java.registerClass({
    name: `com.lingfans.topbar.HuaqinPopupClick${Process.id}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick() { showTopbarPopup(); } },
  }).$new();
  if (popupTouchListener === null) popupTouchListener = Java.registerClass({
    name: `com.lingfans.topbar.HuaqinPopupTouch${Process.id}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(view: any, event: any): boolean {
        if (Number(event.getActionMasked()) !== 1) return true;
        showTopbarPopup();
        return true;
      },
    },
  }).$new();
  container.setClickable(true);
  container.bringToFront();
  container.setOnClickListener(popupClickListener);
  container.setOnTouchListener(popupTouchListener);
}

function findStatusBar(): any | null {
  const global = Java.use("android.view.WindowManagerGlobal").getInstance();
  const names = global.getViewRootNames();
  for (let index = 0; index < names.length; index += 1) {
    const root = global.getRootView(names[index]);
    if (className(root) === STATUS_BAR_CLASS) {
      return root;
    }
  }
  return null;
}

function visitViews(root: any, visitor: (view: any) => void): void {
  const ViewGroup = Java.use("android.view.ViewGroup");
  visitor(root);
  try {
    const group = Java.cast(root, ViewGroup);
    const count = Number(group.getChildCount());
    for (let index = 0; index < count; index += 1) {
      visitViews(group.getChildAt(index), visitor);
    }
  } catch {
    // 普通 View 没有子节点。
  }
}

function directElementToken(view: any): string | null {
  return ELEMENT_CLASSES.get(className(view)) || null;
}

function callVisibility(view: any, visibility: number): void {
  Java.cast(view, Java.use("android.view.View")).setVisibility(visibility);
}

function safeNumber(value: any, fallback = 0): number {
  try {
    const number = Number(value && value.value !== undefined ? value.value : value);
    return Number.isFinite(number) ? number : fallback;
  } catch {
    return fallback;
  }
}

function viewChildCount(view: any): number {
  try {
    return Number(Java.cast(view, Java.use("android.view.ViewGroup")).getChildCount());
  } catch {
    return 0;
  }
}

function viewContentMarker(view: any): boolean {
  try {
    const text = safeString(Java.cast(view, Java.use("android.widget.TextView")).getText());
    if (text.length > 0) return true;
  } catch {
    // 非 TextView。
  }
  try {
    return Java.cast(view, Java.use("android.widget.ImageView")).getDrawable() !== null;
  } catch {
    return false;
  }
}

function hasVisibleRenderedContent(view: any): boolean {
  try {
    if (Number(view.getVisibility()) !== 0 || safeNumber(view.getAlpha(), 1) <= 0.01) {
      return false;
    }
  } catch {
    return false;
  }
  if (viewContentMarker(view)) return true;
  try {
    const group = Java.cast(view, Java.use("android.view.ViewGroup"));
    for (let index = 0; index < Number(group.getChildCount()); index += 1) {
      if (hasVisibleRenderedContent(group.getChildAt(index))) return true;
    }
  } catch {
    // 叶子节点没有子元素。
  }
  return false;
}

function viewRect(view: any, statusLocation: any, fallbackWidth = 0,
                  fallbackHeight = 0): Rect | null {
  try {
    const location = Java.array("int", [0, 0]);
    view.getLocationOnScreen(location);
    const params = view.getLayoutParams();
    const width = Math.max(Number(view.getWidth()), fallbackWidth,
      params === null ? 0 : safeNumber(params.width));
    const height = Math.max(Number(view.getHeight()), fallbackHeight,
      params === null ? 0 : safeNumber(params.height));
    if (width <= 0 || height <= 0) return null;
    const left = Number(location[0]) - Number(statusLocation[0]);
    const top = Number(location[1]) - Number(statusLocation[1]);
    return { left, top, right: left + width, bottom: top + height };
  } catch {
    return null;
  }
}

function layoutMargins(view: any): { left: number; right: number } {
  try {
    const params = Java.cast(view.getLayoutParams(),
      Java.use("android.view.ViewGroup$MarginLayoutParams"));
    return { left: safeNumber(params.leftMargin), right: safeNumber(params.rightMargin) };
  } catch {
    return { left: 0, right: 0 };
  }
}

function captureElementGeometry(view: any, token: string, statusLocation: any): ElementGeometry | null {
  const params = view.getLayoutParams();
  const layoutWidth = params === null ? 0 : safeNumber(params.width);
  const layoutHeight = params === null ? 0 : safeNumber(params.height);
  const rect = viewRect(view, statusLocation, layoutWidth, layoutHeight);
  if (rect === null) return null;
  const parent = view.getParent();
  const parentRect = parent === null ? null : viewRect(parent, statusLocation);
  const margins = layoutMargins(view);
  const geometry: ElementGeometry = {
    token,
    className: className(view),
    key: viewKey(view),
    visibility: Number(view.getVisibility()),
    alpha: safeNumber(view.getAlpha(), 1),
    rect,
    parentRect,
    parentClass: parent === null ? "" : className(parent),
    layoutWidth,
    layoutHeight,
    leftMargin: margins.left,
    rightMargin: margins.right,
    hasContent: token === "unknown" ? viewContentMarker(view) : hasVisibleRenderedContent(view),
    childCount: viewChildCount(view),
  };
  return geometry;
}

function isRightAnchorToken(token: string): boolean {
  return token === "hide_time" || token === "hide_bluetooth"
    || token === "hide_wifi" || token === "hide_traffic";
}

function isUnknownSelfDrawingView(view: any, geometry: ElementGeometry): boolean {
  if (geometry.className === STATUS_BAR_CLASS) return false;
  return !geometry.className.startsWith("android.widget.")
    && !geometry.className.startsWith("android.view.");
}

function relativeGeometry(geometry: ElementGeometry, statusWidth: number,
                          anchorForced: boolean): {
  kind: string;
  token: string;
  rect: Rect;
  source: string;
} | null {
  if (geometry.rect.right <= 0 || geometry.rect.left >= statusWidth) return null;
  // 右锚点强化：时间/蓝牙/WiFi/4G 是右侧图标组的常驻槽位，即使处于
  // 淡入淡出（alpha 低）、内容未加载（EMPTY）或系统临时隐藏等瞬态，
  // 槽位矩形仍然有效；唤醒/熄屏动画期间若把锚点剔除，数据组会被定位
  // 到屏幕最右侧，随后图标恢复可见即与数据组重叠。
  if (anchorForced) {
    return { kind: TopbarNodeKind.ANCHOR, token: geometry.token,
      rect: geometry.rect, source: "slot" };
  }
  const visible = geometry.visibility === 0 && geometry.alpha > 0.01;
  if (!visible) {
    return { kind: TopbarNodeKind.HIDDEN_SLOT, token: geometry.token,
      rect: geometry.rect, source: "hidden" };
  }
  if (!geometry.hasContent) {
    return { kind: TopbarNodeKind.EMPTY, token: geometry.token,
      rect: geometry.rect, source: "empty" };
  }
  return {
    kind: isRightAnchorToken(geometry.token) ? TopbarNodeKind.ANCHOR : TopbarNodeKind.OCCUPIED,
    token: geometry.token,
    rect: geometry.rect,
    source: "content",
  };
}

function applyElementVisibility(statusBar: any): Set<string> {
  const found = new Set<string>();
  const layoutNodes: Array<{ kind: string; token: string; rect: Rect }> = [];
  const excludedDescendantKeys = new Set<string>();
  const statusLocation = Java.array("int", [0, 0]);
  statusBar.getLocationOnScreen(statusLocation);
  const statusWidth = displayWidth(
    Java.cast(statusBar, Java.use("android.view.View")).getContext());
  visitViews(statusBar, (view) => {
    try {
      const token = directElementToken(view);
      const key = viewKey(view);
      if (token !== null) {
        excludedDescendantKeys.add(key);
        found.add(token);
        const captured = captureElementGeometry(view, token, statusLocation);
        const cachedGeometry = originalElementGeometry.get(key);
        if (captured !== null || cachedGeometry !== undefined) {
          if (captured !== null && (!originalElementGeometry.has(key)
              || (!forcedHidden.has(key) && !selected.has(token)))) {
            originalElementGeometry.set(key, captured);
          }
          const geometry = originalElementGeometry.get(key) || captured!;
          const beforeVisibility = Number(view.getVisibility());
          const wasForcedHidden = forcedHidden.has(key);
          if (selected.has(token)) {
            if (!forcedHidden.has(key) || beforeVisibility !== 8) {
              requestedVisibility.set(key, beforeVisibility);
            }
            callVisibility(view, 8);
            forcedHidden.add(key);
          } else if (forcedHidden.has(key)) {
            callVisibility(view, requestedVisibility.get(key) ?? 0);
            forcedHidden.delete(key);
          }
          const anchorForced = isRightAnchorToken(token) && !selected.has(token);
          const classified = selected.has(token)
            ? { kind: TopbarNodeKind.HIDDEN_SLOT, token, rect: geometry.rect, source: "hidden" }
            : relativeGeometry({ ...geometry, visibility: wasForcedHidden
              ? (requestedVisibility.get(key) ?? 0) : beforeVisibility },
              statusWidth, anchorForced);
          if (classified !== null) layoutNodes.push(classified);
          log(`node token=${token} class=${geometry.className} visibility=${beforeVisibility}`
            + ` alpha=${geometry.alpha.toFixed(2)} bounds=${geometry.rect.left},${geometry.rect.top}`
            + `-${geometry.rect.right},${geometry.rect.bottom} parent=${geometry.parentClass}`
            + ` parentBounds=${geometry.parentRect === null ? "none" : `${geometry.parentRect.left},${geometry.parentRect.top}`
              + `-${geometry.parentRect.right},${geometry.parentRect.bottom}`}`
            + ` lp=${geometry.layoutWidth}x${geometry.layoutHeight}`
            + ` margin=${geometry.leftMargin},${geometry.rightMargin}`
            + ` content=${geometry.hasContent ? "yes" : "no"} kind=${classified?.kind || "none"}`);
        }
        return;
      }
      let parentKey = "";
      try {
        const parent = view.getParent();
        parentKey = parent === null ? "" : viewKey(parent);
      } catch {
        parentKey = "";
      }
      if (excludedDescendantKeys.has(parentKey)
          || safeString(view.getTag()) === CONTAINER_TAG) {
        excludedDescendantKeys.add(key);
        return;
      }
      const childCount = viewChildCount(view);
      if (childCount > 0 && !isUnknownSelfDrawingView(view, {
        token: "unknown", className: className(view), key, visibility: Number(view.getVisibility()),
        alpha: safeNumber(view.getAlpha(), 1), rect: { left: 0, top: 0, right: 1, bottom: 1 },
        parentRect: null, parentClass: "", layoutWidth: 0, layoutHeight: 0,
        leftMargin: 0, rightMargin: 0, hasContent: false, childCount,
      })) return;
      const captured = captureElementGeometry(view, "unknown", statusLocation);
      if (captured === null || (captured.visibility !== 0 && !captured.hasContent)) return;
      if (captured.className.startsWith("android.widget.")
          || captured.className.startsWith("android.view.")) return;
      if (!captured.hasContent && !isUnknownSelfDrawingView(view, captured)) return;
      const rect = captured.rect;
      if (rect.left < statusWidth * 0.55) {
        layoutNodes.push({ kind: TopbarNodeKind.OCCUPIED, token: "unknown", rect });
      } else {
        layoutNodes.push({ kind: TopbarNodeKind.ANCHOR, token: "unknown", rect });
      }
      log(`node token=unknown class=${captured.className} visibility=${captured.visibility}`
        + ` alpha=${captured.alpha.toFixed(2)} bounds=${rect.left},${rect.top}-${rect.right},${rect.bottom}`
        + ` parent=${captured.parentClass} content=${captured.hasContent ? "yes" : "self_draw"}`);
    } catch (error) {
      log(`node_scan_skipped key=${viewKey(view)} error=${safeString(error)}`);
    }
  });
  currentLayoutNodes = layoutNodes;
  return found;
}
function findTaggedChild(parent: any): any | null {
  const ViewGroup = Java.use("android.view.ViewGroup");
  const group = Java.cast(parent, ViewGroup);
  for (let index = 0; index < Number(group.getChildCount()); index += 1) {
    const child = group.getChildAt(index);
    if (safeString(child.getTag()) === CONTAINER_TAG) {
      return child;
    }
  }
  return null;
}

function removeMetrics(parent: any): void {
  const existing = findTaggedChild(parent);
  if (existing !== null) {
    Java.cast(parent, Java.use("android.view.ViewGroup")).removeView(existing);
  }
}

function findTimeText(statusBar: any): any {
  let result: any = null;
  visitViews(statusBar, (view) => {
    if (result === null && className(view) === "android.widget.TextView") {
      try {
        const id = Number(view.getId());
        const name = id > 0 ? safeString(view.getResources().getResourceEntryName(id)) : "";
        if (name === "time_text") result = view;
      } catch {
        // 忽略无资源名节点。
      }
    }
  });
  if (result === null) throw new Error("time_text_missing");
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

function setTimeTextIfChanged(textView: any, text: any, plainText: string): void {
  if (safeString(textView.getText()) === plainText) return;
  timeTextWriteDepth += 1;
  try {
    setText(textView, text);
  } finally {
    timeTextWriteDepth = Math.max(0, timeTextWriteDepth - 1);
  }
}

function findTimeContainer(statusBar: any): any {
  let result: any = null;
  visitViews(statusBar, (view) => {
    if (result === null && className(view) === "com.sgmw.statusbar.time.TimeView") {
      result = view;
    }
  });
  if (result === null) throw new Error("time_container_missing");
  return Java.cast(result, Java.use("android.view.View"));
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

function removeTimeTextGuard(reason: string): void {
  if (guardedTimeText === null && timeTextWatcher === null) return;
  const previousKey = guardedTimeTextKey;
  if (guardedTimeText !== null && timeTextWatcher !== null) {
    try {
      guardedTimeText.removeTextChangedListener(timeTextWatcher);
    } catch (error) {
      log(`time_guard_remove_failed view=${previousKey}`
        + ` reason=${reason} error=${safeString(error)}`);
    }
  }
  if (timeTextWatcher !== null) {
    try {
      timeTextWatcher.$dispose();
    } catch {
      // Frida will release the retained wrapper with the script if disposal is unavailable.
    }
  }
  guardedTimeText = null;
  guardedTimeTextKey = "";
  timeTextWatcher = null;
  log(`time_guard_removed view=${previousKey || "none"} reason=${reason}`);
}

function restoreTimeTextAfterExternalWrite(bindingKey: string): void {
  if (!isRuntimeOwner()) return;
  const target = guardedTimeText;
  if (target === null) return;
  try {
    const activeViewKey = sameJavaView(target, cachedTimeText)
      ? viewKey(cachedTimeText) : "";
    const desiredText = dynamicTimeText(target);
    const currentText = safeString(target.getText());
    if (!shouldRestoreTimeText({
      dateWeekdaySelected: selected.has(TOPBAR_DATE_WEEKDAY_TOKEN),
      writeDepth: timeTextWriteDepth,
      boundViewKey: bindingKey,
      activeViewKey: activeViewKey === guardedTimeTextKey ? activeViewKey : "",
      currentText,
      desiredText,
    })) return;
    setTimeTextIfChanged(
      target, Java.use("java.lang.String").$new(desiredText), desiredText);
    lastRenderedTimeText = desiredText;
    if (lastAppliedTimeState !== null && lastAppliedTimeState.dateWeekdaySelected) {
      lastAppliedTimeState = { ...lastAppliedTimeState, text: desiredText };
    }
    log(`time_guard_restored source=external_write view=${bindingKey}`
      + ` replaced=${currentText}`);
  } catch (error) {
    log(`time_guard_restore_failed view=${bindingKey} error=${safeString(error)}`);
  }
}

function ensureTimeTextWatcherClass(): any {
  if (timeTextWatcherClass !== null) return timeTextWatcherClass;
  timeTextWatcherClass = Java.registerClass({
    name: `com.lingfans.systemui.HuaqinTopbarTimeTextWatcherV11_`
      + `${Process.id}_${Date.now()}`,
    implements: [Java.use("android.text.TextWatcher")],
    fields: {
      bindingKey: "java.lang.String",
    },
    methods: {
      beforeTextChanged: [{
        returnType: "void",
        argumentTypes: ["java.lang.CharSequence", "int", "int", "int"],
        implementation(_text: any, _start: number, _count: number, _after: number): void {
          // No-op.
        },
      }],
      onTextChanged: [{
        returnType: "void",
        argumentTypes: ["java.lang.CharSequence", "int", "int", "int"],
        implementation(_text: any, _start: number, _before: number, _count: number): void {
          // No-op.
        },
      }],
      afterTextChanged: [{
        returnType: "void",
        argumentTypes: ["android.text.Editable"],
        implementation(_editable: any): void {
          restoreTimeTextAfterExternalWrite(safeString(this.bindingKey.value));
        },
      }],
    },
  });
  return timeTextWatcherClass;
}

function syncTimeTextGuard(timeText: any): void {
  if (!selected.has(TOPBAR_DATE_WEEKDAY_TOKEN)) {
    removeTimeTextGuard("date_weekday_disabled");
    return;
  }
  const targetKey = viewKey(timeText);
  if (guardedTimeText !== null && timeTextWatcher !== null
      && guardedTimeTextKey === targetKey
      && sameJavaView(guardedTimeText, timeText)) return;
  const previousKey = guardedTimeTextKey;
  if (guardedTimeText !== null || timeTextWatcher !== null) {
    removeTimeTextGuard("view_rebound");
  }
  const Watcher = ensureTimeTextWatcherClass();
  const watcher = Watcher.$new();
  watcher.bindingKey.value = Java.use("java.lang.String").$new(targetKey);
  guardedTimeText = timeText;
  guardedTimeTextKey = targetKey;
  timeTextWatcher = Java.retain(watcher);
  try {
    timeText.addTextChangedListener(timeTextWatcher);
  } catch (error) {
    removeTimeTextGuard("install_failed");
    throw error;
  }
  log(`${previousKey ? "time_guard_rebound" : "time_guard_installed"}`
    + ` view=${targetKey}${previousKey ? ` previous=${previousKey}` : ""}`);
}

function applyTimeArea(statusBar: any): boolean {
  const timeText = findTimeText(statusBar);
  cachedTimeText = timeText;
  const timeContainer = findTimeContainer(statusBar);
  const textKey = viewKey(timeText);
  const containerKey = viewKey(timeContainer);
  syncTimeTextGuard(timeText);
  const textParams = timeText.getLayoutParams();
  const containerParams = timeContainer.getLayoutParams();
  if (!originalTimeLayout.has(textKey) && textParams !== null) {
    originalTimeLayout.set(textKey, {
      width: Number(textParams.width.value),
      maxLines: Number(timeText.getMaxLines()),
      gravity: Number(timeText.getGravity()),
    });
  }
  if (!originalTimeContainerWidths.has(containerKey) && containerParams !== null) {
    originalTimeContainerWidths.set(containerKey, Number(containerParams.width.value));
  }
  const texts = clockTexts();
  const context = timeText.getContext();
  const compact = displayWidth(context) <= dp(context, 1280);
  if (selected.has(TOPBAR_DATE_WEEKDAY_TOKEN)) {
    const Gravity = Java.use("android.view.Gravity");
    const gravity = Gravity.RIGHT.value | Gravity.CENTER_VERTICAL.value;
    const text = compact ? `${texts.date}\n${texts.clock}` : `${texts.date} ${texts.clock}`;
    const target: TimeAreaState = {
      dateWeekdaySelected: true,
      compact,
      text,
      textWidth: -2,
      containerWidth: -2,
      maxLines: compact ? 2 : 1,
      singleLine: !compact,
      gravity,
    };
    if (timeAreaStateMatches(target, lastAppliedTimeState)) return false;
    if (textParams !== null) {
      textParams.width.value = -2;
      timeText.setLayoutParams(textParams);
    }
    if (containerParams !== null) {
      containerParams.width.value = -2;
      timeContainer.setLayoutParams(containerParams);
    }
    timeText.setSingleLine(!compact);
    timeText.setMaxLines(compact ? 2 : 1);
    timeText.setGravity(gravity);
    setTimeTextIfChanged(timeText, Java.use("java.lang.String").$new(text), text);
    lastRenderedTimeText = text;
    lastAppliedTimeState = target;
    return true;
  }
  const originalText = originalTimeLayout.get(textKey);
  let text = safeString(timeText.getText());
  if (text.includes(" 月 ")) {
    const hour = texts.clock.split(":", 1)[0];
    text = `${hour.length < 2 ? "0" : ""}${texts.clock}`;
  }
  const target: TimeAreaState = {
    dateWeekdaySelected: false,
    compact,
    text,
    textWidth: originalText === undefined
      ? (textParams === null ? -1 : Number(textParams.width.value))
      : originalText.width,
    containerWidth: originalTimeContainerWidths.get(containerKey)
      ?? (containerParams === null ? -1 : Number(containerParams.width.value)),
    maxLines: originalText === undefined
      ? Number(timeText.getMaxLines()) : originalText.maxLines,
    singleLine: originalText === undefined
      ? Number(timeText.getSingleLine()) !== 0 : originalText.maxLines === 1,
    gravity: originalText === undefined
      ? Number(timeText.getGravity()) : originalText.gravity,
  };
  if (timeAreaStateMatches(target, lastAppliedTimeState)) return false;
  if (originalText !== undefined) {
    if (textParams !== null) {
      textParams.width.value = originalText.width;
      timeText.setLayoutParams(textParams);
    }
    timeText.setSingleLine(originalText.maxLines === 1);
    timeText.setMaxLines(originalText.maxLines);
    timeText.setGravity(originalText.gravity);
  }
  const originalContainerWidth = originalTimeContainerWidths.get(containerKey);
  if (originalContainerWidth !== undefined && containerParams !== null) {
    containerParams.width.value = originalContainerWidth;
    timeContainer.setLayoutParams(containerParams);
  }
  if (text !== safeString(timeText.getText())) {
    setTimeTextIfChanged(timeText, Java.use("java.lang.String").$new(text), text);
  }
  lastRenderedTimeText = "";
  lastAppliedTimeState = target;
  return true;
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

function metricGap(context: any, compact: boolean): number {
  return dp(context, compact ? 10 : 18);
}

function useCompactMetricSpacing(context: any, tokenCount: number): boolean {
  return displayWidth(context) <= dp(context, 1280) || tokenCount >= 7;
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

function readCarProperty(propertyId: number): number {
  if (cachedCarPropertyService === null) {
    const ServiceManager = Java.use("android.os.ServiceManager");
    const ICarStub = Java.use("android.car.ICar$Stub");
    const ICarPropertyStub = Java.use("android.car.hardware.property.ICarProperty$Stub");
    const car = ICarStub.asInterface(ServiceManager.getService("car_service"));
    cachedCarPropertyService = ICarPropertyStub.asInterface(car.getCarService("info"));
  }
  if (cachedNumberClass === null) cachedNumberClass = Java.use("java.lang.Number");
  for (const area of [0, 1]) {
    try {
      const result = cachedCarPropertyService.getProperty(propertyId, area);
      if (result !== null && result.getValue() !== null) {
        const rawValue = result.getValue();
        let value = Number.NaN;
        try {
          value = Number(Java.cast(rawValue, cachedNumberClass).doubleValue());
        } catch {
          const className = safeString(rawValue.getClass().getName());
          if ((className === "[B" || className === "[I"
              || className === "[S" || className === "[J")
              && Number(rawValue.length) > 0) {
            value = Number(rawValue[0]);
            if (className === "[B") value &= 0xff;
          } else if (className === "java.lang.Boolean") {
            value = Java.cast(rawValue, Java.use("java.lang.Boolean")).booleanValue() ? 1 : 0;
          } else {
            value = Number(safeString(rawValue));
          }
        }
        if (Number.isFinite(value)) return value;
      }
    } catch {
      // 继续读取下一 area。
    }
  }
  cachedCarPropertyService = null;
  throw new Error(`property_unavailable_0x${propertyId.toString(16)}`);
}

function optionalCarProperty(propertyId: number): number | null {
  try {
    return readCarProperty(propertyId);
  } catch {
    return null;
  }
}

function chargingSignal(): boolean | null {
  const remainTime = optionalCarProperty(PM_CHARGE_REMAIN_TIME);
  const chargeState = optionalCarProperty(CHARGE_STATE);
  if (remainTime === null && chargeState === null) return null;
  return isHuaqinVehicleCharging(
    remainTime === null ? Number.NaN : remainTime,
    chargeState === null ? Number.NaN : chargeState,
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
    if (cachedDialogManager === null) {
      cachedDialogManager = Java.use(DIALOG_MANAGER_CLASS).getInstance();
    }
    const voltage = Number(cachedDialogManager.getCurrentBatteryVoltage());
    if (!Number.isFinite(voltage)) throw new Error("voltage_unavailable");
    return voltage.toFixed(1);
  }
  if (token === "metric_energy" || token === TRIP_METRIC_TOKEN
      || token === TOPBAR_TRIP_ENERGY_TOKEN
      || token === TOPBAR_TRIP_AVERAGE_ENERGY_TOKEN
      || token === TOPBAR_DYNAMIC_RANGE_TOKEN) {
    const availableEnergy = readCarProperty(AVAILABLE_ENERGY);
    if (token === "metric_energy") return availableEnergy.toFixed(1);
    if (tripState === null) throw new Error("trip_state_missing");
    const odometer = readCarProperty(VEHICLE_ODOMETER);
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
  const voltage = readCarProperty(TOTAL_VOLTAGE);
  const current = readCarProperty(TOTAL_CURRENT);
  if (Number.isFinite(voltage) && Number.isFinite(current)) {
    return ((voltage * current) / 1000).toFixed(1);
  }
  return readCarProperty(ACTUAL_POWER).toFixed(1);
}

function enabledMetricTokens(): string[] {
  return TOPBAR_METRIC_TOKENS.filter((token) => selected.has(token));
}

function clearMetricViewCache(): void {
  if (popupWindow !== null) closeTopbarPopup("rebuild");
  metricsLayoutGeneration += 1;
  metricTextViews.clear();
  metricDividerViews.length = 0;
  lastRenderedMetricValues.clear();
  metricsContainer = null;
  renderedMetricSelection = "";
  metricsLayoutWidth = 0;
  metricsLayoutHeight = 0;
  metricsHiddenForSpace = false;
}

function createMetrics(statusBar: any): number {
  let stage = "remove";
  try {
    removeMetrics(statusBar);
    clearMetricViewCache();
    stage = "selection";
    const enabledMetrics = enabledMetricTokens();
    if (enabledMetrics.length === 0) {
      return 0;
    }
    stage = "source";
    const source = findTimeText(statusBar);
    const context = source.getContext();
    const LinearLayout = Java.use("android.widget.LinearLayout");
    const FrameParams = Java.use("android.widget.FrameLayout$LayoutParams");
    const Gravity = Java.use("android.view.Gravity");
    const compact = useCompactMetricSpacing(context, enabledMetrics.length);
    compactMetricsLayout = compact;
    stage = "container";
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
      stage = `view_${token}`;
      const child = metricText(context, source, "--.-", metricUnit(token), compact,
        index > 0 && !divided);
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
    stage = "layout";
    metricsPreferredLeft = dp(context, compact ? 416 : 470);
    params.leftMargin.value = metricsPreferredLeft;
    params.topMargin.value = 0;
    container.setLayoutParams(params);
    metricsContainer = container;
    attachPopupClickListener(container);
    metricsLayoutWidth = Number(params.width.value);
    metricsLayoutHeight = dp(context, 80);
    renderedMetricSelection = enabledMetrics.join(",");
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
  const context = Java.cast(statusBar, Java.use("android.view.View")).getContext();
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

function positionMetrics(reason: string): boolean {
  if (!isRuntimeOwner()) return false;
  if (cachedStatusBar === null || metricsContainer === null
      || metricsContainer.getParent() === null) return false;
  if (!isScreenInteractive()) {
    // 屏幕熄灭（睡眠）期间华勤 SystemUI 会把顶栏切到“收缩态”（时间变窄、
    // 右侧图标组右移）。此时采集到的锚点位置不是唤醒后的稳态位置，若据
    // 此重定位，唤醒后图标组恢复原位就会与数据组重叠。睡眠期间保持当前
    // 布局，等待唤醒稳定后再定位。
    if (Date.now() - lastScreenOffSkipLoggedAt >= 60_000) {
      lastScreenOffSkipLoggedAt = Date.now();
      log(`layout_skip reason=${reason} screen_off`);
    }
    return false;
  }
  if (Date.now() - lastScreenOnAt < WAKE_SETTLE_MS) {
    // 唤醒稳定期：图标组仍在恢复动画/布局，先不采样，由延迟重定位兜底。
    if (Date.now() - lastScreenOffSkipLoggedAt >= 60_000) {
      lastScreenOffSkipLoggedAt = Date.now();
      log(`layout_skip reason=${reason} wake_settling`);
    }
    return false;
  }
  applyElementVisibility(cachedStatusBar);
  const context = metricsContainer.getContext();
  const width = Math.max(Number(metricsContainer.getWidth()), metricsLayoutWidth);
  const height = Math.max(Number(metricsContainer.getHeight()), metricsLayoutHeight,
    dp(context, 80));
  if (width <= 0) return false;
  metricsLayoutWidth = width;
  metricsLayoutHeight = height;
  const anchorGap = dp(context, 24);
  const anchorNodes = currentLayoutNodes
    .filter((node) => node.kind === TopbarNodeKind.ANCHOR);
  const knownAnchorNodes = anchorNodes
    .filter((node) => isRightAnchorToken(node.token));
  const baselineReady = anchorBaseline.size > 0;
  const allAnchorsTransient = baselineReady && knownAnchorNodes.length > 0
    && knownAnchorNodes.every((node) => {
      const baseline = anchorBaseline.get(node.token);
      return baseline !== undefined
        && Math.abs(node.rect.left - baseline) > ANCHOR_SHIFT_TOLERANCE_PX;
    });
  let visibleAnchorLefts: number[];
  let anchorMode = "live";
  if (allAnchorsTransient) {
    // 全部右锚点整体偏离正常态基线（睡眠收缩态：时间变窄、图标组右移，
    // 或唤醒恢复中的瞬态）：用基线位置计算右边界，数据组不跟随瞬态跳位，
    // 收缩态结束后图标组回到基线位置，数据组仍与之保持间隙。
    visibleAnchorLefts = knownAnchorNodes
      .map((node) => anchorBaseline.get(node.token))
      .filter((left): left is number => left !== undefined);
    anchorMode = "baseline";
  } else {
    visibleAnchorLefts = anchorNodes.map((node) => node.rect.left);
    for (const node of knownAnchorNodes) {
      anchorBaseline.set(node.token, node.rect.left);
    }
  }
  if (visibleAnchorLefts.length === 0) {
    // 没有任何锚点（理论上仅当用户同时隐藏时间/蓝牙/WiFi/4G 时出现，
    // 或右侧图标组整体处于瞬态）。此时禁止把数据组定位到屏幕最右侧：
    // 一旦图标恢复可见就会与数据组重叠。保持当前位置，等待下次重定位。
    const FrameParams = Java.use("android.widget.FrameLayout$LayoutParams");
    const currentParams = Java.cast(metricsContainer.getLayoutParams(), FrameParams);
    const currentLeft = Number(currentParams.leftMargin.value);
    layoutMethod = TopbarLayoutMethod.NORMAL;
    setProperty(METHODS_PROP, buildTopbarMethodMarkers({
      lifecycleHookInstalled: true,
      layoutMethod,
    }));
    setProperty(LAYOUT_PROP, `${anchorMode === "baseline" ? "t" : "n"}`
      + `,${currentLeft},${width},-1,0,0`);
    log(`layout_keep reason=${reason} anchors=0 keepLeft=${currentLeft} width=${width}`);
    return true;
  }
  const preferredRight = Math.min(...visibleAnchorLefts) - anchorGap;
  const result = chooseTopbarMetricSlot({
    displayWidth: displayWidth(context),
    preferredLeft: Math.max(metricsPreferredLeft, preferredRight - width),
    metricsWidth: width,
    metricsTop: 0,
    metricsHeight: height,
    nodes: currentLayoutNodes,
    safeGap: dp(context, 8),
    anchorGap,
  });
  const nodeSummary = currentLayoutNodes
    .map((node) => `${node.token.replace("hide_", "").replace("unknown", "u")}`
      + `:${node.kind.slice(0, 1)}:${node.rect.left}-${node.rect.right}`)
    .join("|");
  setProperty(LAYOUT_NODES_PROP, nodeSummary.slice(0, 91));
  layoutMethod = result.status === TopbarLayoutStatus.AVOIDED && result.occupiedRects.length > 0
    ? TopbarLayoutMethod.AVOIDED
    : result.status === TopbarLayoutStatus.NO_SPACE
      ? TopbarLayoutMethod.NO_SPACE : TopbarLayoutMethod.NORMAL;
  setProperty(METHODS_PROP, buildTopbarMethodMarkers({
    lifecycleHookInstalled: true,
    layoutMethod,
  }));
  if (result.status === TopbarLayoutStatus.NO_SPACE) {
    if (!metricsHiddenForSpace) {
      callVisibility(metricsContainer, 8);
      metricsHiddenForSpace = true;
    }
    setProperty(LAYOUT_PROP, `h,${width},${result.rightBoundary ?? -1},${result.anchorCount},${result.occupiedRects.length}`);
    log(`layout_h reason=${reason} anchors=${result.anchorCount}`
      + ` boundary=${result.rightBoundary ?? "none"} width=${width}`
      + ` occupied=${result.occupiedRects.length}`);
    return true;
  }
  if (metricsHiddenForSpace) {
    callVisibility(metricsContainer, 0);
    metricsHiddenForSpace = false;
  }
  const params = Java.cast(metricsContainer.getLayoutParams(),
    Java.use("android.widget.FrameLayout$LayoutParams"));
  const nextLeft = Math.max(0, result.left ?? metricsPreferredLeft);
  setProperty(LAYOUT_PROP, `${anchorMode === "baseline" ? "t"
    : (layoutMethod === TopbarLayoutMethod.NORMAL ? "n" : "a")}`
    + `,${nextLeft},${width},${result.rightBoundary ?? -1},${result.anchorCount},${result.occupiedRects.length}`);
  if (Number(params.leftMargin.value) !== nextLeft) {
    params.leftMargin.value = nextLeft;
    metricsContainer.setLayoutParams(params);
  }
  const rectSummary = currentLayoutNodes
    .map((node) => `${node.token}:${node.kind}:${node.rect.left}-${node.rect.right}`)
    .join(";");
  log(`${layoutMethod} reason=${reason} anchors=${result.anchorCount}`
    + ` boundary=${result.rightBoundary ?? "none"} width=${width} left=${nextLeft}`
    + ` gap=${result.rightBoundary === null ? "none" : Math.max(0,
      result.rightBoundary - (nextLeft + width))}`
    + ` occupied=${result.occupiedRects.length} nodes=${rectSummary || "none"}`);
  return true;
}

function scheduleMetricsLayoutSettlement(): void {
  const generation = metricsLayoutGeneration;
  for (const delay of [100, 400, 1000]) {
    setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(() => {
      try {
        if (generation === metricsLayoutGeneration) positionMetrics(`settle_${delay}`);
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
    if (!cachedStatusBar.isAttachedToWindow() || cachedTimeText.getParent() === null) return false;
    if (selected.has(TOPBAR_DATE_WEEKDAY_TOKEN)
        && (timeTextWatcher === null
          || guardedTimeTextKey !== viewKey(cachedTimeText)
          || !sameJavaView(guardedTimeText, cachedTimeText))) return false;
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

function updateDynamicTexts(snapshot: DynamicTextSnapshot): void {
  if (cachedTimeText !== null && snapshot.timeText) {
    setTimeTextIfChanged(cachedTimeText,
      Java.use("java.lang.String").$new(snapshot.timeText), snapshot.timeText);
    lastRenderedTimeText = snapshot.timeText;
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

function dynamicTextsChanged(snapshot: DynamicTextSnapshot): boolean {
  if (snapshot.timeText && snapshot.timeText !== lastRenderedTimeText) return true;
  for (const [token, value] of snapshot.metricValues.entries()) {
    if (lastRenderedMetricValues.get(token) !== value) return true;
  }
  return false;
}

function apply(reason: string): void {
  if (!isRuntimeOwner()) return;
  let stage = "config";
  try {
    refreshSelection();
    if (reason === "display") {
      // 分辨率变化后图标组位置整体改变，旧基线不再适用。
      anchorBaseline.clear();
    }
    stage = "statusbar";
    const statusBar = findStatusBar();
    if (statusBar === null) {
      removeTimeTextGuard("statusbar_missing");
      cachedStatusBar = null;
      cachedTimeText = null;
      markState("waiting", "statusbar_missing");
      return;
    }
    cachedStatusBar = statusBar;
    registerRuntimeConfigReceiver(
      Java.cast(statusBar, Java.use("android.view.View")).getContext());
    stage = "elements";
    const found = applyElementVisibility(statusBar);
    markDiscoveredElements(found);
    stage = "time_area";
    const timeAreaChanged = applyTimeArea(statusBar);
    stage = "metrics";
    const metricsRebuilt = ensureMetrics(statusBar);
    if (metricsRebuilt) scheduleMetricsLayoutSettlement();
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
  if (!isRuntimeOwner()) return;
  Java.scheduleOnMainThread(() => {
    if (!isRuntimeOwner()) return;
    try {
      apply(reason);
    } catch (error) {
      markState("unavailable", `apply_${reason}:${safeString(error)}`);
      log(`apply_failed reason=${reason} error=${safeString(error)}`);
    }
  });
}

function recoverTopbar(): void {
  if (cachedStatusBar === null || !cachedStatusBar.isAttachedToWindow()
      || cachedTimeText === null || cachedTimeText.getParent() === null
      || renderedMetricSelection !== enabledMetricTokens().join(",")) {
    if (popupWindow !== null) closeTopbarPopup("detached");
    removeTimeTextGuard("cached_view_invalid");
    apply("recover");
    return;
  }
  syncTimeTextGuard(cachedTimeText);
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

function scheduleWakeSettledPositioning(): void {
  for (const delay of WAKE_SETTLED_POSITION_DELAYS_MS) {
    setTimeout(() => Java.perform(() => Java.scheduleOnMainThread(() => {
      try {
        if (!isRuntimeOwner()) return;
        if (!isScreenInteractive()) return;
        positionMetrics(`wake_settled_${delay}`);
      } catch (error) {
        log(`wake_settled_position_failed delay=${delay} error=${safeString(error)}`);
      }
    })), delay);
  }
}

function pollDynamicTexts(): void {
  if (!isRuntimeOwner()) {
    stopAfterOwnershipLoss("poll");
    return;
  }
  try {
    const interactive = isScreenInteractive();
    if (!interactive && popupWindow !== null) closeTopbarPopup("screen_off");
    if (interactive && !lastScreenInteractive) {
      // 屏幕从熄灭转为点亮：记录唤醒时刻，等图标组恢复稳定后重新定位，
      // 同时走一次 apply 恢复时间区布局（睡眠期间 SystemUI 可能收缩时间区）。
      lastScreenOnAt = Date.now();
      log(`screen_wake_detected scheduling_settled_layout`);
      requestApply("wake");
      scheduleWakeSettledPositioning();
    }
    lastScreenInteractive = interactive;
    if (tripState !== null) {
      try {
        const odometer = readCarProperty(VEHICLE_ODOMETER);
        const availableEnergy = readCarProperty(AVAILABLE_ENERGY);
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
    if (textRefreshPending) return;
    const snapshot = readDynamicTextSnapshot();
    const healthCheckDue = Date.now() - lastCacheHealthCheckAt >= CACHE_HEALTH_INTERVAL_MS;
    if (!dynamicTextsChanged(snapshot) && !healthCheckDue) {
      markState(snapshot.error ? "unavailable" : "installed", snapshot.error);
      return;
    }
    textRefreshPending = true;
    Java.scheduleOnMainThread(() => {
      if (!isRuntimeOwner()) {
        textRefreshPending = false;
        return;
      }
      try {
        if (!cachedViewsReady()) recoverTopbar();
        if (cachedViewsReady()) updateDynamicTexts(snapshot);
        if (healthCheckDue && cachedViewsReady()) {
          // 仅在定位真正执行后刷新健康检查时钟；屏幕熄灭/唤醒稳定期被
          // 跳过时不刷新，保证唤醒后第一个可执行的 healthCheck 立即重试。
          if (positionMetrics("health")) {
            lastCacheHealthCheckAt = Date.now();
          }
        }
        markState(snapshot.error ? "unavailable" : "installed", snapshot.error);
      } catch (error) {
        markState("unavailable", `text_refresh:${safeString(error)}`);
        log(`text_refresh_failed error=${safeString(error)}`);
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
  const StatusBarView = Java.use(STATUS_BAR_CLASS);
  for (const methodName of ["inflaterView", "initView"]) {
    const method = StatusBarView[methodName].overload();
    method.implementation = function (): void {
      method.call(this);
      requestApply(methodName);
    };
  }
  const dayNight = StatusBarView.onDayNightModeChange.overload("boolean");
  dayNight.implementation = function (night: boolean): void {
    dayNight.call(this, night);
    requestApply("daynight");
  };
}

function main(): void {
  log(`loaded version=${HOOK_VERSION} pid=${Process.id} arch=${Process.arch}`);
  if (!Java.available) {
    log("java_bridge_loaded_but_vm_unavailable");
    return;
  }
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    try {
      Java.use(STATUS_BAR_CLASS);
      Java.use(DIALOG_MANAGER_CLASS);
      refreshSelection();
      tripState = loadTripState();
      tripStateInit(tripState);
      registerTripWakeupReceiver(tripState, [BOOT_HU_ACTION]);
      setProperty(ELEMENTS_PROP, "");
      setProperty(REBUILDS_PROP, "0");
      setProperty(APPLY_COUNT_PROP, "0");
      setProperty(METHODS_PROP, buildTopbarMethodMarkers({
        lifecycleHookInstalled: true,
        layoutMethod: TopbarLayoutMethod.NORMAL,
      }));
      installLifecycleHooks();
      claimRuntimeOwnership();
      markState("waiting", "initial_apply_pending");
      requestApply("initial");
      setProperty(LAYOUT_PROP, "");
      setProperty(LAYOUT_NODES_PROP, "");
      pollTimerId = setInterval(() => Java.perform(pollDynamicTexts), 1000);
      log(`hooks_installed version=${HOOK_VERSION} profile=HUAQIN`
        + ` trip=${tripStateSummary(tripState)}`);
    } catch (error) {
      markState("unavailable", safeString(error));
      log(`install_failed error=${safeString(error)}`);
    }
  });
}

setImmediate(main);

import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SYSTEMUI_NAVBAR_WHITE_F410S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "F410S";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_SYSTEMUI_NAVBAR_WHITE_F410S_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.systemui_navbar_white_state";
const PROP_PID = "debug.lf.systemui_navbar_white_pid";
const PROP_VERSION = "debug.lf.systemui_navbar_white_version";
const PROP_MODE = "debug.lf.systemui_navbar_white_mode";
const PROP_PROFILE = "debug.lf.systemui_navbar_white_profile";
const PROP_LAST_MODE = "debug.lf.systemui_navbar_white_last_mode";
const PROP_LAST_REASON = "debug.lf.systemui_navbar_white_last_reason";
const PROP_LAST_AT = "debug.lf.systemui_navbar_white_last_at";
const PROP_STATE_INSTALLED = "installed";
const HOOK_MODE = "bottom_navbar_white_f410s";
const ACTION_DAY_NIGHT_CHANGED = "com.zzh.launcher50s.action.SYSTEMUI_NAVBAR_DAY_NIGHT_CHANGED";
const ACTION_CONFIGURATION_CHANGED = "android.intent.action.CONFIGURATION_CHANGED";
const EXTRA_DAY_NIGHT_REASON = "reason";
const EXTRA_DAY_NIGHT_NIGHT = "night";
const WHITE = -1;
const BLACK = -16777216;
const TRANSPARENT = 0;
const DIM_BLACK = 0x33000000;
const UI_MODE_NIGHT_MASK = 0x30;
const UI_MODE_NIGHT_YES = 0x20;
const CONFIGURATION_APPLY_DELAY_MS = 250;
const INITIAL_APPLY_RETRY_DELAYS_MS = [250, 750, 1500, 3000];

let applying = false;
let receiverRegistered = false;
let configurationApplyGeneration = 0;
let configurationApplyTimer: ReturnType<typeof setTimeout> | null = null;
let initialApplyGeneration = 0;
let initialApplyTimers: ReturnType<typeof setTimeout>[] = [];

type ApplyStats = {
  roots: number;
  backgrounds: number;
  images: number;
  texts: number;
  dividers: number;
  skipped: number;
  failed: number;
};

type NightModeSignal = {
  known: boolean;
  night: boolean;
  source: string;
  value: string;
};

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safeString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  try {
    return String(value);
  } catch (error) {
    return `string_error:${error}`;
  }
}

function lower(value: string): string {
  return value.toLowerCase();
}

function readClassName(view: any): string {
  try {
    return safeString(view.getClass().getName());
  } catch {
    return "";
  }
}

function readResourceName(view: any): string {
  try {
    const id = Number(view.getId());
    if (id <= 0) {
      return "";
    }
    return safeString(view.getResources().getResourceName(id));
  } catch {
    return "";
  }
}

function readDescription(view: any): string {
  try {
    return safeString(view.getContentDescription());
  } catch {
    return "";
  }
}

function readTag(view: any): string {
  try {
    return safeString(view.getTag());
  } catch {
    return "";
  }
}

function readWidth(view: any): number {
  try {
    return Number(view.getWidth());
  } catch {
    return 0;
  }
}

function readHeight(view: any): number {
  try {
    return Number(view.getHeight());
  } catch {
    return 0;
  }
}

function readParent(view: any): any {
  try {
    return view.getParent();
  } catch {
    return null;
  }
}

function describes(view: any): string {
  return `${readClassName(view)} ${readResourceName(view)} ${readDescription(view)} ${readTag(view)}`;
}

function unknownNightModeSignal(): NightModeSignal {
  return {
    known: false,
    night: false,
    source: "unknown",
    value: "",
  };
}

function knownNightModeSignal(source: string, value: string, night: boolean): NightModeSignal {
  return {
    known: true,
    night,
    source,
    value,
  };
}

function readConfigurationNightMode(view: any): NightModeSignal {
  try {
    const configuration = view.getResources().getConfiguration();
    const uiMode = Number(configuration.uiMode.value ?? configuration.uiMode);
    return knownNightModeSignal(
      "configuration:uiMode",
      String(uiMode),
      (uiMode & UI_MODE_NIGHT_MASK) === UI_MODE_NIGHT_YES,
    );
  } catch (error) {
    log(`night_mode_read_failed error=${error}`);
    return unknownNightModeSignal();
  }
}

function readRootNightMode(): NightModeSignal {
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < names.length; index += 1) {
      const name = safeString(names[index]);
      const root = global.getRootView(name);
      if (!shouldUseRoot(name, root)) {
        continue;
      }
      return readConfigurationNightMode(root);
    }
  } catch (error) {
    log(`root_night_mode_read_failed error=${error}`);
  }
  return unknownNightModeSignal();
}

function resolveThemeBackgroundColor(nightMode: boolean): number {
  return nightMode ? BLACK : WHITE;
}

function containsAny(text: string, words: string[]): boolean {
  for (let index = 0; index < words.length; index += 1) {
    if (text.indexOf(words[index]) >= 0) {
      return true;
    }
  }
  return false;
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    const state = String(SystemProperties.get(PROP_STATE, ""));
    const pid = String(SystemProperties.get(PROP_PID, ""));
    const version = String(SystemProperties.get(PROP_VERSION, ""));
    const mode = String(SystemProperties.get(PROP_MODE, ""));
    const profile = String(SystemProperties.get(PROP_PROFILE, ""));
    return state === PROP_STATE_INSTALLED
      && pid === String(Process.id)
      && version === HOOK_VERSION
      && mode === HOOK_MODE
      && profile === HOOK_PROFILE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markHookInstalled(SystemProperties: any): void {
  const globals = globalThis as Record<string, unknown>;
  globals[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
    SystemProperties.set(PROP_PROFILE, HOOK_PROFILE);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function markLastApply(nightMode: boolean, reason: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_LAST_MODE, nightMode ? "night" : "day");
    SystemProperties.set(PROP_LAST_REASON, reason);
    SystemProperties.set(PROP_LAST_AT, String(Date.now()));
  } catch (error) {
    log(`last_apply_mark_failed reason=${reason} error=${error}`);
  }
}

function isNavigationRootName(name: string): boolean {
  return lower(name).indexOf("navigationbar") >= 0;
}

function isHorizontalBottomBar(root: any): boolean {
  const width = readWidth(root);
  const height = readHeight(root);
  if (width <= 0 || height <= 0) {
    return true;
  }
  return width >= height * 2;
}

function shouldUseRoot(name: string, root: any): boolean {
  return isNavigationRootName(name) && isHorizontalBottomBar(root);
}

function shouldPaintBackground(view: any, isRoot: boolean): boolean {
  const identity = lower(describes(view));
  const className = lower(readClassName(view));

  if (className.indexOf("imageview") >= 0
      || className.indexOf("textview") >= 0
      || className.indexOf("progressbar") >= 0
      || className.indexOf("seekbar") >= 0) {
    return false;
  }

  // Only the actual navigation window surface owns the theme background.
  // Painting every nested ViewGroup creates opaque rectangular blocks over
  // the media/HVAC/button containers after repeated day/night switches.
  return isRoot || className.indexOf("navigationbarview") >= 0
    || identity.indexOf("navigationbar") >= 0
    || identity.indexOf("root_panel") >= 0;
}

function shouldSkipTint(view: any): boolean {
  const identity = lower(describes(view));
  const className = lower(readClassName(view));

  if (className.indexOf("progressbar") >= 0 || className.indexOf("seekbar") >= 0) {
    return true;
  }

  if (containsAny(identity, [
    "iv_cover",
    "album",
    "cover",
    "art",
    "media_icon_cover",
    "media_icon",
    "media_icon_bg",
    "media_progress",
    "sb_progress",
    "progress",
    "seek",
    "iv_logo",
  ])) {
    return true;
  }

  return false;
}

function isMediaTitle(view: any): boolean {
  const identity = lower(describes(view));
  return identity.indexOf("media_error_text") >= 0
    || identity.indexOf("media_title") >= 0
    || identity.indexOf("song_name") >= 0;
}

function setCustomMediaTitleColor(view: any, color: number): boolean {
  try {
    const type = view.getClass();
    const colorField = type.getDeclaredField("textColor");
    colorField.setAccessible(true);
    colorField.setInt(view, color);
    const paintField = type.getDeclaredField("paint");
    paintField.setAccessible(true);
    const paint = paintField.get(view);
    if (paint !== null) {
      const Paint = Java.use("android.graphics.Paint");
      Java.cast(paint, Paint).setColor(color);
    }
    view.invalidate();
    return true;
  } catch (error) {
    log(`media_title_color_failed error=${error}`);
    return false;
  }
}

function isPressedState(view: any): boolean {
  let current = view;
  for (let depth = 0; depth < 4 && current; depth += 1) {
    try {
      if (current.isPressed()) {
        return true;
      }
    } catch {
      // Some parents are ViewParent implementations rather than View instances.
    }
    current = readParent(current);
  }
  return false;
}

function isDivider(view: any): boolean {
  const identity = lower(describes(view));
  return identity.indexOf("view_line") >= 0 || (readWidth(view) <= 2 && readHeight(view) >= 24);
}

function shouldPaintText(view: any): boolean {
  const className = lower(readClassName(view));
  return className.indexOf("textview") >= 0 || className.indexOf("marquee") >= 0;
}

function setImageBlack(view: any): boolean {
  const ImageView = Java.use("android.widget.ImageView");
  const PorterDuffMode = Java.use("android.graphics.PorterDuff$Mode");
  const imageView = Java.cast(view, ImageView);
  if (isPressedState(view)) {
    imageView.clearColorFilter();
    imageView.invalidate();
    return true;
  }
  try {
    imageView.setColorFilter.overload("int", "android.graphics.PorterDuff$Mode").call(
      imageView,
      BLACK,
      PorterDuffMode.SRC_IN.value,
    );
  } catch {
    imageView.setColorFilter.overload("int").call(imageView, BLACK);
  }
  imageView.invalidate();
  return true;
}

function clearImageTint(view: any): boolean {
  try {
    const ImageView = Java.use("android.widget.ImageView");
    const imageView = Java.cast(view, ImageView);
    imageView.clearColorFilter();
    imageView.invalidate();
    return true;
  } catch {
    return false;
  }
}

function setAnyTextColor(view: any, color: number): boolean {
  try {
    if (typeof view.setTextColor === "function") {
      view.setTextColor(color);
      view.invalidate();
      return true;
    }
  } catch {
    // Fall through to TextView cast.
  }
  try {
    const TextView = Java.use("android.widget.TextView");
    const textView = Java.cast(view, TextView);
    textView.setTextColor(color);
    textView.invalidate();
    return true;
  } catch {
    return false;
  }
}

function showCustomMediaText(view: any): void {
  try {
    const method = view.getClass().getMethod("showText", []);
    method.setAccessible(true);
    method.invoke(view, Java.array("java.lang.Object", []));
  } catch {
    // Standard TextView has no OEM showText method.
  }
}

function setPlainViewTint(view: any, nightMode: boolean): boolean {
  if (isDivider(view)) {
    view.setBackgroundColor(nightMode ? TRANSPARENT : DIM_BLACK);
    view.invalidate();
    return true;
  }
  return false;
}

function styleOneView(view: any, nightMode: boolean,
                      stats: ApplyStats, isRoot: boolean): void {
  try {
    if (shouldPaintBackground(view, isRoot)) {
      view.setBackgroundColor(resolveThemeBackgroundColor(nightMode));
      view.invalidate();
      stats.backgrounds += 1;
    }

    // 音乐歌名在日间使用黑色、夜间使用白色，避免跟随原车浅色文字造成低对比度。
    if (isMediaTitle(view) && (setAnyTextColor(view, nightMode ? WHITE : BLACK)
        || setCustomMediaTitleColor(view, nightMode ? WHITE : BLACK))) {
      showCustomMediaText(view);
      stats.texts += 1;
      return;
    }

    const className = lower(readClassName(view));
    if (shouldSkipTint(view)) {
      // 旧版本可能已经给封面或右下角音乐图标留下滤镜；先恢复原车素材，
      // 再跳过后续主题染色。播放进度等非 ImageView 保持原车绘制路径。
      if (className.indexOf("imageview") >= 0 && clearImageTint(view)) {
        stats.images += 1;
      }
      stats.skipped += 1;
      return;
    }

    if (className.indexOf("imageview") >= 0) {
      if (nightMode) {
        if (clearImageTint(view)) {
          stats.images += 1;
        }
      } else {
        setImageBlack(view);
        stats.images += 1;
      }
    } else if (shouldPaintText(view) && setAnyTextColor(view, nightMode ? WHITE : BLACK)) {
      stats.texts += 1;
    } else if (setPlainViewTint(view, nightMode)) {
      stats.dividers += 1;
    }
  } catch (error) {
    stats.failed += 1;
    log(`style_view_failed class=${readClassName(view)} res=${readResourceName(view)} error=${error}`);
  }
}

function walkViewTree(root: any, nightMode: boolean, stats: ApplyStats): void {
  const ViewGroup = Java.use("android.view.ViewGroup");

  function visit(view: any, isRoot: boolean): void {
    styleOneView(view, nightMode, stats, isRoot);
    try {
      const group = Java.cast(view, ViewGroup);
      const childCount = Number(group.getChildCount());
      for (let index = 0; index < childCount; index += 1) {
        visit(group.getChildAt(index), false);
      }
    } catch {
      // Non ViewGroup nodes are expected.
    }
  }

  visit(root, true);
}

function applyToNavigationBars(reason: string, nightOverride: boolean | null = null): boolean {
  if (applying) {
    return false;
  }
  applying = true;
  const stats: ApplyStats = {
    roots: 0,
    backgrounds: 0,
    images: 0,
    texts: 0,
    dividers: 0,
    skipped: 0,
    failed: 0,
  };
  let nightMode = false;
  let applied = false;
  try {
    const nightModeSignal = nightOverride === null
      ? readRootNightMode()
      : knownNightModeSignal("broadcast:night", String(nightOverride), nightOverride);
    if (!nightModeSignal.known) {
      log(`night_mode_unavailable reason=${reason}`);
      return false;
    }
    nightMode = nightModeSignal.night;
    log(`night_mode source=${nightModeSignal.source} value=${nightModeSignal.value} night=${nightMode}`);
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    for (let index = 0; index < names.length; index += 1) {
      const name = safeString(names[index]);
      try {
        const root = global.getRootView(name);
        if (!shouldUseRoot(name, root)) {
          continue;
        }
        stats.roots += 1;
        walkViewTree(root, nightMode, stats);
      } catch (error) {
        stats.failed += 1;
        log(`root_apply_failed name="${name}" error=${error}`);
      }
    }
    applied = stats.roots > 0 && stats.backgrounds > 0 && stats.failed === 0;
    markLastApply(nightMode, reason);
  } catch (error) {
    stats.failed += 1;
    log(`apply_failed reason=${reason} error=${error}`);
  } finally {
    applying = false;
    log(`apply_complete reason=${reason} night=${nightMode} roots=${stats.roots} backgrounds=${stats.backgrounds} images=${stats.images} texts=${stats.texts} dividers=${stats.dividers} skipped=${stats.skipped} failed=${stats.failed}`);
  }
  return applied;
}

function applyOnMainAndWait(reason: string, nightOverride: boolean | null = null): boolean {
  let done = false;
  let applied = false;
  Java.scheduleOnMainThread(() => {
    try {
      applied = applyToNavigationBars(reason, nightOverride);
    } finally {
      done = true;
    }
  });

  try {
    const Thread = Java.use("java.lang.Thread");
    for (let index = 0; index < 40 && !done; index += 1) {
      Thread.sleep(50);
    }
  } catch (error) {
    log(`wait_main_apply_failed reason=${reason} error=${error}`);
  }

  if (!done) {
    log(`main_apply_timeout reason=${reason}`);
  }
  return done && applied;
}

function clearInitialApplyRetries(): void {
  initialApplyGeneration += 1;
  for (const timer of initialApplyTimers) clearTimeout(timer);
  initialApplyTimers = [];
}

function scheduleInitialApply(): void {
  clearInitialApplyRetries();
  const generation = initialApplyGeneration;
  for (let index = 0; index < INITIAL_APPLY_RETRY_DELAYS_MS.length; index += 1) {
    const delay = INITIAL_APPLY_RETRY_DELAYS_MS[index];
    const timer = setTimeout(() => {
      if (generation !== initialApplyGeneration) return;
      if (applyOnMainAndWait(`initial_retry_${index + 1}`, null)) {
        clearInitialApplyRetries();
      }
    }, delay);
    initialApplyTimers.push(timer);
  }
}

function scheduleConfigurationApply(): void {
  configurationApplyGeneration += 1;
  const generation = configurationApplyGeneration;
  if (configurationApplyTimer !== null) {
    clearTimeout(configurationApplyTimer);
  }
  configurationApplyTimer = setTimeout(() => {
    configurationApplyTimer = null;
    if (generation !== configurationApplyGeneration) {
      return;
    }
    applyOnMainAndWait("configuration_changed_debounced", null);
  }, 250);
}

function readIntentAction(intent: any): string {
  try {
    return safeString(intent.getAction());
  } catch {
    return "";
  }
}

function readIntentStringExtra(intent: any, key: string): string {
  try {
    return safeString(intent.getStringExtra(key));
  } catch {
    return "";
  }
}

function readIntentBooleanOverride(intent: any, key: string): boolean | null {
  try {
    if (!intent.hasExtra(key)) {
      return null;
    }
    return Boolean(intent.getBooleanExtra(key, false));
  } catch {
    return null;
  }
}

function showBroadcastToast(context: any, nightMode: boolean): void {
  try {
    const Toast = Java.use("android.widget.Toast");
    const JavaString = Java.use("java.lang.String");
    const text = JavaString.$new(`底栏昼夜广播已生效：${nightMode ? "夜间" : "日间"}`);
    Toast.makeText.overload(
      "android.content.Context",
      "java.lang.CharSequence",
      "int",
    ).call(Toast, context, text, Toast.LENGTH_SHORT.value).show();
  } catch (error) {
    log(`broadcast_toast_failed error=${error}`);
  }
}

function registerDayNightReceiver(): void {
  if (receiverRegistered) {
    return;
  }
  receiverRegistered = true;
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const Context = Java.use("android.content.Context");
    const IntentFilter = Java.use("android.content.IntentFilter");
    const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
    const context = ActivityThread.currentApplication();
    if (context === null) {
      receiverRegistered = false;
      log("daynight_receiver_register_failed reason=no_application_context");
      return;
    }
    const receiver = Java.registerClass({
      name: `com.lingfans.frida.SystemUiNavbarWhiteDayNightReceiver${Process.id}_${Date.now()}`,
      superClass: BroadcastReceiver,
      methods: {
        onReceive: [{
          returnType: "void",
          argumentTypes: ["android.content.Context", "android.content.Intent"],
          implementation(receiverContext: any, intent: any) {
            const action = readIntentAction(intent);
            if (action === ACTION_CONFIGURATION_CHANGED) {
              log("configuration_changed_received");
              scheduleConfigurationApply();
              return;
            }
            const reasonExtra = readIntentStringExtra(intent, EXTRA_DAY_NIGHT_REASON);
            const reason = reasonExtra.length > 0 ? reasonExtra : "broadcast";
            const nightOverride = readIntentBooleanOverride(intent, EXTRA_DAY_NIGHT_NIGHT);
            const nightMode = nightOverride === null ? false : nightOverride;
            log(`daynight_broadcast_received reason=${reason} night=${nightOverride}`);
            applyToNavigationBars(`broadcast_${reason}`, nightOverride);
            showBroadcastToast(receiverContext, nightMode);
          },
        },
        ],
      },
    }).$new();
    const filter = IntentFilter.$new(ACTION_DAY_NIGHT_CHANGED);
    filter.addAction(ACTION_CONFIGURATION_CHANGED);
    context.registerReceiver.overload(
      "android.content.BroadcastReceiver",
      "android.content.IntentFilter",
    ).call(context, receiver, filter);
    const globalObject = globalThis as Record<string, unknown>;
    globalObject.__lingfansSystemUiNavbarWhiteDayNightReceiver = receiver;
    log(`daynight_receiver_registered actions=${ACTION_DAY_NIGHT_CHANGED},${ACTION_CONFIGURATION_CHANGED}`);
  } catch (error) {
    receiverRegistered = false;
    log(`daynight_receiver_register_failed error=${error}`);
  }
}

function installHooks(): void {
  const BuildVersion = Java.use("android.os.Build$VERSION");
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${BuildVersion.RELEASE.value} pid=${Process.id}`);

  if (isHookMarkedInstalled(SystemProperties)) {
    log("hooks_already_installed");
    registerDayNightReceiver();
    applyOnMainAndWait("already_installed");
    scheduleInitialApply();
    return;
  }

  markHookInstalled(SystemProperties);
  registerDayNightReceiver();
  applyOnMainAndWait("initial");
  scheduleInitialApply();
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`);
}

log(`pid=${Process.id} arch=${Process.arch}`);

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      installHooks();
    } catch (error) {
      log(`fatal error=${error}`);
      throw error;
    }
  });
}

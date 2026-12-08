import Java from "frida-java-bridge";

export const JavaBridge = Java;

export type Point = { x: number; y: number };
export type Direction = "up" | "down" | "left" | "right";
export type Sensitivity = "high" | "standard" | "low";
export type GestureKey =
  | "2_up" | "2_down" | "2_left" | "2_right"
  | "3_up" | "3_down" | "3_left" | "3_right"
  | "4_up" | "4_down" | "4_left" | "4_right"
  | "5_up" | "5_down" | "5_left" | "5_right";
export type ActionType =
  | "none" | "launch_app" | "back" | "home"
  | "force_stop_foreground" | "restart_foreground"
  | "media_play_pause" | "media_previous" | "media_next";
export type GestureAction = { type: ActionType; packageName?: string };
export type GestureConfig = {
  schemaVersion: 2;
  sensitivity: Sensitivity;
  feedback: { trailEnabled: boolean; toastEnabled: boolean };
  gestures: Record<GestureKey, GestureAction>;
  enabledCount: number;
  triggerDistancePx: number;
  signature: string;
};

export const DIRECTIONS: Direction[] = ["up", "down", "left", "right"];
export const GESTURE_KEYS: GestureKey[] = [];
for (let fingers = 2; fingers <= 5; fingers += 1) {
  for (const direction of DIRECTIONS) {
    GESTURE_KEYS.push(`${fingers}_${direction}` as GestureKey);
  }
}

const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;
const ACTION_TYPES = new Set<ActionType>([
  "none", "launch_app", "back", "home", "force_stop_foreground",
  "restart_foreground", "media_play_pause", "media_previous", "media_next",
]);
const SENSITIVITY_DISTANCES: Record<Sensitivity, number> = {
  high: 80,
  standard: 120,
  low: 180,
};

export function stringOf(value: unknown): string {
  try {
    return value === null || value === undefined ? "" : String(value);
  } catch {
    return "";
  }
}

export function shortValue(value: unknown, maxLength = 88): string {
  return stringOf(value).replace(/[\r\n]+/g, " ").slice(0, maxLength);
}

function ownKeys(value: unknown): string[] {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? Object.keys(value as Record<string, unknown>) : [];
}

export function parseGestureConfig(rawText: string, context: any): GestureConfig {
  const parsed = JSON.parse(rawText) as Record<string, unknown>;
  if (ownKeys(parsed).length !== 4 || parsed.schemaVersion !== 2) {
    throw new Error("schema_invalid");
  }
  const sensitivity = stringOf(parsed.sensitivity) as Sensitivity;
  if (!Object.prototype.hasOwnProperty.call(SENSITIVITY_DISTANCES, sensitivity)) {
    throw new Error("sensitivity_invalid");
  }
  const rawFeedback = parsed.feedback as Record<string, unknown>;
  if (ownKeys(rawFeedback).length !== 2
      || typeof rawFeedback.trailEnabled !== "boolean"
      || typeof rawFeedback.toastEnabled !== "boolean") {
    throw new Error("feedback_invalid");
  }
  const rawGestures = parsed.gestures as Record<string, unknown>;
  if (ownKeys(rawGestures).length !== GESTURE_KEYS.length) {
    throw new Error("gestures_key_count_invalid");
  }
  const gestures = {} as Record<GestureKey, GestureAction>;
  const checkedPackages = new Set<string>();
  let enabledCount = 0;
  for (const key of GESTURE_KEYS) {
    const rawAction = rawGestures[key] as Record<string, unknown>;
    const type = stringOf(rawAction?.type) as ActionType;
    if (!ACTION_TYPES.has(type)) throw new Error(`action_invalid:${key}`);
    let action: GestureAction;
    if (type === "launch_app") {
      const packageName = stringOf(rawAction.packageName).trim();
      if (ownKeys(rawAction).length !== 2 || !PACKAGE_PATTERN.test(packageName)) {
        throw new Error(`launch_app_invalid:${key}`);
      }
      if (!checkedPackages.has(packageName)) {
        if (context.getPackageManager().getLaunchIntentForPackage(packageName) === null) {
          throw new Error(`target_app_unavailable:${key}`);
        }
        checkedPackages.add(packageName);
      }
      action = { type, packageName };
    } else {
      if (ownKeys(rawAction).length !== 1) throw new Error(`action_fields_invalid:${key}`);
      action = { type };
    }
    if (type !== "none") enabledCount += 1;
    gestures[key] = action;
  }
  if (enabledCount === 0) throw new Error("gestures_empty");
  const canonical = {
    schemaVersion: 2 as const,
    sensitivity,
    feedback: {
      trailEnabled: rawFeedback.trailEnabled as boolean,
      toastEnabled: rawFeedback.toastEnabled as boolean,
    },
    gestures,
  };
  return {
    ...canonical,
    enabledCount,
    triggerDistancePx: SENSITIVITY_DISTANCES[sensitivity],
    signature: JSON.stringify(canonical),
  };
}

export function configHash(value: string): string {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function gestureCenter(event: any, fingers: number): Point | null {
  if (Number(event.getPointerCount()) < fingers) return null;
  let x = 0;
  let y = 0;
  for (let index = 0; index < fingers; index += 1) {
    x += Number(event.getX(index));
    y += Number(event.getY(index));
  }
  return { x: x / fingers, y: y / fingers };
}

export function classifyDirection(
  dx: number, dy: number, distance: number, ratio = 1.2,
): Direction | null {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX >= distance && absX > absY * ratio) return dx > 0 ? "right" : "left";
  if (absY >= distance && absY > absX * ratio) return dy > 0 ? "down" : "up";
  return null;
}

export type ActionResult = { event: string; message: string };
export type ForegroundActionDelegate = (
  restart: boolean, toastEnabled: boolean,
) => ActionResult;

export class GestureActionExecutor {
  private readonly context: any;
  private readonly handler: any;
  private readonly ownPackage: string;
  private readonly stopMode: "force_stop" | "delegate";
  private readonly foregroundActionDelegate: ForegroundActionDelegate | null;
  private restartRunnableClass: any = null;
  private pendingRestartPackages: string[] = [];
  private toastCount = 0;

  constructor(context: any, classSuffix: string,
              stopMode: "force_stop" | "delegate",
              foregroundActionDelegate: ForegroundActionDelegate | null = null) {
    this.context = Java.retain(context);
    this.ownPackage = stringOf(context.getPackageName());
    this.stopMode = stopMode;
    this.foregroundActionDelegate = foregroundActionDelegate;
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    this.handler = Handler.$new(Looper.getMainLooper());
    this.restartRunnableClass = Java.registerClass({
      name: `com.lingfans.fullscreengesture.RestartRunnable_${classSuffix}_${Process.id}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: {
        run: () => {
          const packageName = this.pendingRestartPackages.shift() || "";
          try {
            const intent = this.context.getPackageManager().getLaunchIntentForPackage(packageName);
            if (intent === null) throw new Error("launch_intent_missing");
            const Intent = Java.use("android.content.Intent");
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK.value
              | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED.value);
            Java.use("android.content.Context").startActivity
              .overload("android.content.Intent").call(this.context, intent);
          } catch (error) {
            console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] restart_launch_failed`
              + ` package=${packageName} error=${shortValue(error, 180)}`);
          }
        },
      },
    });
  }

  execute(action: GestureAction, toastEnabled: boolean): ActionResult {
    let result: ActionResult;
    try {
      if (action.type === "launch_app") result = this.launch(action.packageName || "");
      else if (action.type === "back") result = this.injectKey(4, "back", "返回");
      else if (action.type === "home") result = this.injectKey(3, "home", "回到主页");
      else if (action.type === "media_play_pause") {
        result = this.dispatchMediaKey(85, "media_play_pause", "播放 / 暂停");
      } else if (action.type === "media_previous") {
        result = this.dispatchMediaKey(88, "media_previous", "上一曲");
      } else if (action.type === "media_next") {
        result = this.dispatchMediaKey(87, "media_next", "下一曲");
      } else if (action.type === "force_stop_foreground") {
        result = this.stopForeground(false, toastEnabled);
      } else if (action.type === "restart_foreground") {
        result = this.stopForeground(true, toastEnabled);
      } else {
        result = { event: "none", message: "" };
      }
    } catch (error) {
      console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] failed type=${action.type}`
        + ` error=${shortValue(error, 180)} stack=${shortValue((error as any)?.stack, 280)}`);
      result = { event: `action_failed:${shortValue(error)}`, message: "操作未完成" };
    }
    if (toastEnabled && result.message) this.showToast(result.message);
    return result;
  }

  completeDelegatedAction(result: ActionResult, toastEnabled: boolean): void {
    if (toastEnabled && result.message) this.showToast(result.message);
  }

  private launch(packageName: string): ActionResult {
    if (!PACKAGE_PATTERN.test(packageName)) {
      return { event: "launch_rejected", message: "应用不可用" };
    }
    const intent = this.context.getPackageManager().getLaunchIntentForPackage(packageName);
    if (intent === null) return { event: "launch_unavailable", message: "应用不可用" };
    const Intent = Java.use("android.content.Intent");
    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK.value
      | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED.value);
    Java.use("android.content.Context").startActivity
      .overload("android.content.Intent").call(this.context, intent);
    return { event: `launch_app:${packageName}`, message: `启动：${this.appLabel(packageName)}` };
  }

  private injectKey(keyCode: number, event: string, message: string): ActionResult {
    const InputManager = Java.use("android.hardware.input.InputManager");
    const KeyEvent = Java.use("android.view.KeyEvent");
    const SystemClock = Java.use("android.os.SystemClock");
    const inputManager = InputManager.getInstance();
    const downTime = Number(SystemClock.uptimeMillis());
    const down = KeyEvent.$new(downTime, downTime, KeyEvent.ACTION_DOWN.value,
      keyCode, 0, 0, -1, 0, KeyEvent.FLAG_FROM_SYSTEM.value, 257);
    const up = KeyEvent.$new(downTime, Number(SystemClock.uptimeMillis()),
      KeyEvent.ACTION_UP.value, keyCode, 0, 0, -1, 0, KeyEvent.FLAG_FROM_SYSTEM.value, 257);
    const inject = InputManager.injectInputEvent.overload("android.view.InputEvent", "int");
    const acceptedDown = Boolean(inject.call(inputManager, down, 0));
    const acceptedUp = Boolean(inject.call(inputManager, up, 0));
    if (!acceptedDown || !acceptedUp) throw new Error("key_injection_rejected");
    return { event, message };
  }

  private dispatchMediaKey(keyCode: number, event: string, message: string): ActionResult {
    const Context = Java.use("android.content.Context");
    const KeyEvent = Java.use("android.view.KeyEvent");
    const audio = this.context.getSystemService(Context.AUDIO_SERVICE.value);
    const AudioManager = Java.use("android.media.AudioManager");
    const dispatch = AudioManager.dispatchMediaKeyEvent.overload("android.view.KeyEvent");
    dispatch.call(audio, KeyEvent.$new(KeyEvent.ACTION_DOWN.value, keyCode));
    dispatch.call(audio, KeyEvent.$new(KeyEvent.ACTION_UP.value, keyCode));
    return { event, message };
  }

  private stopForeground(restart: boolean, toastEnabled = false): ActionResult {
    if (this.stopMode === "delegate") {
      if (this.foregroundActionDelegate === null) {
        throw new Error("foreground_action_delegate_missing");
      }
      return this.foregroundActionDelegate(restart, toastEnabled);
    }
    const target = this.foregroundTarget();
    const rejection = restart ? "当前应用不能重新启动" : "当前应用不能结束";
    if (target === null || !this.canStop(target.packageName, restart)) {
      return { event: "foreground_protected", message: rejection };
    }
    const Context = Java.use("android.content.Context");
    const activityManager = this.context.getSystemService(Context.ACTIVITY_SERVICE.value);
    const ActivityManager = Java.use("android.app.ActivityManager");
    ActivityManager.forceStopPackage.overload("java.lang.String")
      .call(activityManager, target.packageName);
    if (!restart) {
      return { event: `force_stop:${target.packageName}`, message: `已结束：${target.label}` };
    }
    this.pendingRestartPackages.push(target.packageName);
    this.handler.postDelayed(this.restartRunnableClass.$new(), 280);
    return {
      event: `restart:${target.packageName}`,
      message: `正在重新启动：${target.label}`,
    };
  }

  private foregroundTarget(): { packageName: string; label: string } | null {
    const Context = Java.use("android.content.Context");
    const activityManager = this.context.getSystemService(Context.ACTIVITY_SERVICE.value);
    const ActivityManager = Java.use("android.app.ActivityManager");
    const tasks = ActivityManager.getRunningTasks.overload("int")
      .call(activityManager, 1);
    if (tasks === null || tasks.size() !== 1) return null;
    const RunningTaskInfo = Java.use("android.app.ActivityManager$RunningTaskInfo");
    const task = Java.cast(tasks.get(0), RunningTaskInfo);
    const topActivity = task.topActivity.value;
    if (topActivity === null) return null;
    const packageName = stringOf(topActivity.getPackageName());
    return PACKAGE_PATTERN.test(packageName)
      ? { packageName, label: this.appLabel(packageName) } : null;
  }

  private canStop(packageName: string, restart: boolean): boolean {
    if (packageName === "com.android.systemui" || packageName === this.ownPackage
        || packageName === "com.zzh.superlingfans") {
      console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=protected_package`
        + ` package=${packageName} own=${this.ownPackage}`);
      return false;
    }
    const Intent = Java.use("android.content.Intent");
    const homeIntent = Intent.$new(Intent.ACTION_MAIN.value);
    homeIntent.addCategory(Intent.CATEGORY_HOME.value);
    const home = this.context.getPackageManager().resolveActivity(homeIntent, 0);
    if (home !== null && home.activityInfo.value !== null
        && stringOf(home.activityInfo.value.packageName.value) === packageName) {
      console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=home`
        + ` package=${packageName}`);
      return false;
    }
    try {
      const ApplicationInfo = Java.use("android.content.pm.ApplicationInfo");
      const info = this.context.getPackageManager().getApplicationInfo(packageName, 0);
      const systemFlags = ApplicationInfo.FLAG_SYSTEM.value
        | ApplicationInfo.FLAG_UPDATED_SYSTEM_APP.value;
      if ((Number(info.flags.value) & systemFlags) !== 0 || Number(info.uid.value) < 10000) {
        console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=system_app`
          + ` package=${packageName} flags=${Number(info.flags.value)}`
          + ` uid=${Number(info.uid.value)} systemFlags=${systemFlags}`);
        return false;
      }
      const restartAllowed = !restart || this.context.getPackageManager()
        .getLaunchIntentForPackage(packageName) !== null;
      if (!restartAllowed) {
        console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=no_launch_intent`
          + ` package=${packageName}`);
      }
      return restartAllowed;
    } catch (error) {
      console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=package_lookup_failed`
        + ` package=${packageName} error=${shortValue(error, 180)}`);
      return false;
    }
  }

  private appLabel(packageName: string): string {
    try {
      const packageManager = this.context.getPackageManager();
      const info = packageManager.getApplicationInfo(packageName, 0);
      const label = stringOf(packageManager.getApplicationLabel(info)).trim();
      return label || packageName;
    } catch {
      return packageName;
    }
  }

  private showToast(message: string): void {
    const Toast = Java.use("android.widget.Toast");
    Toast.makeText(this.context, Java.use("java.lang.String").$new(message),
      Toast.LENGTH_SHORT.value).show();
    this.toastCount += 1;
    try {
      const SystemProperties = Java.use("android.os.SystemProperties");
      SystemProperties.set("debug.lf.fullscreen_gesture_toast_count", String(this.toastCount));
      SystemProperties.set("debug.lf.fullscreen_gesture_toast_message", shortValue(message, 60));
    } catch {
      // Toast submission is independent from optional diagnostic properties.
    }
  }
}

export class GestureTrailOverlay {
  private readonly context: any;
  private readonly windowManager: any;
  private view: any = null;
  private bitmap: any = null;
  private canvas: any = null;
  private outerPaint: any = null;
  private innerPaint: any = null;
  private points: Point[] = [];
  private lastDrawAt = 0;
  private generation = 0;
  private watchdogDeadline = 0;
  private lifecycleActive = false;
  private finishRequested = false;

  constructor(context: any, _classSuffix: string) {
    this.context = Java.retain(context);
    const Context = Java.use("android.content.Context");
    this.windowManager = context.getSystemService(Context.WINDOW_SERVICE.value);
  }

  private markDiagnostic(state: string, error: unknown = ""): void {
    try {
      const SystemProperties = Java.use("android.os.SystemProperties");
      SystemProperties.set("debug.lf.fullscreen_gesture_trail_state", state);
      SystemProperties.set("debug.lf.fullscreen_gesture_trail_generation",
        String(this.generation));
      SystemProperties.set("debug.lf.fullscreen_gesture_trail_points",
        String(this.points.length));
      SystemProperties.set("debug.lf.fullscreen_gesture_trail_error", shortValue(error, 80));
    } catch {
      // Trail rendering must not depend on optional diagnostic properties.
    }
  }

  start(cachedPoints: Point[]): void {
    this.clearImmediate();
    this.points = cachedPoints.slice(-128);
    this.generation += 1;
    this.lifecycleActive = true;
    this.finishRequested = false;
    const generation = this.generation;
    this.markDiagnostic("start_requested");
    this.onMain(() => {
      if (generation !== this.generation) return;
      let stage = "layout_params";
      try {
        const LayoutParams = Java.use("android.view.WindowManager$LayoutParams");
        const PixelFormat = Java.use("android.graphics.PixelFormat");
        const Gravity = Java.use("android.view.Gravity");
        const sdkInt = Number(Java.use("android.os.Build$VERSION").SDK_INT.value);
        const overlayType = sdkInt <= 28
          ? LayoutParams.TYPE_VOLUME_OVERLAY.value
          : LayoutParams.TYPE_APPLICATION_OVERLAY.value;
        const overlayFlags = LayoutParams.FLAG_NOT_FOCUSABLE.value
          | LayoutParams.FLAG_NOT_TOUCHABLE.value
          | LayoutParams.FLAG_LAYOUT_IN_SCREEN.value
          | LayoutParams.FLAG_LAYOUT_NO_LIMITS.value
          | (sdkInt <= 28 ? LayoutParams.FLAG_LAYOUT_INSET_DECOR.value : 0);
        const params = LayoutParams.$new(-1, -1, overlayType,
          overlayFlags,
          PixelFormat.TRANSLUCENT.value);
        params.gravity.value = Gravity.TOP.value | Gravity.LEFT.value;
        try {
          params.setFitInsetsTypes(0);
        } catch {
          // Android 9 uses the view's layout system-UI flags below.
        }
        params.setTitle(Java.use("java.lang.String").$new("LingFansGestureTrail"));
        stage = "bitmap";
        const metrics = this.context.getResources().getDisplayMetrics();
        const Bitmap = Java.use("android.graphics.Bitmap");
        const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
        this.bitmap = Bitmap.createBitmap(Number(metrics.widthPixels.value),
          Number(metrics.heightPixels.value), BitmapConfig.ARGB_8888.value);
        this.canvas = Java.use("android.graphics.Canvas").$new(this.bitmap);
        stage = "paint";
        this.createPaints(Number(metrics.density.value));
        this.drawExistingPoints();
        stage = "view";
        const View = Java.use("android.view.View");
        const rawView = View.$new(this.context);
        if (sdkInt <= 28) {
          rawView.setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE.value
              | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION.value
              | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN.value,
          );
        }
        const bitmapDrawable = Java.use("android.graphics.drawable.BitmapDrawable")
          .$new(this.context.getResources(), this.bitmap);
        rawView.setBackground(bitmapDrawable);
        this.view = Java.retain(rawView);
        this.view.setAlpha(1);
        stage = "add_window";
        Java.use("android.view.ViewManager").addView.overload(
          "android.view.View", "android.view.ViewGroup$LayoutParams",
        ).call(this.windowManager, this.view, params);
        this.view.invalidate();
        this.watchdogDeadline = Date.now() + 1000;
        this.markDiagnostic("window_added");
        this.scheduleWatchdog(generation);
      } catch (error) {
        this.clearImmediate();
        this.markDiagnostic("start_failed", error);
        console.log(`[LINGFANS_FULLSCREEN_GESTURE_TRAIL] start_failed stage=${stage}`
          + ` error=${shortValue(error, 160)}`);
      }
    });
  }

  append(point: Point): void {
    const last = this.points[this.points.length - 1];
    if (last && Math.hypot(point.x - last.x, point.y - last.y) < 3) return;
    this.points.push(point);
    if (this.points.length > 128) this.points.shift();
    const now = Date.now();
    if (now - this.lastDrawAt < 16) return;
    this.lastDrawAt = now;
    const generation = this.generation;
    this.onMain(() => {
      if (generation !== this.generation || this.view === null || this.canvas === null) return;
      if (last) this.drawSegment(last, point);
      this.view.invalidate();
      this.watchdogDeadline = Date.now() + 1000;
    });
  }

  finish(): void {
    if (!this.lifecycleActive || this.finishRequested) return;
    this.finishRequested = true;
    const generation = this.generation;
    this.markDiagnostic("finish_requested");
    this.onMain(() => {
      if (generation !== this.generation || this.view === null) return;
      try {
        this.view.animate().alpha(0).setDuration(220).start();
        this.markDiagnostic("fading");
        this.scheduleCleanup(240, generation);
      } catch {
        this.clearImmediate();
      }
    });
  }

  clearImmediate(): void {
    this.generation += 1;
    const oldView = this.view;
    const oldBitmap = this.bitmap;
    this.view = null;
    this.bitmap = null;
    this.canvas = null;
    this.outerPaint = null;
    this.innerPaint = null;
    this.points = [];
    this.lastDrawAt = 0;
    this.watchdogDeadline = 0;
    this.lifecycleActive = false;
    this.finishRequested = false;
    this.markDiagnostic("cleared");
    if (oldView === null && oldBitmap === null) return;
    this.onMain(() => {
      if (oldView !== null) {
        try {
          Java.use("android.view.WindowManager").removeViewImmediate
            .overload("android.view.View").call(this.windowManager, oldView);
        } catch {
          // Window may already have been removed by its host process.
        }
      }
      if (oldBitmap !== null) {
        try { oldBitmap.recycle(); } catch { /* Bitmap may already be recycled. */ }
      }
    });
  }

  cleanupGeneration(generation: number): void {
    if (generation === this.generation) this.clearImmediate();
  }

  private scheduleCleanup(delayMs: number, generation = this.generation): void {
    setTimeout(() => {
      this.onMain(() => this.cleanupGeneration(generation));
    }, delayMs);
  }

  private scheduleWatchdog(generation: number, delayMs = 1000): void {
    setTimeout(() => {
      this.onMain(() => {
        if (generation !== this.generation) return;
        const remaining = this.watchdogDeadline - Date.now();
        if (remaining > 0) this.scheduleWatchdog(generation, Math.max(1, remaining));
        else this.cleanupGeneration(generation);
      });
    }, delayMs);
  }

  private onMain(action: () => void): void {
    if (Java.isMainThread()) action();
    else Java.scheduleOnMainThread(action);
  }

  private createPaints(density: number): void {
    const Paint = Java.use("android.graphics.Paint");
    const PaintStyle = Java.use("android.graphics.Paint$Style");
    const PaintCap = Java.use("android.graphics.Paint$Cap");
    const PaintJoin = Java.use("android.graphics.Paint$Join");
    const Color = Java.use("android.graphics.Color");
    this.outerPaint = Paint.$new(Paint.ANTI_ALIAS_FLAG.value);
    this.outerPaint.setStyle(PaintStyle.STROKE.value);
    this.outerPaint.setStrokeCap(PaintCap.ROUND.value);
    this.outerPaint.setStrokeJoin(PaintJoin.ROUND.value);
    this.outerPaint.setColor(Color.argb(150, 12, 18, 24));
    this.outerPaint.setStrokeWidth(12 * density);
    this.innerPaint = Paint.$new(Paint.ANTI_ALIAS_FLAG.value);
    this.innerPaint.setStyle(PaintStyle.STROKE.value);
    this.innerPaint.setStrokeCap(PaintCap.ROUND.value);
    this.innerPaint.setStrokeJoin(PaintJoin.ROUND.value);
    this.innerPaint.setColor(Color.argb(235, 245, 248, 250));
    this.innerPaint.setStrokeWidth(6 * density);
  }

  private drawExistingPoints(): void {
    for (let index = 1; index < this.points.length; index += 1) {
      this.drawSegment(this.points[index - 1], this.points[index]);
    }
  }

  private drawSegment(from: Point, to: Point): void {
    this.canvas.drawLine(from.x, from.y, to.x, to.y, this.outerPaint);
    this.canvas.drawLine(from.x, from.y, to.x, to.y, this.innerPaint);
  }
}

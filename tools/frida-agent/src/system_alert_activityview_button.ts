import Java from "frida-java-bridge";

const LAUNCH_BUTTON_SIZE = 72;
const LAUNCH_BUTTON_RIGHT_MARGIN = 220;
const LAUNCH_BUTTON_SAFE_LEFT = 88;
const LAUNCH_BUTTON_SAFE_BOTTOM = 90;
const PREFS_NAME = "lingfans_activityview_overlay";
const PREF_LAUNCH_BUTTON_X = "launch_button_x";
const PREF_LAUNCH_BUTTON_Y = "launch_button_y";
const LONG_PRESS_TIMEOUT_MS = 500;
const TOUCH_SLOP = 12;
const TYPE_APPLICATION_OVERLAY = 2038;
const FLAG_NOT_FOCUSABLE = 0x00000008;
const FLAG_NOT_TOUCH_MODAL = 0x00000020;
const FLAG_LAYOUT_IN_SCREEN = 0x00000100;
const FLAG_LAYOUT_NO_LIMITS = 0x00000200;
const FLAG_HARDWARE_ACCELERATED = 0x01000000;
const LAUNCH_BUTTON_FLAGS = FLAG_NOT_FOCUSABLE
  | FLAG_NOT_TOUCH_MODAL
  | FLAG_LAYOUT_IN_SCREEN
  | FLAG_HARDWARE_ACCELERATED
  | FLAG_LAYOUT_NO_LIMITS;

export interface LaunchButtonView {
  root: any;
  retained: any[];
  applyTheme: () => void;
  release: () => void;
}

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(value, maximum));
}

function restoreButtonPosition(
  context: any,
  log: (message: string) => void,
): { x: number; y: number } | null {
  try {
    const preferences = context.getSharedPreferences(PREFS_NAME, 0);
    const x = Number(preferences.getInt(PREF_LAUNCH_BUTTON_X, -1));
    const y = Number(preferences.getInt(PREF_LAUNCH_BUTTON_Y, -1));
    if (x < 0 || y < 0) return null;
    log(`launch_button_position_restored x=${x} y=${y}`);
    return { x, y };
  } catch (error) {
    log(`launch_button_position_restore_failed error=${error}`);
    return null;
  }
}

function persistButtonPosition(
  context: any,
  x: number,
  y: number,
  log: (message: string) => void,
): void {
  try {
    context.getSharedPreferences(PREFS_NAME, 0).edit()
      .putInt(PREF_LAUNCH_BUTTON_X, x)
      .putInt(PREF_LAUNCH_BUTTON_Y, y)
      .apply();
    log(`launch_button_position_persisted x=${x} y=${y}`);
  } catch (error) {
    log(`launch_button_position_persist_failed error=${error}`);
  }
}

interface LaunchButtonPalette {
  normalFill: number;
  pressedFill: number;
  stroke: number;
  icon: number;
  iconCutout: number;
}

function color(value: string): number {
  return Number(Java.use("android.graphics.Color").parseColor(value));
}

function resolvePalette(context: any): LaunchButtonPalette {
  const configuration = context.getResources().getConfiguration();
  const night = (Number(configuration.uiMode.value) & 0x30) === 0x20;
  return night ? {
    normalFill: color("#E6232729"),
    pressedFill: color("#F02D3B3A"),
    stroke: color("#99D7E3E1"),
    icon: color("#58BDB0"),
    iconCutout: color("#232729"),
  } : {
    normalFill: color("#EFFFFFFF"),
    pressedFill: color("#E6D9ECE9"),
    stroke: color("#802D3B3A"),
    icon: color("#187C72"),
    iconCutout: color("#FFFFFF"),
  };
}

function circleBackground(fill: number, stroke: number): any {
  const GradientDrawable = Java.use("android.graphics.drawable.GradientDrawable");
  const drawable = GradientDrawable.$new();
  drawable.setShape(1);
  drawable.setColor(fill);
  drawable.setStroke.overload("int", "int").call(drawable, 1, stroke);
  return drawable;
}

function makeBackground(palette: LaunchButtonPalette): any {
  const StateListDrawable = Java.use("android.graphics.drawable.StateListDrawable");
  const states = StateListDrawable.$new();
  states.addState(Java.array("int", [16842919]),
    circleBackground(palette.pressedFill, palette.stroke));
  states.addState(Java.array("int", []),
    circleBackground(palette.normalFill, palette.stroke));
  return states;
}

function createPipIconBitmap(iconColor: number, cutoutColor: number): any {
  const Bitmap = Java.use("android.graphics.Bitmap");
  const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
  const Canvas = Java.use("android.graphics.Canvas");
  const Paint = Java.use("android.graphics.Paint");
  const PaintStyle = Java.use("android.graphics.Paint$Style");
  const PaintCap = Java.use("android.graphics.Paint$Cap");
  const PaintJoin = Java.use("android.graphics.Paint$Join");
  const RectF = Java.use("android.graphics.RectF");
  const bitmap = Bitmap.createBitmap(44, 44, BitmapConfig.ARGB_8888.value);
  const canvas = Canvas.$new(bitmap);
  const paint = Paint.$new(3);
  paint.setAntiAlias(true);
  paint.setStyle(PaintStyle.STROKE.value);
  paint.setStrokeWidth(2.6);
  paint.setStrokeCap(PaintCap.ROUND.value);
  paint.setStrokeJoin(PaintJoin.ROUND.value);
  paint.setColor(iconColor);
  canvas.drawRoundRect(RectF.$new(5, 8, 39, 36), 3.5, 3.5, paint);

  const insetBacking = Paint.$new(3);
  insetBacking.setAntiAlias(true);
  insetBacking.setStyle(PaintStyle.FILL.value);
  insetBacking.setColor(cutoutColor);
  canvas.drawRoundRect(RectF.$new(19, 19, 41, 38), 3.5, 3.5, insetBacking);
  canvas.drawRoundRect(RectF.$new(21, 21, 39, 36), 2.5, 2.5, paint);
  return bitmap;
}

function addWindow(windowManager: any, view: any, params: any): void {
  const WindowManagerImpl = Java.use("android.view.WindowManagerImpl");
  WindowManagerImpl.addView.overload(
    "android.view.View", "android.view.ViewGroup$LayoutParams")
    .call(windowManager, view, params);
}

function updateWindow(windowManager: any, view: any, params: any): void {
  const WindowManagerImpl = Java.use("android.view.WindowManagerImpl");
  WindowManagerImpl.updateViewLayout.overload(
    "android.view.View", "android.view.ViewGroup$LayoutParams")
    .call(windowManager, view, params);
}

function updateBounds(
  windowManager: any,
  button: any,
  params: any,
  bounds: { width: number; height: number },
): void {
  params.x.value = clamp(
    Number(params.x.value), 0,
    bounds.width - LAUNCH_BUTTON_SIZE - LAUNCH_BUTTON_SAFE_LEFT);
  params.y.value = clamp(
    Number(params.y.value), 0,
    bounds.height - LAUNCH_BUTTON_SIZE - LAUNCH_BUTTON_SAFE_BOTTOM);
  updateWindow(windowManager, button, params);
}

function left(params: any, bounds: { width: number; height: number }): number {
  return bounds.width - LAUNCH_BUTTON_SIZE - Number(params.x.value);
}

export function createLaunchButton(
  context: any,
  windowManager: any,
  bounds: { width: number; height: number },
  tag: string,
  onClick: () => void,
  log: (message: string) => void,
): LaunchButtonView {
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const ImageView = Java.use("android.widget.ImageView");
  const ImageViewScaleType = Java.use("android.widget.ImageView$ScaleType");
  const WindowManagerLayoutParams = Java.use("android.view.WindowManager$LayoutParams");
  const PixelFormat = Java.use("android.graphics.PixelFormat");
  const Gravity = Java.use("android.view.Gravity");
  const JString = Java.use("java.lang.String");

  const button = FrameLayout.$new(context);
  button.setTag(tag);
  button.setContentDescription(JString.$new("打开画中画"));
  button.setFocusable(false);
  button.setFocusableInTouchMode(false);
  button.setDefaultFocusHighlightEnabled(false);
  button.setStateListAnimator(null);
  button.setElevation(10);

  const icon = ImageView.$new(context);
  icon.setScaleType(ImageViewScaleType.CENTER.value);
  icon.setDuplicateParentStateEnabled(false);
  button.addView(icon, FrameLayoutParams.$new(-1, -1));
  let iconBitmap: any = null;
  let released = false;
  const applyTheme = (): void => {
    if (released) {
      return;
    }
    const palette = resolvePalette(context);
    const previous = iconBitmap;
    iconBitmap = createPipIconBitmap(palette.icon, palette.iconCutout);
    icon.setImageBitmap(iconBitmap);
    button.setBackground(makeBackground(palette));
    if (previous !== null) {
      previous.recycle();
    }
  };
  applyTheme();

  const params = WindowManagerLayoutParams.$new(
    LAUNCH_BUTTON_SIZE,
    LAUNCH_BUTTON_SIZE,
    TYPE_APPLICATION_OVERLAY,
    LAUNCH_BUTTON_FLAGS,
    PixelFormat.TRANSLUCENT.value,
  );
  params.gravity.value = Gravity.TOP.value | Gravity.RIGHT.value;
  const restoredPosition = restoreButtonPosition(context, log);
  params.x.value = restoredPosition !== null
    ? clamp(
      restoredPosition.x, 0,
      bounds.width - LAUNCH_BUTTON_SIZE - LAUNCH_BUTTON_SAFE_LEFT)
    : clamp(
      LAUNCH_BUTTON_RIGHT_MARGIN, 0,
      bounds.width - LAUNCH_BUTTON_SIZE - LAUNCH_BUTTON_SAFE_LEFT);
  params.y.value = restoredPosition !== null
    ? clamp(
      restoredPosition.y, 0,
      bounds.height - LAUNCH_BUTTON_SIZE - LAUNCH_BUTTON_SAFE_BOTTOM)
    : Math.round((bounds.height - LAUNCH_BUTTON_SIZE) / 2);
  params.setTitle(JString.$new("LingFansActivityViewLaunchButton"));

  let downRawX = 0;
  let downRawY = 0;
  let downX = 0;
  let downY = 0;
  let longPressActive = false;
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const LongPressRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewButtonHold${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        longPressActive = true;
        try {
          button.performHapticFeedback(0);
        } catch (_error) {
          // Haptic feedback is optional on the target head unit.
        }
        log(`launch_button_long_press_started x=${left(params, bounds)}`
          + ` y=${params.y.value}`);
      },
    },
  });
  const longPressRunnable = LongPressRunnable.$new();
  const OnTouchListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewButtonTouch${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: {
      onTouch(_view: any, event: any): boolean {
        const action = Number(event.getActionMasked());
        if (action === 0) {
          button.setPressed(true);
          downRawX = Number(event.getRawX());
          downRawY = Number(event.getRawY());
          downX = Number(params.x.value);
          downY = Number(params.y.value);
          longPressActive = false;
          handler.removeCallbacks(longPressRunnable);
          handler.postDelayed(longPressRunnable, LONG_PRESS_TIMEOUT_MS);
          return true;
        }
        if (action === 2) {
          if (longPressActive) {
            params.x.value = Math.round(downX - (Number(event.getRawX()) - downRawX));
            params.y.value = Math.round(downY + Number(event.getRawY()) - downRawY);
            updateBounds(windowManager, button, params, bounds);
          }
          return true;
        }
        if (action === 1 || action === 3) {
          handler.removeCallbacks(longPressRunnable);
          const deltaX = Number(event.getRawX()) - downRawX;
          const deltaY = Number(event.getRawY()) - downRawY;
          if (longPressActive) {
            updateBounds(windowManager, button, params, bounds);
            persistButtonPosition(
              context, Number(params.x.value), Number(params.y.value), log);
            log(`launch_button_move_finished x=${left(params, bounds)} y=${params.y.value}`);
          } else if (action === 1
            && Math.abs(deltaX) <= TOUCH_SLOP && Math.abs(deltaY) <= TOUCH_SLOP) {
            log("launch_button_clicked");
            onClick();
          }
          longPressActive = false;
          button.setPressed(false);
          return true;
        }
        return false;
      },
    },
  });
  const listener = OnTouchListener.$new();
  button.setOnTouchListener(listener);
  addWindow(windowManager, button, params);
  log(`launch_button_added x=${left(params, bounds)} y=${params.y.value}`
    + ` size=${LAUNCH_BUTTON_SIZE} long_press_ms=${LONG_PRESS_TIMEOUT_MS}`);
  return {
    root: button,
    retained: [listener, longPressRunnable, handler],
    applyTheme,
    release(): void {
      if (released) {
        return;
      }
      released = true;
      handler.removeCallbacks(longPressRunnable);
      button.setPressed(false);
      icon.setImageDrawable(null);
      if (iconBitmap !== null) {
        iconBitmap.recycle();
        iconBitmap = null;
      }
    },
  };
}

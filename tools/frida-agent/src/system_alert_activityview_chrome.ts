import Java from "frida-java-bridge";

export const WINDOW_HEADER_HEIGHT = 40;
export const WINDOW_CONTROL_SIZE = 40;
export const WINDOW_CORNER_RADIUS = 8;
export const WINDOW_DIVIDER_HEIGHT = 1;
export const WINDOW_HANDLE_TOUCH_WIDTH = 112;
export const WINDOW_HANDLE_TOUCH_HEIGHT = 36;
export const WINDOW_HANDLE_TOP_MARGIN = 6;

export type ChromeIcon = "close" | "handle" | "resize" | "spinner";

export interface ChromePalette {
  night: boolean;
  surface: number;
  surfaceOpaque: number;
  text: number;
  secondaryText: number;
  divider: number;
  pressed: number;
  dangerPressed: number;
  selected: number;
  selectedFill: number;
  spinner: number;
  spinnerTrack: number;
  handleSurface: number;
  handleLine: number;
}

function color(_context: any, value: string): number {
  return Number(Java.use("android.graphics.Color").parseColor(value));
}

export function resolveChromePalette(context: any): ChromePalette {
  const configuration = context.getResources().getConfiguration();
  const night = (Number(configuration.uiMode.value) & 0x30) === 0x20;
  if (night) {
    return {
      night,
      surface: color(context, "#F51B1E22"),
      surfaceOpaque: color(context, "#1B1E22"),
      text: color(context, "#F2F4F7"),
      secondaryText: color(context, "#ADB5BD"),
      divider: color(context, "#343A40"),
      pressed: color(context, "#2A3036"),
      dangerPressed: color(context, "#593C2025"),
      selected: color(context, "#5AA6A8"),
      selectedFill: color(context, "#263C5557"),
      spinner: color(context, "#C3CAD1"),
      spinnerTrack: color(context, "#3B424A"),
      handleSurface: color(context, "#B31B1E22"),
      handleLine: color(context, "#F2F4F7"),
    };
  }
  return {
    night,
    surface: color(context, "#F5F7F8FA"),
    surfaceOpaque: color(context, "#F7F8FA"),
    text: color(context, "#1F2328"),
    secondaryText: color(context, "#667085"),
    divider: color(context, "#D9DEE5"),
    pressed: color(context, "#E7EAEE"),
    dangerPressed: color(context, "#24C33B45"),
    selected: color(context, "#2F7477"),
    selectedFill: color(context, "#142F7477"),
    spinner: color(context, "#5D6872"),
    spinnerTrack: color(context, "#D9DEE5"),
    handleSurface: color(context, "#A6FFFFFF"),
    handleLine: color(context, "#343A40"),
  };
}

function roundedBackground(fillColor: number, radius: number, strokeColor?: number): any {
  const GradientDrawable = Java.use("android.graphics.drawable.GradientDrawable");
  const drawable = GradientDrawable.$new();
  drawable.setColor(fillColor);
  drawable.setCornerRadius(radius);
  if (strokeColor !== undefined) {
    drawable.setStroke.overload("int", "int").call(drawable, 1, strokeColor);
  }
  return drawable;
}

export function createSurfaceBackground(palette: ChromePalette): any {
  return roundedBackground(
    Java.use("android.graphics.Color").TRANSPARENT.value,
    WINDOW_CORNER_RADIUS,
    palette.divider,
  );
}

export function createOpaqueSurfaceBackground(palette: ChromePalette): any {
  return roundedBackground(
    palette.surfaceOpaque,
    WINDOW_CORNER_RADIUS,
    palette.divider,
  );
}

export function createMenuBackground(palette: ChromePalette): any {
  return roundedBackground(palette.surfaceOpaque, WINDOW_CORNER_RADIUS, palette.divider);
}

export function createSelectedBackground(palette: ChromePalette): any {
  return roundedBackground(palette.selectedFill, 6, palette.selected);
}

export function createHandleBackground(palette: ChromePalette): any {
  return roundedBackground(palette.handleSurface, 9, palette.handleLine);
}

export function createHandleLineBackground(palette: ChromePalette): any {
  return roundedBackground(palette.handleLine, 3);
}

export function createPressedBackground(
  palette: ChromePalette,
  danger = false,
  radius = 6,
): any {
  const StateListDrawable = Java.use("android.graphics.drawable.StateListDrawable");
  const states = StateListDrawable.$new();
  states.addState(Java.array("int", [16842919]), roundedBackground(
    danger ? palette.dangerPressed : palette.pressed, radius));
  states.addState(Java.array("int", []), roundedBackground(
    Java.use("android.graphics.Color").TRANSPARENT.value, radius));
  return states;
}

export function createIconBitmap(
  icon: ChromeIcon,
  colorValue: number,
  trackColor: number,
  width: number,
  height: number,
): any {
  const Bitmap = Java.use("android.graphics.Bitmap");
  const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
  const Canvas = Java.use("android.graphics.Canvas");
  const Paint = Java.use("android.graphics.Paint");
  const PaintStyle = Java.use("android.graphics.Paint$Style");
  const PaintCap = Java.use("android.graphics.Paint$Cap");
  const bitmap = Bitmap.createBitmap(width, height, BitmapConfig.ARGB_8888.value);
  const canvas = Canvas.$new(bitmap);
  const cx = width / 2;
  const cy = height / 2;
  const side = Math.min(width, height);
  const paint = Paint.$new(3);
  paint.setStyle(PaintStyle.STROKE.value);
  paint.setStrokeCap(PaintCap.ROUND.value);
  paint.setColor(colorValue);
  paint.setStrokeWidth(Math.max(1.5, side * 0.075));

  if (icon === "close") {
    const inset = side * 0.34;
    canvas.drawLine(cx - inset, cy - inset, cx + inset, cy + inset, paint);
    canvas.drawLine(cx + inset, cy - inset, cx - inset, cy + inset, paint);
  } else if (icon === "handle") {
    paint.setStrokeWidth(Math.max(2, height * 0.25));
    canvas.drawLine(cx - width * 0.32, cy, cx + width * 0.32, cy, paint);
  } else if (icon === "resize") {
    paint.setStrokeWidth(Math.max(1.5, side * 0.055));
    for (let index = 0; index < 3; index += 1) {
      const offset = side * (0.17 + index * 0.16);
      canvas.drawLine(cx + side * 0.48 - offset, cy + side * 0.48,
        cx + side * 0.48, cy + side * 0.48 - offset, paint);
    }
  } else if (icon === "spinner") {
    const RectF = Java.use("android.graphics.RectF");
    const inset = side * 0.12;
    const oval = RectF.$new(cx - side / 2 + inset, cy - side / 2 + inset,
      cx + side / 2 - inset, cy + side / 2 - inset);
    paint.setStrokeWidth(Math.max(2, side * 0.075));
    paint.setColor(trackColor);
    canvas.drawArc(oval, 0, 360, false, paint);
    paint.setColor(colorValue);
    canvas.drawArc(oval, -90, 96, false, paint);
  }
  return bitmap;
}

export interface IconButton {
  view: any;
  applyPalette: (palette: ChromePalette) => void;
  release: () => void;
}

export function createIconButton(
  context: any,
  icon: "close",
  description: string,
  palette: ChromePalette,
): IconButton {
  const JString = Java.use("java.lang.String");
  const ImageView = Java.use("android.widget.ImageView");
  const ScaleType = Java.use("android.widget.ImageView$ScaleType");
  const view = ImageView.$new(context);
  let bitmap = createIconBitmap(icon, palette.secondaryText, palette.secondaryText, 20, 20);
  view.setImageBitmap(bitmap);
  view.setScaleType(ScaleType.CENTER.value);
  view.setBackground(createPressedBackground(palette, true));
  view.setContentDescription(JString.$new(description));
  view.setClickable(true);
  view.setFocusable(false);
  return {
    view,
    applyPalette(next: ChromePalette): void {
      const previous = bitmap;
      bitmap = createIconBitmap(icon, next.secondaryText, next.secondaryText, 20, 20);
      view.setImageBitmap(bitmap);
      view.setBackground(createPressedBackground(next, true));
      previous.recycle();
    },
    release(): void { bitmap.recycle(); },
  };
}

export function createDecorativeIcon(
  context: any,
  icon: "handle" | "resize",
  palette: ChromePalette,
): { view: any; applyPalette: (next: ChromePalette) => void; release: () => void } {
  const ImageView = Java.use("android.widget.ImageView");
  const view = ImageView.$new(context);
  const width = icon === "handle" ? 44 : WINDOW_CONTROL_SIZE;
  const height = icon === "handle" ? 10 : WINDOW_CONTROL_SIZE;
  let bitmap = createIconBitmap(icon, palette.secondaryText, palette.secondaryText, width, height);
  view.setImageBitmap(bitmap);
  return {
    view,
    applyPalette(next: ChromePalette): void {
      const previous = bitmap;
      bitmap = createIconBitmap(icon, next.secondaryText, next.secondaryText, width, height);
      view.setImageBitmap(bitmap);
      previous.recycle();
    },
    release(): void { bitmap.recycle(); },
  };
}

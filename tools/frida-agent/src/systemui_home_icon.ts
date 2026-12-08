import Java from "frida-java-bridge";

const HOME_ICON_DAY_PNG_BASE64 = "__LINGFANS_HOME_ICON_DAY_PNG_BASE64__";
const HOME_ICON_NIGHT_PNG_BASE64 = "__LINGFANS_HOME_ICON_NIGHT_PNG_BASE64__";

const HOME_ICON_BITMAP_SIZE = 64;
export const HOME_ICON_VIEW_SIZE = 48;

let retainedDayBitmap: any | null = null;
let retainedNightBitmap: any | null = null;

type HomeIconLogger = (message: string) => void;

function decodeHomeIconBitmap(nightMode: boolean, log: HomeIconLogger): any | null {
  const cached = nightMode ? retainedNightBitmap : retainedDayBitmap;
  if (cached !== null) {
    return cached;
  }
  try {
    const Base64 = Java.use("android.util.Base64");
    const BitmapFactory = Java.use("android.graphics.BitmapFactory");
    const StringClass = Java.use("java.lang.String");
    const encoded = nightMode ? HOME_ICON_NIGHT_PNG_BASE64 : HOME_ICON_DAY_PNG_BASE64;
    const bytes = Base64.decode.overload("java.lang.String", "int").call(
      Base64,
      StringClass.$new(encoded),
      Base64.NO_WRAP.value,
    );
    const bitmap = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
    if (bitmap === null
        || Number(bitmap.getWidth()) !== HOME_ICON_BITMAP_SIZE
        || Number(bitmap.getHeight()) !== HOME_ICON_BITMAP_SIZE) {
      log(`home_icon_decode_failed night=${nightMode} reason=invalid_bitmap`);
      return null;
    }
    const retained = Java.retain(bitmap);
    if (nightMode) {
      retainedNightBitmap = retained;
    } else {
      retainedDayBitmap = retained;
    }
    return retained;
  } catch (error) {
    log(`home_icon_decode_failed night=${nightMode} error=${error}`);
    return null;
  }
}

export function createHomeIconView(
  context: any,
  nightMode: boolean,
  tag: string,
  log: HomeIconLogger,
): any | null {
  const bitmap = decodeHomeIconBitmap(nightMode, log);
  if (bitmap === null) {
    return null;
  }
  try {
    const ImageView = Java.use("android.widget.ImageView");
    const ScaleType = Java.use("android.widget.ImageView$ScaleType");
    const StringClass = Java.use("java.lang.String");
    const imageView = ImageView.$new(context);
    imageView.setScaleType(ScaleType.CENTER_INSIDE.value);
    imageView.setAdjustViewBounds(false);
    imageView.setImageBitmap(bitmap);
    imageView.setTag(StringClass.$new(tag));
    imageView.setClickable(false);
    imageView.setFocusable(false);
    return imageView;
  } catch (error) {
    log(`home_icon_view_create_failed night=${nightMode} error=${error}`);
    return null;
  }
}

export function replaceHomeIconBitmap(
  imageView: any,
  nightMode: boolean,
  reason: string,
  log: HomeIconLogger,
): boolean {
  const bitmap = decodeHomeIconBitmap(nightMode, log);
  if (bitmap === null) {
    return false;
  }
  try {
    const ImageView = Java.use("android.widget.ImageView");
    const target = Java.cast(imageView, ImageView);
    target.setImageBitmap(bitmap);
    target.invalidate();
    log(`home_icon_bitmap_applied reason=${reason} night=${nightMode}`);
    return true;
  } catch (error) {
    log(`home_icon_bitmap_apply_failed reason=${reason} night=${nightMode} error=${error}`);
    return false;
  }
}

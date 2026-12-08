import Java from "frida-java-bridge";
import {
  ChromePalette,
  createIconBitmap,
  resolveChromePalette,
} from "./system_alert_activityview_chrome.js";

export const TRANSITION_TAG = "lingfans_system_alert_activityview_transition";

export interface TransitionView {
  root: any;
  label: any;
  indicator: any;
  release: () => void;
  animator: any;
  applyTheme: () => void;
  retained: any[];
}

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(value, maximum));
}

export function createTransitionView(
  context: any,
  width: number,
  height: number,
  message: string,
): TransitionView {
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const LinearLayout = Java.use("android.widget.LinearLayout");
  const LinearLayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const TextView = Java.use("android.widget.TextView");
  const ImageView = Java.use("android.widget.ImageView");
  const Gravity = Java.use("android.view.Gravity");
  const JString = Java.use("java.lang.String");
  const TextUtilsTruncateAt = Java.use("android.text.TextUtils$TruncateAt");
  const ObjectAnimator = Java.use("android.animation.ObjectAnimator");
  const LinearInterpolator = Java.use("android.view.animation.LinearInterpolator");

  const minimumSide = Math.min(width, height);
  const progressSize = clamp(Math.floor(minimumSide * 0.13), 36, 58);
  const textSize = clamp(Math.floor(minimumSide * 0.05), 14, 18);
  const verticalGap = clamp(Math.floor(minimumSide * 0.04), 10, 18);
  const horizontalPadding = clamp(Math.floor(width * 0.08), 20, 64);
  let palette: ChromePalette = resolveChromePalette(context);

  const root = FrameLayout.$new(context);
  root.setTag(JString.$new(TRANSITION_TAG));
  root.setBackgroundColor(palette.surface);
  root.setClickable(true);
  root.setFocusable(true);
  root.setElevation(96);

  const content = LinearLayout.$new(context);
  content.setOrientation(LinearLayout.VERTICAL.value);
  content.setGravity(Gravity.CENTER.value);
  content.setPadding(horizontalPadding, 0, horizontalPadding, 0);

  const indicator = ImageView.$new(context);
  let indicatorBitmap = createIconBitmap(
    "spinner", palette.spinner, palette.spinnerTrack, progressSize, progressSize);
  indicator.setImageBitmap(indicatorBitmap);
  content.addView(indicator, LinearLayoutParams.$new(progressSize, progressSize));

  const rotationValues = Java.array("float", [0, 360]);
  const animator = ObjectAnimator.ofFloat.overload(
    "java.lang.Object", "java.lang.String", "[F")
    .call(ObjectAnimator, indicator, "rotation", rotationValues);
  animator.setDuration(850);
  animator.setRepeatCount(-1);
  animator.setInterpolator(LinearInterpolator.$new());
  animator.start();

  const label = TextView.$new(context);
  label.setText.overload("java.lang.CharSequence").call(label, JString.$new(message));
  label.setTextColor(palette.text);
  label.setTextSize.overload("float").call(label, textSize);
  label.setGravity(Gravity.CENTER.value);
  label.setSingleLine(true);
  label.setEllipsize(TextUtilsTruncateAt.END.value);
  const labelParams = LinearLayoutParams.$new(-1, -2);
  labelParams.topMargin.value = verticalGap;
  content.addView(label, labelParams);

  const contentParams = FrameLayoutParams.$new(-1, -2);
  contentParams.gravity.value = Gravity.CENTER.value;
  root.addView(content, contentParams);

  const TouchListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityTransitionTouch${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnTouchListener")],
    methods: { onTouch(): boolean { return true; } },
  });
  const touchListener = TouchListener.$new();
  root.setOnTouchListener(touchListener);
  const applyTheme = (): void => {
    palette = resolveChromePalette(context);
    root.setBackgroundColor(palette.surface);
    label.setTextColor(palette.text);
    const previous = indicatorBitmap;
    indicatorBitmap = createIconBitmap(
      "spinner", palette.spinner, palette.spinnerTrack, progressSize, progressSize);
    indicator.setImageBitmap(indicatorBitmap);
    previous.recycle();
  };
  const release = (): void => { indicatorBitmap.recycle(); };
  return {
    root,
    label,
    indicator,
    release,
    animator,
    applyTheme,
    retained: [touchListener, animator, indicatorBitmap],
  };
}

export function updateTransitionMessage(transition: TransitionView, message: string): void {
  const JString = Java.use("java.lang.String");
  transition.label.setText.overload("java.lang.CharSequence").call(
    transition.label, JString.$new(message));
}

export function removeTransitionView(parent: any, transition: TransitionView | null): void {
  if (transition === null) {
    return;
  }
  try {
    transition.animator.cancel();
  } catch (_error) {
    // The animation may already be detached after a window transaction.
  }
  try {
    parent.removeView(transition.root);
  } catch (_error) {
    // The parent window may already have been removed by a completed transaction.
  }
  transition.release();
}

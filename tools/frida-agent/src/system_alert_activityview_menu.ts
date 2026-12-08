import Java from "frida-java-bridge";
import {
  ChromePalette,
  createIconButton,
  createMenuBackground,
  createPressedBackground,
  resolveChromePalette,
} from "./system_alert_activityview_chrome.js";
import {
  DISPLAY_DENSITY_STEP,
  MAX_DISPLAY_DENSITY,
  MIN_DISPLAY_DENSITY,
  clampDisplayDensity,
} from "./system_alert_activityview_density.js";
import { LaunchTarget } from "./system_alert_activityview_targets.js";

export interface OverlayPopupMenu {
  popup: any;
  applyTheme: () => void;
  retained: any[];
}

export function createOverlayPopupMenu(
  context: any,
  target: LaunchTarget,
  anchor: any,
  screenBounds: { width: number; height: number },
  currentDensity: number,
  onSelect: () => void,
  onClose: () => void,
  onDensityChanged: (density: number) => void,
  onDismiss: () => void,
): OverlayPopupMenu {
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const TextView = Java.use("android.widget.TextView");
  const ImageView = Java.use("android.widget.ImageView");
  const ImageViewScaleType = Java.use("android.widget.ImageView$ScaleType");
  const SeekBar = Java.use("android.widget.SeekBar");
  const PopupWindow = Java.use("android.widget.PopupWindow");
  const Gravity = Java.use("android.view.Gravity");
  const ColorStateList = Java.use("android.content.res.ColorStateList");
  const JString = Java.use("java.lang.String");
  const TextUtilsTruncateAt = Java.use("android.text.TextUtils$TruncateAt");
  const MENU_WIDTH = Math.max(1, Math.min(300, screenBounds.width - 16));
  const MENU_HEIGHT = 224;
  let palette: ChromePalette = resolveChromePalette(context);
  let density = clampDisplayDensity(currentDensity);
  let syncingProgress = false;
  let released = false;
  const content = FrameLayout.$new(context);
  content.setBackground(createMenuBackground(palette));
  content.setElevation(20);

  const appIcon = ImageView.$new(context);
  try {
    const ComponentName = Java.use("android.content.ComponentName");
    appIcon.setImageDrawable(context.getPackageManager().getActivityIcon(
      ComponentName.$new(target.packageName, target.activityName)));
  } catch (_error) {
    appIcon.setImageDrawable(context.getPackageManager().getApplicationIcon(
      target.packageName));
  }
  appIcon.setScaleType(ImageViewScaleType.FIT_CENTER.value);
  const appIconParams = FrameLayoutParams.$new(32, 32);
  appIconParams.setMargins(12, 12, 0, 0);
  content.addView(appIcon, appIconParams);

  const appTitle = TextView.$new(context);
  appTitle.setText.overload("java.lang.CharSequence").call(
    appTitle, JString.$new(target.label));
  appTitle.setTextColor(palette.text);
  appTitle.setTextSize.overload("float").call(appTitle, 15);
  appTitle.setGravity(Gravity.CENTER_VERTICAL.value);
  appTitle.setSingleLine(true);
  appTitle.setEllipsize(TextUtilsTruncateAt.END.value);
  const appTitleParams = FrameLayoutParams.$new(-1, 56);
  appTitleParams.setMargins(54, 0, 52, 0);
  content.addView(appTitle, appTitleParams);

  const closeButton = createIconButton(context, "close", "关闭小窗", palette);
  const closeParams = FrameLayoutParams.$new(40, 40);
  closeParams.gravity.value = Gravity.RIGHT.value;
  closeParams.setMargins(0, 8, 8, 0);
  content.addView(closeButton.view, closeParams);

  const headerDivider = Java.use("android.view.View").$new(context);
  headerDivider.setBackgroundColor(palette.divider);
  const headerDividerParams = FrameLayoutParams.$new(-1, 1);
  headerDividerParams.setMargins(12, 56, 12, 0);
  content.addView(headerDivider, headerDividerParams);

  const item = TextView.$new(context);
  item.setText.overload("java.lang.CharSequence").call(item, JString.$new("切换应用"));
  item.setTextColor(palette.text);
  item.setTextSize.overload("float").call(item, 15);
  item.setGravity(Gravity.CENTER_VERTICAL.value);
  item.setPadding(16, 0, 16, 0);
  item.setBackground(createPressedBackground(palette));
  item.setContentDescription(JString.$new("切换应用"));
  const itemParams = FrameLayoutParams.$new(-1, 48);
  itemParams.setMargins(4, 57, 4, 0);
  content.addView(item, itemParams);

  const switchArrow = TextView.$new(context);
  switchArrow.setText.overload("java.lang.CharSequence").call(switchArrow, JString.$new(">"));
  switchArrow.setTextColor(palette.secondaryText);
  switchArrow.setTextSize.overload("float").call(switchArrow, 18);
  switchArrow.setGravity(Gravity.CENTER.value);
  const switchArrowParams = FrameLayoutParams.$new(40, 48);
  switchArrowParams.gravity.value = Gravity.RIGHT.value;
  switchArrowParams.setMargins(0, 57, 8, 0);
  content.addView(switchArrow, switchArrowParams);

  const divider = Java.use("android.view.View").$new(context);
  divider.setBackgroundColor(palette.divider);
  const dividerParams = FrameLayoutParams.$new(-1, 1);
  dividerParams.setMargins(12, 105, 12, 0);
  content.addView(divider, dividerParams);

  const densityTitle = TextView.$new(context);
  densityTitle.setText.overload("java.lang.CharSequence").call(
    densityTitle, JString.$new("显示缩放"));
  densityTitle.setTextColor(palette.secondaryText);
  densityTitle.setTextSize.overload("float").call(densityTitle, 12);
  densityTitle.setGravity(Gravity.CENTER_VERTICAL.value);
  const densityTitleParams = FrameLayoutParams.$new(-1, 26);
  densityTitleParams.setMargins(16, 106, 16, 0);
  content.addView(densityTitle, densityTitleParams);

  const createStepButton = (text: string, description: string): any => {
    const button = TextView.$new(context);
    button.setText.overload("java.lang.CharSequence").call(button, JString.$new(text));
    button.setTextColor(palette.text);
    button.setTextSize.overload("float").call(button, 22);
    button.setGravity(Gravity.CENTER.value);
    button.setBackground(createPressedBackground(palette));
    button.setContentDescription(JString.$new(description));
    button.setClickable(true);
    return button;
  };
  const decrease = createStepButton("-", "降低显示缩放");
  const increase = createStepButton("+", "提高显示缩放");
  const decreaseParams = FrameLayoutParams.$new(40, 40);
  decreaseParams.setMargins(8, 132, 0, 0);
  content.addView(decrease, decreaseParams);
  const increaseParams = FrameLayoutParams.$new(40, 40);
  increaseParams.gravity.value = Gravity.RIGHT.value;
  increaseParams.setMargins(0, 132, 8, 0);
  content.addView(increase, increaseParams);

  const densityValue = TextView.$new(context);
  densityValue.setTextColor(palette.text);
  densityValue.setTextSize.overload("float").call(densityValue, 14);
  densityValue.setGravity(Gravity.CENTER.value);
  const densityValueParams = FrameLayoutParams.$new(-1, 40);
  densityValueParams.setMargins(48, 132, 48, 0);
  content.addView(densityValue, densityValueParams);

  const seekBar = SeekBar.$new(context);
  seekBar.setMax(MAX_DISPLAY_DENSITY - MIN_DISPLAY_DENSITY);
  seekBar.setProgress(density - MIN_DISPLAY_DENSITY);
  seekBar.setContentDescription(JString.$new("显示缩放"));
  const seekParams = FrameLayoutParams.$new(-1, 40);
  seekParams.setMargins(8, 172, 8, 0);
  content.addView(seekBar, seekParams);

  const applyControlState = (): void => {
    densityValue.setText.overload("java.lang.CharSequence").call(
      densityValue, JString.$new(`${density} DPI`));
    decrease.setEnabled(density > MIN_DISPLAY_DENSITY);
    increase.setEnabled(density < MAX_DISPLAY_DENSITY);
    decrease.setAlpha(density > MIN_DISPLAY_DENSITY ? 1 : 0.38);
    increase.setAlpha(density < MAX_DISPLAY_DENSITY ? 1 : 0.38);
    if (Number(seekBar.getProgress()) !== density - MIN_DISPLAY_DENSITY) {
      syncingProgress = true;
      seekBar.setProgress(density - MIN_DISPLAY_DENSITY);
      syncingProgress = false;
    }
  };
  const setDensity = (next: number): void => {
    const normalized = clampDisplayDensity(next);
    if (normalized === density) {
      applyControlState();
      return;
    }
    density = normalized;
    applyControlState();
    onDensityChanged(density);
  };
  applyControlState();

  // Keep the toolbar popup non-focusable so it cannot change the focused
  // window and force the OEM sidebar/navigation bar to become visible.
  const popup = PopupWindow.$new(content, MENU_WIDTH, MENU_HEIGHT, false);
  popup.setOutsideTouchable(true);
  popup.setBackgroundDrawable(createMenuBackground(palette));
  popup.setElevation(20);

  const ItemListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewMenuItem${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick(): void { onSelect(); } },
  });
  const itemListener = ItemListener.$new();
  item.setOnClickListener(itemListener);
  const CloseListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewMenuClose${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: {
      onClick(): void {
        popup.dismiss();
        onClose();
      },
    },
  });
  const closeListener = CloseListener.$new();
  closeButton.view.setOnClickListener(closeListener);
  const DecreaseListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewDensityDown${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick(): void { setDensity(density - DISPLAY_DENSITY_STEP); } },
  });
  const decreaseListener = DecreaseListener.$new();
  decrease.setOnClickListener(decreaseListener);
  const IncreaseListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewDensityUp${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick(): void { setDensity(density + DISPLAY_DENSITY_STEP); } },
  });
  const increaseListener = IncreaseListener.$new();
  increase.setOnClickListener(increaseListener);
  const SeekListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewDensitySeek${Process.id}_${Date.now()}`,
    implements: [Java.use("android.widget.SeekBar$OnSeekBarChangeListener")],
    methods: {
      onProgressChanged(_seekBar: any, progress: number, fromUser: boolean): void {
        if (!fromUser || syncingProgress) {
          return;
        }
        const rawDensity = MIN_DISPLAY_DENSITY + Number(progress);
        setDensity(Math.round(rawDensity / 10) * 10);
      },
      onStartTrackingTouch(_seekBar: any): void {},
      onStopTrackingTouch(_seekBar: any): void {},
    },
  });
  const seekListener = SeekListener.$new();
  seekBar.setOnSeekBarChangeListener(seekListener);
  const DismissListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewMenuDismiss${Process.id}_${Date.now()}`,
    implements: [Java.use("android.widget.PopupWindow$OnDismissListener")],
    methods: {
      onDismiss(): void {
        if (!released) {
          released = true;
          closeButton.release();
        }
        onDismiss();
      },
    },
  });
  const dismissListener = DismissListener.$new();
  popup.setOnDismissListener(dismissListener);

  const menu: OverlayPopupMenu = {
    popup,
    applyTheme(): void {
      palette = resolveChromePalette(context);
      content.setBackground(createMenuBackground(palette));
      appTitle.setTextColor(palette.text);
      closeButton.applyPalette(palette);
      headerDivider.setBackgroundColor(palette.divider);
      item.setTextColor(palette.text);
      item.setBackground(createPressedBackground(palette));
      switchArrow.setTextColor(palette.secondaryText);
      divider.setBackgroundColor(palette.divider);
      densityTitle.setTextColor(palette.secondaryText);
      densityValue.setTextColor(palette.text);
      decrease.setTextColor(palette.text);
      increase.setTextColor(palette.text);
      decrease.setBackground(createPressedBackground(palette));
      increase.setBackground(createPressedBackground(palette));
      const accent = (ColorStateList.valueOf as any)(palette.selected);
      const track = (ColorStateList.valueOf as any)(palette.divider);
      seekBar.setProgressTintList(accent);
      seekBar.setThumbTintList(accent);
      seekBar.setProgressBackgroundTintList(track);
      popup.setBackgroundDrawable(createMenuBackground(palette));
    },
    retained: [
      content, appIcon, appTitle, closeButton, headerDivider, item, switchArrow,
      divider, densityTitle,
      decrease, increase, densityValue, seekBar, itemListener, closeListener,
      decreaseListener, increaseListener, seekListener, dismissListener,
    ],
  };
  menu.applyTheme();
  const location = Java.array("int", [0, 0]);
  anchor.getLocationOnScreen(location);
  const anchorX = Number(location[0]);
  const anchorY = Number(location[1]);
  const anchorWidth = Math.max(1, Number(anchor.getWidth()));
  const anchorHeight = Math.max(1, Number(anchor.getHeight()));
  const menuX = Math.round(Math.max(8, Math.min(
    anchorX + anchorWidth / 2 - MENU_WIDTH / 2,
    screenBounds.width - MENU_WIDTH - 8,
  )));
  const belowY = anchorY + anchorHeight + 4;
  const aboveY = anchorY - MENU_HEIGHT - 4;
  const menuY = belowY + MENU_HEIGHT <= screenBounds.height - 8
    ? belowY : Math.max(8, aboveY);
  popup.showAtLocation(anchor, Gravity.TOP.value | Gravity.LEFT.value, menuX, menuY);
  return menu;
}

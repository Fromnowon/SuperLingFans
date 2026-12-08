import Java from "frida-java-bridge";
import { LaunchTarget, componentKey } from "./system_alert_activityview_targets.js";
import {
  ChromePalette,
  WINDOW_CONTROL_SIZE,
  WINDOW_DIVIDER_HEIGHT,
  WINDOW_HEADER_HEIGHT,
  createDecorativeIcon,
  createIconButton,
  createOpaqueSurfaceBackground,
  createPressedBackground,
  createSelectedBackground,
  resolveChromePalette,
} from "./system_alert_activityview_chrome.js";
import {
  TransitionView,
  createTransitionView,
  removeTransitionView,
  updateTransitionMessage,
} from "./system_alert_activityview_transition.js";

const CELL_MIN_WIDTH = 150;
const MIN_COLUMNS = 2;
const MAX_COLUMNS = 6;

export interface PickerGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PickerView {
  root: any;
  params: any;
  retained: any[];
  columns: number;
  iconSize: number;
  night: boolean;
  startPopulation: () => void;
  stopPopulation: () => void;
  applyTheme: () => void;
  release: () => void;
}

export function schedulePickerPopulation(
  picker: PickerView,
  isActive: () => boolean,
): void {
  setTimeout(() => {
    Java.scheduleOnMainThread(() => {
      if (isActive()) {
        picker.startPopulation();
      }
    });
  }, 32);
}

export function showPickerTransition(
  context: any,
  pickerRoot: any,
  geometry: PickerGeometry,
  message: string,
): TransitionView {
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const transition = createTransitionView(
    context, geometry.width, geometry.height, message);
  pickerRoot.addView(transition.root, FrameLayoutParams.$new(-1, -1));
  return transition;
}

export function updatePickerTransition(
  transition: TransitionView,
  message: string,
): void {
  updateTransitionMessage(transition, message);
}

export function hidePickerTransition(pickerRoot: any, transition: TransitionView | null): void {
  removeTransitionView(pickerRoot, transition);
}

interface PickerCallbacks {
  onClose: () => void;
  onSelect: (target: LaunchTarget) => void;
}

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(value, maximum));
}

function loadTargetIcon(packageManager: any, target: LaunchTarget): any {
  try {
    const ComponentName = Java.use("android.content.ComponentName");
    return packageManager.getActivityIcon(
      ComponentName.$new(target.packageName, target.activityName));
  } catch (_activityIconError) {
    try {
      return packageManager.getApplicationIcon(target.packageName);
    } catch (_applicationIconError) {
      return packageManager.getDefaultActivityIcon();
    }
  }
}

export function createPickerView(
  context: any,
  geometry: PickerGeometry,
  targets: LaunchTarget[],
  selectedTarget: LaunchTarget | null,
  windowType: number,
  windowFlags: number,
  tag: string,
  log: (message: string) => void,
  callbacks: PickerCallbacks,
): PickerView {
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const LinearLayout = Java.use("android.widget.LinearLayout");
  const LinearLayoutParams = Java.use("android.widget.LinearLayout$LayoutParams");
  const GridLayout = Java.use("android.widget.GridLayout");
  const GridLayoutParams = Java.use("android.widget.GridLayout$LayoutParams");
  const ImageView = Java.use("android.widget.ImageView");
  const ImageViewScaleType = Java.use("android.widget.ImageView$ScaleType");
  const ScrollView = Java.use("android.widget.ScrollView");
  const TextView = Java.use("android.widget.TextView");
  const WindowManagerLayoutParams = Java.use("android.view.WindowManager$LayoutParams");
  const PixelFormat = Java.use("android.graphics.PixelFormat");
  const Gravity = Java.use("android.view.Gravity");
  const Color = Java.use("android.graphics.Color");
  const JString = Java.use("java.lang.String");
  const TextUtilsTruncateAt = Java.use("android.text.TextUtils$TruncateAt");

  let palette: ChromePalette = resolveChromePalette(context);
  const root = FrameLayout.$new(context);
  root.setTag(tag);
  root.setBackground(createOpaqueSurfaceBackground(palette));
  root.setClipToOutline(true);
  root.setElevation(24);

  const title = TextView.$new(context);
  title.setText.overload("java.lang.CharSequence").call(title, JString.$new("选择应用"));
  title.setTextColor(palette.text);
  title.setTextSize.overload("float").call(title, 15);
  title.setGravity(Gravity.CENTER_VERTICAL.value);
  title.setPadding(16, 4, WINDOW_CONTROL_SIZE + 8, 0);
  title.setSingleLine(true);
  title.setEllipsize(TextUtilsTruncateAt.END.value);
  root.addView(title, FrameLayoutParams.$new(-1, WINDOW_HEADER_HEIGHT));

  const handle = createDecorativeIcon(context, "handle", palette);
  const handleParams = FrameLayoutParams.$new(44, 10);
  handleParams.gravity.value = Gravity.TOP.value | Gravity.CENTER_HORIZONTAL.value;
  root.addView(handle.view, handleParams);

  const closeButton = createIconButton(context, "close", "关闭应用选择", palette);
  const closeParams = FrameLayoutParams.$new(WINDOW_CONTROL_SIZE, WINDOW_HEADER_HEIGHT);
  closeParams.gravity.value = Gravity.TOP.value | Gravity.RIGHT.value;
  closeParams.rightMargin.value = 8;
  root.addView(closeButton.view, closeParams);

  const divider = Java.use("android.view.View").$new(context);
  divider.setBackgroundColor(palette.divider);
  const dividerParams = FrameLayoutParams.$new(-1, WINDOW_DIVIDER_HEIGHT);
  dividerParams.gravity.value = Gravity.TOP.value;
  dividerParams.topMargin.value = WINDOW_HEADER_HEIGHT - WINDOW_DIVIDER_HEIGHT;
  root.addView(divider, dividerParams);

  const columns = clamp(
    Math.floor((geometry.width - 16) / CELL_MIN_WIDTH), MIN_COLUMNS, MAX_COLUMNS);
  const cellOuterWidth = Math.floor((geometry.width - 16) / columns);
  const compact = geometry.height <= 320;
  const iconSize = clamp(Math.floor(cellOuterWidth * 0.48), 44, compact ? 60 : 76);
  const cellHeight = iconSize + (compact ? 46 : 54);
  const grid = GridLayout.$new(context);
  grid.setColumnCount(columns);
  grid.setUseDefaultMargins(false);
  grid.setPadding(8, 8, 8, 8);
  const scroll = ScrollView.$new(context);
  scroll.setFillViewport(true);
  scroll.setBackgroundColor(Color.TRANSPARENT.value);
  scroll.addView(grid, FrameLayoutParams.$new(-1, -2));
  const scrollParams = FrameLayoutParams.$new(-1, -1);
  scrollParams.topMargin.value = WINDOW_HEADER_HEIGHT;
  root.addView(scroll, scrollParams);

  const loadingLabel = TextView.$new(context);
  loadingLabel.setText.overload("java.lang.CharSequence").call(
    loadingLabel, JString.$new("正在加载应用…"));
  loadingLabel.setTextColor(palette.secondaryText);
  loadingLabel.setTextSize.overload("float").call(loadingLabel, 14);
  loadingLabel.setGravity(Gravity.CENTER.value);
  const loadingParams = FrameLayoutParams.$new(-1, -1);
  loadingParams.topMargin.value = WINDOW_HEADER_HEIGHT;
  root.addView(loadingLabel, loadingParams);

  const CloseListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityPickerClose${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: { onClick(): void { callbacks.onClose(); } },
  });
  const closeListener = CloseListener.$new();
  closeButton.view.setOnClickListener(closeListener);

  const SelectListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityPickerItem${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.View$OnClickListener")],
    methods: {
      onClick(view: any): void {
        const key = String(view.getTag());
        const target = targets.find((candidate) => componentKey(candidate) === key);
        if (target !== undefined) {
          callbacks.onSelect(target);
        }
      },
    },
  });
  const selectListener = SelectListener.$new();
  const packageManager = context.getPackageManager();
  const themedCells: Array<{ view: any; label: any; selected: boolean }> = [];
  const retained: any[] = [closeListener, selectListener, closeButton, handle, themedCells];
  let populationHandler: any | null = null;
  let populationRunnable: any | null = null;
  let populationStarted = false;
  let populationStopped = false;
  let released = false;

  const addTargetCell = (target: LaunchTarget): void => {
    const cell = LinearLayout.$new(context);
    cell.setOrientation(LinearLayout.VERTICAL.value);
    cell.setGravity(Gravity.CENTER.value);
    cell.setPadding(6, 8, 6, 4);
    cell.setTag(JString.$new(componentKey(target)));
    cell.setContentDescription(JString.$new(target.label));
    cell.setClickable(true);
    cell.setFocusable(false);
    const selected = selectedTarget !== null
      && componentKey(selectedTarget) === componentKey(target);
    if (selected) {
      cell.setBackground(createSelectedBackground(palette));
    } else {
      cell.setBackground(createPressedBackground(palette));
    }

    const icon = ImageView.$new(context);
    icon.setImageDrawable(loadTargetIcon(packageManager, target));
    icon.setScaleType(ImageViewScaleType.FIT_CENTER.value);
    icon.setDuplicateParentStateEnabled(true);
    cell.addView(icon, LinearLayoutParams.$new(iconSize, iconSize));

    const label = TextView.$new(context);
    label.setText.overload("java.lang.CharSequence").call(label, JString.$new(target.label));
    label.setTextColor(palette.text);
    label.setTextSize.overload("float").call(label, geometry.width <= 480 ? 13 : 15);
    label.setGravity(Gravity.CENTER.value);
    label.setSingleLine(true);
    label.setEllipsize(TextUtilsTruncateAt.END.value);
    label.setPadding(2, 4, 2, 0);
    cell.addView(label, LinearLayoutParams.$new(-1, compact ? 30 : 34));

    const cellParams = GridLayoutParams.$new();
    cellParams.width.value = cellOuterWidth - 12;
    cellParams.height.value = cellHeight;
    cellParams.setMargins(6, 4, 6, 4);
    grid.addView(cell, cellParams);
    cell.setOnClickListener(selectListener);
    themedCells.push({ view: cell, label, selected });
  };

  const startPopulation = (): void => {
    if (populationStarted || released) {
      return;
    }
    populationStarted = true;
    const startedAt = Date.now();
    log(`picker_population_started count=${targets.length} batch=${columns}`);
    let nextIndex = 0;
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    populationHandler = Handler.$new(Looper.getMainLooper());
    const PopulateRunnable = Java.registerClass({
      name: `com.lingfans.probe.AlertActivityPickerPopulate${Process.id}_${Date.now()}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: {
        run(): void {
          if (released || populationStopped) {
            return;
          }
          const batchEnd = Math.min(nextIndex + columns, targets.length);
          while (nextIndex < batchEnd) {
            addTargetCell(targets[nextIndex]);
            nextIndex += 1;
          }
          if (nextIndex < targets.length) {
            populationHandler.postDelayed(populationRunnable, 16);
            return;
          }
          loadingLabel.setVisibility(8);
          log(`picker_population_complete count=${targets.length}`
            + ` elapsed_ms=${Date.now() - startedAt}`);
        },
      },
    });
    populationRunnable = PopulateRunnable.$new();
    retained.push(populationHandler, populationRunnable);
    populationHandler.postDelayed(populationRunnable, 16);
  };
  const stopPopulation = (): void => {
    populationStopped = true;
    if (populationHandler !== null && populationRunnable !== null) {
      populationHandler.removeCallbacks(populationRunnable);
    }
  };

  const params = WindowManagerLayoutParams.$new(
    geometry.width, geometry.height, windowType, windowFlags, PixelFormat.TRANSLUCENT.value);
  params.gravity.value = Gravity.TOP.value | Gravity.LEFT.value;
  params.x.value = geometry.x;
  params.y.value = geometry.y;
  params.setTitle(JString.$new("LingFansActivityViewPicker"));
  const applyTheme = (): void => {
    palette = resolveChromePalette(context);
    root.setBackground(createOpaqueSurfaceBackground(palette));
    title.setTextColor(palette.text);
    loadingLabel.setTextColor(palette.secondaryText);
    divider.setBackgroundColor(palette.divider);
    handle.applyPalette(palette);
    closeButton.applyPalette(palette);
    for (const themedCell of themedCells) {
      themedCell.label.setTextColor(palette.text);
      themedCell.view.setBackground(themedCell.selected
        ? createSelectedBackground(palette)
        : createPressedBackground(palette));
    }
  };
  const release = (): void => {
    released = true;
    stopPopulation();
    handle.release();
    closeButton.release();
  };
  return {
    root,
    params,
    retained,
    columns,
    iconSize,
    night: palette.night,
    startPopulation,
    stopPopulation,
    applyTheme,
    release,
  };
}

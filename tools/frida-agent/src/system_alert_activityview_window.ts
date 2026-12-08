import Java from "frida-java-bridge";
import {
  EmbeddedActivityHost,
  EmbeddedActivityHostCallbacks,
  createEmbeddedActivityHost,
} from "./system_alert_activityview_host.js";
import {
  ChromePalette,
  WINDOW_CONTROL_SIZE,
  WINDOW_HANDLE_TOP_MARGIN,
  WINDOW_HANDLE_TOUCH_HEIGHT,
  WINDOW_HANDLE_TOUCH_WIDTH,
  createDecorativeIcon,
  createHandleBackground,
  createHandleLineBackground,
  createSurfaceBackground,
  resolveChromePalette,
} from "./system_alert_activityview_chrome.js";

export interface OverlayWindowChrome {
  applyTheme: () => void;
  release: () => void;
}

export interface OverlayWindowContent {
  root: any;
  activityView: EmbeddedActivityHost;
  handleView: any;
  resizeView: any;
  chrome: OverlayWindowChrome;
}

export function createOverlayWindowContent(
  context: any,
  callback: EmbeddedActivityHostCallbacks,
  rootTag: string,
  activityViewTag: string,
  log: (message: string) => void,
): OverlayWindowContent {
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const Gravity = Java.use("android.view.Gravity");
  const Color = Java.use("android.graphics.Color");
  const JString = Java.use("java.lang.String");
  let palette: ChromePalette = resolveChromePalette(context);

  const root = FrameLayout.$new(context);
  root.setTag(rootTag);
  root.setBackground(createSurfaceBackground(palette));
  root.setClipToOutline(true);
  root.setElevation(24);

  log("overlay_stage=create_activity_view");
  const activityView = createEmbeddedActivityHost(context, callback, log);
  activityView.view.setTag(activityViewTag);
  activityView.view.setBackgroundColor(Color.TRANSPARENT.value);
  const activityViewParams = FrameLayoutParams.$new(-1, -1);
  root.addView(activityView.view, activityViewParams);

  const handleView = FrameLayout.$new(context);
  handleView.setContentDescription(JString.$new("悬浮画中画菜单"));
  handleView.setAlpha(0.66);
  handleView.setClickable(true);
  handleView.setFocusable(true);
  handleView.setElevation(48);
  const handleCapsule = Java.use("android.view.View").$new(context);
  handleCapsule.setBackground(createHandleBackground(palette));
  const capsuleParams = FrameLayoutParams.$new(72, 17);
  capsuleParams.gravity.value = Gravity.CENTER.value;
  handleView.addView(handleCapsule, capsuleParams);
  const handleLine = Java.use("android.view.View").$new(context);
  handleLine.setBackground(createHandleLineBackground(palette));
  const lineParams = FrameLayoutParams.$new(56, 5);
  lineParams.gravity.value = Gravity.CENTER.value;
  handleView.addView(handleLine, lineParams);
  const handleParams = FrameLayoutParams.$new(
    WINDOW_HANDLE_TOUCH_WIDTH, WINDOW_HANDLE_TOUCH_HEIGHT);
  handleParams.gravity.value = Gravity.TOP.value | Gravity.CENTER_HORIZONTAL.value;
  handleParams.topMargin.value = WINDOW_HANDLE_TOP_MARGIN;
  root.addView(handleView, handleParams);

  const resize = createDecorativeIcon(context, "resize", palette);
  resize.view.setContentDescription(JString.$new("调整小窗大小"));
  const resizeParams = FrameLayoutParams.$new(WINDOW_CONTROL_SIZE, WINDOW_CONTROL_SIZE);
  resizeParams.gravity.value = Gravity.BOTTOM.value | Gravity.RIGHT.value;
  root.addView(resize.view, resizeParams);

  const chrome: OverlayWindowChrome = {
    applyTheme(): void {
      palette = resolveChromePalette(context);
      root.setBackground(createSurfaceBackground(palette));
      handleCapsule.setBackground(createHandleBackground(palette));
      handleLine.setBackground(createHandleLineBackground(palette));
      resize.applyPalette(palette);
    },
    release(): void {
      resize.release();
    },
  };
  return {
    root,
    activityView,
    handleView,
    resizeView: resize.view,
    chrome,
  };
}

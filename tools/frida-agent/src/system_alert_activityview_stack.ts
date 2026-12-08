import Java from "frida-java-bridge";
import { PickerGeometry } from "./system_alert_activityview_picker.js";

export const OVERLAY_STACK_TAG = "lingfans_system_alert_activityview_stack";
const FLAG_LAYOUT_NO_LIMITS = 0x00000200;

interface StackEntry {
  view: any;
  geometry: PickerGeometry;
  setSurfaceLayer: (layer: number) => boolean;
}

export interface OverlayWindowStack {
  root: any;
  add: (view: any, layoutParams: any, geometry: PickerGeometry,
    setSurfaceLayer: (layer: number) => boolean) => void;
  update: (view: any, layoutParams: any, geometry: PickerGeometry) => void;
  promote: (view: any) => void;
  refreshSurfaceLayers: () => void;
  remove: (view: any) => void;
  isEmpty: () => boolean;
  release: () => void;
  retained: any[];
}

export function createOverlayWindowStack(
  context: any,
  windowManager: any,
  width: number,
  height: number,
  windowType: number,
  windowFlags: number,
  addWindow: (windowManager: any, view: any, params: any) => void,
  removeWindow: (windowManager: any, view: any) => void,
  log: (message: string) => void,
): OverlayWindowStack {
  const FrameLayout = Java.use("android.widget.FrameLayout");
  const WindowManagerLayoutParams = Java.use("android.view.WindowManager$LayoutParams");
  const PixelFormat = Java.use("android.graphics.PixelFormat");
  const Gravity = Java.use("android.view.Gravity");
  const JString = Java.use("java.lang.String");
  const root = FrameLayout.$new(context);
  root.setTag(OVERLAY_STACK_TAG);
  root.setClipChildren(false);
  root.setClipToPadding(false);
  const entries: StackEntry[] = [];
  let lastOriginX: number | null = null;
  let lastOriginY: number | null = null;

  const rootScreenOrigin = (): { x: number; y: number } => {
    const location = Java.array("int", [0, 0]);
    root.getLocationOnScreen(location);
    return { x: Number(location[0]), y: Number(location[1]) };
  };

  const PositionSyncRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewPositionSync${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        const origin = rootScreenOrigin();
        for (const entry of entries) {
          entry.view.setX(entry.geometry.x - origin.x);
          entry.view.setY(entry.geometry.y - origin.y);
        }
        if (origin.x !== lastOriginX || origin.y !== lastOriginY) {
          lastOriginX = origin.x;
          lastOriginY = origin.y;
          log(`overlay_stack_origin x=${origin.x} y=${origin.y}`);
        }
      },
    },
  });
  const positionSyncRunnable = PositionSyncRunnable.$new();
  const schedulePositionSync = (): void => {
    root.removeCallbacks(positionSyncRunnable);
    root.post(positionSyncRunnable);
  };

  const syncSurfaceLayers = (): void => {
    const firstLayer = -entries.length;
    const results = entries.map((entry, index) =>
      entry.setSurfaceLayer(firstLayer + index));
    log(`overlay_surface_layers order=${entries.map((_entry, index) =>
      firstLayer + index).join(",")} applied=${results.join(",")}`);
  };

  const LayerSyncRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewLayerSync${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        syncSurfaceLayers();
      },
    },
  });
  const layerSyncRunnable = LayerSyncRunnable.$new();
  const scheduleSurfaceLayerSync = (): void => {
    root.removeCallbacks(layerSyncRunnable);
    root.post(layerSyncRunnable);
  };

  const InsetsListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewStackInsets${Process.id}_${Date.now()}`,
    implements: [Java.use(
      "android.view.ViewTreeObserver$OnComputeInternalInsetsListener")],
    methods: {
      onComputeInternalInsets(info: any): void {
        info.setTouchableInsets(3);
        const region = info.touchableRegion.value;
        region.setEmpty();
        const origin = rootScreenOrigin();
        for (const entry of entries) {
          const geometry = entry.geometry;
          region.op(
            geometry.x - origin.x,
            geometry.y - origin.y,
            geometry.x - origin.x + geometry.width,
            geometry.y - origin.y + geometry.height,
            Java.use("android.graphics.Region$Op").UNION.value,
          );
        }
      },
    },
  });
  const insetsListener = InsetsListener.$new();
  root.getViewTreeObserver().addOnComputeInternalInsetsListener(insetsListener);

  const params = WindowManagerLayoutParams.$new(
    width,
    height,
    windowType,
    windowFlags,
    PixelFormat.TRANSLUCENT.value,
  );
  params.flags.value = Number(params.flags.value) | FLAG_LAYOUT_NO_LIMITS;
  params.gravity.value = Gravity.TOP.value | Gravity.LEFT.value;
  params.x.value = 0;
  params.y.value = 0;
  params.setTitle(JString.$new("LingFansActivityViewStack"));
  addWindow(windowManager, root, params);
  log(`overlay_stack_added width=${width} height=${height}`);

  return {
    root,
    add(view: any, childParams: any, geometry: PickerGeometry,
      setSurfaceLayer: (layer: number) => boolean): void {
      childParams.width.value = geometry.width;
      childParams.height.value = geometry.height;
      const origin = rootScreenOrigin();
      view.setX(geometry.x - origin.x);
      view.setY(geometry.y - origin.y);
      root.addView(view, childParams);
      entries.push({ view, geometry: { ...geometry }, setSurfaceLayer });
      root.requestLayout();
      schedulePositionSync();
      scheduleSurfaceLayerSync();
    },
    update(view: any, layoutParams: any, geometry: PickerGeometry): void {
      layoutParams.width.value = geometry.width;
      layoutParams.height.value = geometry.height;
      const origin = rootScreenOrigin();
      view.setX(geometry.x - origin.x);
      view.setY(geometry.y - origin.y);
      view.setLayoutParams(layoutParams);
      const entry = entries.find((item) => item.view === view);
      if (entry !== undefined) {
        entry.geometry = { ...geometry };
      }
      root.requestLayout();
      schedulePositionSync();
      scheduleSurfaceLayerSync();
    },
    promote(view: any): void {
      const index = entries.findIndex((item) => item.view === view);
      if (index < 0 || index === entries.length - 1) {
        return;
      }
      const entry = entries.splice(index, 1)[0];
      entries.push(entry);
      view.bringToFront();
      root.invalidate();
      syncSurfaceLayers();
      scheduleSurfaceLayerSync();
    },
    refreshSurfaceLayers(): void {
      syncSurfaceLayers();
      scheduleSurfaceLayerSync();
    },
    remove(view: any): void {
      const index = entries.findIndex((item) => item.view === view);
      if (index >= 0) {
        entries.splice(index, 1);
      }
      root.removeView(view);
      root.requestLayout();
      scheduleSurfaceLayerSync();
    },
    isEmpty(): boolean {
      return entries.length === 0;
    },
    release(): void {
      try {
        root.removeCallbacks(layerSyncRunnable);
        root.removeCallbacks(positionSyncRunnable);
        root.getViewTreeObserver().removeOnComputeInternalInsetsListener(insetsListener);
      } catch (_error) {
        // The observer may already be detached during host reinjection cleanup.
      }
      removeWindow(windowManager, root);
      entries.splice(0, entries.length);
      log("overlay_stack_removed");
    },
    retained: [insetsListener, params, layerSyncRunnable, positionSyncRunnable],
  };
}

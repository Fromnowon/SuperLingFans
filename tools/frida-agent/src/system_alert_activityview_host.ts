import Java from "frida-java-bridge";

export type HostLog = (message: string) => void;

export interface EmbeddedActivityHost {
  view: any;
  getDisplayId: () => number;
  startActivity: (intent: any) => void;
  setSurfaceLayer: (layer: number) => boolean;
  resize: (width: number, height: number, density: number) => boolean;
  release: () => void;
}

export interface EmbeddedActivityHostCallbacks {
  onReady: (host: EmbeddedActivityHost) => void;
  onDestroyed: (host: EmbeddedActivityHost) => void;
  onInteraction?: () => void;
}

export type EmbeddedActivityHostFactory = (
  context: any,
  callbacks: EmbeddedActivityHostCallbacks,
  log: HostLog,
) => EmbeddedActivityHost;

let registeredFactory: EmbeddedActivityHostFactory | null = null;

function hiddenFieldValue(instance: any, name: string): any {
  const directField = instance[name];
  if (directField !== undefined && directField !== null && "value" in directField) {
    return directField.value;
  }
  const field = instance.getClass().getDeclaredField(name);
  field.setAccessible(true);
  return field.get(instance);
}

function setHiddenFieldValue(instance: any, name: string, value: any): void {
  const directField = instance[name];
  if (directField !== undefined && directField !== null && "value" in directField) {
    directField.value = value;
    return;
  }
  const field = instance.getClass().getDeclaredField(name);
  field.setAccessible(true);
  field.set(instance, value);
}

export function registerEmbeddedActivityHostFactory(
  factory: EmbeddedActivityHostFactory,
): void {
  registeredFactory = factory;
}

function createNativeActivityHost(
  context: any,
  callbacks: EmbeddedActivityHostCallbacks,
  log: HostLog,
): EmbeddedActivityHost {
  const ActivityView = Java.use("android.app.ActivityView");
  const VirtualDisplay = Java.use("android.hardware.display.VirtualDisplay");
  const StateCallback = Java.use("android.app.ActivityView$StateCallback");
  const view = ActivityView.$new(context);
  let released = false;
  let host: EmbeddedActivityHost;
  let callback: any = null;
  let readyHandler: any = null;
  let readyRunnable: any = null;
  let pollingReadyNotified = false;
  host = {
    view,
    getDisplayId(): number {
      const rawVirtualDisplay = hiddenFieldValue(view, "mVirtualDisplay");
      const virtualDisplay = rawVirtualDisplay === null
        ? null : Java.cast(rawVirtualDisplay, VirtualDisplay);
      return virtualDisplay === null
        ? -1 : Number(virtualDisplay.getDisplay().getDisplayId());
    },
    startActivity(intent: any): void {
      view.startActivity.overload("android.content.Intent").call(view, intent);
    },
    setSurfaceLayer(layer: number): boolean {
      try {
        const surfaceView = hiddenFieldValue(view, "mSurfaceView");
        if (surfaceView === null) {
          return false;
        }
        const rawSurfaceControl = hiddenFieldValue(surfaceView, "mSurfaceControl");
        if (rawSurfaceControl === null) {
          return false;
        }
        const SurfaceControl = Java.use("android.view.SurfaceControl");
        const surfaceControl = Java.cast(rawSurfaceControl, SurfaceControl);
        SurfaceControl.openTransaction();
        try {
          surfaceControl.setLayer(layer);
        } finally {
          SurfaceControl.closeTransaction();
        }
        return true;
      } catch (error) {
        log(`native_activity_host_surface_layer_failed layer=${layer} error=${error}`);
        return false;
      }
    },
    resize(width: number, height: number, density: number): boolean {
      const rawVirtualDisplay = hiddenFieldValue(view, "mVirtualDisplay");
      const virtualDisplay = rawVirtualDisplay === null
        ? null : Java.cast(rawVirtualDisplay, VirtualDisplay);
      if (virtualDisplay === null) {
        return false;
      }
      virtualDisplay.resize(width, height, density);
      return true;
    },
    release(): void {
      if (released) {
        return;
      }
      released = true;
      if (readyHandler !== null && readyRunnable !== null) {
        readyHandler.removeCallbacks(readyRunnable);
      }
      const rawVirtualDisplay = hiddenFieldValue(view, "mVirtualDisplay");
      try {
        view.release();
      } catch (error) {
        if (rawVirtualDisplay === null) {
          throw error;
        }
        const virtualDisplay = Java.cast(rawVirtualDisplay, VirtualDisplay);
        virtualDisplay.release();
        setHiddenFieldValue(view, "mVirtualDisplay", null);
        log(`native_activity_host_release_fallback error=${error}`);
      }
      if (pollingReadyNotified) {
        callbacks.onDestroyed(host);
      }
      log("native_activity_host_released");
    },
  };
  const callbackConstructors = StateCallback.class.getDeclaredConstructors();
  if (callbackConstructors.length > 0) {
    const Callback = Java.registerClass({
      name: `com.lingfans.probe.AlertActivityHostState${Process.id}_${Date.now()}`,
      superClass: StateCallback,
      methods: {
        onActivityViewReady: [{
          returnType: "void",
          argumentTypes: ["android.app.ActivityView"],
          implementation(): void {
            callbacks.onReady(host);
          },
        }],
        onActivityViewDestroyed: [{
          returnType: "void",
          argumentTypes: ["android.app.ActivityView"],
          implementation(): void {
            callbacks.onDestroyed(host);
          },
        }],
      },
    });
    callback = Callback.$new();
    view.setCallback(callback);
    log("native_activity_host_callback_mode=framework_callback");
  } else {
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const ReadyRunnable = Java.registerClass({
      name: `com.lingfans.probe.AlertActivityHostReadyPoll${Process.id}_${Date.now()}`,
      implements: [Java.use("java.lang.Runnable")],
      methods: {
        run(): void {
          if (released) return;
          try {
            if (hiddenFieldValue(view, "mVirtualDisplay") !== null) {
              pollingReadyNotified = true;
              callbacks.onReady(host);
              return;
            }
          } catch (error) {
            log(`native_activity_host_ready_poll_failed error=${error}`);
          }
          readyHandler.postDelayed(readyRunnable, 50);
        },
      },
    });
    readyHandler = Handler.$new(Looper.getMainLooper());
    readyRunnable = ReadyRunnable.$new();
    readyHandler.post(readyRunnable);
    log("native_activity_host_callback_mode=virtual_display_poll");
  }
  (host as any).callback = callback;
  (host as any).readyHandler = readyHandler;
  (host as any).readyRunnable = readyRunnable;
  return host;
}

export function createEmbeddedActivityHost(
  context: any,
  callbacks: EmbeddedActivityHostCallbacks,
  log: HostLog,
): EmbeddedActivityHost {
  const factory = registeredFactory || createNativeActivityHost;
  return factory(context, callbacks, log);
}

export function releaseEmbeddedActivityHostView(view: any, log: HostLog): boolean {
  try {
    if (String(view.getClass().getName()) === "android.app.ActivityView") {
      view.release();
      return true;
    }
    const field = view.getClass().getDeclaredField("mVirtualDisplay");
    field.setAccessible(true);
    const rawVirtualDisplay = field.get(view);
    const VirtualDisplay = Java.use("android.hardware.display.VirtualDisplay");
    const virtualDisplay = rawVirtualDisplay === null
      ? null : Java.cast(rawVirtualDisplay, VirtualDisplay);
    if (virtualDisplay !== null) {
      virtualDisplay.release();
      field.set(view, null);
    }
    return true;
  } catch (error) {
    log(`embedded_host_view_release_failed class=${view.getClass().getName()} error=${error}`);
    return false;
  }
}

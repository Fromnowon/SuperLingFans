import Java from "frida-java-bridge";
import {
  EmbeddedActivityHost,
  EmbeddedActivityHostCallbacks,
  HostLog,
  registerEmbeddedActivityHostFactory,
} from "./system_alert_activityview_host.js";

const DEFAULT_DISPLAY_NAME = "LingFansSystemAlertActivityView";
let configuredDisplayName = DEFAULT_DISPLAY_NAME;
let bindForwarderDisplayId = false;
const FLAG_PUBLIC = 0x00000001;
const FLAG_OWN_CONTENT_ONLY = 0x00000008;
const FLAG_SUPPORTS_TOUCH = 0x00000040;
const FLAG_DESTROY_CONTENT_ON_REMOVAL = 0x00000100;
const FLAG_TRUSTED = 0x00000400;

let hostViewClass: any | null = null;

function resolveHostViewClass(): any {
  if (hostViewClass !== null) {
    return hostViewClass;
  }
  const className = "com.lingfans.activityview.SystemAlertSurfaceHost";
  try {
    hostViewClass = Java.use(className);
    return hostViewClass;
  } catch (_error) {
    // Register the stable class once per dedicated host process.
  }
  hostViewClass = Java.registerClass({
    name: className,
    superClass: Java.use("android.widget.FrameLayout"),
    fields: {
      mVirtualDisplay: "android.hardware.display.VirtualDisplay",
    },
    methods: {
      $init: [{
        returnType: "void",
        argumentTypes: ["android.content.Context"],
        implementation(context: any): void {
          this.$super.$init(context);
        },
      }],
    },
  });
  return hostViewClass;
}

function setInputEventDisplayId(inputEvent: any, displayId: number): boolean {
  try {
    inputEvent.setDisplayId(displayId);
    return true;
  } catch (_directError) {
    try {
      const InputEvent = Java.use("android.view.InputEvent");
      const Integer = Java.use("java.lang.Integer");
      const parameterTypes = Java.array("java.lang.Class", [Integer.TYPE.value]);
      const method = InputEvent.class.getDeclaredMethod.overload(
        "java.lang.String", "[Ljava.lang.Class;").call(
        InputEvent.class, "setDisplayId", parameterTypes);
      method.setAccessible(true);
      const argumentsArray = Java.array("java.lang.Object", [Integer.$new(displayId)]);
      method.invoke.overload("java.lang.Object", "[Ljava.lang.Object;")
        .call(method, inputEvent, argumentsArray);
      return true;
    } catch (_reflectionError) {
      return false;
    }
  }
}

function createLegacyForwardEvent(event: any): any {
  const MotionEvent = Java.use("android.view.MotionEvent");
  const PointerProperties = Java.use("android.view.MotionEvent$PointerProperties");
  const PointerCoords = Java.use("android.view.MotionEvent$PointerCoords");
  const pointerCount = Number(event.getPointerCount());
  const properties: any[] = [];
  const coordinates: any[] = [];
  for (let index = 0; index < pointerCount; index += 1) {
    const property = PointerProperties.$new();
    event.getPointerProperties(index, property);
    properties.push(property);
    const coordinate = PointerCoords.$new();
    event.getPointerCoords(index, coordinate);
    if (Number(coordinate.pressure.value) <= 0) coordinate.pressure.value = 1;
    if (Number(coordinate.size.value) <= 0) coordinate.size.value = 1;
    coordinates.push(coordinate);
  }
  return MotionEvent.obtain(
    event.getDownTime(),
    event.getEventTime(),
    event.getAction(),
    pointerCount,
    Java.array("android.view.MotionEvent$PointerProperties", properties),
    Java.array("android.view.MotionEvent$PointerCoords", coordinates),
    event.getMetaState(),
    event.getButtonState(),
    event.getXPrecision(),
    event.getYPrecision(),
    0,
    0,
    0x00001002,
    0,
  );
}

function createSurfaceActivityHost(
  context: any,
  callbacks: EmbeddedActivityHostCallbacks,
  log: HostLog,
): EmbeddedActivityHost {
  const HostView = resolveHostViewClass();
  const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
  const TextureView = Java.use("android.view.TextureView");
  const SurfaceTextureListener = Java.use("android.view.TextureView$SurfaceTextureListener");
  const Surface = Java.use("android.view.Surface");
  const OnTouchListener = Java.use("android.view.View$OnTouchListener");
  const MotionEvent = Java.use("android.view.MotionEvent");
  const InputManager = Java.use("android.hardware.input.InputManager");
  const view = HostView.$new(context);
  const textureView = TextureView.$new(context);
  textureView.setOpaque(true);
  view.addView(textureView, FrameLayoutParams.$new(-1, -1));
  let released = false;
  let renderSurface: any | null = null;
  let inputForwarder: any | null = null;
  let currentWidth = 1;
  let currentHeight = 1;
  let currentDensity = 240;
  let host: EmbeddedActivityHost;

  const createDisplay = (surface: any): void => {
    if (released || view.mVirtualDisplay.value !== null) {
      return;
    }
    currentWidth = Math.max(1, Number(view.getWidth()));
    currentHeight = Math.max(1, Number(view.getHeight()));
    const DisplayManager = Java.use("android.hardware.display.DisplayManager");
    const manager = Java.cast(context.getSystemService("display"), DisplayManager);
    const flags = FLAG_PUBLIC | FLAG_OWN_CONTENT_ONLY | FLAG_SUPPORTS_TOUCH
      | FLAG_DESTROY_CONTENT_ON_REMOVAL | FLAG_TRUSTED;
    const virtualDisplay = manager.createVirtualDisplay(
      configuredDisplayName,
      currentWidth,
      currentHeight,
      currentDensity,
      surface,
      flags,
    );
    if (virtualDisplay === null) {
      throw new Error("VirtualDisplay creation returned null");
    }
    view.mVirtualDisplay.value = virtualDisplay;
    const displayId = Number(virtualDisplay.getDisplay().getDisplayId());
    const BuildVersion = Java.use("android.os.Build$VERSION");
    if (Number(BuildVersion.SDK_INT.value) < 33) {
    const InputManager = Java.use("android.hardware.input.InputManager");
      inputForwarder = InputManager.getInstance().createInputForwarder(displayId);
      if (inputForwarder === null) {
        throw new Error(`InputForwarder creation returned null display=${displayId}`);
      }
      log(`texture_host_input_forwarder_created display_id=${displayId}`);
    }
    log(`surface_host_display_created display_id=${virtualDisplay.getDisplay().getDisplayId()}`
      + ` size=${currentWidth}x${currentHeight} density=${currentDensity} flags=${flags}`);
    callbacks.onReady(host);
  };

  const TextureListener = Java.registerClass({
    name: `com.lingfans.probe.AlertTextureListener${Process.id}_${Date.now()}`,
    implements: [SurfaceTextureListener],
    methods: {
      onSurfaceTextureAvailable(surfaceTexture: any, _width: number, _height: number): void {
        try {
          renderSurface = Surface.$new(surfaceTexture);
          createDisplay(renderSurface);
        } catch (error) {
          log(`texture_host_display_create_failed error=${error}`);
        }
      },
      onSurfaceTextureSizeChanged(_surfaceTexture: any, width: number, height: number): void {
        if (view.mVirtualDisplay.value !== null && width > 0 && height > 0
          && (width !== currentWidth || height !== currentHeight)) {
          currentWidth = width;
          currentHeight = height;
          view.mVirtualDisplay.value.resize(width, height, currentDensity);
        }
      },
      onSurfaceTextureDestroyed(_surfaceTexture: any): boolean {
        if (renderSurface !== null) {
          renderSurface.release();
          renderSurface = null;
        }
        log("texture_host_surface_destroyed");
        return true;
      },
      onSurfaceTextureUpdated(_surfaceTexture: any): void {},
    },
  });
  const textureListener = TextureListener.$new();
  textureView.setSurfaceTextureListener(textureListener);

  const TouchListener = Java.registerClass({
    name: `com.lingfans.probe.AlertSurfaceTouch${Process.id}_${Date.now()}`,
    implements: [OnTouchListener],
    methods: {
      onTouch(_target: any, event: any): boolean {
        const virtualDisplay = view.mVirtualDisplay.value;
        if (released || virtualDisplay === null) {
          return true;
        }
        if (Number(event.getActionMasked()) === 0 && callbacks.onInteraction !== undefined) {
          callbacks.onInteraction();
        }
        const cloned = inputForwarder !== null && bindForwarderDisplayId
          ? createLegacyForwardEvent(event) : MotionEvent.obtain(event);
        try {
          cloned.setSource(0x00001002);
          if (inputForwarder !== null) {
            let displayBound = false;
            if (bindForwarderDisplayId) {
              displayBound = setInputEventDisplayId(
                cloned, Number(virtualDisplay.getDisplay().getDisplayId()));
            }
            const forwarded = Boolean(inputForwarder.forwardEvent(cloned));
            if (bindForwarderDisplayId
                && Number(event.getActionMasked()) === MotionEvent.ACTION_DOWN.value) {
              log(`texture_host_input_forwarded target_display_id=`
                + `${virtualDisplay.getDisplay().getDisplayId()}`
                + ` display_bound=${displayBound} accepted=${forwarded}`);
            }
            return forwarded;
          }
          setInputEventDisplayId(cloned, Number(virtualDisplay.getDisplay().getDisplayId()));
          return Boolean(InputManager.getInstance().injectInputEvent(cloned, 0));
        } catch (error) {
          log(`surface_host_input_failed action=${event.getActionMasked()} error=${error}`);
          return true;
        } finally {
          cloned.recycle();
        }
      },
    },
  });
  const touchListener = TouchListener.$new();
  textureView.setOnTouchListener(touchListener);

  host = {
    view,
    getDisplayId(): number {
      const virtualDisplay = view.mVirtualDisplay.value;
      return virtualDisplay === null
        ? -1 : Number(virtualDisplay.getDisplay().getDisplayId());
    },
    startActivity(intent: any): void {
      const displayId = host.getDisplayId();
      if (displayId <= 0) {
        throw new Error("Surface host display is not ready");
      }
      const ActivityOptions = Java.use("android.app.ActivityOptions");
      const options = ActivityOptions.makeBasic();
      options.setLaunchDisplayId(displayId);
      context.startActivity(intent, options.toBundle());
    },
    setSurfaceLayer(_layer: number): boolean {
      // TextureView content participates in the normal View hierarchy.
      return true;
    },
    resize(width: number, height: number, density: number): boolean {
      currentWidth = Math.max(1, Math.round(width));
      currentHeight = Math.max(1, Math.round(height));
      currentDensity = Math.max(1, Math.round(density));
      const virtualDisplay = view.mVirtualDisplay.value;
      if (virtualDisplay === null) {
        return false;
      }
      virtualDisplay.resize(currentWidth, currentHeight, currentDensity);
      return true;
    },
    release(): void {
      if (released) {
        return;
      }
      released = true;
      textureView.setOnTouchListener(null);
      textureView.setSurfaceTextureListener(null);
      const virtualDisplay = view.mVirtualDisplay.value;
      if (virtualDisplay !== null) {
        virtualDisplay.release();
        view.mVirtualDisplay.value = null;
      }
      if (renderSurface !== null) {
        renderSurface.release();
        renderSurface = null;
      }
      inputForwarder = null;
      callbacks.onDestroyed(host);
      log("texture_activity_host_released");
    },
  };
  (host as any).retained = [textureView, textureListener, touchListener];
  return host;
}

export function configureTextureActivityHost(
  displayName = DEFAULT_DISPLAY_NAME,
  bindLegacyForwarderDisplayId = false,
): void {
  configuredDisplayName = displayName;
  bindForwarderDisplayId = bindLegacyForwarderDisplayId;
  registerEmbeddedActivityHostFactory(createSurfaceActivityHost);
}

configureTextureActivityHost();

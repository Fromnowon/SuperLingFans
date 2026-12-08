import Java from "frida-java-bridge";

const HANDOFF_FALLBACK_MS = 1500;

export function dismissPreviousWindowAfterFirstFrame(
  root: any,
  onReady: () => void,
  log: (message: string) => void,
): any[] {
  const Choreographer = Java.use("android.view.Choreographer");
  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  let completed = false;
  let preDrawListener: any | null = null;

  const finish = (reason: string): void => {
    if (completed) {
      return;
    }
    completed = true;
    handler.removeCallbacks(fallbackRunnable);
    onReady();
    log(`window_handoff_complete reason=${reason}`);
  };

  const FrameCallback = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewHandoffFrame${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.Choreographer$FrameCallback")],
    methods: {
      doFrame: [{
        returnType: "void",
        argumentTypes: ["long"],
        implementation(_frameTimeNanos: number): void {
          finish("first_frame_presented");
        },
      }],
    },
  });
  const frameCallback = FrameCallback.$new();

  const PreDrawListener = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewHandoffPreDraw${Process.id}_${Date.now()}`,
    implements: [Java.use("android.view.ViewTreeObserver$OnPreDrawListener")],
    methods: {
      onPreDraw: [{
        returnType: "boolean",
        argumentTypes: [],
        implementation(): boolean {
          try {
            root.getViewTreeObserver().removeOnPreDrawListener(preDrawListener);
          } catch (_error) {
            // The observer may already be detached during a failed transaction.
          }
          Choreographer.getInstance().postFrameCallback(frameCallback);
          log("window_handoff_pre_draw");
          return true;
        },
      }],
    },
  });
  preDrawListener = PreDrawListener.$new();

  const FallbackRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewHandoffFallback${Process.id}_${Date.now()}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        finish("fallback_timeout");
      },
    },
  });
  const fallbackRunnable = FallbackRunnable.$new();

  root.getViewTreeObserver().addOnPreDrawListener(preDrawListener);
  handler.postDelayed(fallbackRunnable, HANDOFF_FALLBACK_MS);
  return [preDrawListener, frameCallback, fallbackRunnable, handler];
}

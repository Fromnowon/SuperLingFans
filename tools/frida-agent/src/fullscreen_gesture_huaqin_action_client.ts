import Java from "frida-java-bridge";
import { ActionResult, stringOf } from "./fullscreen_gesture_runtime.js";
import {
  HUAQIN_ACTION_EVENT,
  HUAQIN_ACTION_MESSAGE,
  HUAQIN_ACTION_PERMISSION,
  HUAQIN_ACTION_REQUEST,
  HUAQIN_ACTION_REQUEST_ID,
  HUAQIN_ACTION_RESTART,
  HUAQIN_ACTION_RESULT,
} from "./fullscreen_gesture_huaqin_action_protocol.js";

type PendingRequest = { toastEnabled: boolean; gestureKey: string };
type ResultCallback = (
  result: ActionResult, toastEnabled: boolean, gestureKey: string,
) => void;

export class HuaqinForegroundActionClient {
  private readonly context: any;
  private readonly callback: ResultCallback;
  private readonly pending = new Map<string, PendingRequest>();
  private receiverClass: any = null;
  private receiverRef: any = null;
  private sequence = 0;

  constructor(context: any, callback: ResultCallback) {
    this.context = Java.retain(context);
    this.callback = callback;
    this.registerResultReceiver();
  }

  submit(restart: boolean, toastEnabled: boolean, gestureKey: string): ActionResult {
    const requestId = `${Process.id}-${Date.now()}-${this.sequence += 1}`;
    this.pending.set(requestId, { toastEnabled, gestureKey });
    const Intent = Java.use("android.content.Intent");
    const intent = Intent.$new(HUAQIN_ACTION_REQUEST);
    intent.putExtra(HUAQIN_ACTION_REQUEST_ID, requestId);
    intent.putExtra(HUAQIN_ACTION_RESTART, restart);
    intent.addFlags(Intent.FLAG_RECEIVER_FOREGROUND.value);
    this.context.sendBroadcast.overload("android.content.Intent", "java.lang.String")
      .call(this.context, intent, HUAQIN_ACTION_PERMISSION);
    setTimeout(() => {
      const pending = this.pending.get(requestId);
      if (pending === undefined) return;
      this.pending.delete(requestId);
      this.callback({ event: "foreground_action_timeout", message: "操作未完成" },
        pending.toastEnabled, pending.gestureKey);
    }, 1500);
    return { event: restart ? "restart_requested" : "force_stop_requested", message: "" };
  }

  private registerResultReceiver(): void {
    const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
    const IntentFilter = Java.use("android.content.IntentFilter");
    this.receiverClass = Java.registerClass({
      name: `com.lingfans.fullscreengesture.HuaqinActionResultV4_${Process.id}`,
      superClass: BroadcastReceiver,
      methods: {
        onReceive: {
          returnType: "void",
          argumentTypes: ["android.content.Context", "android.content.Intent"],
          implementation: (_context: any, intent: any): void => {
            if (stringOf(intent.getAction()) !== HUAQIN_ACTION_RESULT) return;
            const requestId = stringOf(intent.getStringExtra(HUAQIN_ACTION_REQUEST_ID));
            const pending = this.pending.get(requestId);
            if (pending === undefined) return;
            this.pending.delete(requestId);
            const event = stringOf(intent.getStringExtra(HUAQIN_ACTION_EVENT));
            const message = stringOf(intent.getStringExtra(HUAQIN_ACTION_MESSAGE));
            this.callback({ event: event || "foreground_action_failed", message },
              pending.toastEnabled, pending.gestureKey);
          },
        },
      },
    });
    this.receiverRef = this.receiverClass.$new();
    this.context.registerReceiver.overload(
      "android.content.BroadcastReceiver", "android.content.IntentFilter",
      "java.lang.String", "android.os.Handler", "int",
    ).call(this.context, this.receiverRef, IntentFilter.$new(HUAQIN_ACTION_RESULT),
      HUAQIN_ACTION_PERMISSION, null, 2);
  }
}

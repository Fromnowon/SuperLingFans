import Java from "frida-java-bridge";
import {
  GestureAction,
  GestureActionExecutor,
  shortValue,
  stringOf,
} from "./fullscreen_gesture_runtime.js";
import {
  HUAQIN_ACTION_EVENT,
  HUAQIN_ACTION_MESSAGE,
  HUAQIN_ACTION_PERMISSION,
  HUAQIN_ACTION_REQUEST,
  HUAQIN_ACTION_REQUEST_ID,
  HUAQIN_ACTION_RESTART,
  HUAQIN_ACTION_RESULT,
} from "./fullscreen_gesture_huaqin_action_protocol.js";

const TAG = "[LINGFANS_FULLSCREEN_GESTURE_HUAQIN_ACTION]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const VERSION = HOOK_VERSION;
const STATE_PROP = "debug.lf.fullscreen_gesture_action_state";
const PID_PROP = "debug.lf.fullscreen_gesture_action_pid";
const VERSION_PROP = "debug.lf.fullscreen_gesture_action_version";
const ENABLED_PROP = "debug.lf.fullscreen_gesture_enabled";

let receiverClass: any = null;
let receiverRef: any = null;

function log(message: string): void { console.log(`${TAG} ${message}`); }

Java.perform(() => {
  const SystemProperties = Java.use("android.os.SystemProperties");
  log(`java_available android=${Java.androidVersion} pid=${Process.id}`);
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const thread = ActivityThread.currentActivityThread();
    const context = thread.getSystemContext();
    const executor = new GestureActionExecutor(context, "HUAQINACTIONV4", "force_stop");
    const BroadcastReceiver = Java.use("android.content.BroadcastReceiver");
    const Intent = Java.use("android.content.Intent");
    const IntentFilter = Java.use("android.content.IntentFilter");
    receiverClass = Java.registerClass({
      name: `com.lingfans.fullscreengesture.HuaqinActionRequestV4_${Process.id}`,
      superClass: BroadcastReceiver,
      methods: {
        onReceive: {
          returnType: "void",
          argumentTypes: ["android.content.Context", "android.content.Intent"],
          implementation(_context: any, intent: any): void {
            if (stringOf(intent.getAction()) !== HUAQIN_ACTION_REQUEST) return;
            const requestId = stringOf(intent.getStringExtra(HUAQIN_ACTION_REQUEST_ID));
            if (!/^\d+-\d+-\d+$/.test(requestId)) return;
            const restart = Boolean(intent.getBooleanExtra(HUAQIN_ACTION_RESTART, false));
            let result;
            if (stringOf(SystemProperties.get(ENABLED_PROP, "0")) !== "1") {
              result = { event: "foreground_action_disabled", message: "操作未完成" };
            } else {
              const action: GestureAction = {
                type: restart ? "restart_foreground" : "force_stop_foreground",
              };
              result = executor.execute(action, false);
            }
            const response = Intent.$new(HUAQIN_ACTION_RESULT);
            response.setPackage("com.android.systemui");
            response.putExtra(HUAQIN_ACTION_REQUEST_ID, requestId);
            response.putExtra(HUAQIN_ACTION_EVENT, result.event);
            response.putExtra(HUAQIN_ACTION_MESSAGE, result.message);
            response.addFlags(Intent.FLAG_RECEIVER_FOREGROUND.value);
            context.sendBroadcast.overload("android.content.Intent", "java.lang.String")
              .call(context, response, HUAQIN_ACTION_PERMISSION);
            log(`completed request=${requestId} result=${result.event}`);
          },
        },
      },
    });
    receiverRef = receiverClass.$new();
    context.registerReceiver.overload(
      "android.content.BroadcastReceiver", "android.content.IntentFilter",
      "java.lang.String", "android.os.Handler", "int",
    ).call(context, receiverRef, IntentFilter.$new(HUAQIN_ACTION_REQUEST),
      HUAQIN_ACTION_PERMISSION, null, 2);
    SystemProperties.set(STATE_PROP, "installed");
    SystemProperties.set(PID_PROP, String(Process.id));
    SystemProperties.set(VERSION_PROP, VERSION);
    log(`hooks_installed version=${VERSION} pid=${Process.id}`);
  } catch (error) {
    SystemProperties.set(STATE_PROP, "failed");
    log(`install_failed error=${shortValue(error, 180)}`);
  }
});

void receiverClass;
void receiverRef;

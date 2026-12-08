import Java from "frida-java-bridge";

const TAG = "[LINGFANS_USB_GRANT_HUAQIN_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "huaqin";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_USB_GRANT_HUAQIN_HOOK_INSTALLED_VERSION__";
const PROP_STATE = "debug.lf.usb_grant_hook_state";
const PROP_PID = "debug.lf.usb_grant_hook_pid";
const PROP_VERSION = "debug.lf.usb_grant_hook_version";
const PROP_MODE = "debug.lf.usb_grant_hook_mode";
const PROP_ENABLED = "debug.lf.usb_grant_hook_enabled";
const PROP_STATE_INSTALLED = "installed";
const USB_USER_PERMISSION_MANAGER = "com.android.server.usb.UsbUserPermissionManager";
const USB_DEVICE = "android.hardware.usb.UsbDevice";
const USB_ACCESSORY = "android.hardware.usb.UsbAccessory";
const PENDING_INTENT = "android.app.PendingIntent";
const EXTRA_DEVICE = "device";
const EXTRA_ACCESSORY = "accessory";
const EXTRA_PERMISSION_GRANTED = "permission";

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function isHookEnabled(SystemProperties: any): boolean {
  try {
    return String(SystemProperties.get(PROP_ENABLED, "0")) === "1";
  } catch (error) {
    log(`enabled_read_failed error=${error}`);
    return false;
  }
}

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) {
    return true;
  }
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === PROP_STATE_INSTALLED
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_MODE, "")) === HOOK_MODE;
  } catch (error) {
    log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markHookInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
  } catch (error) {
    log(`hook_mark_write_failed error=${error}`);
  }
}

function readContextField(instance: any, fieldName: string): any | null {
  try {
    const field = instance[fieldName];
    if (field !== undefined && field !== null) {
      return field.value !== undefined ? field.value : field;
    }
  } catch (error) {
    log(`context_field_read_failed field=${fieldName} error=${error}`);
  }
  return null;
}

function resolveManagerContext(instance: any): any | null {
  return readContextField(instance, "mContext") ?? readContextField(instance, "mUserContext");
}

function buildGrantIntent(extraName: string, value: any, granted: boolean): any {
  const Intent = Java.use("android.content.Intent");
  const intent = Intent.$new();
  intent.putExtra.overload("java.lang.String", "android.os.Parcelable").call(intent, extraName, value);
  intent.putExtra.overload("java.lang.String", "boolean").call(intent, EXTRA_PERMISSION_GRANTED, granted);
  return intent;
}

function deliverPendingIntent(context: any | null, pendingIntent: any, replyIntent: any): void {
  if (pendingIntent === null || pendingIntent === undefined) {
    log("pending_intent_missing");
    return;
  }
  if (context === null || context === undefined) {
    log("pending_intent_context_missing");
    return;
  }
  try {
    pendingIntent.send.overload("android.content.Context", "int", "android.content.Intent")
      .call(pendingIntent, context, 0, replyIntent);
  } catch (error) {
    log(`pending_intent_send_failed error=${error}`);
  }
}

function safeDeviceLabel(device: any): string {
  try {
    return `vid=0x${Number(device.getVendorId()).toString(16)} pid=0x${Number(device.getProductId()).toString(16)}`;
  } catch (error) {
    return `device_label_failed error=${error}`;
  }
}

function safeAccessoryLabel(accessory: any): string {
  try {
    return String(accessory.getDescription() ?? accessory.getModel() ?? "usb_accessory");
  } catch (error) {
    return `accessory_label_failed error=${error}`;
  }
}

function callVoid(instance: any, methodName: string, signature: string[], args: unknown[]): void {
  try {
    instance[methodName].overload(...signature).call(instance, ...args);
  } catch (error) {
    log(`call_failed method=${methodName} error=${error}`);
  }
}

function installHooks(SystemProperties: any): void {
  const Manager = Java.use(USB_USER_PERMISSION_MANAGER);
  try {
    const hasDevicePermission = Manager.hasPermission.overload(USB_DEVICE, "java.lang.String", "int", "int");
    hasDevicePermission.implementation = function (device: any, packageName: string, pid: number, uid: number): boolean {
      if (isHookEnabled(SystemProperties)) {
        log(`allow_has_device_permission_25 package=${packageName} uid=${uid} ${safeDeviceLabel(device)}`);
        return true;
      }
      return hasDevicePermission.call(this, device, packageName, pid, uid);
    };
  } catch (error) {
    log(`permission_manager_has_device_hook_failed error=${error}`);
  }
  try {
    const hasAccessoryPermission = Manager.hasPermission.overload(USB_ACCESSORY, "int", "int");
    hasAccessoryPermission.implementation = function (accessory: any, pid: number, uid: number): boolean {
      if (isHookEnabled(SystemProperties)) {
        log(`allow_has_accessory_permission_25 uid=${uid} ${safeAccessoryLabel(accessory)}`);
        return true;
      }
      return hasAccessoryPermission.call(this, accessory, pid, uid);
    };
  } catch (error) {
    log(`permission_manager_has_accessory_hook_failed error=${error}`);
  }
  const requestDevicePermission = Manager.requestPermission.overload(
    USB_DEVICE,
    "java.lang.String",
    PENDING_INTENT,
    "int",
    "int"
  );
  requestDevicePermission.implementation = function (device: any, packageName: string, pendingIntent: any, pid: number, uid: number): void {
    if (!isHookEnabled(SystemProperties)) {
      return requestDevicePermission.call(this, device, packageName, pendingIntent, pid, uid);
    }
    log(`grant_device_permission_25 package=${packageName} uid=${uid} ${safeDeviceLabel(device)}`);
    callVoid(this, "grantDevicePermission", [USB_DEVICE, "int"], [device, uid]);
    callVoid(this, "setDevicePersistentPermission", [USB_DEVICE, "int", "boolean"], [device, uid, true]);
    deliverPendingIntent(resolveManagerContext(this), pendingIntent, buildGrantIntent(EXTRA_DEVICE, device, true));
    return;
  };
  const requestAccessoryPermission = Manager.requestPermission.overload(
    USB_ACCESSORY,
    "java.lang.String",
    PENDING_INTENT,
    "int",
    "int"
  );
  requestAccessoryPermission.implementation = function (accessory: any, packageName: string, pendingIntent: any, pid: number, uid: number): void {
    if (!isHookEnabled(SystemProperties)) {
      return requestAccessoryPermission.call(this, accessory, packageName, pendingIntent, pid, uid);
    }
    log(`grant_accessory_permission_25 package=${packageName} uid=${uid} ${safeAccessoryLabel(accessory)}`);
    callVoid(this, "grantAccessoryPermission", [USB_ACCESSORY, "int"], [accessory, uid]);
    callVoid(this, "setAccessoryPersistentPermission", [USB_ACCESSORY, "int", "boolean"], [accessory, uid, true]);
    deliverPendingIntent(resolveManagerContext(this), pendingIntent, buildGrantIntent(EXTRA_ACCESSORY, accessory, true));
    return;
  };
  log(`hook_installed class=${USB_USER_PERMISSION_MANAGER}`);
}

Java.perform(() => {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    log(`java_available android=${Java.androidVersion}`);
    if (isHookMarkedInstalled(SystemProperties)) {
      markHookInstalled(SystemProperties);
      log("hooks_already_installed");
      return;
    }
    installHooks(SystemProperties);
    markHookInstalled(SystemProperties);
    log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
  } catch (error) {
    log(`fatal error=${error}`);
    throw error;
  }
});

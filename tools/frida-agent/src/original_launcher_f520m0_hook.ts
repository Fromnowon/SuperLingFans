import Java from "frida-java-bridge";

const TAG = "[LINGFANS_ORIGINAL_LAUNCHER_F520M0]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f520m0_third_app_filter";
const PROP_STATE = "debug.lf.original_launcher_hook_state";
const PROP_PID = "debug.lf.original_launcher_hook_pid";
const PROP_VERSION = "debug.lf.original_launcher_hook_version";
const PROP_MODE = "debug.lf.original_launcher_hook_mode";
const PROP_APP_COUNT = "debug.lf.original_launcher_hook_app_count";
const ORIGINAL_LAUNCHER_PACKAGE = "com.sgmw.launcher";
const SYSTEM_PREFIXES = [
  "com.sgmw.", "com.android.", "android.", "com.pateo.", "com.qg.",
  "com.aispeech.", "com.carota.", "tianshuang.", "com.desaysv.",
];

function safeString(value: unknown): string {
  try { return value === null || value === undefined ? "" : String(value); } catch { return ""; }
}

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function isAlreadyInstalled(): boolean {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    return safeString(SystemProperties.get(PROP_STATE)) === "installed"
        && safeString(SystemProperties.get(PROP_PID)) === String(Process.id)
        && safeString(SystemProperties.get(PROP_VERSION)) === HOOK_VERSION
        && safeString(SystemProperties.get(PROP_MODE)) === HOOK_MODE;
  } catch { return false; }
}

function setProp(name: string, value: string): void {
  try { Java.use("android.os.SystemProperties").set(name, value); }
  catch (error) { log(`property_write_failed name=${name} error=${error}`); }
}

function markState(state: string, error = ""): void {
  setProp(PROP_MODE, HOOK_MODE);
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, HOOK_VERSION);
  setProp(PROP_STATE, state);
  if (error) log(`state=${state} error=${error}`);
}

function isSystemPackage(packageName: string): boolean {
  return SYSTEM_PREFIXES.some((prefix) => packageName.startsWith(prefix));
}

function installThirdPartyFilter(): void {
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const app = ActivityThread.currentApplication();
    const context = app.getApplicationContext();
    if (!context) throw new Error("application_context_unavailable");
    const pm = context.getPackageManager();
    const ApplicationInfo = Java.use("android.content.pm.ApplicationInfo");
    const Intent = Java.use("android.content.Intent");
    const ResolveInfo = Java.use("android.content.pm.ResolveInfo");
    const systemFlags = Number(ApplicationInfo.FLAG_SYSTEM.value)
        | Number(ApplicationInfo.FLAG_UPDATED_SYSTEM_APP.value);
    const cache = new Map<string, boolean>();

    const isThirdParty = (packageName: string): boolean => {
      const cached = cache.get(packageName);
      if (cached !== undefined) return cached;
      let accepted = false;
      if (packageName && packageName !== ORIGINAL_LAUNCHER_PACKAGE && !isSystemPackage(packageName)) {
        try {
          const info = pm.getApplicationInfo(packageName, 0);
          accepted = (Number(info.flags.value) & systemFlags) === 0
              && pm.getLaunchIntentForPackage(packageName) !== null;
        } catch { accepted = false; }
      }
      cache.set(packageName, accepted);
      return accepted;
    };

    const launchIntent = Intent.$new("android.intent.action.MAIN");
    launchIntent.addCategory("android.intent.category.LAUNCHER");
    const resolveInfos = pm.queryIntentActivities(launchIntent, 0);
    const packages = new Set<string>();
    for (let i = 0; i < Number(resolveInfos.size()); i += 1) {
      const info = Java.cast(resolveInfos.get(i), ResolveInfo);
      const packageName = safeString(info.activityInfo.value.packageName.value);
      if (isThirdParty(packageName)) packages.add(packageName);
    }

    const Filter = Java.use("o000o00.o0O0O00");
    let hookCalls = 0;
    Filter.OooO00o.overload("java.lang.String").implementation = function (packageName: string) {
      hookCalls += 1;
      if (isThirdParty(packageName)) return true;
      return this.OooO00o(packageName);
    };

    const Repository = Java.use("o00O0Ooo.o0O0O00");
    const receiverField = Repository.class.getDeclaredField("OooO0OO");
    receiverField.setAccessible(true);
    const receiver = receiverField.get(null);
    if (receiver === null) throw new Error("launcher_repository_receiver_unavailable");
    const refresh = receiver.getClass().getDeclaredMethod(
        "OooO00o", Java.array("java.lang.Class", []));
    refresh.setAccessible(true);
    refresh.invoke(receiver, Java.array("java.lang.Object", []));

    setProp(PROP_APP_COUNT, String(packages.size));
    markState("installed");
    log(`installed third_party=${packages.size} hook_calls=${hookCalls}`);
  } catch (error) {
    markState("failed", safeString(error));
  }
}

if (!Java.available) {
  console.log(`${TAG} java_bridge_loaded_but_vm_unavailable`);
} else {
  Java.perform(() => {
    log(`java_available android=${Java.androidVersion}`);
    if (!isAlreadyInstalled()) installThirdPartyFilter();
    else log("already_installed");
  });
}

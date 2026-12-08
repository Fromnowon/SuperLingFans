import Java from "frida-java-bridge";

const TAG = "[LINGFANS_AMAPAUTO_IMMERSIVE_F510S]";
const LOG_TAG = "LINGFANS_AMAP_IMMERSIVE";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const TARGET_PACKAGE = "com.autonavi.amapauto";
const EXPECTED_LEFT_INSET = 88;
const EXPECTED_TOP_INSET = 80;
const EXPECTED_RIGHT_INSET = 0;
const EXPECTED_BOTTOM_INSET = 90;
const TOP_GRADIENT_HEIGHT = 80;
const LEFT_FILL_WIDTH = EXPECTED_LEFT_INSET;
const GRADIENT_MODE_POLL_MS = 2000;
const TOP_GRADIENT_TAG = "lingfans_amapauto_top_gradient";
const LEFT_FILL_TAG = "lingfans_amapauto_left_fill";

const UI_MODE_NIGHT_MASK = 0x30;
const UI_MODE_NIGHT_YES = 0x20;
const DAY_GRADIENT_COLORS = [0x7f1f2127 | 0, 0x401f2127, 0x001f2127];
const NIGHT_GRADIENT_COLORS = [0x7f1f2127 | 0, 0x401f2127, 0x001f2127];
const DAY_LEFT_FILL_COLOR = 0x7ff6f6f7;
const NIGHT_LEFT_FILL_COLOR = 0x7f1f2127;

let appliedGradientMode: "day" | "night" | null = null;
let appliedGradientRootHash = 0;

const PROP_STATE = "debug.lf.amapauto_immersive_state";
const PROP_PID = "debug.lf.amapauto_immersive_pid";
const PROP_VERSION = "debug.lf.amapauto_immersive_version";
const PROP_PROFILE = "debug.lf.amapauto_immersive_profile";
const PROP_GEOMETRY = "debug.lf.amapauto_immersive_geometry";

const HSL_MODULE = "libhsl.so";
const GET_LAYER_ENGINE_ID_SYMBOL =
  "_ZN3hsl14GuideLayerImpl16GetLayerEngineIdEv";
const SET_CROSS_RECT_SYMBOL =
  "_ZN3hsl14GuideLayerImpl12SetCrossRectERKN4dice4RectIiEE";
const UPDATE_CROSS_RECT_SYMBOL =
  "_ZN3hsl14GuideLayerImpl15UpdateCrossRectERKN4dice4RectIiEE";
const SYSTEM_UI_LOW_PROFILE = 0x00000001;
const SYSTEM_UI_HIDE_NAVIGATION = 0x00000002;
const SYSTEM_UI_FULLSCREEN = 0x00000004;
const SYSTEM_UI_LAYOUT_STABLE = 0x00000100;
const SYSTEM_UI_LAYOUT_HIDE_NAVIGATION = 0x00000200;
const SYSTEM_UI_LAYOUT_FULLSCREEN = 0x00000400;
const SYSTEM_UI_IMMERSIVE = 0x00000800;
const SYSTEM_UI_IMMERSIVE_STICKY = 0x00001000;
const BLOCKED_SYSTEM_UI = SYSTEM_UI_LOW_PROFILE
  | SYSTEM_UI_HIDE_NAVIGATION
  | SYSTEM_UI_FULLSCREEN
  | SYSTEM_UI_IMMERSIVE
  | SYSTEM_UI_IMMERSIVE_STICKY;
const REQUIRED_LAYOUT_SYSTEM_UI = SYSTEM_UI_LAYOUT_STABLE
  | SYSTEM_UI_LAYOUT_HIDE_NAVIGATION
  | SYSTEM_UI_LAYOUT_FULLSCREEN;

const FLAG_FULLSCREEN = 0x00000400;
const FLAG_LAYOUT_NO_LIMITS = 0x00000200;
const FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS = -2147483648;

const logWrite = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),
  "int", ["int", "pointer", "pointer"]);
const propertySet = new NativeFunction(
  Module.getGlobalExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);
function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    logWrite(4, Memory.allocUtf8String(LOG_TAG), Memory.allocUtf8String(message));
  } catch {
    // Direct-injection stdout remains authoritative.
  }
}

function installCrossRectHook(module: Module, symbolName: string, label: string,
                              getLayerEngineId: NativeFunction<any, any>): void {
  const address = module.getExportByName(symbolName);
  Interceptor.attach(address, {
    onEnter(args): void {
      try {
        const engineId = Number(getLayerEngineId(args[0]));
        const rect = args[1];
        if (rect.isNull()) {
          log(`cross_${label}_bypass reason=null_rect engine=${engineId}`);
          return;
        }
        const left = rect.readS32();
        const right = rect.add(4).readS32();
        const top = rect.add(8).readS32();
        const bottom = rect.add(12).readS32();
        const width = right - left;
        const height = bottom - top;
        const valid = engineId === 1
          && left >= 0 && left < EXPECTED_LEFT_INSET
          && right > 300 && right < 700
          && top >= 0 && top < 300
          && bottom > 300 && bottom < 800
          && width >= 300 && width <= 500
          && height >= 250 && height <= 500;
        if (!valid) {
          log(`cross_${label}_bypass engine=${engineId}`
            + ` rect=${left},${right},${top},${bottom}`);
          return;
        }
        rect.writeS32(left + EXPECTED_LEFT_INSET);
        rect.add(4).writeS32(right + EXPECTED_LEFT_INSET);
        rect.add(8).writeS32(top + EXPECTED_TOP_INSET);
        rect.add(12).writeS32(bottom + EXPECTED_TOP_INSET);
        log(`cross_${label}_shifted engine=${engineId}`
          + ` before=${left},${right},${top},${bottom}`
          + ` after=${left + EXPECTED_LEFT_INSET},${right + EXPECTED_LEFT_INSET},`
          + `${top + EXPECTED_TOP_INSET},${bottom + EXPECTED_TOP_INSET}`);
      } catch (error) {
        log(`cross_hook_failed method=${label} error=${error}`);
      }
    },
  });
}

function installCrossRectHooks(): void {
  const module = Process.getModuleByName(HSL_MODULE);
  const getLayerEngineId = new NativeFunction(
    module.getExportByName(GET_LAYER_ENGINE_ID_SYMBOL), "int32", ["pointer"]);
  installCrossRectHook(module, SET_CROSS_RECT_SYMBOL, "set", getLayerEngineId);
  installCrossRectHook(module, UPDATE_CROSS_RECT_SYMBOL, "update", getLayerEngineId);
  log(`cross_hooks_installed inset=${EXPECTED_LEFT_INSET},${EXPECTED_TOP_INSET}`);
}

function setProp(key: string, value: string): boolean {
  try {
    const result = Number(propertySet(Memory.allocUtf8String(key), Memory.allocUtf8String(value)));
    if (result !== 0) {
      log(`setprop_failed key=${key} result=${result}`);
      return false;
    }
    return true;
  } catch (error) {
    log(`setprop_failed key=${key} error=${error}`);
    return false;
  }
}

function callObject(env: any, object: NativePointer, method: NativePointer,
                    argumentTypes: NativeFunctionArgumentType[] = [], ...args: any[]): NativePointer {
  const result = env.vaMethod("pointer", argumentTypes)(env.handle, object, method, ...args);
  env.throwIfExceptionPending();
  return result;
}

function callStaticObject(env: any, klass: NativePointer, method: NativePointer): NativePointer {
  const result = env.staticVaMethod("pointer", [])(env.handle, klass, method);
  env.throwIfExceptionPending();
  return result;
}

function callInt(env: any, object: NativePointer, method: NativePointer,
                 argumentTypes: NativeFunctionArgumentType[] = [], ...args: any[]): number {
  const result = Number(env.vaMethod("int32", argumentTypes)(env.handle, object, method, ...args));
  env.throwIfExceptionPending();
  return result;
}

function callVoid(env: any, object: NativePointer, method: NativePointer,
                  argumentTypes: NativeFunctionArgumentType[], ...args: any[]): void {
  env.vaMethod("void", argumentTypes)(env.handle, object, method, ...args);
  env.throwIfExceptionPending();
}

function constructObject(env: any, klass: NativePointer, constructor: NativePointer,
                         argumentTypes: NativeFunctionArgumentType[] = [],
                         ...args: any[]): NativePointer {
  const object = env.allocObject(klass);
  env.throwIfExceptionPending();
  env.nonvirtualVaMethod("void", argumentTypes)(
    env.handle, object, klass, constructor, ...args);
  env.throwIfExceptionPending();
  return object;
}

function newIntArray(env: any, values: number[]): NativePointer {
  const array = env.newIntArray(values.length);
  const elements = Memory.alloc(values.length * 4);
  values.forEach((value, index) => elements.add(index * 4).writeS32(value));
  env.setIntArrayRegion(array, 0, values.length, elements);
  env.throwIfExceptionPending();
  return array;
}

function readObjectField(env: any, object: NativePointer, field: NativePointer): NativePointer {
  const result = env.getField("pointer")(env.handle, object, field);
  env.throwIfExceptionPending();
  return result;
}

function isMainActivityResumed(env: any): boolean {
  const ActivityThread = env.findClass("android/app/ActivityThread");
  const ActivityClientRecord = env.findClass(
    "android/app/ActivityThread$ActivityClientRecord");
  const ArrayMap = env.findClass("android/util/ArrayMap");
  const currentActivityThread = env.getStaticMethodId(
    ActivityThread, "currentActivityThread", "()Landroid/app/ActivityThread;");
  const arrayMapSize = env.getMethodId(ArrayMap, "size", "()I");
  const arrayMapValueAt = env.getMethodId(
    ArrayMap, "valueAt", "(I)Ljava/lang/Object;");
  const activitiesField = env.getFieldId(
    ActivityThread, "mActivities", "Landroid/util/ArrayMap;");
  const activityField = env.getFieldId(
    ActivityClientRecord, "activity", "Landroid/app/Activity;");
  const pausedField = env.getFieldId(ActivityClientRecord, "paused", "Z");
  const stoppedField = env.getFieldId(ActivityClientRecord, "stopped", "Z");
  const readBooleanField = env.getField("uint8");
  const activityThread = callStaticObject(env, ActivityThread, currentActivityThread);
  const activities = readObjectField(env, activityThread, activitiesField);
  const activityCount = callInt(env, activities, arrayMapSize);
  let resumed = false;
  for (let index = 0; index < activityCount; index += 1) {
    const record = callObject(env, activities, arrayMapValueAt, ["int32"], index);
    const candidate = readObjectField(env, record, activityField);
    if (!candidate.isNull()
        && env.getObjectClassName(candidate) === "com.autonavi.amapauto.MainMapActivity") {
      const paused = Number(readBooleanField(env.handle, record, pausedField)) !== 0;
      const stopped = Number(readBooleanField(env.handle, record, stoppedField)) !== 0;
      env.throwIfExceptionPending();
      resumed = !paused && !stopped;
    }
    if (!candidate.isNull()) env.deleteLocalRef(candidate);
    env.deleteLocalRef(record);
    if (resumed) break;
  }
  env.deleteLocalRef(activities);
  env.deleteLocalRef(activityThread);
  return resumed;
}

function requestMainTraversal(env: any): boolean {
  const WindowManagerGlobal = env.findClass("android/view/WindowManagerGlobal");
  const View = env.findClass("android/view/View");
  const getInstance = env.getStaticMethodId(
    WindowManagerGlobal, "getInstance", "()Landroid/view/WindowManagerGlobal;");
  const getViewRootNames = env.getMethodId(
    WindowManagerGlobal, "getViewRootNames", "()[Ljava/lang/String;");
  const getRootView = env.getMethodId(
    WindowManagerGlobal, "getRootView", "(Ljava/lang/String;)Landroid/view/View;");
  const postInvalidate = env.getMethodId(View, "postInvalidate", "()V");
  const global = callStaticObject(env, WindowManagerGlobal, getInstance);
  const names = callObject(env, global, getViewRootNames);
  const rootCount = env.getArrayLength(names);
  let requested = false;
  for (let index = 0; index < rootCount; index += 1) {
    const name = env.getObjectArrayElement(names, index);
    const nameText = env.stringFromJni(name);
    if (nameText.includes(TARGET_PACKAGE) && nameText.includes("MainMapActivity")) {
      const decor = callObject(env, global, getRootView, ["pointer"], name);
      callVoid(env, decor, postInvalidate, []);
      env.deleteLocalRef(decor);
      requested = true;
    }
    env.deleteLocalRef(name);
    if (requested) break;
  }
  env.deleteLocalRef(names);
  env.deleteLocalRef(global);
  return requested;
}

function readLocation(env: any, view: NativePointer, getLocationMethod: NativePointer): [number, number] {
  const location = env.newIntArray(2);
  callVoid(env, view, getLocationMethod, ["pointer"], location);
  const elements = env.getIntArrayElements(location);
  const result: [number, number] = [elements.readS32(), elements.add(4).readS32()];
  env.releaseIntArrayElements(location, elements);
  env.deleteLocalRef(location);
  return result;
}

function resourceName(env: any, view: NativePointer, id: number,
                      getResources: NativePointer, getResourceName: NativePointer): string {
  if (id <= 0) {
    return "";
  }
  try {
    const resources = callObject(env, view, getResources);
    const name = callObject(env, resources, getResourceName, ["int32"], id);
    const result = env.stringFromJni(name);
    env.deleteLocalRef(name);
    env.deleteLocalRef(resources);
    return result;
  } catch {
    return "";
  }
}

function shortResourceName(name: string): string {
  const slash = name.lastIndexOf("/");
  return slash >= 0 ? name.substring(slash + 1) : name;
}

type GradientResult = {
  created: boolean;
  mode: "day" | "night";
  parentGeometry: string;
  uiClass: string;
  uiRaised: boolean;
};

function ensureGradientOverlays(env: any, content: NativePointer,
                                mapSurface: NativePointer,
                                uiSurface: NativePointer): GradientResult {
  const View = env.findClass("android/view/View");
  const ViewGroup = env.findClass("android/view/ViewGroup");
  const SurfaceView = env.findClass("android/view/SurfaceView");
  const MarginLayoutParams = env.findClass("android/view/ViewGroup$MarginLayoutParams");
  const Resources = env.findClass("android/content/res/Resources");
  const Configuration = env.findClass("android/content/res/Configuration");
  const GradientDrawable = env.findClass("android/graphics/drawable/GradientDrawable");
  const ColorDrawable = env.findClass("android/graphics/drawable/ColorDrawable");
  const Orientation = env.findClass(
    "android/graphics/drawable/GradientDrawable$Orientation");

  const getParent = env.getMethodId(View, "getParent", "()Landroid/view/ViewParent;");
  const getContext = env.getMethodId(View, "getContext", "()Landroid/content/Context;");
  const getResources = env.getMethodId(View, "getResources", "()Landroid/content/res/Resources;");
  const getConfiguration = env.getMethodId(
    Resources, "getConfiguration", "()Landroid/content/res/Configuration;");
  const getTag = env.getMethodId(View, "getTag", "()Ljava/lang/Object;");
  const setTag = env.getMethodId(View, "setTag", "(Ljava/lang/Object;)V");
  const setBackground = env.getMethodId(
    View, "setBackground", "(Landroid/graphics/drawable/Drawable;)V");
  const setClickable = env.getMethodId(View, "setClickable", "(Z)V");
  const setFocusable = env.getMethodId(View, "setFocusable", "(Z)V");
  const setImportantForAccessibility = env.getMethodId(
    View, "setImportantForAccessibility", "(I)V");
  const setZOrderOnTop = env.getMethodId(SurfaceView, "setZOrderOnTop", "(Z)V");
  const getWidth = env.getMethodId(View, "getWidth", "()I");
  const getHeight = env.getMethodId(View, "getHeight", "()I");
  const getLocationOnScreen = env.getMethodId(View, "getLocationOnScreen", "([I)V");
  const getLayoutParams = env.getMethodId(
    View, "getLayoutParams", "()Landroid/view/ViewGroup$LayoutParams;");
  const setLayoutParams = env.getMethodId(
    View, "setLayoutParams", "(Landroid/view/ViewGroup$LayoutParams;)V");
  const getChildCount = env.getMethodId(ViewGroup, "getChildCount", "()I");
  const getChildAt = env.getMethodId(ViewGroup, "getChildAt", "(I)Landroid/view/View;");
  const indexOfChild = env.getMethodId(ViewGroup, "indexOfChild", "(Landroid/view/View;)I");
  const addView = env.getMethodId(
    ViewGroup, "addView", "(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V");
  const viewConstructor = env.getMethodId(View, "<init>", "(Landroid/content/Context;)V");
  const paramsConstructor = env.getMethodId(MarginLayoutParams, "<init>", "(II)V");
  const drawableConstructor = env.getMethodId(GradientDrawable, "<init>", "()V");
  const colorDrawableConstructor = env.getMethodId(ColorDrawable, "<init>", "(I)V");
  const setOrientation = env.getMethodId(
    GradientDrawable, "setOrientation",
    "(Landroid/graphics/drawable/GradientDrawable$Orientation;)V");
  const setColors = env.getMethodId(GradientDrawable, "setColors", "([I)V");
  const topBottomField = env.getStaticFieldId(
    Orientation, "TOP_BOTTOM", "Landroid/graphics/drawable/GradientDrawable$Orientation;");
  const uiModeField = env.getFieldId(Configuration, "uiMode", "I");
  const widthField = env.getFieldId(
    env.findClass("android/view/ViewGroup$LayoutParams"), "width", "I");
  const heightField = env.getFieldId(
    env.findClass("android/view/ViewGroup$LayoutParams"), "height", "I");
  const leftMarginField = env.getFieldId(MarginLayoutParams, "leftMargin", "I");
  const topMarginField = env.getFieldId(MarginLayoutParams, "topMargin", "I");
  const setIntField = env.setField("int32");

  const parent = callObject(env, uiSurface, getParent);
  if (parent.isNull() || !env.isInstanceOf(parent, ViewGroup)) {
    if (!parent.isNull()) env.deleteLocalRef(parent);
    throw new Error("ui_surface_parent_missing");
  }
  const resources = callObject(env, content, getResources);
  const configuration = callObject(env, resources, getConfiguration);
  const uiMode = Number(env.getField("int32")(
    env.handle, configuration, uiModeField));
  env.throwIfExceptionPending();
  const night = (uiMode & UI_MODE_NIGHT_MASK) === UI_MODE_NIGHT_YES;
  const mode: "day" | "night" = night ? "night" : "day";
  const colors = night ? NIGHT_GRADIENT_COLORS : DAY_GRADIENT_COLORS;
  const leftFillColor = night ? NIGHT_LEFT_FILL_COLOR : DAY_LEFT_FILL_COLOR;
  const context = callObject(env, parent, getContext);
  const parentWidth = callInt(env, parent, getWidth);
  const parentHeight = callInt(env, parent, getHeight);
  const [parentX, parentY] = readLocation(env, parent, getLocationOnScreen);
  const parentGeometry = `${parentWidth}x${parentHeight}@${parentX},${parentY}`;
  const uiClass = env.getObjectClassName(uiSurface);
  const uiRaised = env.isInstanceOf(uiSurface, SurfaceView);
  if (uiRaised) {
    callVoid(env, uiSurface, setZOrderOnTop, ["uint8"], 1);
  }
  let created = false;

  function tagText(view: NativePointer): string {
    const tag = callObject(env, view, getTag);
    if (tag.isNull()) return "";
    let result = "";
    if (env.getObjectClassName(tag) === "java.lang.String") {
      result = env.stringFromJni(tag);
    }
    env.deleteLocalRef(tag);
    return result;
  }

  function findOverlay(tagPrefix: string): { view: NativePointer | null; tag: string } {
    const count = callInt(env, parent, getChildCount);
    for (let index = 0; index < count; index += 1) {
      const child = callObject(env, parent, getChildAt, ["int32"], index);
      const tag = tagText(child);
      if (tag.startsWith(`${tagPrefix}:`)) {
        return {view: child, tag};
      }
      env.deleteLocalRef(child);
    }
    return {view: null, tag: ""};
  }

  function newGradientDrawable(orientationField: NativePointer): NativePointer {
    const drawable = constructObject(env, GradientDrawable, drawableConstructor);
    const orientation = env.getStaticField("pointer")(
      env.handle, Orientation, orientationField);
    env.throwIfExceptionPending();
    const colorArray = newIntArray(env, colors);
    callVoid(env, drawable, setOrientation, ["pointer"], orientation);
    callVoid(env, drawable, setColors, ["pointer"], colorArray);
    env.deleteLocalRef(colorArray);
    env.deleteLocalRef(orientation);
    return drawable;
  }

  function newSolidDrawable(color: number): NativePointer {
    return constructObject(
      env, ColorDrawable, colorDrawableConstructor, ["int32"], color);
  }

  function ensureOverlay(tagPrefix: string, width: number, height: number,
                         drawableFactory: () => NativePointer): void {
    const existing = findOverlay(tagPrefix);
    let overlay = existing.view;
    if (overlay === null) {
      overlay = constructObject(env, View, viewConstructor, ["pointer"], context);
      const params = constructObject(
        env, MarginLayoutParams, paramsConstructor, ["int32", "int32"], width, height);
      setIntField(env.handle, params, leftMarginField, 0);
      setIntField(env.handle, params, topMarginField, 0);
      const uiIndex = callInt(env, parent, indexOfChild, ["pointer"], uiSurface);
      if (uiIndex < 0) {
        env.deleteLocalRef(params);
        env.deleteLocalRef(overlay);
        throw new Error("ui_surface_not_direct_child");
      }
      callVoid(env, overlay, setClickable, ["uint8"], 0);
      callVoid(env, overlay, setFocusable, ["uint8"], 0);
      callVoid(env, overlay, setImportantForAccessibility, ["int32"], 2);
      callVoid(env, parent, addView, ["pointer", "int32", "pointer"],
        overlay, uiIndex, params);
      env.deleteLocalRef(params);
      created = true;
    } else {
      const params = callObject(env, overlay, getLayoutParams);
      setIntField(env.handle, params, widthField, width);
      setIntField(env.handle, params, heightField, height);
      if (env.isInstanceOf(params, MarginLayoutParams)) {
        setIntField(env.handle, params, leftMarginField, 0);
        setIntField(env.handle, params, topMarginField, 0);
      }
      callVoid(env, overlay, setLayoutParams, ["pointer"], params);
      env.deleteLocalRef(params);
    }
    const desiredTag = `${tagPrefix}:${mode}`;
    if (existing.tag !== desiredTag) {
      const drawable = drawableFactory();
      const tag = env.newStringUtf(desiredTag);
      callVoid(env, overlay, setBackground, ["pointer"], drawable);
      callVoid(env, overlay, setTag, ["pointer"], tag);
      env.deleteLocalRef(tag);
      env.deleteLocalRef(drawable);
    }
    env.deleteLocalRef(overlay);
  }

  ensureOverlay(TOP_GRADIENT_TAG, 1920, TOP_GRADIENT_HEIGHT,
    () => newGradientDrawable(topBottomField));
  ensureOverlay(LEFT_FILL_TAG, LEFT_FILL_WIDTH, 1080,
    () => newSolidDrawable(leftFillColor));

  if (created) {
    const count = callInt(env, parent, getChildCount);
    for (let index = 0; index < count; index += 1) {
      const child = callObject(env, parent, getChildAt, ["int32"], index);
      const label = env.isSameObject(child, mapSurface) ? "map"
        : env.isSameObject(child, uiSurface) ? "ui"
          : tagText(child).startsWith("lingfans_amapauto_") ? "gradient" : "other";
      const width = callInt(env, child, getWidth);
      const height = callInt(env, child, getHeight);
      const [x, y] = readLocation(env, child, getLocationOnScreen);
      log(`layer_child index=${index} label=${label}`
        + ` class=${env.getObjectClassName(child)}`
        + ` geometry=${width}x${height}@${x},${y}`);
      env.deleteLocalRef(child);
    }
  }

  env.deleteLocalRef(context);
  env.deleteLocalRef(configuration);
  env.deleteLocalRef(resources);
  env.deleteLocalRef(parent);
  return {created, mode, parentGeometry, uiClass, uiRaised};
}

function readGradientMonitorState(env: any): {
  mode: "day" | "night";
  rootHash: number;
} | null {
  const WindowManagerGlobal = env.findClass("android/view/WindowManagerGlobal");
  const View = env.findClass("android/view/View");
  const Resources = env.findClass("android/content/res/Resources");
  const Configuration = env.findClass("android/content/res/Configuration");
  const System = env.findClass("java/lang/System");
  const getInstance = env.getStaticMethodId(
    WindowManagerGlobal, "getInstance", "()Landroid/view/WindowManagerGlobal;");
  const getViewRootNames = env.getMethodId(
    WindowManagerGlobal, "getViewRootNames", "()[Ljava/lang/String;");
  const getRootView = env.getMethodId(
    WindowManagerGlobal, "getRootView", "(Ljava/lang/String;)Landroid/view/View;");
  const getResources = env.getMethodId(
    View, "getResources", "()Landroid/content/res/Resources;");
  const getConfiguration = env.getMethodId(
    Resources, "getConfiguration", "()Landroid/content/res/Configuration;");
  const identityHashCode = env.getStaticMethodId(
    System, "identityHashCode", "(Ljava/lang/Object;)I");
  const uiModeField = env.getFieldId(Configuration, "uiMode", "I");
  const global = callStaticObject(env, WindowManagerGlobal, getInstance);
  const names = callObject(env, global, getViewRootNames);
  const rootCount = env.getArrayLength(names);
  let result: {mode: "day" | "night"; rootHash: number} | null = null;
  for (let index = 0; index < rootCount; index += 1) {
    const name = env.getObjectArrayElement(names, index);
    const nameText = env.stringFromJni(name);
    if (nameText.includes(TARGET_PACKAGE) && nameText.includes("MainMapActivity")) {
      const decor = callObject(env, global, getRootView, ["pointer"], name);
      const resources = callObject(env, decor, getResources);
      const configuration = callObject(env, resources, getConfiguration);
      const uiMode = Number(env.getField("int32")(
        env.handle, configuration, uiModeField));
      env.throwIfExceptionPending();
      const rootHash = Number(env.staticVaMethod("int32", ["pointer"])(
        env.handle, System, identityHashCode, decor));
      env.throwIfExceptionPending();
      result = {
        mode: (uiMode & UI_MODE_NIGHT_MASK) === UI_MODE_NIGHT_YES ? "night" : "day",
        rootHash,
      };
      env.deleteLocalRef(configuration);
      env.deleteLocalRef(resources);
      env.deleteLocalRef(decor);
    }
    env.deleteLocalRef(name);
    if (result !== null) break;
  }
  env.deleteLocalRef(names);
  env.deleteLocalRef(global);
  return result;
}

function readSurfaceGeometry(env: any): {
  map: [number, number, number, number];
  ui: [number, number, number, number];
} | null {
  const WindowManagerGlobal = env.findClass("android/view/WindowManagerGlobal");
  const View = env.findClass("android/view/View");
  const ViewGroup = env.findClass("android/view/ViewGroup");
  const Resources = env.findClass("android/content/res/Resources");
  const getInstance = env.getStaticMethodId(
    WindowManagerGlobal, "getInstance", "()Landroid/view/WindowManagerGlobal;");
  const getViewRootNames = env.getMethodId(
    WindowManagerGlobal, "getViewRootNames", "()[Ljava/lang/String;");
  const getRootView = env.getMethodId(
    WindowManagerGlobal, "getRootView", "(Ljava/lang/String;)Landroid/view/View;");
  const getId = env.getMethodId(View, "getId", "()I");
  const getWidth = env.getMethodId(View, "getWidth", "()I");
  const getHeight = env.getMethodId(View, "getHeight", "()I");
  const getLocationOnScreen = env.getMethodId(View, "getLocationOnScreen", "([I)V");
  const getResources = env.getMethodId(View, "getResources", "()Landroid/content/res/Resources;");
  const getResourceName = env.getMethodId(Resources, "getResourceName", "(I)Ljava/lang/String;");
  const getChildCount = env.getMethodId(ViewGroup, "getChildCount", "()I");
  const getChildAt = env.getMethodId(ViewGroup, "getChildAt", "(I)Landroid/view/View;");
  const global = callStaticObject(env, WindowManagerGlobal, getInstance);
  const names = callObject(env, global, getViewRootNames);
  const rootCount = env.getArrayLength(names);
  let decor: NativePointer | null = null;
  for (let index = 0; index < rootCount; index += 1) {
    const name = env.getObjectArrayElement(names, index);
    const text = env.stringFromJni(name);
    if (text.includes(TARGET_PACKAGE) && text.includes("MainMapActivity")) {
      decor = callObject(env, global, getRootView, ["pointer"], name);
      env.deleteLocalRef(name);
      break;
    }
    env.deleteLocalRef(name);
  }
  env.deleteLocalRef(names);
  env.deleteLocalRef(global);
  if (decor === null) return null;

  let mapSurface: NativePointer | null = null;
  let uiSurface: NativePointer | null = null;
  function visit(view: NativePointer): void {
    const id = callInt(env, view, getId);
    const fullName = resourceName(env, view, id, getResources, getResourceName);
    const name = shortResourceName(fullName);
    if (name === "map_surface") mapSurface = env.newLocalRef(view);
    else if (name === "ui_surface") uiSurface = env.newLocalRef(view);
    if (!env.isInstanceOf(view, ViewGroup)) return;
    const count = callInt(env, view, getChildCount);
    for (let index = 0; index < count; index += 1) {
      const child = callObject(env, view, getChildAt, ["int32"], index);
      visit(child);
      env.deleteLocalRef(child);
      if (mapSurface !== null && uiSurface !== null) break;
    }
  }
  visit(decor);
  env.deleteLocalRef(decor);
  if (mapSurface === null || uiSurface === null) {
    if (mapSurface !== null) env.deleteLocalRef(mapSurface);
    if (uiSurface !== null) env.deleteLocalRef(uiSurface);
    return null;
  }
  function geometry(view: NativePointer): [number, number, number, number] {
    const width = callInt(env, view, getWidth);
    const height = callInt(env, view, getHeight);
    const [x, y] = readLocation(env, view, getLocationOnScreen);
    return [x, y, width, height];
  }
  const result = {map: geometry(mapSurface), ui: geometry(uiSurface)};
  env.deleteLocalRef(mapSurface);
  env.deleteLocalRef(uiSurface);
  return result;
}

type ApplyResult = "applied" | "target_not_ready" | "retry" | "fatal";

function applyLayout(env: any): ApplyResult {
  const WindowManagerGlobal = env.findClass("android/view/WindowManagerGlobal");
  const View = env.findClass("android/view/View");
  const ViewGroup = env.findClass("android/view/ViewGroup");
  const Resources = env.findClass("android/content/res/Resources");
  const Activity = env.findClass("android/app/Activity");
  const ActivityThread = env.findClass("android/app/ActivityThread");
  const ActivityClientRecord = env.findClass("android/app/ActivityThread$ActivityClientRecord");
  const ArrayMap = env.findClass("android/util/ArrayMap");
  const System = env.findClass("java/lang/System");
  const Window = env.findClass("android/view/Window");
  const LayoutParams = env.findClass("android/view/ViewGroup$LayoutParams");
  const MarginLayoutParams = env.findClass("android/view/ViewGroup$MarginLayoutParams");

  const getInstance = env.getStaticMethodId(
    WindowManagerGlobal, "getInstance", "()Landroid/view/WindowManagerGlobal;");
  const getViewRootNames = env.getMethodId(
    WindowManagerGlobal, "getViewRootNames", "()[Ljava/lang/String;");
  const getRootView = env.getMethodId(
    WindowManagerGlobal, "getRootView", "(Ljava/lang/String;)Landroid/view/View;");
  const getId = env.getMethodId(View, "getId", "()I");
  const getWidth = env.getMethodId(View, "getWidth", "()I");
  const getHeight = env.getMethodId(View, "getHeight", "()I");
  const getLocationOnScreen = env.getMethodId(View, "getLocationOnScreen", "([I)V");
  const getResources = env.getMethodId(View, "getResources", "()Landroid/content/res/Resources;");
  const getResourceName = env.getMethodId(Resources, "getResourceName", "(I)Ljava/lang/String;");
  const getLayoutParams = env.getMethodId(
    View, "getLayoutParams", "()Landroid/view/ViewGroup$LayoutParams;");
  const setLayoutParams = env.getMethodId(
    View, "setLayoutParams", "(Landroid/view/ViewGroup$LayoutParams;)V");
  const getSystemUiVisibility = env.getMethodId(View, "getSystemUiVisibility", "()I");
  const setSystemUiVisibility = env.getMethodId(View, "setSystemUiVisibility", "(I)V");
  const getChildCount = env.getMethodId(ViewGroup, "getChildCount", "()I");
  const getChildAt = env.getMethodId(ViewGroup, "getChildAt", "(I)Landroid/view/View;");
  const getWindow = env.getMethodId(Activity, "getWindow", "()Landroid/view/Window;");
  const currentActivityThread = env.getStaticMethodId(
    ActivityThread, "currentActivityThread", "()Landroid/app/ActivityThread;");
  const identityHashCode = env.getStaticMethodId(
    System, "identityHashCode", "(Ljava/lang/Object;)I");
  const arrayMapSize = env.getMethodId(ArrayMap, "size", "()I");
  const arrayMapValueAt = env.getMethodId(ArrayMap, "valueAt", "(I)Ljava/lang/Object;");
  const addFlags = env.getMethodId(Window, "addFlags", "(I)V");
  const clearFlags = env.getMethodId(Window, "clearFlags", "(I)V");
  const setStatusBarColor = env.getMethodId(Window, "setStatusBarColor", "(I)V");
  const setNavigationBarColor = env.getMethodId(Window, "setNavigationBarColor", "(I)V");
  const widthField = env.getFieldId(LayoutParams, "width", "I");
  const heightField = env.getFieldId(LayoutParams, "height", "I");
  const leftMarginField = env.getFieldId(MarginLayoutParams, "leftMargin", "I");
  const topMarginField = env.getFieldId(MarginLayoutParams, "topMargin", "I");
  const rightMarginField = env.getFieldId(MarginLayoutParams, "rightMargin", "I");
  const bottomMarginField = env.getFieldId(MarginLayoutParams, "bottomMargin", "I");
  const activitiesField = env.getFieldId(ActivityThread, "mActivities", "Landroid/util/ArrayMap;");
  const activityField = env.getFieldId(
    ActivityClientRecord, "activity", "Landroid/app/Activity;");
  const setIntField = env.setField("int32");

  const global = callStaticObject(env, WindowManagerGlobal, getInstance);
  const names = callObject(env, global, getViewRootNames);
  const rootCount = env.getArrayLength(names);
  let decor: NativePointer | null = null;
  for (let index = 0; index < rootCount; index += 1) {
    const name = env.getObjectArrayElement(names, index);
    const nameText = env.stringFromJni(name);
    if (nameText.includes(TARGET_PACKAGE) && nameText.includes("MainMapActivity")) {
      decor = callObject(env, global, getRootView, ["pointer"], name);
      env.deleteLocalRef(name);
      break;
    }
    env.deleteLocalRef(name);
  }
  env.deleteLocalRef(names);
  env.deleteLocalRef(global);
  if (decor === null) {
    log("hook_waiting_target reason=main_root_missing");
    return "target_not_ready";
  }
  let content: NativePointer | null = null;
  let mapSurface: NativePointer | null = null;
  let uiSurface: NativePointer | null = null;

  function visit(view: NativePointer): void {
    const id = callInt(env, view, getId);
    const fullName = resourceName(env, view, id, getResources, getResourceName);
    const name = shortResourceName(fullName);
    if (fullName === "android:id/content") {
      content = env.newLocalRef(view);
    } else if (name === "map_surface") {
      mapSurface = env.newLocalRef(view);
    } else if (name === "ui_surface") {
      uiSurface = env.newLocalRef(view);
    }
    if (!env.isInstanceOf(view, ViewGroup)) {
      return;
    }
    const count = callInt(env, view, getChildCount);
    for (let index = 0; index < count; index += 1) {
      const child = callObject(env, view, getChildAt, ["int32"], index);
      visit(child);
      env.deleteLocalRef(child);
    }
  }
  visit(decor);

  if (content === null || mapSurface === null || uiSurface === null) {
    log(`apply_waiting reason=surface_missing content=${content !== null}`
      + ` map=${mapSurface !== null} ui=${uiSurface !== null}`);
    if (content !== null) env.deleteLocalRef(content);
    if (mapSurface !== null) env.deleteLocalRef(mapSurface);
    if (uiSurface !== null) env.deleteLocalRef(uiSurface);
    env.deleteLocalRef(decor);
    return "retry";
  }

  const decorWidth = callInt(env, decor, getWidth);
  const decorHeight = callInt(env, decor, getHeight);
  const contentWidth = callInt(env, content, getWidth);
  const contentHeight = callInt(env, content, getHeight);
  const [contentX, contentY] = readLocation(env, content, getLocationOnScreen);
  const rightInset = decorWidth - contentX - contentWidth;
  const bottomInset = decorHeight - contentY - contentHeight;
  const actualGeometry = `${decorWidth}x${decorHeight}:${contentX},${contentY},`
    + `${rightInset},${bottomInset}`;

  if (decorWidth <= 0 || decorHeight <= 0 || contentWidth <= 0 || contentHeight <= 0) {
    log(`apply_waiting reason=layout_not_ready geometry=${actualGeometry}`);
    env.deleteLocalRef(content);
    env.deleteLocalRef(mapSurface);
    env.deleteLocalRef(uiSurface);
    env.deleteLocalRef(decor);
    return "retry";
  }

  const baselineGeometry = contentX === EXPECTED_LEFT_INSET
    && contentY === 0
    && rightInset === EXPECTED_RIGHT_INSET
    && bottomInset === EXPECTED_BOTTOM_INSET;
  const expandedGeometry = contentX === 0 && contentY === 0
    && rightInset === 0 && bottomInset === 0;
  if (decorWidth !== 1920 || decorHeight !== 1080
      || (!baselineGeometry && !expandedGeometry)) {
    log(`geometry_rejected actual=${actualGeometry} expected=1920x1080:88,80,0,90`
      + " or=1920x1080:0,0,0,0");
    env.deleteLocalRef(content);
    env.deleteLocalRef(mapSurface);
    env.deleteLocalRef(uiSurface);
    env.deleteLocalRef(decor);
    return "fatal";
  }

  function setFrame(view: NativePointer, width: number, height: number,
                    left: number, top: number): void {
    const params = callObject(env, view, getLayoutParams);
    setIntField(env.handle, params, widthField, width);
    setIntField(env.handle, params, heightField, height);
    if (env.isInstanceOf(params, MarginLayoutParams)) {
      setIntField(env.handle, params, leftMarginField, left);
      setIntField(env.handle, params, topMarginField, top);
      setIntField(env.handle, params, rightMarginField, 0);
      setIntField(env.handle, params, bottomMarginField, 0);
    }
    callVoid(env, view, setLayoutParams, ["pointer"], params);
    env.deleteLocalRef(params);
  }

  const safeWidth = decorWidth - EXPECTED_LEFT_INSET - EXPECTED_RIGHT_INSET;
  const safeHeight = decorHeight - EXPECTED_TOP_INSET - EXPECTED_BOTTOM_INSET;
  const geometry = `${decorWidth}x${decorHeight}:${EXPECTED_LEFT_INSET},`
    + `${EXPECTED_TOP_INSET},${EXPECTED_RIGHT_INSET},${EXPECTED_BOTTOM_INSET}`;
  setFrame(mapSurface, decorWidth, decorHeight, 0, 0);
  setFrame(uiSurface, safeWidth, safeHeight, EXPECTED_LEFT_INSET, EXPECTED_TOP_INSET);

  let activity: NativePointer | null = null;
  const activityThread = callStaticObject(env, ActivityThread, currentActivityThread);
  const activities = readObjectField(env, activityThread, activitiesField);
  const activityCount = callInt(env, activities, arrayMapSize);
  for (let index = 0; index < activityCount; index += 1) {
    const record = callObject(env, activities, arrayMapValueAt, ["int32"], index);
    const candidate = readObjectField(env, record, activityField);
    if (!candidate.isNull()
        && env.getObjectClassName(candidate) === "com.autonavi.amapauto.MainMapActivity") {
      activity = env.newLocalRef(candidate);
    }
    if (!candidate.isNull()) env.deleteLocalRef(candidate);
    env.deleteLocalRef(record);
    if (activity !== null) break;
  }
  env.deleteLocalRef(activities);
  env.deleteLocalRef(activityThread);
  if (activity === null) {
    log("apply_failed reason=main_activity_missing");
    env.deleteLocalRef(content);
    env.deleteLocalRef(mapSurface);
    env.deleteLocalRef(uiSurface);
    env.deleteLocalRef(decor);
    return "fatal";
  }
  const window = callObject(env, activity, getWindow);
  callVoid(env, window, clearFlags, ["int32"], FLAG_FULLSCREEN | FLAG_LAYOUT_NO_LIMITS);
  callVoid(env, window, addFlags, ["int32"], FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
  callVoid(env, window, setStatusBarColor, ["int32"], 0);
  callVoid(env, window, setNavigationBarColor, ["int32"], 0);
  const beforeSystemUi = callInt(env, decor, getSystemUiVisibility);
  const afterSystemUi = (beforeSystemUi & ~BLOCKED_SYSTEM_UI) | REQUIRED_LAYOUT_SYSTEM_UI;
  callVoid(env, decor, setSystemUiVisibility, ["int32"], afterSystemUi);
  const gradientResult = ensureGradientOverlays(env, content, mapSurface, uiSurface);
  appliedGradientMode = gradientResult.mode;
  appliedGradientRootHash = Number(env.staticVaMethod("int32", ["pointer"])(
    env.handle, System, identityHashCode, decor));
  env.throwIfExceptionPending();

  setProp(PROP_STATE, "installed");
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, HOOK_VERSION);
  setProp(PROP_PROFILE, "F510S");
  setProp(PROP_GEOMETRY, geometry);
  log(`immersive_applied geometry=${geometry} source=${actualGeometry}`
    + ` system_ui_before=0x${beforeSystemUi.toString(16)}`
    + ` system_ui_after=0x${afterSystemUi.toString(16)}`);
  log(`edge_overlays_ready mode=${gradientResult.mode}`
    + ` top_gradient=${TOP_GRADIENT_HEIGHT} left_fill=${LEFT_FILL_WIDTH}`
    + ` parent=${gradientResult.parentGeometry}`
    + ` ui=${gradientResult.uiClass} raised=${gradientResult.uiRaised}`
    + ` created=${gradientResult.created}`);

  env.deleteLocalRef(window);
  env.deleteLocalRef(activity);
  env.deleteLocalRef(content);
  env.deleteLocalRef(mapSurface);
  env.deleteLocalRef(uiSurface);
  env.deleteLocalRef(decor);
  return "applied";
}

log(`native_loaded pid=${Process.id} arch=${Process.arch}`);
try {
  installCrossRectHooks();
} catch (error) {
  log(`cross_hook_failed method=install error=${error}`);
}
if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  log(`java_available android=${Java.androidVersion}`);
  try {
    const MAIN_LOOPER_PATH = "/system/lib/libutils.so";
    const MAIN_LOOPER_POLL_SYMBOL = "_ZN7android6Looper9pollInnerEi";
    let initialApplyCompleted = false;
    let initialApplyStopped = false;
    let pendingScheduled = false;
    let nextInitialAttemptAt = 0;
    let nextGradientCheckAt = 0;
    let mainLooperObserved = false;
    let lastAppliedAt = 0;

    const mainLooper = Process.enumerateModules()
      .find((module) => module.path === MAIN_LOOPER_PATH);
    if (mainLooper === undefined) {
      throw new Error(`main_looper_module_missing:${MAIN_LOOPER_PATH}`);
    }
    const pollOnce = mainLooper.getExportByName(MAIN_LOOPER_POLL_SYMBOL);
    Interceptor.attach(pollOnce, {
      onEnter(): void {
        // Reserved: keep the hook minimal to avoid JNI on the native callback.
      },
      onLeave(): void {
        if (Process.getCurrentThreadId() !== Process.id || mainLooperObserved) return;
        if (!mainLooperObserved) {
          mainLooperObserved = true;
          log(`main_looper_callback_enter tid=${Process.getCurrentThreadId()}`);
        }
      },
    });
    log(`main_looper_hook_installed path=${mainLooper.path}`
      + ` symbol=${MAIN_LOOPER_POLL_SYMBOL}`);

    let pendingKind: "initial" | "gradient" | null = null;
    let pendingFn: (() => void) | null = null;
    let mainHandler: any = null;
    let mainRunnable: any = null;

    Java.perform(() => {
      const Handler = Java.use("android.os.Handler");
      const Looper = Java.use("android.os.Looper");
      const Runnable = Java.registerClass({
        name: "com.lingfans.amapauto.ImmersiveRunnable",
        implements: [Java.use("java.lang.Runnable")],
        methods: {
          run(): void {
            const kind = pendingKind;
            const fn = pendingFn;
            pendingKind = null;
            pendingFn = null;
            pendingScheduled = false;
            if (fn === null) return;
            try {
              fn();
            } catch (error) {
              if (kind === "initial") {
                initialApplyStopped = true;
                log(`apply_failed error=${error}`);
              } else {
                log(`gradient_refresh_failed error=${error}`);
              }
            }
          },
        },
      });
      mainHandler = Handler.$new(Looper.getMainLooper());
      mainRunnable = Runnable.$new();
    });

    function scheduleMain(kind: "initial" | "gradient", fn: () => void): void {
      if (pendingScheduled || mainHandler === null) return;
      pendingScheduled = true;
      pendingKind = kind;
      pendingFn = fn;
      mainHandler.post(mainRunnable);
    }

    function runInitial(): void {
      const env = (Java.vm as any).tryGetEnv();
      if (env === null) {
        nextInitialAttemptAt = Date.now() + 500;
        log("apply_waiting reason=jni_env_unavailable");
        return;
      }
      try {
        env.throwIfExceptionPending();
      } catch (error) {
        log(`initial_pending_exception error=${error}`);
      }
      env.exceptionClear();
      const result = applyLayout(env);
      if (result === "applied") {
        initialApplyCompleted = true;
        nextGradientCheckAt = Date.now() + GRADIENT_MODE_POLL_MS;
        lastAppliedAt = Date.now();
        log(`hooks_installed version=${HOOK_VERSION} profile=F510S`);
      } else if (result === "fatal") {
        initialApplyStopped = true;
      } else {
        nextInitialAttemptAt = Date.now() + 500;
        log(`hook_waiting_target reason=${result}`);
      }
    }

    function runGradient(): void {
      nextGradientCheckAt = Date.now() + GRADIENT_MODE_POLL_MS;
      const env = (Java.vm as any).tryGetEnv();
      if (env === null) return;
      try {
        env.throwIfExceptionPending();
      } catch (error) {
        log(`gradient_pending_exception error=${error}`);
      }
      env.exceptionClear();
      const state = readGradientMonitorState(env);
      if (state === null) return;
      const now = Date.now();
      const modeChanged = state.mode !== appliedGradientMode
        || state.rootHash !== appliedGradientRootHash;
      let geometryDrifted = false;
      if (!modeChanged && now - lastAppliedAt >= 1500) {
        const geometry = readSurfaceGeometry(env);
        if (geometry !== null) {
          const mapOk = geometry.map[0] === 0 && geometry.map[1] === 0
            && geometry.map[2] === 1920 && geometry.map[3] === 1080;
          const uiOk = geometry.ui[0] === EXPECTED_LEFT_INSET
            && geometry.ui[1] === EXPECTED_TOP_INSET
            && geometry.ui[2] === 1920 - EXPECTED_LEFT_INSET - EXPECTED_RIGHT_INSET
            && geometry.ui[3] === 1080 - EXPECTED_TOP_INSET - EXPECTED_BOTTOM_INSET;
          geometryDrifted = !mapOk || !uiOk;
          if (geometryDrifted) {
            log(`geometry_drift map=${geometry.map.join(",")} ui=${geometry.ui.join(",")}`);
          }
        }
      }
      if (modeChanged || geometryDrifted) {
        const trigger = modeChanged
          ? (state.rootHash !== appliedGradientRootHash
              ? "activity_recreated" : "ui_mode_changed")
          : "geometry_drift";
        log(`gradient_refresh_requested trigger=${trigger}`
          + ` mode=${state.mode} root=${state.rootHash}`);
        const result = applyLayout(env);
        if (result === "applied") {
          lastAppliedAt = Date.now();
          log(`gradient_refresh_completed trigger=${trigger} mode=${state.mode}`);
        }
      }
    }

    setInterval(() => {
      const now = Date.now();
      const initialDue = !initialApplyCompleted && !initialApplyStopped
        && now >= nextInitialAttemptAt;
      const gradientDue = initialApplyCompleted && now >= nextGradientCheckAt;
      if (initialDue) {
        scheduleMain("initial", runInitial);
      } else if (gradientDue) {
        scheduleMain("gradient", runGradient);
      }
    }, 500);
  } catch (error) {
    log(`apply_failed reason=main_looper_hook_failed error=${error}`);
  }
}

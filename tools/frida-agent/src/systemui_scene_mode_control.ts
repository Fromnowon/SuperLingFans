import Java from "frida-java-bridge";

export type SceneModeProfile = Readonly<{
  name: string;
  getCarServiceFallback: number;
  sceneControlProperty: number;
  sceneStatusProperty: number;
  pcuSceneStatusProperty: number | null;
  sceneOffValue: number;
  sceneCampValue: number;
  sceneCampOnStatus: number;
  sceneRestOnStatus: number;
  gearProperty: number;
  socProperty: number;
  socFallbackProperty: number;
  hybridTypeProperty: string | null;
  phevHybridTypeValue: string;
  parkGearValues: readonly number[];
}>;

type SceneModeDependencies = Readonly<{
  context: any;
  systemProperties: any;
  toast: any;
  javaString: any;
  writeProperty: (name: string, value: string) => void;
  log: (message: string) => void;
}>;

type CarPropertyAccessDependencies = SceneModeDependencies;

export type FogLampProfile = Readonly<{
  name: string;
  lightModeControlProperty: number;
  lightModeStatusProperty: number;
  lowBeamStatusProperty: number;
  fogLightControlProperty: number;
  fogLightStatusProperty: number;
  fogLightArea: number;
}>;

type CarPropertyAccess = Readonly<{
  read: (propertyId: number, areaId?: number) => number | null;
  write: (propertyId: number, areaId: number, value: number) => boolean;
  lastWriteError: () => string;
}>;

const CAMP_ACTIVE_PROPERTY = "debug.lf.camp_mode_active";
const CAMP_DIAGNOSTIC_PROPERTY = "debug.lf.camp_mode_diag";
const CAMP_ACTION_DIAGNOSTIC_PROPERTY = "debug.lf.camp_mode_action_diag";
const MIN_SOC = 20;
const CAR_DESCRIPTOR = "android.car.ICar";
const PROPERTY_DESCRIPTOR = "android.car.hardware.property.ICarProperty";

function createCarPropertyAccess(
  dependencies: CarPropertyAccessDependencies,
  getCarServiceFallback: number,
): CarPropertyAccess {
  let propertyBinder: any = null;
  let propertyInterface: any = null;
  let propertyBinderCheckedAt = 0;
  let getCarServiceCode = 0;
  let setPropertyCode = 0;
  let lastWriteError = "";

  function shortValue(value: unknown): string {
    try {
      return String(value).replace(/[\r\n]+/g, " ").slice(0, 120);
    } catch {
      return "unknown";
    }
  }

  function reflectedTransactionCode(
    className: string,
    fieldName: string,
    fallback: number,
  ): number {
    try {
      const Class = Java.use("java.lang.Class");
      const field = Class.forName(className).getDeclaredField(fieldName);
      field.setAccessible(true);
      const value = Number(field.getInt(null));
      return value > 0 ? value : fallback;
    } catch (error) {
      dependencies.log(`car_property_stub_fallback field=${fieldName}`
        + ` fallback=${fallback} error=${shortValue(error)}`);
      return fallback;
    }
  }

  function getCarService(service: any, serviceName: string): any | null {
    const Parcel = Java.use("android.os.Parcel");
    const data = Parcel.obtain();
    const reply = Parcel.obtain();
    try {
      data.writeInterfaceToken(CAR_DESCRIPTOR);
      data.writeString(serviceName);
      service.transact(getCarServiceCode, data, reply, 0);
      reply.readException();
      return reply.readStrongBinder();
    } finally {
      reply.recycle();
      data.recycle();
    }
  }

  function resolvePropertyBinder(): any | null {
    const now = Date.now();
    if (propertyBinder !== null && propertyBinder.isBinderAlive()
        && now - propertyBinderCheckedAt < 5000) {
      return propertyBinder;
    }
    propertyBinderCheckedAt = now;
    try {
      if (getCarServiceCode <= 0) {
        getCarServiceCode = reflectedTransactionCode(
          `${CAR_DESCRIPTOR}$Stub`,
          "TRANSACTION_getCarService",
          getCarServiceFallback,
        );
      }
      const ServiceManager = Java.use("android.os.ServiceManager");
      const carService = ServiceManager.getService("car_service");
      if (carService === null) throw new Error("car_service_missing");
      propertyBinder = getCarService(carService, "property");
      if (propertyBinder === null) propertyBinder = getCarService(carService, "info");
      if (propertyBinder === null) throw new Error("car_property_service_missing");
      propertyInterface = null;
      return propertyBinder;
    } catch (error) {
      propertyBinder = null;
      dependencies.log(`car_property_binder_unavailable error=${shortValue(error)}`);
      return null;
    }
  }

  function resolvePropertyInterface(): any | null {
    if (propertyInterface !== null) return propertyInterface;
    const binder = resolvePropertyBinder();
    if (binder === null) return null;
    try {
      const Stub = Java.use(`${PROPERTY_DESCRIPTOR}$Stub`);
      propertyInterface = Stub.asInterface.overload("android.os.IBinder")
        .call(Stub, binder);
      return propertyInterface;
    } catch (error) {
      dependencies.log(`car_property_interface_unavailable error=${shortValue(error)}`);
      propertyInterface = null;
      return null;
    }
  }

  function read(propertyId: number, areaId = 0): number | null {
    const property = resolvePropertyInterface();
    if (property === null) return null;
    try {
      const propertyValue = Java.use(PROPERTY_DESCRIPTOR).getProperty
        .overload("int", "int").call(property, propertyId, areaId);
      if (propertyValue === null) return null;
      const value = propertyValue.getValue();
      return value === null ? null : Number(value);
    } catch (error) {
      dependencies.log(`car_property_read_failed prop=${propertyId} area=${areaId}`
        + ` error=${shortValue(error)}`);
      propertyBinder = null;
      propertyInterface = null;
      return null;
    }
  }

  function write(propertyId: number, areaId: number, value: number): boolean {
    const property = resolvePropertyInterface();
    if (property === null) return false;
    const ValueClass = Java.use("android.car.hardware.CarPropertyValue");
    const Integer = Java.use("java.lang.Integer");
    try {
      const propertyValue = ValueClass.$new(propertyId, areaId, Integer.$new(value));
      const PropertyApi = Java.use(PROPERTY_DESCRIPTOR);
      try {
        PropertyApi.setProperty
          .overload(
            "android.car.hardware.CarPropertyValue",
            "android.car.hardware.property.ICarPropertyEventListener",
          )
          .call(property, propertyValue, null);
        lastWriteError = "";
        return true;
      } catch (twoArgumentError) {
        dependencies.log(`car_property_write_two_argument_failed prop=${propertyId}`
          + ` area=${areaId} value=${value} error=${shortValue(twoArgumentError)}`);
      }
      PropertyApi.setProperty
        .overload("android.car.hardware.CarPropertyValue")
        .call(property, propertyValue);
      lastWriteError = "";
      return true;
    } catch (error) {
      lastWriteError = shortValue(error);
      dependencies.log(`car_property_write_interface_failed prop=${propertyId}`
        + ` area=${areaId} value=${value} error=${lastWriteError}`);
      try {
        const binder = resolvePropertyBinder();
        if (binder === null) return false;
        const Parcel = Java.use("android.os.Parcel");
        const data = Parcel.obtain();
        const reply = Parcel.obtain();
        try {
          if (setPropertyCode <= 0) {
            setPropertyCode = reflectedTransactionCode(
              `${PROPERTY_DESCRIPTOR}$Stub`, "TRANSACTION_setProperty", 5);
          }
          const propertyValue = ValueClass.$new(propertyId, areaId, Integer.$new(value));
          data.writeInterfaceToken(PROPERTY_DESCRIPTOR);
          data.writeInt(1);
          propertyValue.writeToParcel(data, 0);
          data.writeStrongBinder(null);
          if (!binder.transact(setPropertyCode, data, reply, 0)) {
            throw new Error("set_property_transact_false");
          }
          reply.readException();
          lastWriteError = "";
          dependencies.log(`car_property_write_binder_ok prop=${propertyId}`
            + ` area=${areaId} value=${value}`);
          return true;
        } finally {
          reply.recycle();
          data.recycle();
        }
      } catch (fallbackError) {
        lastWriteError = shortValue(fallbackError);
        dependencies.log(`car_property_write_failed prop=${propertyId}`
          + ` area=${areaId} value=${value} error=${lastWriteError}`);
        propertyBinder = null;
        propertyInterface = null;
        return false;
      }
    }
  }

  return { read, write, lastWriteError: () => lastWriteError };
}

export function createFogLampController(
  dependencies: SceneModeDependencies,
  profile: FogLampProfile,
): { syncStatus: () => number | null; toggle: () => void } {
  const access = createCarPropertyAccess(dependencies, 12);
  let status: number | null = null;
  let pending = false;
  let handler: any = null;
  let runnableSequence = 0;
  let actionSequence = 0;

  function showToast(message: string): void {
    try {
      dependencies.toast.makeText.overload(
        "android.content.Context", "java.lang.CharSequence", "int",
      ).call(dependencies.toast, dependencies.context,
        dependencies.javaString.$new(message), dependencies.toast.LENGTH_SHORT.value).show();
    } catch (error) {
      dependencies.log(`fog_lamp_toast_failed error=${String(error)}`);
    }
  }

  function syncStatus(): number | null {
    const next = access.read(profile.fogLightStatusProperty);
    if (next !== null) status = next;
    dependencies.writeProperty("debug.lf.fog_lamp_active", status === 1 ? "1" : "0");
    return status;
  }

  function postDelayed(callback: () => void, delayMs: number): void {
    try {
      if (handler === null) {
        const Handler = Java.use("android.os.Handler");
        const Looper = Java.use("android.os.Looper");
        handler = Handler.$new(Looper.getMainLooper());
      }
      const Runnable = Java.registerClass({
        name: `com.lingfans.frida.FogLamp_${Process.id}_${Date.now()}_${++runnableSequence}`,
        implements: [Java.use("java.lang.Runnable")],
        methods: {
          run(): void {
            try {
              callback();
            } catch (error) {
              dependencies.log(`fog_lamp_callback_failed error=${String(error)}`);
            }
          },
        },
      });
      handler.postDelayed(Runnable.$new(), delayMs);
    } catch (error) {
      dependencies.log(`fog_lamp_schedule_failed error=${String(error)}`);
      callback();
    }
  }

  function confirm(target: number, token: number, attempt = 0): void {
    if (!pending || token !== actionSequence) return;
    const actual = access.read(profile.fogLightStatusProperty);
    if (actual === target) {
      status = actual;
      pending = false;
      dependencies.writeProperty("debug.lf.fog_lamp_active", target === 1 ? "1" : "0");
      dependencies.writeProperty("debug.lf.fog_lamp_action_diag",
        `profile=${profile.name},action=${target === 1 ? "open" : "close"}`
          + `,status=${actual},write=${access.lastWriteError() ? "error" : "ok"}`);
      showToast(target === 1 ? "雾灯已开启" : "雾灯已关闭");
      return;
    }
    if (attempt < 5) {
      postDelayed(() => confirm(target, token, attempt + 1), [120, 280, 520, 900, 1200][attempt]);
      return;
    }
    pending = false;
    dependencies.writeProperty("debug.lf.fog_lamp_action_diag",
      `profile=${profile.name},action=${target === 1 ? "open" : "close"}`
        + `,status=${actual === null ? "unknown" : actual},error=${access.lastWriteError()}`);
    showToast(target === 1 ? "雾灯开启失败，请检查大灯挡位" : "雾灯关闭失败，请稍后重试");
  }

  function toggle(): void {
    if (pending) return;
    const current = syncStatus();
    const target = current === 1 ? 0 : 1;
    if (target === 1) {
      const lightMode = access.read(profile.lightModeStatusProperty);
      if (lightMode === 0) {
        const modeOk = access.write(profile.lightModeControlProperty, 0, 4);
        dependencies.log(`fog_lamp_light_mode_open mode=${lightMode} write=${modeOk}`);
        postDelayed(() => {
          if (!access.write(profile.fogLightControlProperty, profile.fogLightArea, 2)) {
            dependencies.log(`fog_lamp_open_write_failed error=${access.lastWriteError()}`);
          }
        }, 500);
      } else if (access.read(profile.lowBeamStatusProperty) === 1) {
        access.write(profile.fogLightControlProperty, profile.fogLightArea, 2);
      } else {
        dependencies.writeProperty("debug.lf.fog_lamp_action_diag",
          `profile=${profile.name},action=blocked_low_beam,lightMode=${lightMode}`);
        showToast("请先开启近光灯");
        return;
      }
    } else {
      access.write(profile.fogLightControlProperty, profile.fogLightArea, 1);
      postDelayed(() => access.write(profile.lightModeControlProperty, 0, 2), 300);
    }
    pending = true;
    const token = ++actionSequence;
    confirm(target, token);
  }

  return { syncStatus, toggle };
}

export function createSceneModeController(
  dependencies: SceneModeDependencies,
  profile: SceneModeProfile,
): { syncStatus: () => number | null; toggle: () => void } {
  let propertyBinder: any = null;
  let propertyInterface: any = null;
  let propertyBinderCheckedAt = 0;
  let getCarServiceCode = 0;
  let setPropertyCode = 0;
  let lastStatusReadAt = 0;
  let lastStatus: number | null = null;
  let lastWriteError = "";
  let eventListenerBinder: any = null;
  let confirmationHandler: any = null;
  let runnableSequence = 0;
  let actionSequence = 0;
  let pendingAction: "enter" | "exit" | null = null;

  function shortValue(value: unknown): string {
    try {
      return String(value).replace(/[\r\n]+/g, " ").slice(0, 120);
    } catch {
      return "unknown";
    }
  }

  function safeString(value: unknown): string {
    try {
      return value === null || value === undefined ? "" : String(value);
    } catch {
      return "";
    }
  }

  function reflectedTransactionCode(
    className: string,
    fieldName: string,
    fallback: number,
  ): number {
    try {
      const Class = Java.use("java.lang.Class");
      const field = Class.forName(className).getDeclaredField(fieldName);
      field.setAccessible(true);
      const value = Number(field.getInt(null));
      return value > 0 ? value : fallback;
    } catch (error) {
      dependencies.log(
        `scene_mode_stub_fallback class=${className} field=${fieldName}`
          + ` fallback=${fallback} error=${shortValue(error)}`,
      );
      return fallback;
    }
  }

  function getCarService(service: any, serviceName: string): any | null {
    const Parcel = Java.use("android.os.Parcel");
    const data = Parcel.obtain();
    const reply = Parcel.obtain();
    try {
      data.writeInterfaceToken(CAR_DESCRIPTOR);
      data.writeString(serviceName);
      service.transact(getCarServiceCode, data, reply, 0);
      reply.readException();
      return reply.readStrongBinder();
    } finally {
      reply.recycle();
      data.recycle();
    }
  }

  function resolvePropertyBinder(): any | null {
    const now = Date.now();
    if (propertyBinder !== null && propertyBinder.isBinderAlive()
        && now - propertyBinderCheckedAt < 5000) {
      return propertyBinder;
    }
    propertyBinderCheckedAt = now;
    try {
      if (getCarServiceCode <= 0) {
        getCarServiceCode = reflectedTransactionCode(
          `${CAR_DESCRIPTOR}$Stub`,
          "TRANSACTION_getCarService",
          profile.getCarServiceFallback,
        );
      }
      const ServiceManager = Java.use("android.os.ServiceManager");
      const carService = ServiceManager.getService("car_service");
      if (carService === null) throw new Error("car_service_missing");
      propertyBinder = getCarService(carService, "property");
      if (propertyBinder === null) propertyBinder = getCarService(carService, "info");
      if (propertyBinder === null) throw new Error("car_property_service_missing");
      propertyInterface = null;
      return propertyBinder;
    } catch (error) {
      propertyBinder = null;
      dependencies.writeProperty(CAMP_DIAGNOSTIC_PROPERTY,
        `profile=${profile.name},binder_error=${shortValue(error)}`);
      dependencies.log(`scene_mode_binder_unavailable profile=${profile.name}`
        + ` error=${shortValue(error)}`);
      return null;
    }
  }

  function resolvePropertyInterface(): any | null {
    if (propertyInterface !== null) return propertyInterface;
    const binder = resolvePropertyBinder();
    if (binder === null) return null;
    try {
      const Stub = Java.use(`${PROPERTY_DESCRIPTOR}$Stub`);
      propertyInterface = Stub.asInterface.overload("android.os.IBinder")
        .call(Stub, binder);
      return propertyInterface;
    } catch (error) {
      dependencies.log(`scene_mode_interface_unavailable error=${shortValue(error)}`);
      propertyInterface = null;
      return null;
    }
  }

  function readProperty(propertyId: number): number | null {
    const property = resolvePropertyInterface();
    if (property === null) return null;
    try {
      const propertyValue = Java.use(PROPERTY_DESCRIPTOR).getProperty
        .overload("int", "int").call(property, propertyId, 0);
      if (propertyValue === null) return null;
      const value = propertyValue.getValue();
      return value === null ? null : Number(value);
    } catch (error) {
      dependencies.writeProperty(CAMP_DIAGNOSTIC_PROPERTY,
        `profile=${profile.name},read_error=${shortValue(error)}`);
      dependencies.log(`scene_mode_read_failed profile=${profile.name}`
        + ` prop=${propertyId} error=${shortValue(error)}`);
      propertyBinder = null;
      propertyInterface = null;
      return null;
    }
  }

  function listenerBinder(): any {
    if (eventListenerBinder !== null && eventListenerBinder.isBinderAlive()) {
      return eventListenerBinder;
    }
    try {
      const ListenerInterface = Java.use(
        "android.car.hardware.property.ICarPropertyEventListener");
      const listenerClass = Java.registerClass({
        name: `com.lingfans.frida.SceneModeWriteListener_${Process.id}_${Date.now()}`,
        implements: [ListenerInterface],
        methods: {
          onEvent(events: any): void {
            // 仅作为 setProperty 回执监听占位，车辆状态由独立轮询确认。
          },
        },
      });
      eventListenerBinder = listenerClass.$new().asBinder();
      return eventListenerBinder;
    } catch (error) {
      dependencies.log(`scene_mode_write_listener_failed error=${shortValue(error)}`);
      return null;
    }
  }

  function writePropertyViaBinder(propertyId: number, value: number): boolean {
    const binder = resolvePropertyBinder();
    if (binder === null) return false;
    const ValueClass = Java.use("android.car.hardware.CarPropertyValue");
    const Integer = Java.use("java.lang.Integer");
    try {
      const propertyValue = ValueClass.$new(propertyId, 0, Integer.$new(value));
      const Parcel = Java.use("android.os.Parcel");
      const data = Parcel.obtain();
      const reply = Parcel.obtain();
      try {
        if (setPropertyCode <= 0) {
          setPropertyCode = reflectedTransactionCode(
            `${PROPERTY_DESCRIPTOR}$Stub`, "TRANSACTION_setProperty", 5);
        }
        data.writeInterfaceToken(PROPERTY_DESCRIPTOR);
        data.writeInt(1);
        propertyValue.writeToParcel(data, 0);
        data.writeStrongBinder(listenerBinder());
        if (!binder.transact(setPropertyCode, data, reply, 0)) {
          throw new Error("set_property_transact_false");
        }
        reply.readException();
        lastWriteError = "";
        dependencies.log(`scene_mode_write_binder_ok profile=${profile.name}`
          + ` prop=${propertyId} value=${value}`);
        return true;
      } finally {
        reply.recycle();
        data.recycle();
      }
    } catch (error) {
      lastWriteError = shortValue(error);
      dependencies.log(`scene_mode_write_failed profile=${profile.name}`
        + ` prop=${propertyId} value=${value} error=${lastWriteError}`);
      propertyBinder = null;
      propertyInterface = null;
      return false;
    }
  }

  function writeProperty(propertyId: number, value: number): boolean {
    if (writePropertyViaBinder(propertyId, value)) return true;
    const property = resolvePropertyInterface();
    if (property === null) return false;
    const ValueClass = Java.use("android.car.hardware.CarPropertyValue");
    const Integer = Java.use("java.lang.Integer");
    try {
      const propertyValue = ValueClass.$new(propertyId, 0, Integer.$new(value));
      const PropertyApi = Java.use(PROPERTY_DESCRIPTOR);
      try {
        PropertyApi.setProperty
          .overload(
            "android.car.hardware.CarPropertyValue",
            "android.car.hardware.property.ICarPropertyEventListener",
          )
          .call(property, propertyValue, listenerBinder());
        lastWriteError = "";
        return true;
      } catch (twoArgumentError) {
        dependencies.log(`scene_mode_write_two_argument_failed profile=${profile.name}`
          + ` prop=${propertyId} value=${value} error=${shortValue(twoArgumentError)}`);
      }
      PropertyApi.setProperty
        .overload("android.car.hardware.CarPropertyValue")
        .call(property, propertyValue);
      lastWriteError = "";
      return true;
    } catch (error) {
      lastWriteError = shortValue(error);
      dependencies.log(`scene_mode_write_interface_failed profile=${profile.name}`
        + ` prop=${propertyId} value=${value} error=${lastWriteError}`);
      propertyBinder = null;
      propertyInterface = null;
      return false;
    }
  }

  function showToast(message: string): void {
    try {
      dependencies.toast.makeText.overload(
        "android.content.Context", "java.lang.CharSequence", "int",
      ).call(dependencies.toast, dependencies.context,
        dependencies.javaString.$new(message), dependencies.toast.LENGTH_SHORT.value).show();
    } catch (error) {
      dependencies.log(`scene_mode_toast_failed error=${shortValue(error)}`);
    }
  }

  function readSoc(): number | null {
    const primary = readProperty(profile.socProperty);
    if (primary !== null && primary > 0) return primary;
    return readProperty(profile.socFallbackProperty);
  }

  function isPhevVehicle(): boolean {
    if (profile.hybridTypeProperty === null) return false;
    try {
      return safeString(dependencies.systemProperties.get(
        profile.hybridTypeProperty, "",
      )).trim() === profile.phevHybridTypeValue;
    } catch {
      return false;
    }
  }

  function readPcuStatus(): number | null {
    if (!isPhevVehicle() || profile.pcuSceneStatusProperty === null) return null;
    return readProperty(profile.pcuSceneStatusProperty);
  }

  function sceneStatusMatches(status: number | null, target: number): boolean {
    if (status !== target) return false;
    if (!isPhevVehicle() || profile.pcuSceneStatusProperty === null) return true;
    return readPcuStatus() === target;
  }

  function sceneModeInactive(status: number | null): boolean {
    if (status === null || status === profile.sceneCampOnStatus
        || status === profile.sceneRestOnStatus) return false;
    if (!isPhevVehicle() || profile.pcuSceneStatusProperty === null) return true;
    const pcuStatus = readPcuStatus();
    return pcuStatus !== null && pcuStatus !== profile.sceneCampOnStatus
      && pcuStatus !== profile.sceneRestOnStatus;
  }

  function syncStatus(): number | null {
    const now = Date.now();
    if (now - lastStatusReadAt < 700) return lastStatus;
    lastStatusReadAt = now;
    const status = readProperty(profile.sceneStatusProperty);
    if (status === null) return lastStatus;
    lastStatus = status;
    const pcuStatus = readPcuStatus();
    dependencies.writeProperty(CAMP_DIAGNOSTIC_PROPERTY,
      `profile=${profile.name},status=${status},pcu=${pcuStatus === null ? "null" : pcuStatus}`);
    dependencies.writeProperty(
      CAMP_ACTIVE_PROPERTY,
      sceneStatusMatches(status, profile.sceneCampOnStatus) ? "1" : "0",
    );
    return status;
  }

  function freshStatus(): number | null {
    lastStatusReadAt = 0;
    return syncStatus();
  }

  function postDelayed(callback: () => void, delayMs: number): void {
    try {
      if (confirmationHandler === null) {
        const Handler = Java.use("android.os.Handler");
        const Looper = Java.use("android.os.Looper");
        confirmationHandler = Handler.$new(Looper.getMainLooper());
      }
      const Runnable = Java.registerClass({
        name: `com.lingfans.frida.SceneModeConfirm_${Process.id}_${Date.now()}_${++runnableSequence}`,
        implements: [Java.use("java.lang.Runnable")],
        methods: {
          run(): void {
            try {
              callback();
            } catch (error) {
              dependencies.log(`scene_mode_confirm_callback_failed error=${shortValue(error)}`);
            }
          },
        },
      });
      confirmationHandler.postDelayed(Runnable.$new(), delayMs);
    } catch (error) {
      dependencies.log(`scene_mode_confirm_schedule_failed error=${shortValue(error)}`);
      callback();
    }
  }

  function confirmAction(
    action: "enter" | "exit",
    token: number,
    gear: number | null,
    soc: number | null,
    writeOk: boolean,
    attempt = 0,
  ): void {
    if (token !== actionSequence || pendingAction !== action) return;
    const status = freshStatus();
    const confirmed = action === "enter"
      ? sceneStatusMatches(status, profile.sceneCampOnStatus)
      : sceneModeInactive(status);
    const retryDelays = [0, 120, 280, 520, 900];
    if (!confirmed && attempt < retryDelays.length - 1) {
      postDelayed(() => confirmAction(action, token, gear, soc, writeOk, attempt + 1),
        retryDelays[attempt + 1]);
      return;
    }
    pendingAction = null;
    lastStatus = null;
    syncStatus();
    if (confirmed) {
      dependencies.writeProperty(CAMP_ACTION_DIAGNOSTIC_PROPERTY,
        action === "enter"
          ? `profile=${profile.name},action=camp_write_ok,gear=${gear},soc=${soc}`
            + `,status=${status ?? "pending"},write=${writeOk ? "ok" : "error"}`
          : `profile=${profile.name},action=exit_write_ok,status=${status ?? "pending"}`
            + `,write=${writeOk ? "ok" : "error"}`);
      showToast(action === "enter" ? "已发送露营模式开启指令" : "正在退出场景模式");
      return;
    }
    dependencies.writeProperty(CAMP_ACTION_DIAGNOSTIC_PROPERTY,
      action === "enter"
        ? `profile=${profile.name},action=camp_write_failed,gear=${gear},soc=${soc}`
          + `,status=${status ?? "unknown"},error=${lastWriteError}`
        : `profile=${profile.name},action=exit_write_failed,status=${status ?? "unknown"}`
          + `,error=${lastWriteError}`);
    showToast(action === "enter"
      ? "露营模式开启失败，请在原车场景页操作"
      : "退出失败，请在原车场景页退出");
  }

  function toggle(): void {
    if (pendingAction !== null) return;
    const status = syncStatus();
    if (status === profile.sceneCampOnStatus || status === profile.sceneRestOnStatus) {
      const token = ++actionSequence;
      pendingAction = "exit";
      const writeOk = writeProperty(profile.sceneControlProperty, profile.sceneOffValue);
      confirmAction("exit", token, null, null, writeOk);
      return;
    }

    const gear = readProperty(profile.gearProperty);
    dependencies.writeProperty(CAMP_DIAGNOSTIC_PROPERTY,
      `profile=${profile.name},gear=${gear === null ? "null" : gear}`);
    if (gear === null || !profile.parkGearValues.includes(gear)) {
      dependencies.writeProperty(CAMP_ACTION_DIAGNOSTIC_PROPERTY,
        `profile=${profile.name},action=blocked_gear,gear=${gear === null ? "null" : gear}`);
      showToast("请将车辆挂入 P 档");
      return;
    }
    const soc = readSoc();
    dependencies.writeProperty(CAMP_DIAGNOSTIC_PROPERTY,
      `profile=${profile.name},gear=${gear === null ? "null" : gear}`
        + `,soc=${soc === null ? "null" : soc}`);
    dependencies.writeProperty(CAMP_ACTION_DIAGNOSTIC_PROPERTY,
      `profile=${profile.name},action=precheck,gear=${gear},soc=${soc === null ? "null" : soc}`);
    if (soc === null || soc < MIN_SOC) {
      showToast(`电池电量不足（${soc === null ? "未知" : `${soc}%`}），需≥20%`);
      return;
    }
    const token = ++actionSequence;
    pendingAction = "enter";
    const writeOk = writeProperty(profile.sceneControlProperty, profile.sceneCampValue);
    confirmAction("enter", token, gear, soc, writeOk);
  }

  return { syncStatus, toggle };
}

  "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";

const UI_MODE_NIGHT_MASK = 0x30;
const UI_MODE_NIGHT_YES = 0x20;

export function isCampNightMode(context: any): boolean {
  try {
    const configuration = context.getResources().getConfiguration();
    const uiModeValue = configuration.uiMode;
    const uiMode = Number(uiModeValue?.value ?? uiModeValue);
    return (uiMode & UI_MODE_NIGHT_MASK) === UI_MODE_NIGHT_YES;
  } catch {
    return false;
  }
}

function campDrawableColor(context: any, active: boolean): any {
  const Color = Java.use("android.graphics.Color");
  if (active) return Color.parseColor("#2196F3");
  return Color.parseColor(isCampNightMode(context) ? "#FFFFFF" : "#000000");
}

export function createCampDrawable(context: any, active: boolean): any | null {
  try {
    const packageManager = context.getPackageManager();
    const launcherResources = packageManager.getResourcesForApplication(
      Java.use("java.lang.String").$new("com.zzh.launcher50s.alpha"),
    );
    const resourceId = Number(launcherResources.getIdentifier(
      "camp2", "drawable", "com.zzh.launcher50s.alpha",
    ));
    if (resourceId <= 0) return null;
    const drawable = launcherResources.getDrawable(resourceId, null).mutate();
    drawable.setTint(campDrawableColor(context, active));
    return drawable;
  } catch {
    return createCampFallbackDrawable(context, active);
  }
}

function createCampFallbackDrawable(context: any, active: boolean): any | null {
  try {
    const Bitmap = Java.use("android.graphics.Bitmap");
    const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
    const Canvas = Java.use("android.graphics.Canvas");
    const Paint = Java.use("android.graphics.Paint");
    const PaintStyle = Java.use("android.graphics.Paint$Style");
    const PaintCap = Java.use("android.graphics.Paint$Cap");
    const PaintJoin = Java.use("android.graphics.Paint$Join");
    const Color = Java.use("android.graphics.Color");
    const Path = Java.use("android.graphics.Path");
    const BitmapDrawable = Java.use("android.graphics.drawable.BitmapDrawable");
    const bitmap = Bitmap.createBitmap(80, 80, BitmapConfig.ARGB_8888.value);
    const canvas = Canvas.$new(bitmap);
    const paint = Paint.$new();
    paint.setAntiAlias(true);
    paint.setColor(campDrawableColor(context, active));
    paint.setStyle(PaintStyle.STROKE.value);
    paint.setStrokeWidth(5);
    paint.setStrokeCap(PaintCap.ROUND.value);
    paint.setStrokeJoin(PaintJoin.ROUND.value);
    const roof = Path.$new();
    roof.moveTo(14, 56);
    roof.lineTo(40, 20);
    roof.lineTo(66, 56);
    roof.close();
    canvas.drawPath(roof, paint);
    canvas.drawLine(27, 56, 27, 42, paint);
    canvas.drawLine(53, 56, 53, 42, paint);
    canvas.drawLine(27, 42, 40, 56, paint);
    canvas.drawLine(53, 42, 40, 56, paint);
    return BitmapDrawable.$new(context.getResources(), bitmap);
  } catch {
    return null;
  }
}

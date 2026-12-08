import Java from "frida-java-bridge";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const RELEASE_MARKER = "20260804";
const PROFILE = "F510S";
const CUSTOM_JNI_MODULE = "libbluetooth_jni.so";
const CUSTOM_JNI_PATH = "/system/lib64/libbluetooth_jni.so";
const RAW_JNI_PATH = "/system/lib64/libbluetooth_jni_raw.so";
const CUSTOM_JNI_SHA256 = "26c3c1778f4af9001033747c183ca63818784db158628c888e8f32b605a70cd7";
const RAW_JNI_SHA256 = "80e13e1039fb1ef5ab8b008cfcdd3de7817db06d947678ecf636153426871592";
const CUSTOM_JNI_BUILD_ID = "f71a86a7e31ddc6a984dccc1dca7e57ceaab51cf";
const RAW_JNI_BUILD_ID = "74ac704f5f5eee258c157e42737d08a5";
const RAW_LOAD_VADDR = 0x5000;

const RAW_ADAPTER_CLASS_INIT_RVA = 0x14510;
const RAW_ADAPTER_INIT_RVA = 0x14830;
const RAW_ADAPTER_ENABLE_RVA = 0x14ad8;
const RAW_GATT_CLASS_INIT_RVA = 0x37c50;
const RAW_GATT_INITIALIZE_RVA = 0x384b8;
const RAW_BLUETOOTH_INTERFACE_RVA = 0x718e0;
const CUSTOM_ADAPTER_CLASS_INIT_RVA = 0x4e6f4;
const CUSTOM_ADAPTER_INIT_RVA = 0x4e9f8;
const CUSTOM_ADAPTER_ENABLE_RVA = 0x4ebd8;
const CUSTOM_GATT_CLASS_INIT_RVA = 0x6c668;
const CUSTOM_GATT_INITIALIZE_RVA = 0x6cea8;
const CUSTOM_REGISTER_SCANNER_RVA = 0x69fa0;
const CUSTOM_UNREGISTER_SCANNER_RVA = 0x6a078;
const CUSTOM_CLIENT_SCAN_RVA = 0x6a09c;
const RAW_REGISTER_SCANNER_RVA = 0x335b8;
const RAW_UNREGISTER_SCANNER_RVA = 0x33678;
const RAW_CLIENT_SCAN_RVA = 0x336a0;

const GATT_CLIENT_ENTRYPOINTS: Array<{
  name: string;
  customRva: number;
  rawRva: number;
  argumentTypes: any[];
}> = [
  {
    name: "gattClientRegisterAppNative",
    customRva: 0x6cfd4,
    rawRva: 0x38730,
    argumentTypes: ["pointer", "pointer", "int64", "int64"],
  },
  {
    name: "gattClientUnregisterAppNative",
    customRva: 0x6d0ac,
    rawRva: 0x38798,
    argumentTypes: ["pointer", "pointer", "int"],
  },
  {
    name: "gattClientConnectNative",
    customRva: 0x6d140,
    rawRva: 0x387b8,
    argumentTypes: ["pointer", "pointer", "int", "pointer", "int", "int", "int", "int"],
  },
  {
    name: "gattClientDisconnectNative",
    customRva: 0x6d27c,
    rawRva: 0x38870,
    argumentTypes: ["pointer", "pointer", "int", "pointer", "int"],
  },
  {
    name: "gattClientSearchServiceNative",
    customRva: 0x6d464,
    rawRva: 0x38ae8,
    argumentTypes: ["pointer", "pointer", "int", "int", "int64", "int64"],
  },
  {
    name: "gattClientDiscoverServiceByUuidNative",
    customRva: 0x6d564,
    rawRva: 0x38b60,
    argumentTypes: ["pointer", "pointer", "int", "int64", "int64"],
  },
  {
    name: "gattClientGetGattDbNative",
    customRva: 0x6d58c,
    rawRva: 0x38bd0,
    argumentTypes: ["pointer", "pointer", "int"],
  },
  {
    name: "gattClientReadCharacteristicNative",
    customRva: 0x6d628,
    rawRva: 0x38bf0,
    argumentTypes: ["pointer", "pointer", "int", "int", "int"],
  },
  {
    name: "gattClientReadUsingCharacteristicUuidNative",
    customRva: 0x6d650,
    rawRva: 0x38c18,
    argumentTypes: ["pointer", "pointer", "int", "int64", "int64", "int", "int", "int"],
  },
  {
    name: "gattClientReadDescriptorNative",
    customRva: 0x6d678,
    rawRva: 0x38c90,
    argumentTypes: ["pointer", "pointer", "int", "int", "int"],
  },
  {
    name: "gattClientWriteCharacteristicNative",
    customRva: 0x6d72c,
    rawRva: 0x38cb8,
    argumentTypes: ["pointer", "pointer", "int", "int", "int", "int", "pointer"],
  },
  {
    name: "gattClientWriteDescriptorNative",
    customRva: 0x6d91c,
    rawRva: 0x38e58,
    argumentTypes: ["pointer", "pointer", "int", "int", "int", "pointer"],
  },
  {
    name: "gattClientExecuteWriteNative",
    customRva: 0x6daa0,
    rawRva: 0x38ff0,
    argumentTypes: ["pointer", "pointer", "int", "int"],
  },
  {
    name: "gattClientRegisterForNotificationsNative",
    customRva: 0x6dac8,
    rawRva: 0x39018,
    argumentTypes: ["pointer", "pointer", "int", "pointer", "int", "int"],
  },
  {
    name: "gattClientReadRemoteRssiNative",
    customRva: 0x6dbe8,
    rawRva: 0x390c0,
    argumentTypes: ["pointer", "pointer", "int", "pointer"],
  },
  {
    name: "gattClientConfigureMTUNative",
    customRva: 0x6dc10,
    rawRva: 0x39140,
    argumentTypes: ["pointer", "pointer", "int", "int"],
  },
];

const STATE_PROP = "debug.lf.bluetooth_ble_repair_state";
const PID_PROP = "debug.lf.bluetooth_ble_repair_pid";
const VERSION_PROP = "debug.lf.bluetooth_ble_repair_version";
const PROFILE_PROP = "debug.lf.bluetooth_ble_repair_profile";
const ENABLED_PROP = "debug.lf.bluetooth_ble_repair_enabled";
const TRIGGER_PROP = "debug.lf.bluetooth_ble_repair_trigger";
const PHASE_PROP = "debug.lf.bluetooth_ble_repair_phase";
const GOC_SDK_SERVICE_PROP = "init.svc.gocsdk_bluetooth";
const RAW_HAL_SERVICE_PROP = "init.svc.bluetooth-1-0";
const RAW_STACK_WAIT_PHASE = "waiting_raw_stack";
const REQUIRED_GATT_METHODS = [
  "registerScannerNative", "unregisterScannerNative", "gattClientScanNative",
  "gattClientRegisterAppNative", "gattClientUnregisterAppNative",
  "gattClientConnectNative", "gattClientDisconnectNative",
  "gattClientSearchServiceNative", "gattClientDiscoverServiceByUuidNative",
  "gattClientGetGattDbNative", "gattClientReadCharacteristicNative",
  "gattClientReadUsingCharacteristicUuidNative", "gattClientWriteCharacteristicNative",
  "gattClientReadDescriptorNative", "gattClientWriteDescriptorNative",
  "gattClientExecuteWriteNative", "gattClientConfigureMTUNative",
  "gattClientRegisterForNotificationsNative", "gattClientReadRemoteRssiNative",
];

const libc = Process.getModuleByName("libc.so");
const propertyGet = new NativeFunction(libc.getExportByName("__system_property_get"),
  "int", ["pointer", "pointer"]);
const propertySet = new NativeFunction(libc.getExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);
const logWrite = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),
  "int", ["int", "pointer", "pointer"]);
const logTag = Memory.allocUtf8String("BLE_REPAIR_F510S");
const replacementCallbacks: unknown[] = [];
let repairStarted = false;

function emit(message: string): void {
  console.log(message);
  logWrite(4, logTag, Memory.allocUtf8String(message));
}

function readProperty(name: string): string {
  const buffer = Memory.alloc(128);
  propertyGet(Memory.allocUtf8String(name), buffer);
  return buffer.readUtf8String() ?? "";
}

function writeProperty(name: string, value: string): boolean {
  return propertySet(Memory.allocUtf8String(name), Memory.allocUtf8String(value)) === 0;
}

function setPhase(value: string): void {
  writeProperty(PHASE_PROP, value);
  emit(`phase=${value}`);
}

function rawStackReady(): boolean {
  const gocSdkState = readProperty(GOC_SDK_SERVICE_PROP);
  const rawHalState = readProperty(RAW_HAL_SERVICE_PROP);
  return gocSdkState !== "running" && rawHalState === "running";
}

function fatal(reason: string): void {
  writeProperty(STATE_PROP, "fatal");
  setPhase(`fatal_${reason}`);
  emit(`fatal reason=${reason}`);
}

function sha256(path: string): string {
  let result = "";
  Java.performNow(() => {
    const MessageDigest = Java.use("java.security.MessageDigest");
    const FileInputStream = Java.use("java.io.FileInputStream");
    const digest = MessageDigest.getInstance("SHA-256");
    const input = FileInputStream.$new(path);
    const buffer = Java.array("byte", new Array<number>(8192).fill(0));
    try {
      let count = input.read(buffer);
      while (count > 0) {
        digest.update(buffer, 0, count);
        count = input.read(buffer);
      }
    } finally {
      input.close();
    }
    result = Array.from(digest.digest(), (value: number) =>
      (value & 0xff).toString(16).padStart(2, "0")).join("");
  });
  return result;
}

function validateBinaryFingerprints(): boolean {
  const custom = sha256(CUSTOM_JNI_PATH);
  const raw = sha256(RAW_JNI_PATH);
  if (custom !== CUSTOM_JNI_SHA256 || raw !== RAW_JNI_SHA256) {
    emit(`fingerprint_rejected custom=${custom} raw=${raw}`);
    return false;
  }
  emit(`fingerprint_verified customBuildId=${CUSTOM_JNI_BUILD_ID} rawBuildId=${RAW_JNI_BUILD_ID}`);
  return true;
}

function validateGattMethodNames(): boolean {
  const found = new Set<string>();
  const file = new File(RAW_JNI_PATH, "rb");
  const bytes = new Uint8Array(file.readBytes());
  file.close();
  REQUIRED_GATT_METHODS.forEach((name) => {
    const pattern = Array.from(name, (character) => character.charCodeAt(0));
    for (let offset = 0; offset <= bytes.length - pattern.length; offset += 1) {
      let matches = true;
      for (let index = 0; index < pattern.length; index += 1) {
        if (bytes[offset + index] !== pattern[index]) {
          matches = false;
          break;
        }
      }
      if (matches) {
        found.add(name);
        break;
      }
    }
  });
  const missing = REQUIRED_GATT_METHODS.filter((name) => !found.has(name));
  if (missing.length > 0) {
    emit(`raw_jni_method_names_rejected missing=${missing.join(",")}`);
    return false;
  }
  emit(`raw_jni_method_names_verified count=${found.size}`);
  return true;
}

function replaceScanEntrypoints(customJni: Module, rawJni: Module): void {
  const rawRegisterScanner = new NativeFunction(
    rawJni.base.add(RAW_REGISTER_SCANNER_RVA - RAW_LOAD_VADDR),
    "void", ["pointer", "pointer", "int64", "int64"]);
  const rawUnregisterScanner = new NativeFunction(
    rawJni.base.add(RAW_UNREGISTER_SCANNER_RVA - RAW_LOAD_VADDR),
    "void", ["pointer", "pointer", "int"]);
  const rawClientScan = new NativeFunction(
    rawJni.base.add(RAW_CLIENT_SCAN_RVA - RAW_LOAD_VADDR),
    "void", ["pointer", "pointer", "uchar"]);
  const registerReplacement = new NativeCallback(
    (environment, instance, uuidLsb, uuidMsb) => {
      emit(`scanner_register lsb=${uuidLsb} msb=${uuidMsb}`);
      rawRegisterScanner(environment, instance, uuidLsb, uuidMsb);
    }, "void", ["pointer", "pointer", "int64", "int64"]);
  const unregisterReplacement = new NativeCallback(
    (environment, instance, scannerId) => {
      emit(`scanner_unregister scannerId=${scannerId}`);
      rawUnregisterScanner(environment, instance, scannerId);
    }, "void", ["pointer", "pointer", "int"]);
  const scanReplacement = new NativeCallback(
    (environment, instance, start) => {
      setPhase(start !== 0 ? "scanning" : "ready");
      rawClientScan(environment, instance, start);
    }, "void", ["pointer", "pointer", "uchar"]);
  replacementCallbacks.push(registerReplacement, unregisterReplacement, scanReplacement);
  Interceptor.replace(customJni.base.add(CUSTOM_REGISTER_SCANNER_RVA), registerReplacement);
  Interceptor.replace(customJni.base.add(CUSTOM_UNREGISTER_SCANNER_RVA), unregisterReplacement);
  Interceptor.replace(customJni.base.add(CUSTOM_CLIENT_SCAN_RVA), scanReplacement);
}

function replaceGattClientEntrypoints(customJni: Module, rawJni: Module): void {
  GATT_CLIENT_ENTRYPOINTS.forEach((entry) => {
    const rawFunction = new NativeFunction(
      rawJni.base.add(entry.rawRva - RAW_LOAD_VADDR),
      "void",
      entry.argumentTypes as any,
    );
    const replacement = new NativeCallback(
      (...args: unknown[]) => {
        emit(`gatt_client_call name=${entry.name}`);
        (rawFunction as (...callArgs: unknown[]) => void)(...args);
      },
      "void",
      entry.argumentTypes as any,
    );
    replacementCallbacks.push(replacement);
    Interceptor.replace(customJni.base.add(entry.customRva), replacement);
  });
  emit(`gatt_client_entrypoints_installed count=${GATT_CLIENT_ENTRYPOINTS.length}`);
}

function hookGattCallbacks(rawJni: Module): void {
  const callbacks: Array<[string, string, (args: InvocationArguments) => boolean]> = [
    ["_ZN7android15btgattc_open_cbEiiiRK10RawAddress", "connection", (args) => args[1].toInt32() === 0],
    ["_ZN7android26btgattc_search_complete_cbEii", "discovery", (args) => args[1].toInt32() === 0],
    ["_ZN7android30btgattc_read_characteristic_cbEiiP20btgatt_read_params_t", "read", (args) => args[1].toInt32() === 0],
    ["_ZN7android31btgattc_write_characteristic_cbEiit", "write", (args) => args[1].toInt32() === 0],
    ["_ZN7android17btgattc_notify_cbEiRK22btgatt_notify_params_t", "notification", () => true],
  ];
  callbacks.forEach(([symbol, phase, successful]) => {
    const address = rawJni.findExportByName(symbol);
    if (address === null) {
      fatal(`missing_callback_${phase}`);
      throw new Error(`missing callback ${phase}`);
    }
    Interceptor.attach(address, {
      onEnter(args) {
        const ok = successful(args);
        setPhase(`${phase}_${ok ? "success" : "failed"}`);
      },
    });
  });
}

function startRepair(): void {
  if (repairStarted) return;
  if (!rawStackReady()) {
    setPhase(RAW_STACK_WAIT_PHASE);
    emit(`raw_stack_not_ready gocsdk=${readProperty(GOC_SDK_SERVICE_PROP)}`
      + ` rawHal=${readProperty(RAW_HAL_SERVICE_PROP)}`);
    return;
  }
  repairStarted = true;
  setPhase("initializing");
  try {
    const customJni = Process.getModuleByName(CUSTOM_JNI_MODULE);
    const rawJni = Module.load(RAW_JNI_PATH);
    Java.performNow(() => {
      const AdapterService = Java.use("com.android.bluetooth.btservice.AdapterService");
      const GattService = Java.use("com.android.bluetooth.gatt.GattService");
      const adapterService = AdapterService.getAdapterService();
      const gattService = GattService.getGattService();
      if (adapterService === null || gattService === null) throw new Error("service_unavailable");

      const rawAdapterClassInit = new NativeFunction(
        rawJni.base.add(RAW_ADAPTER_CLASS_INIT_RVA - RAW_LOAD_VADDR),
        "void", ["pointer", "pointer"]);
      const rawAdapterInit = new NativeFunction(
        rawJni.base.add(RAW_ADAPTER_INIT_RVA - RAW_LOAD_VADDR),
        "uchar", ["pointer", "pointer", "uchar"]);
      const rawAdapterEnable = new NativeFunction(
        rawJni.base.add(RAW_ADAPTER_ENABLE_RVA - RAW_LOAD_VADDR),
        "uchar", ["pointer", "pointer", "uchar"]);
      const rawGattClassInit = new NativeFunction(
        rawJni.base.add(RAW_GATT_CLASS_INIT_RVA - RAW_LOAD_VADDR),
        "void", ["pointer", "pointer"]);
      const rawGattInitialize = new NativeFunction(
        rawJni.base.add(RAW_GATT_INITIALIZE_RVA - RAW_LOAD_VADDR),
        "void", ["pointer", "pointer"]);

      const customAdapterClassInit = customJni.base.add(CUSTOM_ADAPTER_CLASS_INIT_RVA);
      const adapterClassInitReplacement = new NativeCallback(
        (environment, adapterClass) => rawAdapterClassInit(environment, adapterClass),
        "void", ["pointer", "pointer"]);
      Interceptor.replace(customAdapterClassInit, adapterClassInitReplacement);
      Interceptor.flush();
      try { AdapterService.classInitNative(); } finally {
        Interceptor.revert(customAdapterClassInit); Interceptor.flush();
      }
      const bluetoothInterface = rawJni.base
        .add(RAW_BLUETOOTH_INTERFACE_RVA - RAW_LOAD_VADDR).readPointer();
      if (bluetoothInterface.isNull()) throw new Error("raw_interface_unavailable");

      const customGattClassInit = customJni.base.add(CUSTOM_GATT_CLASS_INIT_RVA);
      const gattClassInitReplacement = new NativeCallback((environment, gattClass) => {
        rawGattClassInit(environment, gattClass);
      }, "void", ["pointer", "pointer"]);
      Interceptor.replace(customGattClassInit, gattClassInitReplacement);
      Interceptor.flush();
      try { GattService.classInitNative(); } finally {
        Interceptor.revert(customGattClassInit); Interceptor.flush();
      }
      const customAdapterInit = customJni.base.add(CUSTOM_ADAPTER_INIT_RVA);
      const adapterInitReplacement = new NativeCallback(
        (environment, instance, restricted) => rawAdapterInit(environment, instance, restricted),
        "uchar", ["pointer", "pointer", "uchar"]);
      Interceptor.replace(customAdapterInit, adapterInitReplacement); Interceptor.flush();
      let adapterInitialized = false;
      try { adapterInitialized = adapterService.initNative(false); } finally {
        Interceptor.revert(customAdapterInit); Interceptor.flush();
      }
      if (!adapterInitialized) throw new Error("raw_adapter_init_failed");

      const customGattInitialize = customJni.base.add(CUSTOM_GATT_INITIALIZE_RVA);
      const gattInitializeReplacement = new NativeCallback(
        (environment, instance) => rawGattInitialize(environment, instance),
        "void", ["pointer", "pointer"]);
      Interceptor.replace(customGattInitialize, gattInitializeReplacement); Interceptor.flush();
      try { gattService.initializeNative(); } finally {
        Interceptor.revert(customGattInitialize); Interceptor.flush();
      }

      const customAdapterEnable = customJni.base.add(CUSTOM_ADAPTER_ENABLE_RVA);
      const adapterEnableReplacement = new NativeCallback(
        (environment, instance, restricted) => rawAdapterEnable(environment, instance, restricted),
        "uchar", ["pointer", "pointer", "uchar"]);
      Interceptor.replace(customAdapterEnable, adapterEnableReplacement); Interceptor.flush();
      let adapterEnabled = false;
      try { adapterEnabled = adapterService.enableNative(false); } finally {
        Interceptor.revert(customAdapterEnable); Interceptor.flush();
      }
      if (!adapterEnabled) throw new Error("raw_adapter_enable_failed");
    });
    replaceScanEntrypoints(customJni, rawJni);
    replaceGattClientEntrypoints(customJni, rawJni);
    hookGattCallbacks(rawJni);
    writeProperty(PID_PROP, `${Process.id}`);
    writeProperty(VERSION_PROP, HOOK_VERSION);
    writeProperty(PROFILE_PROP, PROFILE);
    writeProperty(STATE_PROP, "ready");
    setPhase("ready");
    emit(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`);
  } catch (error) {
    fatal(String(error));
  }
}

if (!Java.available) {
  fatal("java_vm_unavailable");
  emit("java_bridge_loaded_but_vm_unavailable");
} else if (!validateBinaryFingerprints()) {
  fatal("fingerprint_mismatch");
} else if (!validateGattMethodNames()) {
  fatal("raw_method_names_mismatch");
} else {
  Java.perform(() => {
    const BuildVersion = Java.use("android.os.Build$VERSION");
    emit(`java_available android=${BuildVersion.SDK_INT.value}`);
  });
  emit(`release_marker=${RELEASE_MARKER}`);
  writeProperty(PID_PROP, `${Process.id}`);
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(PROFILE_PROP, PROFILE);
  writeProperty(STATE_PROP, "waiting");
  setPhase("waiting_trigger");
  emit(`ble_repair_waiting version=${HOOK_VERSION} profile=${PROFILE}`);
  let rawStackWaitLogged = false;
  const triggerTimer = setInterval(() => {
    if (readProperty(ENABLED_PROP) !== "1" || readProperty(TRIGGER_PROP) !== "1") return;
    if (!rawStackReady()) {
      if (!rawStackWaitLogged) {
        rawStackWaitLogged = true;
        writeProperty(STATE_PROP, "waiting");
        setPhase(RAW_STACK_WAIT_PHASE);
        emit(`raw_stack_not_ready gocsdk=${readProperty(GOC_SDK_SERVICE_PROP)}`
          + ` rawHal=${readProperty(RAW_HAL_SERVICE_PROP)}`);
      }
      return;
    }
    clearInterval(triggerTimer);
    startRepair();
  }, 250);
}

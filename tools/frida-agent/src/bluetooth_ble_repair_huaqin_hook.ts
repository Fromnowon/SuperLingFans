import Java from "frida-java-bridge";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "HUAQIN";
const JNI_MODULE = "libbluetooth_qti_jni.so";
const JNI_PATH = "/system/lib64/libbluetooth_qti_jni.so";
const JNI_SHA256 = "1f66449ee731393a5d8f9df19b5608fc70feeaef43367a12d5950a455bbbf903";
const JNI_BUILD_ID = "8f6975eb1e58b9beafdea48907c96861f42111b1";
const COMMAND_LE_SCAN_CALLBACK = "_ZN7android18command_le_scan_cbEPc";
const COMMAND_LE_CONNECT_CALLBACK = "_ZN7android21command_le_connect_cbEPc";
const WRITE_CHARACTERISTIC_CALLBACK =
  "_ZN7android31btgattc_write_characteristic_cbEiittPKh";
const WRITE_DESCRIPTOR_CALLBACK = "_ZN7android27btgattc_write_descriptor_cbEiittPKh";
// 分发函数在打印 "Unsupported Command:[%s]" 之前，x0 即为去掉 "LP" 前缀的
// 原始命令字符串（如 P70013,00,001122334455,...）。以下偏移是该字符串
// 在 .text 中的 ADRP 引用指令地址（TKQ1.231110.001 test-keys 验证值）。
const LP_DISPATCH_XREF = 0xB1F5C;
const LP_DISPATCH_INSN = 0xB0FFFD22;
const STATE_PROP = "debug.lf.bluetooth_ble_repair_state";
const PID_PROP = "debug.lf.bluetooth_ble_repair_pid";
const VERSION_PROP = "debug.lf.bluetooth_ble_repair_version";
const PROFILE_PROP = "debug.lf.bluetooth_ble_repair_profile";
const ENABLED_PROP = "debug.lf.bluetooth_ble_repair_enabled";
const LP7_REPORT_PATTERN =
  /^7([0-9A-F]{4}),([0-9A-F]{2}),([0-9A-F]{12}),([0-9A-F]{2}),([0-9A-F]{2}),([0-9A-F]{2}),([0-9A-F]{2}),([0-9A-F]{2}),([0-9A-F]{4}),([0-9A-F]{2}),([0-9A-F]*)$/i;

const libc = Process.getModuleByName("libc.so");
const propertyGet = new NativeFunction(libc.getExportByName("__system_property_get"),
  "int", ["pointer", "pointer"]);
const propertySet = new NativeFunction(libc.getExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);
const logWrite = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),
  "int", ["int", "pointer", "pointer"]);
const logTag = Memory.allocUtf8String("BLE_REPAIR_HUAQIN");

let dropCount = 0;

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

function enabled(): boolean {
  return readProperty(ENABLED_PROP) === "1";
}

function parseHex(value: string): number {
  return Number.parseInt(value, 16);
}

function parseUnsignedDecimal(value: string, field: string, maximum: number): number {
  if (!/^[0-9]+$/.test(value)) {
    throw new Error(`invalid ${field}=${value}`);
  }
  const parsed = Number.parseInt(value, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0 || parsed > maximum) {
    throw new Error(`out_of_range ${field}=${value}`);
  }
  return parsed;
}

function toSignedByte(value: number): number {
  return value >= 0x80 ? value - 0x100 : value;
}

function formatAddress(value: string): string {
  return value.match(/.{2}/g)?.join(":").toUpperCase() ?? value;
}

function validAddress(value: string): boolean {
  return value !== "000000000000" && value !== "FFFFFFFFFFFF";
}

function bridgeScanReport(payload: string): void {
  const match = LP7_REPORT_PATTERN.exec(payload);
  if (match === null) {
    dropCount += 1;
    if (dropCount % 100 === 1) emit(`drop_invalid_lp7 count=${dropCount} payload=${payload}`);
    return;
  }
  const eventType = parseHex(match[1]);
  const addressType = parseHex(match[2]);
  const addressHex = match[3].toUpperCase();
  const primaryPhy = parseHex(match[4]);
  const secondaryPhy = parseHex(match[5]);
  const advertisingSid = parseHex(match[6]);
  const txPower = toSignedByte(parseHex(match[7]));
  const rssi = toSignedByte(parseHex(match[8]));
  const periodicAdvInterval = parseHex(match[9]);
  const dataLength = parseHex(match[10]);
  const dataHex = match[11];
  if (!validAddress(addressHex)
      || addressType > 1
      || (primaryPhy !== 1 && primaryPhy !== 3)
      || secondaryPhy > 3
      || advertisingSid > 0xff
      || rssi < -127 || rssi > 20
      || dataLength > 255
      || dataHex.length !== dataLength * 2) {
    dropCount += 1;
    if (dropCount % 100 === 1) emit(`drop_invalid_lp7_fields count=${dropCount} payload=${payload}`);
    return;
  }
  const address = formatAddress(addressHex);
  const bytes = dataHex.match(/.{2}/g)?.map((value) => toSignedByte(parseHex(value))) ?? [];
  setImmediate(() => Java.perform(() => {
    if (!enabled()) return;
    const GattService = Java.use("com.android.bluetooth.gatt.GattService");
    const service = GattService.getGattService();
    if (service === null) {
      emit(`drop_lp7_gatt_service_unavailable address=${address}`);
      return;
    }
    service.onScanResult(eventType, addressType, address, primaryPhy, secondaryPhy,
      advertisingSid, txPower, rssi, periodicAdvInterval, Java.array("byte", bytes), address);
    emit(`scan_result address=${address} eventType=0x${eventType.toString(16)} rssi=${rssi} length=${dataLength}`);
  }));
}

type WriteCompletion = {
  kind: "characteristic" | "descriptor";
  connId: number;
  status: number;
  handle: number;
};

function attachWriteCompletionCallbacks(jniModule: Module): void {
  const writeCharacteristic = new NativeFunction(
    jniModule.getExportByName(WRITE_CHARACTERISTIC_CALLBACK),
    "void", ["int", "int", "uint16", "uint16", "pointer"]);
  const writeDescriptor = new NativeFunction(
    jniModule.getExportByName(WRITE_DESCRIPTOR_CALLBACK),
    "void", ["int", "int", "uint16", "uint16", "pointer"]);
  const completions = new Map<number, WriteCompletion>();

  Interceptor.attach(jniModule.getExportByName(COMMAND_LE_CONNECT_CALLBACK), {
    onEnter(args) {
      completions.delete(this.threadId);
      if (!enabled()) return;
      const message = args[0].readUtf8String();
      if (message === null) return;
      const fields = message.split(",");
      if (fields.length !== 5 || fields[1] !== "") return;
      const opcode = fields[0];
      let kind: WriteCompletion["kind"];
      if (opcode === "6" || opcode === "LR6") {
        kind = "descriptor";
      } else if (opcode === "7" || opcode === "LR7") {
        kind = "characteristic";
      } else {
        return;
      }
      try {
        completions.set(this.threadId, {
          kind,
          connId: parseUnsignedDecimal(fields[2], "connId", 0x7fffffff),
          status: parseUnsignedDecimal(fields[3], "status", 0x7fffffff),
          handle: parseUnsignedDecimal(fields[4], "handle", 0xffff),
        });
      } catch (error) {
        emit(`reject_${kind}_completion message=${message} error=${error}`);
      }
    },
    onLeave() {
      const completion = completions.get(this.threadId);
      completions.delete(this.threadId);
      if (completion === undefined) return;
      if (completion.kind === "descriptor") {
        writeDescriptor(completion.connId, completion.status, completion.handle, 0, NULL);
      } else {
        writeCharacteristic(completion.connId, completion.status, completion.handle, 0, NULL);
      }
      emit(
        `write_${completion.kind}_callback connId=${completion.connId}`
          + ` status=${completion.status} handle=0x${completion.handle.toString(16)}`
      );
    },
  });
}

if (!Java.available) {
  writeProperty(STATE_PROP, "fatal");
  emit("java_bridge_loaded_but_vm_unavailable");
} else {
  try {
    let androidSdk = 0;
    Java.performNow(() => {
      const BuildVersion = Java.use("android.os.Build$VERSION");
      androidSdk = BuildVersion.SDK_INT.value;
    });
    emit(`java_available android=${androidSdk}`);
    if (androidSdk !== 33 || Process.pointerSize !== 8) {
      throw new Error(`target_mismatch android=${androidSdk} pointerSize=${Process.pointerSize}`);
    }

    const actualSha256 = sha256(JNI_PATH);
    if (actualSha256 !== JNI_SHA256) {
      throw new Error(`fingerprint_rejected actual=${actualSha256}`);
    }
    emit(`fingerprint_verified buildId=${JNI_BUILD_ID} sha256=${actualSha256}`);

    const jniModule = Process.getModuleByName(JNI_MODULE);
    if (jniModule.path !== JNI_PATH) {
      throw new Error(`jni_path_mismatch actual=${jniModule.path}`);
    }
    const commandLeScan = new NativeFunction(
      jniModule.getExportByName(COMMAND_LE_SCAN_CALLBACK), "void", ["pointer"]);
    const dispatchAddress = jniModule.base.add(LP_DISPATCH_XREF);
    const dispatchInsn = dispatchAddress.readU32();
    let reusedExistingHook = false;
    if (dispatchInsn !== LP_DISPATCH_INSN) {
      const ownedExistingHook = readProperty(PID_PROP) === `${Process.id}`
        && readProperty(PROFILE_PROP) === PROFILE;
      if (ownedExistingHook) {
        reusedExistingHook = true;
      } else {
        throw new Error(
          `dispatch_xref_mismatch offset=0x${LP_DISPATCH_XREF.toString(16)}`
            + ` expected=0x${LP_DISPATCH_INSN.toString(16)}`
            + ` actual=0x${dispatchInsn.toString(16)}`
        );
      }
    }

    if (!reusedExistingHook) {
      Interceptor.attach(dispatchAddress, {
        onEnter(args) {
          if (!enabled()) return;
          const source = args[0].readUtf8String();
          if (source === null || !/^P[2-7]/.test(source)) return;
          const routed = source.substring(1);
          commandLeScan(Memory.allocUtf8String(routed));
          if (routed.startsWith("7")) bridgeScanReport(routed);
        },
      });
      attachWriteCompletionCallbacks(jniModule);
    } else {
      emit(`hooks_reused version=${HOOK_VERSION} profile=${PROFILE}`);
    }

    if (!writeProperty(PID_PROP, `${Process.id}`)
        || !writeProperty(VERSION_PROP, HOOK_VERSION)
        || !writeProperty(PROFILE_PROP, PROFILE)
        || !writeProperty(STATE_PROP, enabled() ? "ready" : "disabled")) {
      throw new Error("property_write_failed");
    }
    emit(
      `hooks_installed version=${HOOK_VERSION} profile=${PROFILE}`
        + (reusedExistingHook
          ? " dispatch=existing callbacks=existing"
          : ` dispatch=0x${LP_DISPATCH_XREF.toString(16)} callbacks=LR6,LR7`)
    );
  } catch (error) {
    writeProperty(STATE_PROP, "fatal");
    emit(`fatal reason=${error}`);
  }
}

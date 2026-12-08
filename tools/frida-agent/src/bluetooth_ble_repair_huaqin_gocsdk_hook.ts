const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROFILE = "HUAQIN";
const TASK_MODULE = "libGbtsTask.so";
const TASK_PATH = "/system/lib/libGbtsTask.so";
const TASK_FILE_SIZE = 6596560;
const TASK_BUILD_ID = "e72f554570df624c042d4057940c946eb73b8ae9";
const DESCRIPTOR_UUID_OFFSET = 0x3DEFF0;
const GATT_EVENT_CLASS = 0x131;

const STATE_PROP = "debug.lf.bluetooth_ble_repair_gocsdk_state";
const PID_PROP = "debug.lf.bluetooth_ble_repair_gocsdk_pid";
const VERSION_PROP = "debug.lf.bluetooth_ble_repair_gocsdk_version";
const PROFILE_PROP = "debug.lf.bluetooth_ble_repair_gocsdk_profile";
const ENABLED_PROP = "debug.lf.bluetooth_ble_repair_enabled";

type PatchSpec = {
  name: string;
  offset: number;
  original: number[];
  patched: number[];
};

const PATCHES: PatchSpec[] = [
  {
    name: "typed_address_stub",
    offset: 0x9BE80,
    original: new Array<number>(12).fill(0),
    patched: [0x4f, 0xf0, 0x00, 0x0c, 0x81, 0xf8, 0x00, 0xc0, 0xb6, 0xf2, 0x78, 0xbb],
  },
  {
    name: "owner_address_stub",
    offset: 0x9BEC0,
    original: new Array<number>(38).fill(0),
    patched: [
      0x70, 0x68, 0x61, 0x68, 0x88, 0x42, 0x0b, 0xd1, 0x30, 0x7a,
      0x21, 0x7a, 0x88, 0x42, 0x07, 0xd1, 0x70, 0x89, 0x61, 0x89,
      0x88, 0x42, 0x0c, 0xbf, 0x01, 0x20, 0x00, 0x20, 0xc6, 0xf2,
      0xaa, 0xb8, 0x00, 0x20, 0xc6, 0xf2, 0xa7, 0xb8,
    ],
  },
  {
    name: "descriptor_legacy_abi",
    offset: 0x34CB82,
    original: [
      0xb8, 0xf8, 0x0e, 0x20, 0x02, 0x23, 0xb8, 0xf8, 0x0c, 0x10, 0xd9,
      0xf8, 0x0c, 0x00, 0x00, 0x90, 0x20, 0x46, 0xb1, 0xf5, 0x4a, 0xed,
    ],
    patched: [
      0xb9, 0xf8, 0x06, 0x10, 0x01, 0x22, 0xd9, 0xf8, 0x0c, 0x30, 0x20,
      0x46, 0x11, 0xf0, 0x79, 0xfb, 0xc0, 0x46, 0xc0, 0x46, 0xc0, 0x46,
    ],
  },
  {
    name: "characteristic_cfm_terminal_codes",
    offset: 0x3458D4,
    original: [0x20, 0x89, 0x00, 0x28, 0x41, 0xf0, 0x32, 0x87],
    patched: [0x20, 0x89, 0x01, 0x28, 0x01, 0xf2, 0x32, 0x87],
  },
  {
    name: "owner_address_jump",
    offset: 0x36202C,
    original: [0x30, 0x46, 0x21, 0x46],
    patched: [0x39, 0xf5, 0x48, 0xbf],
  },
  {
    name: "typed_address_jump",
    offset: 0x352578,
    original: [0x4f, 0xf0, 0x00, 0x0c],
    patched: [0x49, 0xf5, 0x82, 0xbc],
  },
];

const MESSAGE_LAYOUTS = new Map<number, {name: string; lengthOffset: number; uuidOffset: number}>([
  [0x8011, {name: "service", lengthOffset: 16, uuidOffset: 17}],
  [0x8013, {name: "characteristic", lengthOffset: 15, uuidOffset: 16}],
  [0x8015, {name: "descriptor", lengthOffset: 12, uuidOffset: 13}],
]);

const libc = Process.getModuleByName("libc.so");
const propertyGet = new NativeFunction(libc.getExportByName("__system_property_get"),
  "int", ["pointer", "pointer"]);
const propertySet = new NativeFunction(libc.getExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);
const logWrite = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),
  "int", ["int", "pointer", "pointer"]);
const logTag = Memory.allocUtf8String("BLE_REPAIR_HUAQIN_GOC");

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

function enabled(): boolean {
  return readProperty(ENABLED_PROP) === "1";
}

function sameBytes(actual: Uint8Array, expected: number[]): boolean {
  return actual.length === expected.length
    && expected.every((value, index) => actual[index] === value);
}

function readBytes(address: NativePointer, length: number): Uint8Array {
  return new Uint8Array(address.readByteArray(length) as ArrayBuffer);
}

function containsBytes(bytes: Uint8Array, pattern: number[]): boolean {
  for (let offset = 0; offset <= bytes.length - pattern.length; offset += 1) {
    let matches = true;
    for (let index = 0; index < pattern.length; index += 1) {
      if (bytes[offset + index] !== pattern[index]) {
        matches = false;
        break;
      }
    }
    if (matches) return true;
  }
  return false;
}

function hexToBytes(value: string): number[] {
  if (!/^[0-9a-f]+$/i.test(value) || value.length % 2 !== 0) {
    throw new Error(`invalid_hex value=${value}`);
  }
  const result: number[] = [];
  for (let offset = 0; offset < value.length; offset += 2) {
    result.push(Number.parseInt(value.substring(offset, offset + 2), 16));
  }
  return result;
}

function formatHex(bytes: Uint8Array): string {
  return Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
}

function verifyTaskFile(): void {
  const file = new File(TASK_PATH, "rb");
  let bytes: Uint8Array;
  try {
    bytes = new Uint8Array(file.readBytes());
  } finally {
    file.close();
  }
  if (bytes.length !== TASK_FILE_SIZE
      || bytes[0] !== 0x7f || bytes[1] !== 0x45 || bytes[2] !== 0x4c || bytes[3] !== 0x46
      || bytes[4] !== 1 || bytes[5] !== 1 || bytes[18] !== 0x28 || bytes[19] !== 0x00) {
    throw new Error(`fingerprint_rejected size=${bytes.length}`);
  }
  if (!containsBytes(bytes, hexToBytes(TASK_BUILD_ID))) {
    throw new Error(`build_id_rejected expected=${TASK_BUILD_ID}`);
  }
  emit(`fingerprint_verified buildId=${TASK_BUILD_ID} fileSize=${bytes.length}`);
}

function applyPatches(task: Module): number {
  const pending: PatchSpec[] = [];
  for (const patch of PATCHES) {
    const address = task.base.add(patch.offset);
    const current = readBytes(address, patch.original.length);
    if (sameBytes(current, patch.patched)) continue;
    if (!sameBytes(current, patch.original)) {
      throw new Error(
        `patch_preflight_failed name=${patch.name}`
          + ` offset=0x${patch.offset.toString(16)} actual=${formatHex(current)}`
      );
    }
    pending.push(patch);
  }

  for (const patch of pending) {
    Memory.patchCode(task.base.add(patch.offset), patch.patched.length, (code) => {
      code.writeByteArray(patch.patched);
    });
  }

  for (const patch of PATCHES) {
    const actual = readBytes(task.base.add(patch.offset), patch.patched.length);
    if (!sameBytes(actual, patch.patched)) {
      throw new Error(
        `patch_verify_failed name=${patch.name}`
          + ` offset=0x${patch.offset.toString(16)} actual=${formatHex(actual)}`
      );
    }
  }
  emit(
    `patches_verified count=${PATCHES.length}`
      + ` newlyApplied=${pending.length}`
      + ` names=${pending.map((patch) => patch.name).join(",") || "already_applied"}`
  );
  return pending.length;
}

function hexByte(value: number): string {
  return value.toString(16).padStart(2, "0");
}

function installUuidBridge(task: Module): void {
  const descriptorUuid = task.base.add(DESCRIPTOR_UUID_OFFSET);
  if (descriptorUuid.readU8() !== 0x02 || descriptorUuid.add(1).readU8() !== 0x29) {
    throw new Error(`descriptor_uuid_constant_mismatch address=${descriptorUuid}`);
  }

  const descriptorIndSend = task.getExportByName(
    "CsrBtGattDiscoverCharacDescriptorsIndSend");
  Interceptor.attach(descriptorIndSend, {
    onEnter(args) {
      if (!enabled() || args[2].toInt32() !== 1) return;
      const handle = args[1].toUInt32();
      args[3] = descriptorUuid;
      emit(`descriptor_uuid_override handle=0x${handle.toString(16)} source=02,29`);
    },
  });

  const schedMessagePut = task.getExportByName("CsrSchedMessagePut");
  Interceptor.attach(schedMessagePut, {
    onEnter(args) {
      if (!enabled() || args[1].toUInt32() !== GATT_EVENT_CLASS) return;
      const message = args[2];
      if (message.isNull()) return;
      const messageType = message.readU16();
      const layout = MESSAGE_LAYOUTS.get(messageType);
      if (layout === undefined || message.add(layout.lengthOffset).readU8() !== 2) return;
      const uuid = message.add(layout.uuidOffset);
      const first = uuid.readU8();
      const second = uuid.add(1).readU8();
      uuid.writeU8(second);
      uuid.add(1).writeU8(first);
      emit(
        `uuid16_swap kind=${layout.name} type=0x${messageType.toString(16)}`
          + ` before=${hexByte(first)},${hexByte(second)}`
          + ` after=${hexByte(second)},${hexByte(first)}`
      );
    },
  });
}

try {
  if (Process.pointerSize !== 4) {
    throw new Error(`target_mismatch pointerSize=${Process.pointerSize}`);
  }
  verifyTaskFile();
  const task = Process.getModuleByName(TASK_MODULE);
  if (task.path !== TASK_PATH) {
    throw new Error(`task_identity_mismatch path=${task.path} expectedPath=${TASK_PATH}`);
  }
  const appliedPatchCount = applyPatches(task);
  if (appliedPatchCount > 0) {
    installUuidBridge(task);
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
      + ` task=${task.base} uuidBridge=${appliedPatchCount > 0
        ? "service,characteristic,descriptor" : "existing"}`
  );
} catch (error) {
  writeProperty(STATE_PROP, "fatal");
  emit(`fatal reason=${error}`);
}

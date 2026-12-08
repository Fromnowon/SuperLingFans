// 华勤车机优化全景弹窗：解除 dls_reverse_svr 原生侧的用户请求限速门禁。
//
// 注入目标：dls_reverse_svr（root 原生进程，无 Java VM）。
// 原理：AVM_SendReqToEnterAVM / AVM_SendReqToRepeatEnterAVM 内部在
// 车速模式为 3 时拒绝用户打开请求并返回 AVM_RESULT_SPEED=3。此处把两处
// “速度超限则拒绝”的 b.ne 分支改为无条件跳转到正常发送路径，其余门禁
// （ACC/挡位/电池/倒车等）保持不变。
//
// 指纹：TKQ1.231110.001 test-keys 设备 /system/bin/dls_reverse_svr 验证值。
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "huaqin_dls";
const PROFILE = "HUAQIN";
const TARGET_MODULE = "dls_reverse_svr";

const STATE_PROP = "debug.lf.avm_speed_unlock_state";
const PID_PROP = "debug.lf.avm_speed_unlock_pid";
const VERSION_PROP = "debug.lf.avm_speed_unlock_version";
const MODE_PROP = "debug.lf.avm_speed_unlock_mode";
const PROFILE_PROP = "debug.lf.avm_speed_unlock_profile";
const METHODS_PROP = "debug.lf.avm_speed_unlock_methods";

// AVM_SendReqToEnterAVM / AVM_SendReqToRepeatEnterAVM 的速度拒绝分支。
const PATCH_OFFSET_0 = 0x36B4C;
const PATCH_OFFSET_1 = 0x36D6C;
const ORIGINAL_INSN = 0x540002A1; // b.ne +0x54
const PATCH_INSN = 0x14000015;    // b +0x54

const libc = Process.getModuleByName("libc.so");
const liblog = Process.getModuleByName("liblog.so");
const propertySet = new NativeFunction(libc.getExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);
const logWrite = new NativeFunction(liblog.getExportByName("__android_log_write"),
  "int", ["int", "pointer", "pointer"]);
const logTag = Memory.allocUtf8String("AVM_SPEED_UNLOCK_HUAQIN");

function emit(message: string): void {
  console.log(message);
  logWrite(4, logTag, Memory.allocUtf8String(message));
}

function writeProperty(name: string, value: string): boolean {
  return propertySet(Memory.allocUtf8String(name), Memory.allocUtf8String(value)) === 0;
}

function hex32(value: number): string {
  return `0x${(value >>> 0).toString(16).padStart(8, "0")}`;
}

function patchBranch(dlsModule: Module, offset: number): boolean {
  const address = dlsModule.base.add(offset);
  const original = address.readU32();
  if (original === PATCH_INSN) {
    emit(`already_patched offset=0x${offset.toString(16)}`);
    return true;
  }
  if (original !== ORIGINAL_INSN) {
    emit(`signature_check_failed offset=0x${offset.toString(16)} insn=${hex32(original)} expected=${hex32(ORIGINAL_INSN)}`);
    return false;
  }
  Memory.patchCode(address, 4, (code) => {
    code.writeU32(PATCH_INSN);
  });
  const after = address.readU32();
  emit(`patched offset=0x${offset.toString(16)} ${hex32(original)} -> ${hex32(after)}`);
  return after === PATCH_INSN;
}

const dlsModule = Process.findModuleByName(TARGET_MODULE);
if (dlsModule === null) {
  writeProperty(STATE_PROP, "fatal");
  emit("target_mismatch module_absent");
} else {
  emit(`module base=${dlsModule.base} size=0x${dlsModule.size.toString(16)}`);
  const ok0 = patchBranch(dlsModule, PATCH_OFFSET_0);
  const ok1 = patchBranch(dlsModule, PATCH_OFFSET_1);
  if (!ok0 || !ok1) {
    writeProperty(STATE_PROP, "fatal");
    emit("install_failed fingerprint_check_failed");
  } else {
    writeProperty(STATE_PROP, "installed");
    writeProperty(PID_PROP, String(Process.id));
    writeProperty(VERSION_PROP, HOOK_VERSION);
    writeProperty(MODE_PROP, HOOK_MODE);
    writeProperty(PROFILE_PROP, PROFILE);
    writeProperty(METHODS_PROP, "dls_branch_patch:0x36b4c,0x36d6c");
    emit(`hooks_installed version=${HOOK_VERSION} profile=${PROFILE} patch=0x36b4c,0x36d6c`);
  }
}

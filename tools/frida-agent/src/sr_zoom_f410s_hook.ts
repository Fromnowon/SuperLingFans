/**
 * SGMW F410S 智驾 SR 画面自动缩放与转向视野偏移（纯原生内存注入版，零 Java Bridge、零触摸注入）
 *
 * 目标进程：com.dji.autoivi（车型 F410S，APK 10332，libil2cpp.so Build-ID ac22cd7c950897e7）
 *
 * 针对实车故障的根因修复：
 *  1. 彻底零 Java Bridge：不使用 Java.perform / Java.use / Java 方法 Hook / Java 属性读写。
 *     避免 Frida Java Bridge 在多 Agent 共存环境下卡死，以及触发 Android 9 ART GC 断言崩溃。
 *  2. 灯态纯原生获取：直接 Hook Unity IL2CPP 的
 *       HMI.CarAgentF410S.SetLeftTurnLamp(bool)  RVA 0x1da51c4
 *       HMI.CarAgentF410S.SetRightTurnLamp(bool) RVA 0x1da5390
 *     实车探针确认 isOpen 参数（x1 & 0xff）与转向灯亮灭严格同步（约 0.4~0.5s 闪烁切换）。
 *     采用 1100ms 保持窗口跨过闪烁间隙；左右灯同时有效（双闪）时只缩放不做横向偏移。
 *  3. 相机控制（纯内存浮点写入，原生阻尼平滑过渡）：
 *     主相机通过 canOperate(+0x85)==1 自动识别（也可 sr_zoom_slot 指定槽位）。
 *     IDLE 状态完全不写 Unity 字段；进入 HOLD 瞬间捕获原生 targetDistance(+0x88) 与
 *     targetOffsetPosition(+0xfc,+0x100,+0x104) 作为基准，写入目标值后由 Unity 原生 UpdateCamera 阻尼插值。
 *     灭灯后写回原生基准，平滑收敛后回到 IDLE 完全交还原生控制。
 *     坐标系实车标定：横向轴为 +0x104 (z)。左灯 +dz 使镜头向左看（左侧视野增多），右灯 -dz 使镜头向右看。
 *  4. 超级菱粉 HookPlan 握手契约（严格匹配 HookPlanExecutor 时序）：
 *     - 顶层同步完成钩子挂载（若 libil2cpp.so 尚未加载，原生 usleep 等待最多 6.5 秒），全部就绪后最后写
 *       state="installed" 等属性并 console.log("hooks_installed ...")，随后立即结束顶层执行。
 *       这样 lingfans-inject -e 完成 eternalize 并自行退出，不会被超级菱粉的 kill -9 提前强杀卸载。
 *     - 若 6.5 秒内 libil2cpp.so 仍未加载（如进程仅后台 Service 拉起、SR 页面未打开），不写 installed 属性，
 *       清空 state 属性并输出计划预置的等待令牌 "等待智能行车"，进入超级菱粉官方 WAITING_TARGET 自动重试。
 *     - 绝不仅凭残留 state=installed 属性跳过挂载：只有当前进程 LateUpdate 已被挂钩且心跳文件新鲜时才复用存活实例。
 *     - 关闭插件时超级菱粉会清空 version/state 属性，脚本检测到后平滑恢复原相机参数并 detach 所有 Native Hook。
 *
 * 运行期可调属性（setprop 实时生效，无需重编译）：
 *  debug.lf.sr_zoom_enabled     默认 1   总开关（0=平滑恢复原比例后待命）
 *  debug.lf.sr_zoom_dry_run     默认 0   1=只计算不写相机
 *  debug.lf.sr_zoom_dist        默认 26  打灯目标距离（米，8~60，越大车越小）
 *  debug.lf.sr_zoom_offx        默认 5   横向偏移幅度（米，0=只缩放不偏移）
 *  debug.lf.sr_zoom_offx_dir    默认 1   1=左灯往左看/右灯往右看；-1=对调
 *  debug.lf.sr_zoom_slot        默认 -1  相机槽位（-1=自动选 canOperate==1）
 *  debug.lf.sr_zoom_off_axis    默认 2   横向轴（0=x,1=y,2=z，本车型为 2）
 *
 * 打灯缩放强度参数（超级菱粉「智驾 SR 自动缩放」滑条 0~100%，配置文件热下发，默认 100%）：
 *  /data/local/tmp/lf_superlingfans_sr_zoom_blink_pct  单行整数 0~100（SLF 注入前写入 / 运行中热更新）
 *  debug.lf.sr_zoom_blink_pct   脚本实际应用的比例确认值（脚本回写，供 SLF 回读确认，勿手改）
 *  比例 r = blinkPct / 100：
 *    打灯目标距离 = baseDist + (targetDist - baseDist) * r
 *    横向偏移量   = sign * offMag * offDir * r
 *  0% 时严格等于 App 原始默认（baseDist + 原机位，不缩放不偏移），100% 等于当前打灯完整缩放（26m / 5m）。
 *  纯原生 libc 读取配置文件，零 Java Bridge，500ms 检查一次；修改配置无需重启进程即可热生效。
 */

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f410s";
const HOOK_PROFILE = "F410S";

const PROP_STATE = "debug.lf.sr_zoom_state";
const PROP_PID = "debug.lf.sr_zoom_pid";
const PROP_VERSION = "debug.lf.sr_zoom_version";
const PROP_MODE = "debug.lf.sr_zoom_mode";
const PROP_PROFILE = "debug.lf.sr_zoom_profile";
const PROP_ENABLED = "debug.lf.sr_zoom_enabled";
const PROP_DRY_RUN = "debug.lf.sr_zoom_dry_run";
const PROP_DIST = "debug.lf.sr_zoom_dist";
const PROP_OFFX = "debug.lf.sr_zoom_offx";
const PROP_OFFX_DIR = "debug.lf.sr_zoom_offx_dir";
const PROP_SLOT = "debug.lf.sr_zoom_slot";
const PROP_OFF_AXIS = "debug.lf.sr_zoom_off_axis";
const PROP_BLINK_PCT = "debug.lf.sr_zoom_blink_pct";
const BLINK_PCT_CONFIG_PATH = "/data/local/tmp/lf_superlingfans_sr_zoom_blink_pct";

const LATEUPDATE_RVA = 0x1cf1794;
const LATEUPDATE_PROLOGUE12 = "0860453968000034e1031f2a";
const LEFT_LAMP_RVA = 0x1da51c4;
const RIGHT_LAMP_RVA = 0x1da5390;
const LAMP_PROLOGUE12 = "fe0f1df8f65701a9f44f02a9";

const LOG_PATH = "/data/local/tmp/sr_zoom_f410s.log";
const HB_PATH = "/data/local/tmp/sr_zoom_hb";

// ---------------- libc 纯原生接口 ----------------
const libcMod = Process.getModuleByName("libc.so");
const propGetFn = new NativeFunction(libcMod.getExportByName("__system_property_get")!, "int", ["pointer", "pointer"]);
const propSetFn = new NativeFunction(libcMod.getExportByName("__system_property_set")!, "int", ["pointer", "pointer"]);
const openFn = new NativeFunction(libcMod.getExportByName("open")!, "int", ["pointer", "int", "int"]);
const socketFn = new NativeFunction(libcMod.getExportByName("socket")!, "int", ["int", "int", "int"]);
const bindFn = new NativeFunction(libcMod.getExportByName("bind")!, "int", ["int", "pointer", "uint"]);
let srLockFd = -1;
let srLockAddrMem: NativePointer | null = null;
const writeFn = new NativeFunction(libcMod.getExportByName("write")!, "long", ["int", "pointer", "ulong"]);
const readFn = new NativeFunction(libcMod.getExportByName("read")!, "long", ["int", "pointer", "ulong"]);
const closeFn = new NativeFunction(libcMod.getExportByName("close")!, "int", ["int"]);
const logLib = Process.getModuleByName("liblog.so");
const logWriteFn = new NativeFunction(logLib.getExportByName("__android_log_write")!, "int", ["int", "pointer", "pointer"]);
const LOG_TAG_PTR = Memory.allocUtf8String("LINGFANS_SR");
const logcatBuf = Memory.alloc(1024);

function logcatOut(msg: string): void {
  try {
    logcatBuf.writeUtf8String(msg);
    logWriteFn(4, LOG_TAG_PTR, logcatBuf); // ANDROID_LOG_INFO = 4
  } catch (_) {}
}

const O_RDONLY = 0;
const O_WRONLY = 0x1;
const O_TRUNC = 0x200;
const O_APPEND = 0x400;

function cstr(s: string): NativePointer { return Memory.allocUtf8String(s); }

const propNames: { [k: string]: NativePointer } = {};
for (const k of [
  PROP_STATE, PROP_PID, PROP_VERSION, PROP_MODE, PROP_PROFILE,
  PROP_ENABLED, PROP_DRY_RUN, PROP_DIST, PROP_OFFX, PROP_OFFX_DIR, PROP_SLOT, PROP_OFF_AXIS,
  PROP_BLINK_PCT,
]) {
  propNames[k] = cstr(k);
}
const propValBuf = Memory.alloc(128);
const valEmpty = cstr("");
const valPid = cstr(String(Process.id));
const valVersion = cstr(HOOK_VERSION);
const valMode = cstr(HOOK_MODE);
const valProfile = cstr(HOOK_PROFILE);

function nativeGetProp(name: string, defVal: string): string {
  try {
    const np = propNames[name];
    if (!np) return defVal;
    const n = propGetFn(np, propValBuf);
    if (n <= 0) return defVal;
    return propValBuf.readUtf8String(n)!;
  } catch (_) {
    return defVal;
  }
}
function nativeSetPropRaw(name: string, valPtr: NativePointer): void {
  try {
    const np = propNames[name];
    if (np) propSetFn(np, valPtr);
  } catch (_) {}
}

// ---------------- 打灯缩放强度（0~100%）配置文件热同步（纯原生 libc 读写，零 Java） ----------------
const blinkPctConfigPathPtr = cstr(BLINK_PCT_CONFIG_PATH);
const blinkPctBuf = Memory.alloc(64);
let blinkPctNow = 100;

function readBlinkPctFromConfigFile(): number | null {
  try {
    const fd = openFn(blinkPctConfigPathPtr, O_RDONLY, 0);
    if (fd < 0) return null;
    const n = readFn(fd, blinkPctBuf, 32);
    closeFn(fd);
    if (n <= 0 || n >= 32) return null;
    const txt = blinkPctBuf.readUtf8String(Number(n));
    if (txt === null) return null;
    const s = txt.trim();
    if (!/^\d{1,3}$/.test(s)) return null;
    const v = parseInt(s, 10);
    if (isNaN(v) || v < 0 || v > 100) return null;
    return v;
  } catch (_) {
    return null;
  }
}

function syncBlinkPctFromConfigFile(): void {
  try {
    const v = readBlinkPctFromConfigFile();
    if (v !== null) {
      if (v !== blinkPctNow || nativeGetProp(PROP_BLINK_PCT, "") !== String(v)) {
        blinkPctNow = v;
        nativeSetPropRaw(PROP_BLINK_PCT, cstr(String(v)));
        fileLog(`blink_pct_updated pct=${v} source=config_file`);
      }
    } else if (nativeGetProp(PROP_BLINK_PCT, "") === "") {
      // 无配置文件时回落到当前内存值（初始默认 100%）并回写确认属性
      nativeSetPropRaw(PROP_BLINK_PCT, cstr(String(blinkPctNow)));
    }
  } catch (_) {}
}

// ---------------- 原生日志与心跳文件 ----------------
let logFd = -1;
const lineBuf = Memory.alloc(1024);
const logPathPtr = cstr(LOG_PATH);
const hbPathPtr = cstr(HB_PATH);

function openLogFile(): void {
  try { logFd = openFn(logPathPtr, O_WRONLY | O_APPEND, 0); } catch (_) { logFd = -1; }
}

function fileLog(msg: string): void {
  if (logFd < 0) return;
  try {
    const line = `t=${Date.now()} ${msg}\n`;
    lineBuf.writeUtf8String(line);
    writeFn(logFd, lineBuf, line.length);
  } catch (_) {}
}

function writeHeartbeatNow(): void {
  try {
    const fd = openFn(hbPathPtr, O_WRONLY | O_TRUNC, 0);
    if (fd >= 0) {
      const s = String(Date.now()) + "\n";
      lineBuf.writeUtf8String(s);
      writeFn(fd, lineBuf, s.length);
      closeFn(fd);
    }
  } catch (_) {}
}

function heartbeatAgeMs(): number {
  try {
    const fd = openFn(hbPathPtr, O_RDONLY, 0);
    if (fd < 0) return 999999;
    const n = readFn(fd, lineBuf, 64);
    closeFn(fd);
    if (n <= 0) return 999999;
    const txt = lineBuf.readUtf8String(n)!;
    const ts = parseInt(txt.trim(), 10);
    if (isNaN(ts)) return 999999;
    return Date.now() - ts;
  } catch (_) {
    return 999999;
  }
}

// ---------------- 状态共享变量（Frida JS 锁保证回调与定时器互斥） ----------------
let leftRawOn = 0;
let rightRawOn = 0;
let leftLastOnAt = 0;
let rightLastOnAt = 0;

let applyEn = 0;
let effDist = 14.0;
let effOx = 0.0, effOy = 0.0, effOz = 0.0;
let writeVec = 0;
let chosenSlot = -1;
let chosenSelf: NativePointer | null = null;
let listeners: any[] = [];
let ctlTimer: any = null;
let slowTimer: any = null;
let stopping = false;
let watchTimer: any = null;
let pctTimer: any = null;
let externalMismatchSince = 0;
let watcherMismatchSince = 0;

// ---------------- Native 挂载 ----------------
function findIl2cppBase(): NativePointer | null {
  try {
    const m = Process.findModuleByName("libil2cpp.so");
    if (m) return m.base;
  } catch (_) {}
  try {
    const mods = Process.enumerateModules();
    for (let i = 0; i < mods.length; i++) {
      if (mods[i].name === "libil2cpp.so") return mods[i].base;
    }
  } catch (_) {}
  return null;
}

function hexAt(addr: NativePointer, n: number): string {
  try {
    const b = new Uint8Array(addr.readByteArray(n)!);
    let s = "";
    for (let i = 0; i < b.length; i++) s += (b[i] < 16 ? "0" : "") + b[i].toString(16);
    return s;
  } catch (_) {
    return "";
  }
}

let adoptOnly = false;

function installHooks(base: NativePointer): boolean {
  const luAddr = base.add(LATEUPDATE_RVA);
  const llAddr = base.add(LEFT_LAMP_RVA);
  const rlAddr = base.add(RIGHT_LAMP_RVA);

  const luHex = hexAt(luAddr, 12);
  if (luHex !== LATEUPDATE_PROLOGUE12) {
    // 仅当本进程 LateUpdate 已被挂钩且旧实例心跳新鲜（<6s）时复用存活实例；
    // 绝不因残留 state=installed 属性就盲目跳过。
    const age = heartbeatAgeMs();
    if (age >= 0 && age < 6000) {
      adoptOnly = true;
      fileLog(`adopt_existing_live_instance hbAge=${age}ms`);
      return true;
    }
    fileLog(`signature_check_failed lateupdate hooked_but_stale prologue=${luHex} hbAge=${age}ms`);
    return false;
  }
  if (hexAt(llAddr, 12) !== LAMP_PROLOGUE12 || hexAt(rlAddr, 12) !== LAMP_PROLOGUE12) {
    fileLog(`signature_check_failed lamp prologue mismatch`);
    return false;
  }

  try {
    const slots: NativePointer[] = [];
    let st = 0;
    let baseDist = 14.0, baseOx = 0, baseOy = 0, baseOz = 0;
    let restoreStartAt = 0;
    let tick = 0;
    let stopStartedAt = 0;

    function curDistOf(self: NativePointer | null): number {
      if (self === null) return -1;
      try { return self.add(0x74).readFloat(); } catch (_) { return -1; }
    }

    function pickSlot(preferSlot: number): void {
      const alive: number[] = [];
      for (let i = 0; i < slots.length && alive.length < 6; i++) {
        try {
          const op = slots[i].add(0x85).readU8();
          if (op === 0 || op === 1) alive.push(i);
        } catch (_) {}
      }
      let pick = -1;
      if (preferSlot >= 0 && alive.indexOf(preferSlot) >= 0) pick = preferSlot;
      if (pick < 0) {
        for (const idx of alive) {
          if (slots[idx].add(0x85).readU8() === 1) { pick = idx; break; }
        }
      }
      if (pick < 0 && alive.length > 0) pick = alive[0];
      if (pick >= 0) {
        chosenSlot = pick;
        chosenSelf = slots[pick];
      }
    }

    // 1. 转向灯左/右原生方法 Hook（只读 x1 布尔参数）
    listeners.push(Interceptor.attach(llAddr, {
      onEnter(this: any) {
        try {
          const on = (this.context.x1.toInt32() & 0xff) !== 0 ? 1 : 0;
          leftRawOn = on;
          if (on === 1) leftLastOnAt = Date.now();
        } catch (_) {}
      },
    }));
    listeners.push(Interceptor.attach(rlAddr, {
      onEnter(this: any) {
        try {
          const on = (this.context.x1.toInt32() & 0xff) !== 0 ? 1 : 0;
          rightRawOn = on;
          if (on === 1) rightLastOnAt = Date.now();
        } catch (_) {}
      },
    }));

    // 2. 主相机每帧主线程 Hook：收集槽位 + 在 applyEn 时写入目标参数
    listeners.push(Interceptor.attach(luAddr, {
      onEnter(this: any) {
        try {
          const self = this.context.x0 as NativePointer;
          if (slots.length < 8) {
            let found = false;
            for (let i = 0; i < slots.length; i++) {
              if (slots[i].equals(self)) { found = true; break; }
            }
            if (!found) slots.push(self);
          }
          if (applyEn !== 0 && chosenSelf !== null && self.equals(chosenSelf)) {
            if (self.add(0x85).readU8() !== 0) {
              self.add(0x88).writeFloat(effDist); // targetDistance
              if (writeVec !== 0) {
                self.add(0xfc).writeFloat(effOx);
                self.add(0x100).writeFloat(effOy);
                self.add(0x104).writeFloat(effOz);
              }
              self.add(0xc0).writeU8(0); // _isInput=0，避免原生触摸自动复位计时干扰
            }
          }
        } catch (_) {}
      },
    }));

    function doCleanup(): void {
      try {
        applyEn = 0;
        if (ctlTimer !== null) { clearInterval(ctlTimer); ctlTimer = null; }
        if (slowTimer !== null) { clearInterval(slowTimer); slowTimer = null; }
        if (watchTimer !== null) { clearInterval(watchTimer); watchTimer = null; }
        if (pctTimer !== null) { clearInterval(pctTimer); pctTimer = null; }
        for (const l of listeners) { try { l.detach(); } catch (_) {} }
        listeners = [];
        // 释放单实例锁，使后续 SLF 重新注入能拿到锁并全新挂钩
        if (srLockFd >= 0) { closeFn(srLockFd); srLockFd = -1; }
        fileLog("hooks_stopped detached all native hooks");
        // 仅当 version 仍属于本实例或已清空时清 state，避免覆盖新版本实例刚写入的状态
        const vAfter = nativeGetProp(PROP_VERSION, "");
        if (vAfter === "" || vAfter === HOOK_VERSION) nativeSetPropRaw(PROP_STATE, valEmpty);
        if (logFd >= 0) { closeFn(logFd); logFd = -1; }
      } catch (_) {}
    }

    // 3. 控制状态机（50ms，纯 C 属性读取 + JS 浮点计算，不走 Java）
    ctlTimer = setInterval(() => {
      try {
        if (tick % 4 === 0) writeHeartbeatNow();
        const now = Date.now();
        tick++;

        if (stopping) {
          applyEn = 1;
          effDist = baseDist;
          writeVec = 1;
          effOx = baseOx; effOy = baseOy; effOz = baseOz;
          const cd = curDistOf(chosenSelf);
          if ((now - stopStartedAt > 3000 && Math.abs(cd - baseDist) < 0.6) || now - stopStartedAt > 6000) {
            doCleanup();
          }
          return;
        }

        const ver = nativeGetProp(PROP_VERSION, "");
        const stProp = nativeGetProp(PROP_STATE, "");
        if (ver !== HOOK_VERSION || stProp !== "installed") {
          // 防抖：只有持续 8s 非本实例状态才视为外部停用；热关闭 enabled=0 不进入这里
          if (externalMismatchSince === 0) externalMismatchSince = now;
          if (now - externalMismatchSince < 8000) return;
          stopping = true;
          stopStartedAt = now;
          fileLog(`external_stop ver=${ver} state=${stProp} -> restore_and_detach`);
          return;
        }
        externalMismatchSince = 0;

        const enStr = nativeGetProp(PROP_ENABLED, "1");
        const masterEn = enStr !== "0";
        const dryRun = nativeGetProp(PROP_DRY_RUN, "0") === "1";
        let targetDist = parseFloat(nativeGetProp(PROP_DIST, "26"));
        if (isNaN(targetDist) || targetDist < 8) targetDist = 8;
        if (targetDist > 60) targetDist = 60;
        let offMag = parseFloat(nativeGetProp(PROP_OFFX, "5"));
        if (isNaN(offMag) || offMag < 0) offMag = 0;
        if (offMag > 20) offMag = 20;
        const offDir = parseFloat(nativeGetProp(PROP_OFFX_DIR, "1")) < 0 ? -1 : 1;
        let axis = parseInt(nativeGetProp(PROP_OFF_AXIS, "2"), 10);
        if (isNaN(axis) || axis < 0 || axis > 2) axis = 2;
        const preferSlot = parseInt(nativeGetProp(PROP_SLOT, "-1"), 10);

        const lHeld = (leftRawOn === 1 || (leftLastOnAt > 0 && now - leftLastOnAt < 1100)) ? 1 : 0;
        const rHeld = (rightRawOn === 1 || (rightLastOnAt > 0 && now - rightLastOnAt < 1100)) ? 1 : 0;
        let lampHold = 0; // 1=左, 2=右, 3=双闪
        if (lHeld === 1 && rHeld === 0) lampHold = 1;
        else if (lHeld === 0 && rHeld === 1) lampHold = 2;
        else if (lHeld === 1 && rHeld === 1) lampHold = 3;
        const lampTriggered = lampHold !== 0;

        if (tick % 10 === 1) pickSlot(isNaN(preferSlot) ? -1 : preferSlot);

        if (masterEn && lampTriggered) {
          if (st !== 1) {
            if (chosenSelf !== null) {
              const bd = chosenSelf.add(0x88).readFloat();
              if (isFinite(bd) && bd >= 5 && bd <= 80) baseDist = bd;
              const nox = chosenSelf.add(0xfc).readFloat();
              const noy = chosenSelf.add(0x100).readFloat();
              const noz = chosenSelf.add(0x104).readFloat();
              if (isFinite(nox)) baseOx = nox;
              if (isFinite(noy)) baseOy = noy;
              if (isFinite(noz)) baseOz = noz;
            }
            fileLog(`HOLD_BEGIN slot=${chosenSlot} baseDist=${baseDist.toFixed(2)} baseOz=${baseOz.toFixed(2)} lamp=${lampHold} blinkPct=${blinkPctNow}`);
            st = 1;
          }
          // 0% = App 原始默认（baseDist + 原机位），100% = 当前打灯完整缩放，中间按 r 线性插值
          const r = blinkPctNow / 100.0;
          const sign = lampHold === 1 ? 1 : lampHold === 2 ? -1 : 0;
          const shift = sign * offMag * offDir * r;
          effDist = baseDist + (targetDist - baseDist) * r;
          effOx = baseOx + (axis === 0 ? shift : 0);
          effOy = baseOy + (axis === 1 ? shift : 0);
          effOz = baseOz + (axis === 2 ? shift : 0);
          writeVec = 1;
          applyEn = dryRun ? 0 : 1;
        } else if (st === 1) {
          st = 2;
          restoreStartAt = now;
          fileLog(`RESTORE_BEGIN cur=${curDistOf(chosenSelf).toFixed(2)} baseDist=${baseDist.toFixed(2)}`);
          effDist = baseDist;
          effOx = baseOx; effOy = baseOy; effOz = baseOz;
          writeVec = 1;
          applyEn = dryRun ? 0 : 1;
        } else if (st === 2) {
          effDist = baseDist;
          effOx = baseOx; effOy = baseOy; effOz = baseOz;
          writeVec = 1;
          applyEn = dryRun ? 0 : 1;
          const curD = curDistOf(chosenSelf);
          if ((now - restoreStartAt >= 3500 && Math.abs(curD - baseDist) < 0.5) || now - restoreStartAt >= 6000) {
            st = 0;
            applyEn = 0;
            fileLog(`RESTORE_DONE_IDLE cur=${curD.toFixed(2)}`);
          }
        } else {
          applyEn = 0;
        }
      } catch (_) {}
    }, 50);

    slowTimer = setInterval(() => {
      try {
        fileLog(`st=${st} en=${applyEn} lamp=[${leftRawOn},${rightRawOn}] slot=${chosenSlot} pct=${blinkPctNow} cur=${curDistOf(chosenSelf).toFixed(2)} effD=${effDist.toFixed(2)} effZ=${effOz.toFixed(2)}`);
      } catch (_) {}
    }, 2000);

    writeHeartbeatNow();
    fileLog(`native_hooks_attached pid=${Process.id} engine=pure_native`);
    return true;
  } catch (e) {
    fileLog(`hook_attach_exception ${e}`);
    try { for (const l of listeners) l.detach(); } catch (_) {}
    listeners = [];
    return false;
  }
}

function writeInstalledProps(): void {
  // 最后一步写 state，确保超级菱粉看到 installed 时其余属性与钩子已全部就绪
  nativeSetPropRaw(PROP_PID, valPid);
  nativeSetPropRaw(PROP_MODE, valMode);
  nativeSetPropRaw(PROP_PROFILE, valProfile);
  nativeSetPropRaw(PROP_VERSION, valVersion);
  nativeSetPropRaw(PROP_STATE, cstr("installed"));
}

function reportInstalled(reasonTag: string): void {
  writeInstalledProps();
  const line = `hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE} engine=pure_native${reasonTag}`;
  // 同时写 stdout（注入窗口内）与 logcat 指定标签（注入器退出后仍能被 logcat 捕获）
  try { console.log(line); } catch (_) {}
  logcatOut(line);
  fileLog(line);
}

// ---------------- 顶层入口（立即返回，确保 lingfans-inject -e 零风险完成 eternalize） ----------------
(function main() {
  // 跨 Frida Agent 的进程级单实例锁（抽象 Unix socket bind，不依赖 /data/local/tmp 目录写权限）：
  // 同一进程重复注入时只刷新契约属性与握手输出，不再叠第二套定时器或原生 Hook。
  let dedupLock = false;
  try {
    const globals = globalThis as Record<string, unknown>;
    if (globals["__lfSrZoomProcessOwner"] === true) {
      dedupLock = true;
    } else {
      const fd = socketFn(1, 1, 0); // AF_UNIX, SOCK_STREAM
      if (fd >= 0) {
        const name = "lf_lck_sr_zoom_" + Process.id;
        const buf = Memory.alloc(110);
        buf.writeU16(1);
        buf.add(2).writeU8(0);
        buf.add(3).writeUtf8String(name);
        if (bindFn(fd, buf, 2 + 1 + name.length) === 0) {
          srLockFd = fd;
          srLockAddrMem = buf;
          globals["__lfSrZoomProcessOwner"] = true;
        } else {
          closeFn(fd);
          dedupLock = true;
        }
      }
    }
  } catch (_) {}
  if (dedupLock) {
    // 仅同版本重复注入时复用现有实例并刷新状态；异版本不覆盖 version，交 SLF 版本不匹配策略处理
    if (nativeGetProp(PROP_VERSION, "") === HOOK_VERSION) {
      writeInstalledProps();
      const line = `hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE} engine=pure_native`;
      try { console.log(line); } catch (_) {}
      logcatOut(line);
    }
    return;
  }

  openLogFile();
  syncBlinkPctFromConfigFile();
  if (pctTimer === null) pctTimer = setInterval(syncBlinkPctFromConfigFile, 500);
  fileLog(`script_boot pid=${Process.id} ver=${HOOK_VERSION} engine=pure_native_no_java blinkPct=${blinkPctNow}`);

  // 即使启动时 enabled=0（热关闭）也保持 watcher/挂钩常驻（缩放逻辑内已检查 masterEn），
  // 这样后续 enabled=1 热开启立即生效，无需重新注入。
  const baseNow = findIl2cppBase();
  if (baseNow !== null && installHooks(baseNow)) {
    reportInstalled("");
    return;
  }

  // libil2cpp.so 尚未加载或晚到：保留纯原生 500ms 监听器，一旦加载立即挂钩并自行上报 installed 属性。
  let lastFailLog = 0;
  let watcherPropRefreshCount = 0;
  watchTimer = setInterval(() => {
    try {
      if (stopping) { if (watchTimer !== null) { clearInterval(watchTimer); watchTimer = null; } return; }
      // 外部停用判定加 8s 防抖；确认停用后完整释放定时器、锁 fd 并清空 state（消除僵尸 installed 状态）
      if (nativeGetProp(PROP_VERSION, HOOK_VERSION) !== HOOK_VERSION || nativeGetProp(PROP_STATE, "installed") !== "installed") {
        const nowMs = Date.now();
        if (watcherMismatchSince === 0) watcherMismatchSince = nowMs;
        if (nowMs - watcherMismatchSince >= 8000) {
          stopping = true;
          if (watchTimer !== null) { clearInterval(watchTimer); watchTimer = null; }
          if (pctTimer !== null) { clearInterval(pctTimer); pctTimer = null; }
          if (srLockFd >= 0) { closeFn(srLockFd); srLockFd = -1; }
          const vNow = nativeGetProp(PROP_VERSION, "");
          if (vNow === "" || vNow === HOOK_VERSION) nativeSetPropRaw(PROP_STATE, valEmpty);
          fileLog("watcher_stopped_external_confirmed");
          return;
        }
        return;
      }
      watcherMismatchSince = 0;
      // watcher 阶段每 3s 刷新一次契约属性，防巡检快照期间属性缺失被判 abnormal 触发冗余重注
      if (++watcherPropRefreshCount >= 6) {
        watcherPropRefreshCount = 0;
        writeInstalledProps();
      }
      // 保持预热监听器存活：enabled=0 热关闭时 hooks 即使挂上也不写相机（masterEn=false），
      // 以便热重开 enabled=1 无需重新注入即可恢复。
      const b = findIl2cppBase();
      if (b === null) return;
      if (installHooks(b)) {
        if (watchTimer !== null) { clearInterval(watchTimer); watchTimer = null; }
        reportInstalled(adoptOnly ? "_adopt" : "_late");
      } else {
        const now = Date.now();
        if (now - lastFailLog > 15000) { lastFailLog = now; fileLog("watcher_attach_not_ready"); }
      }
    } catch (_) {}
  }, 500);

  // 脚本自身在后台 500ms 纯原生监听等待 libil2cpp 加载；对 SLF 立即上报契约属性与 hooks_installed，
  // 避免 SLF 因 watcher 阶段缺 requiredOutput 而进入每 60 秒重复注入 Frida Agent 的失败重试风暴。
  reportInstalled("_watcher_ready");
  fileLog(`watcher_started pid=${Process.id} (waiting il2cpp)`);
})();

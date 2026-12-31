import Java from "frida-java-bridge";

/*
 * SGMW F410S 行车记录仪 U 盘空间配额修复（com.dji.autoivi / SGMWAuto 10332）
 *
 * 原厂 Bug（静态反编译 + 实机运行时数值逐字节验证）：
 *   UsbUtil.b(String, boolean)（getUsbDriveInfo）每次执行都会用「当前剩余可用空间 usableSpace」
 *   按比例加上「各目录当前已有大小」重算三项配额，再经 UsbUtil.a(boolean)（checkCurSize）写入生效配额：
 *     USB_NORMAL_SIZE   (DVRConfig 字段 j) = (long)(0.70 * usableSpace) + 当前循环目录大小
 *     USB_EMERGENT_SIZE (DVRConfig 字段 i) = (long)(0.27 * usableSpace) + 当前紧急目录大小
 *     USB_ALBUM_SIZE    (DVRConfig 字段 k) = (long)(0.03 * usableSpace) + 当前图片目录大小
 *   随后 a() 把 i/j/k 写入 AtomicLong 生效配额 l/m/n（分别对应紧急/循环/相册）。
 *   getUsbDriveInfo 在每次开机/进程启动、每次导出视频/相册到 U 盘、格式化完成时都会重跑：
 *     - 循环配额变成「已有循环大小 + 剩余空间 70%」，随每次重算棘轮式膨胀，直至逼近整块 U 盘容量；
 *     - 紧急配额变成「已有紧急大小 + 剩余空间 27%」，剩余空间被循环吃满后从初始约 33.64GB(27%)
 *       一路萎缩（实测已萎缩到 80.28MB，相册 8.5MB），并触发紧急空间不足异常状态；
 *     - 原厂循环清理 DvrMemoryUtil.c() 仅在「循环目录 > CUR_NORMAL_SIZE - 180MB」时删最旧循环文件，
 *       配额被抬高后清理阈值形同虚设，循环视频最终吃满物理空间；紧急侧只告警不覆盖清理，
 *       导致紧急录像与手动锁存因空间不足失败。
 *
 * 修复方式（只修配额数学，不改系统分区、不删紧急视频、不改数据库写入逻辑）：
 *   1. Hook UsbUtil.a(boolean) 与 UsbUtil.b(String, boolean) 两个低频入口（无常驻 Java 轮询）；
 *   2. 当处于 U 盘存储模式（DVRConfig 字段 b = isSaveToUsb == true）且本插件启用时：
 *      以 U 盘固定物理总容量 totalSpace 为基数，按可配置比例固定 i/j/k（默认 88/10/2，即 88% 循环、10% 紧急、2% 相册）：
 *        j = floor(totalSpace * normalPct / 100)
 *        i = floor(totalSpace * emergentPct / 100)
 *        k = totalSpace - j - i   (相册取余量，保证三项之和精确等于总容量)
 *      比例通过超级菱粉「配置」弹窗（topbar 同款 runtimeConfig 机制）下发：
 *        - 注入前写入 /data/local/tmp/lf_superlingfans_dvr_usb_quota_config（单行 JSON 或 "off"）；
 *        - 已注入时 SLF 原子更新配置文件并发送广播 DVR_USB_QUOTA_CONFIG_CHANGED（附 config_hash）；
 *        - 脚本收到广播后立即重读比例、回写 CONFIG_HASH_PROP 哈希属性，再异步 applyFix 热生效（不重启进程）；
 *        - 另有每 3 秒一次的文件签名兜底检查，广播不可达时也能自动热更新。
 *      再调用原厂 UsbUtil.a(false)：原厂代码自己写入 l/m/n、执行 checkEmergentSize，并在后台协程
 *      触发原厂 DvrMemoryUtil.c() 仅清理超配额的旧循环文件并同步删数据库记录（不触碰紧急视频）；
 *   3. 注入后立即应用一次（带延迟重试以兼容开机早期注入 / 尚未进入 U 盘模式）；
 *   4. 超级菱粉热开关（debug.lf.dvr_usb_quota_enabled "1"/"0"）：
 *      - 1 -> 0：立即让原厂 getUsbDriveInfo 按原厂公式重算一次，瞬时恢复原厂配额行为；
 *      - 0 -> 1：超级菱粉热重开只写属性不会重新注入，由纯原生属性监听器检测并重新固定配额。
 *
 * 字段说明（jadx 中的 f6782b / f6790j 等为反编译别名，运行时真实字段名为单字母）：
 *   com.dji.is_media.dvr.manager.a（DVRConfig）：
 *     b:boolean isSaveToUsb, c:String usbRoot, d/e/f:String 循环/紧急/图片目录,
 *     i/j/k:long USB_EMERGENT/NORMAL/ALBUM_SIZE,
 *     l/m/n:AtomicLong CUR_EMERGENT/NORMAL/ALBUM_SIZE
 */

const TAG = "[LINGFANS_DVR_USB_QUOTA_HOOK]";
const LOGCAT_TAG = "LINGFANS_DVR_QUOTA";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f410s";
const HOOK_PROFILE = "F410S";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_DVR_USB_QUOTA_HOOK_INSTALLED_VERSION__";

const PROP_STATE = "debug.lf.dvr_usb_quota_state";
const PROP_PID = "debug.lf.dvr_usb_quota_pid";
const PROP_VERSION = "debug.lf.dvr_usb_quota_version";
const PROP_MODE = "debug.lf.dvr_usb_quota_mode";
const PROP_PROFILE = "debug.lf.dvr_usb_quota_profile";
const PROP_ENABLED = "debug.lf.dvr_usb_quota_enabled";
const PROP_STATE_INSTALLED = "installed";

const CFG_CLASS = "com.dji.is_media.dvr.manager.a";
const USB_UTIL_CLASS = "com.dji.is_media.dvr.usb.UsbUtil";
const DVR_MEMORY_UTIL_CLASS = "com.dji.is_media.dvr.manager.DvrMemoryUtil";
const DVR_MANAGER_CLASS = "com.dji.is_media.dvr.manager.DvrManager";

// 默认比例（百分比整数）：普通 88% / 紧急 10% / 相册 2%（128G U 盘约为 110G / 12.5G / 2.5G）
const DEFAULT_NORMAL_PCT = 88;
const DEFAULT_EMERGENT_PCT = 10;
const DEFAULT_ALBUM_PCT = 2;
const MIN_NORMAL_PCT = 30, MAX_NORMAL_PCT = 97;
const MIN_EMERGENT_PCT = 2, MAX_EMERGENT_PCT = 50;
const MIN_ALBUM_PCT = 1, MAX_ALBUM_PCT = 20;

// 超级菱粉 runtimeConfig 协议（与改造原车顶栏一致）
const CONFIG_PATH = "/data/local/tmp/lf_superlingfans_dvr_usb_quota_config";
const CONFIG_HASH_PROP = "debug.lf.dvr_usb_quota_config_hash";
const CONFIG_CHANGED_ACTION = "com.zzh.superlingfans.action.DVR_USB_QUOTA_CONFIG_CHANGED";
// 小于 4GB 视为无效路径/未挂载，fail-closed 交回原厂逻辑
const MIN_VALID_USB_TOTAL = 4 * 1024 * 1024 * 1024;
const INITIAL_RETRY_DELAYS_MS = [0, 3000, 8000, 15000, 30000];
const TOGGLE_WATCH_INTERVAL_MS = 1000;

interface CfgHandles {
  isSaveToUsb: any; // boolean field b
  usbRoot: any;     // String field c
  saveNormal: any;  // String field d
  saveEmerg: any;   // String field e
  saveAlbum: any;   // String field f
  sizeEmerg: any;   // long field i
  sizeNormal: any;  // long field j
  sizeAlbum: any;   // long field k
  curEmerg: any;    // AtomicLong field l
  curNormal: any;   // AtomicLong field m
  curAlbum: any;    // AtomicLong field n
}

let cfgHandles: CfgHandles | null = null;
let usbUtilClass: any = null;
let systemProperties: any = null;
let hooksReady = false;
let alreadyInstalled = false;
let initialApplied = false;
let fixedApplied = false;
let lastQuotaLogKey = "";
let lastEnabledState: boolean | null = null;
let ratioNormalPct = DEFAULT_NORMAL_PCT;
let ratioEmergentPct = DEFAULT_EMERGENT_PCT;
let ratioAlbumPct = DEFAULT_ALBUM_PCT;
let configSignatureCache = "";
let lastAppliedConfigKey = "";
let configReceiverInstance: any = null;

function fnvHash(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function canonicalRatioJson(n: number, e: number, a: number): string {
  return '{"normal":' + n + ',"emergent":' + e + ',"album":' + a + '}';
}

function isIntInRange(v: unknown, lo: number, hi: number): boolean {
  return typeof v === "number" && isFinite(v) && Math.floor(v) === v && v >= lo && v <= hi;
}

function parseRatioConfig(text: string): { n: number; e: number; a: number; json: string } | null {
  try {
    const obj = JSON.parse(text);
    if (obj === null || typeof obj !== "object" || Array.isArray(obj)) return null;
    const keys = Object.keys(obj).sort();
    if (keys.length !== 3 || keys[0] !== "album" || keys[1] !== "emergent" || keys[2] !== "normal") return null;
    const n = obj.normal, e = obj.emergent, a = obj.album;
    if (!isIntInRange(n, MIN_NORMAL_PCT, MAX_NORMAL_PCT)) return null;
    if (!isIntInRange(e, MIN_EMERGENT_PCT, MAX_EMERGENT_PCT)) return null;
    if (!isIntInRange(a, MIN_ALBUM_PCT, MAX_ALBUM_PCT)) return null;
    if ((n as number) + (e as number) + (a as number) !== 100) return null;
    return { n: n as number, e: e as number, a: a as number, json: canonicalRatioJson(n as number, e as number, a as number) };
  } catch (_) {
    return null;
  }
}

function readConfigFirstLine(): string {
  return safe(() => {
    const f = Java.use("java.io.File").$new(CONFIG_PATH);
    if (!f.exists()) return "";
    const reader = Java.use("java.io.BufferedReader").$new(
      Java.use("java.io.FileReader").$new(f));
    try {
      const line = reader.readLine();
      return line === null ? "" : String(line);
    } finally {
      try { reader.close(); } catch (_) {}
    }
  }, "");
}

function configFileSignature(): string {
  return safe(() => {
    const f = Java.use("java.io.File").$new(CONFIG_PATH);
    if (!f.exists()) return "missing";
    return `${f.lastModified()}:${f.length()}`;
  }, "error");
}

/** 读取配置文件并更新内存比例与 CONFIG_HASH_PROP（成功确认哈希）；非法配置保留上次有效比例且不改哈希 */
function reloadRatiosFromFile(source: string, expectedHash?: string): void {
  configSignatureCache = configFileSignature();
  const raw = readConfigFirstLine().trim();
  if (raw === "off") {
    const offHash = fnvHash("off");
    nativeWriteProp(CONFIG_HASH_PROP, offHash);
    log(`config_off source=${source} hash=${offHash}`);
    return;
  }
  const parsed = raw.length > 0 ? parseRatioConfig(raw) : null;
  if (raw.length === 0) {
    // 配置文件尚未写入（如未开过配置弹窗直接启用）：回落到新版合理默认 88/10/2
    ratioNormalPct = DEFAULT_NORMAL_PCT;
    ratioEmergentPct = DEFAULT_EMERGENT_PCT;
    ratioAlbumPct = DEFAULT_ALBUM_PCT;
  } else if (parsed === null) {
    log(`config_invalid_kept_previous source=${source} raw=${raw.slice(0, 80)} ratios=${ratioNormalPct}/${ratioEmergentPct}/${ratioAlbumPct}`);
    return;
  } else {
    ratioNormalPct = parsed.n;
    ratioEmergentPct = parsed.e;
    ratioAlbumPct = parsed.a;
  }
  const json = canonicalRatioJson(ratioNormalPct, ratioEmergentPct, ratioAlbumPct);
  const hash = fnvHash(json);
  nativeWriteProp(CONFIG_HASH_PROP, hash);
  const logKey = `${json}:${source}`;
  if (logKey !== lastAppliedConfigKey) {
    lastAppliedConfigKey = logKey;
    log(`ratios_loaded source=${source} ratios=${ratioNormalPct}/${ratioEmergentPct}/${ratioAlbumPct} hash=${hash}`);
  }
  if (expectedHash !== undefined && expectedHash.length > 0 && hash !== expectedHash) {
    log(`config_hash_mismatch expected=${expectedHash} actual=${hash}（保留文件内比例，等待 SLF 重试）`);
  }
}

function registerConfigReceiver(): void {
  if (configReceiverInstance !== null) return;
  try {
    const ActivityThread = Java.use("android.app.ActivityThread");
    const app = ActivityThread.currentApplication();
    const ctx = app !== null ? app.getApplicationContext() : ActivityThread.currentActivityThread().getSystemContext();
    if (ctx === null) { log("config_receiver_skipped no_context"); return; }
    const ReceiverClass = Java.registerClass({
      name: `com.lingfans.dvrusbquota.ConfigReceiver${Process.id}`,
      superClass: Java.use("android.content.BroadcastReceiver"),
      methods: {
        onReceive: {
          returnType: "void",
          argumentTypes: ["android.content.Context", "android.content.Intent"],
          implementation(_c: any, intent: any): void {
            try {
              let expectedHash = "";
              try {
                const es = intent.getStringExtra("config_hash");
                if (es !== null) expectedHash = String(es).trim();
              } catch (_) {}
              // 先做轻量文件读取+属性回写让 SLF notifyRuntimeConfig 立即确认，再异步执行配额写入（不阻塞主线程）
              Java.perform(() => {
                reloadRatiosFromFile("broadcast", expectedHash);
              });
              setTimeout(() => {
                try {
                  Java.perform(() => {
                    try { if (isHookEnabled()) applyFix("broadcast_config"); } catch (_) {}
                  });
                } catch (_) {}
              }, 0);
            } catch (e) {
              try { log(`config_receiver_error error=${e}`); } catch (_) {}
            }
          },
        },
      },
    });
    const inst = ReceiverClass.$new();
    Java.retain(inst);
    configReceiverInstance = inst;
    ctx.registerReceiver(inst, Java.use("android.content.IntentFilter").$new(CONFIG_CHANGED_ACTION));
    log(`config_receiver_registered action=${CONFIG_CHANGED_ACTION}`);
  } catch (e) {
    log(`config_receiver_register_failed error=${e}（将依赖文件监听兜底）`);
  }
}

// ---------------- 纯原生属性读取（热开关监听每秒仅一次 __system_property_get，不进 Java） ----------------
const libc = Process.getModuleByName("libc.so");
const propGetFn = new NativeFunction(
  libc.getExportByName("__system_property_get")!, "int", ["pointer", "pointer"]);
const enabledPropNamePtr = Memory.allocUtf8String(PROP_ENABLED);
const propValueBuf = Memory.alloc(128);

// 纯原生 __system_property_set，跨线程（广播 onReceive / Frida 定时器）均可直接写属性，不依赖 JNIEnv
const propSetFn = new NativeFunction(
  libc.getExportByName("__system_property_set")!, "int", ["pointer", "pointer"]);

function nativeWriteProp(name: string, value: string): void {
  try {
    const ok = propSetFn(Memory.allocUtf8String(name), Memory.allocUtf8String(value));
    if (ok === 0) return;
  } catch (_) {}
  safe(() => { if (systemProperties !== null) systemProperties.set(name, value); }, undefined);
}

function nativeReadEnabledProp(): string {
  try {
    const n = propGetFn(enabledPropNamePtr, propValueBuf);
    if (n <= 0) return "";
    return propValueBuf.readUtf8String(n)!;
  } catch (_) {
    return "";
  }
}

function isHookEnabled(): boolean {
  // 未显式写入时默认启用；超级菱粉关闭时写入 "0"
  return nativeReadEnabledProp() !== "0";
}

// ---------------- 日志 ----------------
function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    if (Java.available) {
      Java.use("android.util.Log").i(LOGCAT_TAG, message);
    }
  } catch (_) {
    // 日志失败不影响主逻辑
  }
}

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch (_) {
    return fallback;
  }
}

// ---------------- 运行时字段解析与配额计算 ----------------
function fieldOf(name: string, expectedType: string): any {
  const Cfg = Java.use(CFG_CLASS);
  const f = Cfg.class.getDeclaredField(name);
  f.setAccessible(true);
  const actualType = String(f.getType().getName());
  if (actualType !== expectedType) {
    throw new Error(`field_type_mismatch ${name} expected=${expectedType} actual=${actualType}`);
  }
  return f;
}

function resolveCfgHandles(): CfgHandles {
  if (cfgHandles !== null) return cfgHandles;
  const h: CfgHandles = {
    isSaveToUsb: fieldOf("b", "boolean"),
    usbRoot: fieldOf("c", "java.lang.String"),
    saveNormal: fieldOf("d", "java.lang.String"),
    saveEmerg: fieldOf("e", "java.lang.String"),
    saveAlbum: fieldOf("f", "java.lang.String"),
    sizeEmerg: fieldOf("i", "long"),
    sizeNormal: fieldOf("j", "long"),
    sizeAlbum: fieldOf("k", "long"),
    curEmerg: fieldOf("l", "java.util.concurrent.atomic.AtomicLong"),
    curNormal: fieldOf("m", "java.util.concurrent.atomic.AtomicLong"),
    curAlbum: fieldOf("n", "java.util.concurrent.atomic.AtomicLong"),
  };
  // 交叉验证三个路径字段，防止版本差异导致字段偏移误写
  const dPath = String(h.saveNormal.get(null));
  const ePath = String(h.saveEmerg.get(null));
  const fPath = String(h.saveAlbum.get(null));
  if (dPath.indexOf("DVR_VIDEO_NORMAL") < 0
      || ePath.indexOf("DVR_VIDEO_EMERGENT") < 0
      || fPath.indexOf("DVR_PICTURE") < 0) {
    throw new Error(`cfg_path_check_failed d=${dPath} e=${ePath} f=${fPath}`);
  }
  cfgHandles = h;
  return h;
}

function readLong(field: any): number {
  return Number(String(field.get(null).toString()));
}

function readAtomicLong(field: any): number {
  // Field.get 返回 java.lang.Object 包装器，AtomicLong.toString() 即十进制数值
  return Number(String(field.get(null).toString()));
}

function isSaveToUsbNow(h: CfgHandles): boolean {
  return Boolean(h.isSaveToUsb.getBoolean(null));
}

function usableBytes(rootPath: string): number {
  return safe(() => Number(String(Java.use("java.io.File").$new(rootPath).getUsableSpace())), -1);
}

function countEntries(dirPath: string): number {
  return safe(() => {
    const arr = Java.use("java.io.File").$new(dirPath).listFiles();
    return arr === null ? -1 : arr.length;
  }, -1);
}

function quotaStateText(label: string): string {
  const h = cfgHandles;
  if (h === null) return `state[${label}] cfg=null`;
  return safe(() => {
    const root = String(h.usbRoot.get(null));
    return `state[${label}] saveUsb=${isSaveToUsbNow(h)} usbUsable=${usableBytes(root)} ` +
      `USB_N=${readLong(h.sizeNormal)} USB_E=${readLong(h.sizeEmerg)} USB_A=${readLong(h.sizeAlbum)} ` +
      `CUR_N=${readAtomicLong(h.curNormal)} CUR_E=${readAtomicLong(h.curEmerg)} CUR_A=${readAtomicLong(h.curAlbum)} ` +
      `normEntries=${countEntries(String(h.saveNormal.get(null)))} ` +
      `emergEntries=${countEntries(String(h.saveEmerg.get(null)))}`;
  }, `state[${label}] read_failed`);
}

/** 写入固定配额 i/j/k；返回 true 表示处于 U 盘模式且有效写入，false 表示不适用（交回原厂） */
function applyFixedQuotas(h: CfgHandles, source: string): boolean {
  if (!isSaveToUsbNow(h)) return false;
  const rootPath = String(h.usbRoot.get(null));
  if (rootPath.length === 0) return false;
  const rootDir = Java.use("java.io.File").$new(rootPath);
  if (!rootDir.exists() || !rootDir.isDirectory()) return false;
  const totalSpace = Number(String(rootDir.getTotalSpace()));
  if (!(totalSpace >= MIN_VALID_USB_TOTAL)) return false;

  // 全程整数运算避免浮点精度问题；相册取余量使三区配额之和严格等于总容量
  const qNormal = Math.floor((totalSpace * ratioNormalPct) / 100);
  const qEmergent = Math.floor((totalSpace * ratioEmergentPct) / 100);
  const qAlbum = totalSpace - qNormal - qEmergent;
  h.sizeNormal.setLong(null, qNormal);
  h.sizeEmerg.setLong(null, qEmergent);
  h.sizeAlbum.setLong(null, qAlbum);
  fixedApplied = true;

  const key = `${totalSpace}:${qNormal}:${qEmergent}:${qAlbum}`;
  if (key !== lastQuotaLogKey) {
    lastQuotaLogKey = key;
    log(`quota_fixed source=${source} ratios=${ratioNormalPct}/${ratioEmergentPct}/${ratioAlbumPct} total=${totalSpace} ` +
      `qNormal=${qNormal} qEmergent=${qEmergent} qAlbum=${qAlbum}`);
  }
  return true;
}

function refreshDvrStateWithoutToast(): void {
  safe(() => {
    const DM = Java.use(DVR_MANAGER_CLASS);
    const instField = DM.class.getDeclaredField("a");
    instField.setAccessible(true);
    const inst = instField.get(null);
    if (inst !== null) {
      const dm: any = Java.cast(inst, DM);
      dm.e.overload("boolean").call(dm, false);
      log("dvr_checkEmergentSize(false) invoked");
    }
  }, undefined);
}

/** 应用固定配额并交给原厂 a(false) 写入 CUR_* / 触发原厂 DvrMemoryUtil.c() 循环清理 */
function applyFix(reason: string): boolean {
  if (!isHookEnabled() || cfgHandles === null || usbUtilClass === null) return false;
  let fixed = false;
  try {
    fixed = applyFixedQuotas(cfgHandles, reason);
  } catch (error) {
    log(`apply_fix_quota_error reason=${reason} error=${error}`);
    return false;
  }
  if (!fixed) return false;
  try {
    // 此时处于启用状态：UsbUtil.a 钩子先写固定 i/j/k，原厂 a 再写 l/m/n 并启动原厂循环清理；z=false 不弹提示
    usbUtilClass.a.overload("boolean").call(usbUtilClass, false);
    refreshDvrStateWithoutToast();
    initialApplied = true;
    log(quotaStateText(`applied(${reason})`));
    return true;
  } catch (error) {
    log(`apply_fix_trigger_error reason=${reason} error=${error}`);
    return false;
  }
}

function scheduleInitialApply(): void {
  for (let i = 0; i < INITIAL_RETRY_DELAYS_MS.length; i++) {
    const attempt = i + 1;
    setTimeout(() => {
      try {
        if (initialApplied || !hooksReady || !isHookEnabled()) return;
        Java.perform(() => {
          try {
            applyFix(`initial_${attempt}`);
          } catch (error) {
            log(`initial_apply_error attempt=${attempt} error=${error}`);
          }
        });
      } catch (_) {}
    }, INITIAL_RETRY_DELAYS_MS[i]);
  }
}

/** 关闭插件瞬间：让原厂 getUsbDriveInfo 按原厂公式重算一次，立即恢复原厂配额行为 */
function restoreStockOnDisable(): void {
  const h = cfgHandles;
  if (h === null || usbUtilClass === null || !hooksReady) return;
  if (!fixedApplied) {
    initialApplied = false;
    log("restore_stock_skipped reason=fix_not_applied");
    return;
  }
  try {
    if (!isSaveToUsbNow(h)) {
      initialApplied = false;
      fixedApplied = false;
      log("restore_stock_skipped reason=not_usb_mode");
      return;
    }
    const rootPath = String(h.usbRoot.get(null));
    const rootDir = Java.use("java.io.File").$new(rootPath);
    if (!rootDir.exists() || !rootDir.isDirectory()) {
      initialApplied = false;
      fixedApplied = false;
      log(`restore_stock_skipped reason=usb_absent path=${rootPath}`);
      return;
    }
    // 当前 enabled=0，两个钩子均透传原厂：b() 会按原厂公式重写 i/j/k，a() 会重写 l/m/n 并刷新紧急空间状态
    usbUtilClass.b.overload("java.lang.String", "boolean").call(usbUtilClass, rootPath, false);
    initialApplied = false;
    fixedApplied = false;
    log(quotaStateText("restored_stock_on_disable"));
  } catch (error) {
    log(`restore_stock_error error=${error}`);
  }
}

/** 超级菱粉热重开只写 enabled=1 不重新注入脚本：由纯原生属性监听器检测 0->1 / 1->0 */
function startToggleWatcher(): void {
  lastEnabledState = isHookEnabled();
  configSignatureCache = configFileSignature();
  let ticks = 0;
  setInterval(() => {
    try {
      // 每 3 秒兜底检查一次配置文件签名变化（广播监听若被系统拦截也能保证热生效）
      ticks++;
      if (ticks % 3 === 0) {
        Java.perform(() => {
          try {
            const sig = configFileSignature();
            if (sig !== configSignatureCache) {
              reloadRatiosFromFile("file_watch");
              if (isHookEnabled()) applyFix("config_file_watch");
            }
          } catch (e) { safe(() => log(`config_watch_error error=${e}`), undefined); }
        });
      }
      const current = isHookEnabled();
      if (lastEnabledState === null) {
        lastEnabledState = current;
        return;
      }
      if (current === lastEnabledState) return;
      const previous = lastEnabledState;
      lastEnabledState = current;
      log(`enabled_changed ${previous ? "1" : "0"}->${current ? "1" : "0"}`);
      Java.perform(() => {
        try {
          if (current) {
            if (!applyFix("hot_enable")) {
              initialApplied = false;
              scheduleInitialApply();
            }
          } else {
            restoreStockOnDisable();
          }
        } catch (error) {
          log(`enabled_change_apply_error enabled=${current} error=${error}`);
        }
      });
    } catch (_) {
      // 单轮异常忽略，下一次继续
    }
  }, TOGGLE_WATCH_INTERVAL_MS);
}

// ---------------- 超级菱粉契约属性 ----------------
function isHookMarkedInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) return true;
  try {
    return String(systemProperties.get(PROP_STATE, "")) === PROP_STATE_INSTALLED
      && String(systemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(systemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(systemProperties.get(PROP_MODE, "")) === HOOK_MODE
      && String(systemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
  } catch (_) {
    return false;
  }
}

function markHookInstalled(): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    if (String(systemProperties.get(PROP_ENABLED, "")) === "") {
      systemProperties.set(PROP_ENABLED, "1");
    }
    systemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    systemProperties.set(PROP_PID, String(Process.id));
    systemProperties.set(PROP_VERSION, HOOK_VERSION);
    systemProperties.set(PROP_MODE, HOOK_MODE);
    systemProperties.set(PROP_PROFILE, HOOK_PROFILE);
  } catch (error) {
    log(`mark_installed_failed error=${error}`);
  }
}

// 跨 Frida Agent 单实例锁（抽象 Unix socket bind）：/data/local/tmp 为 0771 shell:shell，autoivi(system) 无写权限，
// 旧版 flock 文件 O_CREAT 返回 EACCES 导致锁从未生效。抽象 socket bind 由内核保证同进程同名互斥，进程退出自动释放。
let usbQuotaLockFd = -1;
let usbQuotaLockAddrMem: NativePointer | null = null;
let isDuplicateUsbQuotaInstance = false;
try {
  const globalsQ = globalThis as Record<string, unknown>;
  if (globalsQ["__lfDvrQuotaProcessOwner"] === true) {
    isDuplicateUsbQuotaInstance = true;
  } else {
    const libcModQ = Process.getModuleByName("libc.so");
    const sockQF = new NativeFunction(libcModQ.getExportByName("socket")!, "int", ["int", "int", "int"]);
    const bindQF = new NativeFunction(libcModQ.getExportByName("bind")!, "int", ["int", "pointer", "uint"]);
    const closeQF = new NativeFunction(libcModQ.getExportByName("close")!, "int", ["int"]);
    const fdQ = sockQF(1, 1, 0);
    if (fdQ >= 0) {
      const nameQ = "lf_lck_dvr_quota_" + Process.id;
      const bufQ = Memory.alloc(110);
      bufQ.writeU16(1);
      bufQ.add(2).writeU8(0);
      bufQ.add(3).writeUtf8String(nameQ);
      if (bindQF(fdQ, bufQ, 2 + 1 + nameQ.length) === 0) {
        usbQuotaLockFd = fdQ;
        usbQuotaLockAddrMem = bufQ;
        globalsQ["__lfDvrQuotaProcessOwner"] = true;
      } else {
        closeQF(fdQ);
        isDuplicateUsbQuotaInstance = true;
      }
    }
  }
} catch (_) {}

// ---------------- 安装 Hook ----------------
function installHooks(): void {
  systemProperties = Java.use("android.os.SystemProperties");
  if (isDuplicateUsbQuotaInstance) {
    hooksReady = true;
    alreadyInstalled = true; // 阻止底部启动重复 apply/监听器
    const curVer = String(systemProperties.get(PROP_VERSION, ""));
    if (curVer === HOOK_VERSION || curVer === "") {
      markHookInstalled();
      try { console.log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`); } catch (_) {}
      log(`hooks_dedup_existing_instance pid=${Process.id}`);
    }
    return;
  }
  reloadRatiosFromFile("startup");
  log(`java_available android=${Java.androidVersion} pid=${Process.id}`);

  if (isHookMarkedInstalled()) {
    markHookInstalled();
    hooksReady = true;
    alreadyInstalled = true;
    log("hooks_already_installed");
    return;
  }

  const h = resolveCfgHandles();
  const UsbUtil = Java.use(USB_UTIL_CLASS);
  usbUtilClass = UsbUtil;

  // 1) UsbUtil.a(boolean)（checkCurSize）：先固定 i/j/k，再交回原厂 a 写 l/m/n 并刷新状态
  const checkCurSize = UsbUtil.a.overload("boolean");
  checkCurSize.implementation = function (z10: boolean) {
    if (isHookEnabled()) {
      try {
        applyFixedQuotas(h, `hook_a(z=${z10})`);
      } catch (error) {
        safe(() => log(`hook_a_fix_error error=${error}`), undefined);
      }
    }
    const ret = checkCurSize.call(this, z10);
    if (isHookEnabled()) {
      safe(() => log(`UsbUtil.a(${z10}) done ` + quotaStateText("hook_a_exit")), undefined);
    }
    return ret;
  };

  // 2) UsbUtil.b(String, boolean)（getUsbDriveInfo）：原厂 b 内部控制 a 的调用已由上面钩子修正；
  //    返回后再兜底固定一次 i/j/k，确保 UI 进度条分母与后续读取一致
  const getUsbDriveInfo = UsbUtil.b.overload("java.lang.String", "boolean");
  getUsbDriveInfo.implementation = function (str: any, z10: boolean) {
    const pathText = safe(() => String(str), "?");
    log(`UsbUtil.b(${pathText}, ${z10}) enter`);
    const ret = getUsbDriveInfo.call(this, str, z10);
    if (isHookEnabled()) {
      try {
        applyFixedQuotas(h, `hook_b_post(${pathText})`);
      } catch (error) {
        safe(() => log(`hook_b_fix_error error=${error}`), undefined);
      }
    }
    safe(() => log(`UsbUtil.b(${pathText}, ${z10}) exit ` + quotaStateText("hook_b_exit")), undefined);
    return ret;
  };

  // 3) DvrMemoryUtil.c()：只读观察原厂循环清理的进入/退出与释放量（不改变任何逻辑，便于诊断）
  const DvrMemoryUtil = Java.use(DVR_MEMORY_UTIL_CLASS);
  const cleanup = DvrMemoryUtil.c.overload();
  cleanup.implementation = function () {
    const startAt = Date.now();
    const normDir = String(h.saveNormal.get(null));
    const rootPath = String(h.usbRoot.get(null));
    const usableBefore = usableBytes(rootPath);
    const entriesBefore = countEntries(normDir);
    let errText = "";
    try {
      return cleanup.call(this);
    } catch (error) {
      errText = String(error);
      throw error;
    } finally {
      const cost = Date.now() - startAt;
      safe(() => log(
        `native_cleanup_c_done quotaCUR_N=${readAtomicLong(h.curNormal)} ` +
        `entries=${entriesBefore}->${countEntries(normDir)} ` +
        `usbUsable=${usableBefore}->${usableBytes(rootPath)} ` +
        `freedBytes=${usableBytes(rootPath) - usableBefore} costMs=${cost} err=${errText}`
      ), undefined);
    }
  };

  hooksReady = true;
  markHookInstalled();
  registerConfigReceiver();
  log(`hook_installed method=UsbUtil.a(boolean) target=${USB_UTIL_CLASS}`);
  log(`hook_installed method=UsbUtil.b(String,boolean) target=${USB_UTIL_CLASS}`);
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`);
  log(quotaStateText("installed"));
}

if (!Java.available) {
  console.log(`${TAG} java_unavailable`);
} else {
  Java.perform(() => {
    try {
      installHooks();
      if (!alreadyInstalled) {
        scheduleInitialApply();
        startToggleWatcher();
        // 唯一持锁实例每 3s 刷新契约属性，防巡检并发快照偶发误判 abnormal；不覆盖 enabled=0 热关闭值
        setInterval(() => {
          try { if (hooksReady) markHookInstalled(); } catch (_) {}
        }, 3000);
      }
    } catch (error) {
      let detail = String(error);
      try { detail = String((error as any).stack || error); } catch (_) {}
      log(`fatal error=${detail}`);
      throw error;
    }
  });
}

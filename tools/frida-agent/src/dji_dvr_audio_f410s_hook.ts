import Java from "frida-java-bridge";

/*
 * SGMW F410S 行车记录仪同步录音（超级菱粉内存 Hook 插件，稳定加固版 v1.0.14）
 *
 * 语音共存与采样模型（实车已验证）：
 *  - AudioRecord(10, 16000, 12, 2, 65536) 且不 setPreferredDevice，与语音共享 0x88000000 同一 HAL 输入流；
 *  - 底层交付 16kHz 4 通道交织 PCM（8 字节/帧）：ch0->L、ch1->R，丢弃后 4 字节回采参考；
 *  - 音频 PTS 用 CLOCK_MONOTONIC（System.nanoTime()/1000）与视频同域，按 1024 采样帧固定递增 64000us。
 *
 * 本版针对实车“反复注入后无声音、行车记录仪卡死重启”根因做的修复：
 *  1. 修复 JNI 局部引用悬垂导致 CheckJNI 致命 Abort（tombstone 实证 DvrAudioPump 内 CallVoidMethod 报
 *     use of invalid jobject 0x...）：
 *     - frida-java-bridge 在 Hook implementation 中创建的 this 是 owned=false 的 JNI 局部引用（local ref），
 *       回调返回 Java 后该句柄失效。旧版直接 `muxer: this` 存进全局会话，泵线程稍后 writeSampleData 必然触发 JNI Abort。
 *     - 现统一使用 `Java.retain(this)` 建立跨线程有效的全局引用，且只在泵线程退出循环后的 finally 中释放，
 *       DVR 线程从不 $dispose 正在使用的句柄。
 *  2. 跨 Agent 单实例锁改用抽象 Unix socket bind（纯 libc，零文件目录权限依赖）：
 *     - 实测车机 /data/local/tmp 权限为 drwxrwx--x shell:shell，autoivi(system uid=1000) O_CREAT 锁文件返回 EACCES(13)，
 *       导致旧版 flock 文件锁从未生效、重复注入无限叠加 Hook 与 AudioRecord 泵。
 *     - 抽象 socket bind 同一进程同名原子互斥（二次 bind 返回 EADDRINUSE=98），锁句柄常驻内存并随进程死亡由内核自动释放。
 *  3. DVR 线程零阻塞、零跨线程资源释放：
 *     - MediaMuxer.stop/release 回调只置 s.stopping 并做极短的写包在途收尾（最多 40ms，通常 <1ms），
 *       立即执行原厂 stop/release；绝不跨线程 stop/release AudioRecord 或 MediaCodec，绝不 join 泵线程。
 *     - 泵线程使用 4 参数非阻塞 AudioRecord.read(..., READ_NON_BLOCKING=1)，空闲时 sleep 15ms，保证 ≤20ms 内响应停止标志。
 *     - 已加入音轨的 MediaMuxer 会话在 DVR 停止前持续泵出 AAC 帧（关闭录音/关麦时输出 AAC 静音帧），
 *       杜绝因音轨饥饿导致原厂 MediaMuxer.stop() 卡死或写盘失败。
 *  4. 支持 SLF hotDisable（debug.lf.dvr_audio_enabled = 1/0）与 DVR 原车麦克风开关：
 *     - enabled=0 时不给新分段加音轨、活动分段输出静音，无需重启 autoivi 或重新注入；
 *     - 每 3s 原生刷新契约属性（state/pid/mode/profile/version），SLF 并发巡检的瞬态属性波动可自愈，不触发重注风暴；
 *     - 所有临时 Java 实例包装对象（codec 输入/输出 ByteBuffer 等）及时 $dispose()，避免全局引用累积。
 */

const TAG = "LINGFANS_DVR_AUDIO";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f410s";
const HOOK_PROFILE = "F410S";

const PROP_STATE = "debug.lf.dvr_audio_state";
const PROP_PID = "debug.lf.dvr_audio_pid";
const PROP_VERSION = "debug.lf.dvr_audio_version";
const PROP_MODE = "debug.lf.dvr_audio_mode";
const PROP_PROFILE = "debug.lf.dvr_audio_profile";
const PROP_ENABLED = "debug.lf.dvr_audio_enabled";
const PROP_GAIN = "debug.lf.dvr_audio_gain";
const PROP_SOURCE = "debug.lf.dvr_audio_source";
const PROP_PTS_OFFSET_US = "debug.lf.dvr_audio_pts_offset_us";
const PROP_FOLLOW_DVR = "debug.lf.dvr_audio_follow_dvr_switch";
const PROP_STAT = "debug.lf.dvr_audio_stat";

const SAMPLE_RATE = 16000;
const CHANNEL_STEREO = 12; // AudioFormat.CHANNEL_IN_STEREO = 0xC
const ENCODING_PCM16 = 2; // AudioFormat.ENCODING_PCM_16BIT
const READ_NON_BLOCKING = 1;
const DEFAULT_SOURCE = 10;
const RAW_BLOCK_BYTES = 1024 * 8; // 1024 帧 × 4ch × 2B = 8192B（64ms）
const AAC_FRAME_BYTES = 1024 * 2 * 2; // 1024 帧 × 2ch × 2B = 4096B（64ms）
const REC_BUF_BYTES = 65536;

const safe = (fn: () => any, def?: any) => { try { return fn(); } catch (_) { return def; } };
const valOf = (f: any): any => (f !== null && f !== undefined && typeof f === "object" && "value" in f ? f.value : f);
const intField = (f: any): number => { const v = valOf(f); return typeof v === "number" ? v : parseInt(String(v), 10); };

// ---------------- 纯原生 libc / liblog 接口（不依赖 Java Bridge 即可读写属性、加锁与写 logcat） ----------------
const libcMod = Process.getModuleByName("libc.so");
const socketFn = new NativeFunction(libcMod.getExportByName("socket")!, "int", ["int", "int", "int"]);
const bindFn = new NativeFunction(libcMod.getExportByName("bind")!, "int", ["int", "pointer", "uint"]);
const closeFn = new NativeFunction(libcMod.getExportByName("close")!, "int", ["int"]);
const usleepFn = new NativeFunction(libcMod.getExportByName("usleep")!, "int", ["uint"]);
const propGetFn = new NativeFunction(libcMod.getExportByName("__system_property_get")!, "int", ["pointer", "pointer"]);
const propSetFn = new NativeFunction(libcMod.getExportByName("__system_property_set")!, "int", ["pointer", "pointer"]);
const logWriteFn = new NativeFunction(
  Process.getModuleByName("liblog.so").getExportByName("__android_log_write")!, "int", ["int", "pointer", "pointer"]);

const nativeLogTag = Memory.allocUtf8String(TAG);
const nativeLogBuf = Memory.alloc(1024);

// 只写 logcat，不写 console（避免 eternalize 后无接收方时周期日志堆积）
function nativeLog(msg: string): void {
  try {
    nativeLogBuf.writeUtf8String(msg.slice(0, 900));
    logWriteFn(4, nativeLogTag, nativeLogBuf); // ANDROID_LOG_INFO = 4
  } catch (_) {}
}

function emitStdout(line: string): void {
  try { console.log(line); } catch (_) {}
  nativeLog(line);
}

const propNameCache: { [k: string]: NativePointer } = {};
function propNamePtr(name: string): NativePointer {
  if (!propNameCache[name]) propNameCache[name] = Memory.allocUtf8String(name);
  return propNameCache[name];
}
const propValBuf = Memory.alloc(128);

function nativeGetProp(name: string, defVal: string): string {
  try {
    const n = propGetFn(propNamePtr(name), propValBuf);
    if (n <= 0) return defVal;
    return propValBuf.readUtf8String(n)!;
  } catch (_) { return defVal; }
}

function nativeSetProp(name: string, val: string): void {
  try { propSetFn(propNamePtr(name), Memory.allocUtf8String(val)); } catch (_) {}
}

function writeContractPropsNative(): void {
  if (nativeGetProp(PROP_ENABLED, "") === "") nativeSetProp(PROP_ENABLED, "1");
  nativeSetProp(PROP_MODE, HOOK_MODE);
  nativeSetProp(PROP_PROFILE, HOOK_PROFILE);
  nativeSetProp(PROP_VERSION, HOOK_VERSION);
  nativeSetProp(PROP_PID, String(Process.id));
  nativeSetProp(PROP_STATE, "installed"); // state 最后写，保证 SLF 看到 installed 时其余字段已就绪
}

function isFeatureEnabled(): boolean {
  return nativeGetProp(PROP_ENABLED, "1") !== "0";
}

// ---------------- 跨 Agent 抽象 socket 单实例锁（零文件权限依赖） ----------------
let lockFd = -1;
let lockAddrMem: NativePointer | null = null;
let isDuplicateInstance = false;

function releaseSingletonLock(): void {
  if (lockFd >= 0) {
    try { closeFn(lockFd); } catch (_) {}
    lockFd = -1;
  }
}

function acquireSingletonLock(): void {
  const globals = globalThis as Record<string, unknown>;
  if (globals["__lfDvrAudioProcessOwner"] === true) {
    isDuplicateInstance = true;
    return;
  }
  try {
    const fd = socketFn(1, 1, 0); // AF_UNIX=1, SOCK_STREAM=1
    if (fd < 0) return; // 极端系统异常时放行主流程，不阻塞功能
    const name = "lf_lck_dvr_audio_" + Process.id;
    const buf = Memory.alloc(110);
    buf.writeU16(1); // sa_family_t = AF_UNIX（2 字节小端）
    buf.add(2).writeU8(0); // sun_path[0]=0 表示 abstract namespace
    buf.add(3).writeUtf8String(name);
    if (bindFn(fd, buf, 2 + 1 + name.length) === 0) {
      lockFd = fd; // 常驻持有，不主动关闭；进程退出内核自动释放 abstract 地址
      lockAddrMem = buf;
      globals["__lfDvrAudioLockFd"] = fd;
      globals["__lfDvrAudioProcessOwner"] = true;
    } else {
      closeFn(fd);
      isDuplicateInstance = true;
    }
  } catch (_) {}
}

acquireSingletonLock();

if (isDuplicateInstance) {
  // 已有实例在跑：同版本仅刷新契约属性与握手输出，绝不加载 Java Bridge 或叠加 Hook/泵线程
  const curVer = nativeGetProp(PROP_VERSION, "");
  if (curVer === HOOK_VERSION || curVer === "") {
    writeContractPropsNative();
    emitStdout(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`);
    nativeLog(`hooks_dedup_existing_instance pid=${Process.id}`);
  } else {
    nativeLog(`duplicate_instance_version_mismatch pid=${Process.id} curVer=${curVer}`);
  }
} else {
  mainBody();
}

function mainBody(): void {
  if (!Java.available) {
    releaseSingletonLock();
    console.log("java_bridge_loaded_but_vm_unavailable");
    return;
  }

  let SystemClass: any = null;
  let SystemNanoMethod: any = null;
  let identityHashMethod: any = null;
  let putBytesMethod: any = null;
  let posMethod: any = null;
  let limitMethod: any = null;
  let capMethod: any = null;
  let PumpRunnableClass: any = null;

  let recReadNbMethod: any = null;
  let recStartMethod: any = null;
  let recStopMethod: any = null;
  let codecDeqInMethod: any = null;
  let codecDeqOutMethod: any = null;
  let codecGetInMethod: any = null;
  let codecGetOutMethod: any = null;
  let codecQueueInMethod: any = null;
  let codecRelOutMethod: any = null;
  let muxerWriteMethod: any = null;

  let cachedOutFormat: any = null;
  let cachedCodecFormat: any = null;
  let AudioRecordCls: any = null;
  let MediaCodecCls: any = null;

  interface AudioSession {
    mk: string;
    muxer: any; // Java.retain(this) 全局引用
    videoTrack: number;
    audioTrack: number;
    rec: any;
    codec: any;
    outBi: any;
    recStarted: boolean;
    running: boolean;
    stopping: boolean;
    cleaned: boolean;
    thread: any;
    jRecBuf: any;
    jPcmArr: any; // 直接地址写失败时的兜底 byte[]
    nativeIn: NativePointer | null;
    nativeOut: NativePointer | null;
    nativeEnv: any; // 仅泵线程内有效（JNIEnv* 按线程区分）
    rawU8: Uint8Array;
    rawI16: Int16Array;
    outU8: Uint8Array;
    outI16: Int16Array;
    basePtsUs: number;
    fedFrames: number;
    outBuffers: number;
    writtenAac: number;
    totalInBytes: number;
    pendingBytes: number;
    statPeak: number;
    gain: number;
    micOn: boolean;
    sourceId: number;
    lastFail: string;
    recErrCount: number;
    inMuxerWrite: number;
    lastSettingsAt: number;
  }

  const sessions: { [k: string]: AudioSession } = {};
  const dvrMuxers: { [k: string]: boolean } = {};
  const runnableSessions: { [k: string]: AudioSession } = {};
  let micSwitchOn = true;

  function keyOf(obj: any): string {
    try { return String(intField(identityHashMethod.call(SystemClass, obj))); }
    catch (_) { return String(obj.hashCode()); }
  }

  function monoNowUs(): number {
    try { return Number(String(SystemNanoMethod.call(SystemClass))) / 1000; }
    catch (_) { return Date.now() * 1000; }
  }

  // 纯原生 libc usleep：避免 Java Thread.sleep 经 Method.call 抛 TypeError 被吞后导致忙等死循环
  function sleepMs(ms: number): void {
    try { usleepFn(Math.max(1000, Math.min(1000000, Math.round(ms * 1000)))); } catch (_) {}
  }

  function disposeObj(o: any): void {
    if (o === null || o === undefined) return;
    try { o.$dispose(); } catch (_) {}
  }

  function readSettingsInto(s: AudioSession): void {
    const g = parseFloat(nativeGetProp(PROP_GAIN, "16.0"));
    s.gain = (isNaN(g) || g < 0) ? 16.0 : (g > 40 ? 40 : g);
    let on = isFeatureEnabled();
    if (nativeGetProp(PROP_FOLLOW_DVR, "1") === "1" && !micSwitchOn) on = false;
    s.micOn = on;
  }

  // 统一在泵线程内释放自己使用的 AudioRecord / MediaCodec / 全局引用，DVR 线程从不碰这些对象
  function releaseSessionOnPumpThread(s: AudioSession): void {
    if (s.cleaned) return;
    s.cleaned = true;
    s.running = false;
    s.stopping = true;
    if (s.rec !== null) {
      if (s.recStarted) safe(() => recStopMethod.call(s.rec), null);
      safe(() => s.rec.release(), null);
      s.rec = null;
    }
    s.recStarted = false;
    if (s.codec !== null) {
      safe(() => s.codec.stop(), null);
      safe(() => s.codec.release(), null);
      s.codec = null;
    }
    if (s.jRecBuf !== null) { disposeObj(s.jRecBuf); s.jRecBuf = null; }
    if (s.jPcmArr !== null) { disposeObj(s.jPcmArr); s.jPcmArr = null; }
    if (s.outBi !== null) { disposeObj(s.outBi); s.outBi = null; }
    s.nativeIn = null; // NativePointer GC 自动释放 Memory.alloc 内存
    s.nativeOut = null;
    s.nativeEnv = null;
    s.thread = null;
    if (s.muxer !== null) {
      disposeObj(s.muxer); // 泵线程已退出写包路径，此处释放全局引用绝对安全
      s.muxer = null;
    }
  }

  function convertOneBlock(s: AudioSession): void {
    const rawI = s.rawI16;
    const outI = s.outI16;
    const gain = s.gain;
    let pkRaw = s.statPeak;
    if (s.micOn) {
      for (let f = 0; f < 1024; f++) {
        const io = f * 4;
        const rawL = rawI[io];
        const rawR = rawI[io + 1];
        const aL = rawL < 0 ? -rawL : rawL;
        const aR = rawR < 0 ? -rawR : rawR;
        if (aL > pkRaw) pkRaw = aL;
        if (aR > pkRaw) pkRaw = aR;
        let l = (rawL * gain) | 0;
        let r = (rawR * gain) | 0;
        if (l > 28000) l = 28000; else if (l < -28000) l = -28000;
        if (r > 28000) r = 28000; else if (r < -28000) r = -28000;
        const di = f * 2;
        outI[di] = l;
        outI[di + 1] = r;
      }
    } else {
      // 静音帧同样编码送 muxer，保证已添加的音轨持续有数据、A/V 时间线连续
      outI.fill(0);
      pkRaw = 0;
    }
    s.statPeak = pkRaw;
  }

  function drainCodecOutputs(s: AudioSession, maxPackets: number): boolean {
    if (s.codec === null || s.outBi === null) return false;
    const codec = s.codec;
    const outBi = s.outBi;
    for (let i = 0; i < maxPackets; i++) {
      if (s.stopping) return false;
      let ob = -1;
      try { ob = intField(codecDeqOutMethod.call(codec, outBi, 0)); } catch (_) { return false; }
      if (ob < 0) break;
      s.outBuffers++;
      let size = 0, flags = 0, off = 0;
      try { size = intField(outBi.size); flags = intField(outBi.flags); off = intField(outBi.offset); } catch (_) {}
      if (size > 0 && (flags & 2) === 0) {
        // (flags & 2) === 0 过滤 BUFFER_FLAG_CODEC_CONFIG（AAC csd 已由 MediaMuxer 从 format 获取）
        let outBuf = null;
        try {
          outBuf = codecGetOutMethod.call(codec, ob);
          if (outBuf !== null) {
            let p1 = posMethod.call(outBuf, off);
            disposeObj(p1);
            let p2 = limitMethod.call(outBuf, off + size);
            disposeObj(p2);
            s.inMuxerWrite++;
            try {
              muxerWriteMethod.call(s.muxer, s.audioTrack, outBuf, outBi);
              s.writtenAac++;
            } finally {
              s.inMuxerWrite--;
            }
          }
        } catch (we: any) {
          s.lastFail = "muxWrite:" + String(we).slice(0, 160);
          disposeObj(outBuf);
          safe(() => codecRelOutMethod.call(codec, ob, false), undefined);
          return false; // muxer 状态异常时退出泵，不在 DVR 写包路径之外做危险重试
        }
        disposeObj(outBuf);
      }
      try { codecRelOutMethod.call(codec, ob, false); } catch (_) {}
    }
    return !s.stopping;
  }

  function runPumpLoop(s: AudioSession): void {
    s.nativeEnv = Java.vm.getEnv();
    let lastLogMs = Date.now();
    nativeLog(`pump_loop_enter mk=${s.mk}`);
    try {
      while (!s.stopping) {
        const nowMs = Date.now();
        if (nowMs - s.lastSettingsAt >= 500) {
          s.lastSettingsAt = nowMs;
          readSettingsInto(s);
        }

        const rec = s.rec;
        if (rec === null) break;

        // 跨外层循环持久累加 pendingBytes，未凑满一块时已读字节保留在 jRecBuf 中，绝不丢弃
        let readFailed = false;
        for (let r = 0; r < 32 && s.pendingBytes < RAW_BLOCK_BYTES && !s.stopping; r++) {
          const n = intField(recReadNbMethod.call(rec, s.jRecBuf, s.pendingBytes, RAW_BLOCK_BYTES - s.pendingBytes, READ_NON_BLOCKING));
          if (n > 0) {
            s.pendingBytes += n;
            s.recErrCount = 0;
          } else if (n === 0) {
            break;
          } else {
            readFailed = true;
            s.recErrCount++;
            s.lastFail = "recReadRet:" + n;
            break;
          }
        }
        if (s.stopping) break;

        if (s.pendingBytes < RAW_BLOCK_BYTES || readFailed) {
          if (s.recErrCount >= 200) break;
          sleepMs(readFailed ? 50 : 15); // 真实 usleep 休眠，无忙等
          continue;
        }
        const got = s.pendingBytes;
        s.pendingBytes = 0;

        s.totalInBytes += got;
        try {
          if (s.nativeIn === null) break;
          s.nativeEnv.getByteArrayRegion(s.jRecBuf.$h, 0, RAW_BLOCK_BYTES, s.nativeIn);
          s.rawU8.set(new Uint8Array(s.nativeIn.readByteArray(RAW_BLOCK_BYTES)!));
          convertOneBlock(s);
        } catch (e: any) {
          s.lastFail = "packErr:" + String(e).slice(0, 120);
          sleepMs(20);
          continue;
        }

        try {
          const codec = s.codec;
          if (codec === null) break;
          const ib = intField(codecDeqInMethod.call(codec, 0)); // 非阻塞取输入缓冲，绝不卡住泵线程
          if (ib >= 0) {
            let input: any = null;
            let queued = false;
            try {
              input = codecGetInMethod.call(codec, ib);
              let directAddr: NativePointer = NULL;
              try {
                directAddr = s.nativeEnv.getDirectBufferAddress(input.$h);
                if (directAddr !== null && !directAddr.isNull() && intField(capMethod.call(input)) >= AAC_FRAME_BYTES) {
                  directAddr.writeByteArray(s.outU8.buffer as ArrayBuffer);
                  queued = true;
                }
              } catch (_) { queued = false; }
              if (!queued) {
                if (s.jPcmArr !== null && s.nativeOut !== null && s.nativeEnv !== null) {
                  s.nativeOut.writeByteArray(s.outU8.buffer as ArrayBuffer);
                  s.nativeEnv.setByteArrayRegion(s.jPcmArr.$h, 0, AAC_FRAME_BYTES, s.nativeOut);
                  putBytesMethod.call(input, s.jPcmArr, 0, AAC_FRAME_BYTES);
                  queued = true;
                }
              }
            } finally {
              disposeObj(input);
            }
            if (s.stopping) break;
            const pts = s.basePtsUs + s.fedFrames * 64000;
            codecQueueInMethod.call(codec, ib, 0, queued ? AAC_FRAME_BYTES : 0, pts, 0);
            s.fedFrames++;
          }
        } catch (e: any) {
          s.lastFail = "codecIn:" + String(e).slice(0, 120);
          break;
        }

        if (!drainCodecOutputs(s, 16)) break;

        const now = Date.now();
        if (now - lastLogMs >= 3000) {
          nativeLog(`pump_alive mk=${s.mk} fed=${s.fedFrames} aac=${s.writtenAac} inBytes=${s.totalInBytes} peak=${s.statPeak} gain=${s.gain.toFixed(1)} micOn=${s.micOn}${s.lastFail ? " lastErr=" + s.lastFail : ""}`);
          lastLogMs = now;
        }
      }
    } catch (e: any) {
      nativeLog(`pump_loop_exception mk=${s.mk} err=${String(e).slice(0, 160)}`);
    } finally {
      releaseSessionOnPumpThread(s);
      nativeLog(`pump_exit mk=${s.mk} aac=${s.writtenAac} fed=${s.fedFrames}${s.lastFail ? " lastErr=" + s.lastFail : ""}`);
    }
  }

  function buildCodecFormat(): any {
    const MF = Java.use("android.media.MediaFormat");
    const af = MF.createAudioFormat("audio/mp4a-latm", SAMPLE_RATE, 2);
    af.setInteger("aac-profile", 2);
    af.setInteger("bitrate", 64000);
    return af;
  }

  // 仅在脚本初始化时的 Frida 脚本线程调用一次，探测真实 AAC csd/format 供 addTrack 直接复用
  function probeAacOutputFormatOnce(af: any): any {
    if (cachedOutFormat !== null) return cachedOutFormat;
    let codec: any = null;
    let pbi: any = null;
    let silence: any = null;
    try {
      codec = MediaCodecCls.createEncoderByType("audio/mp4a-latm");
      codec.configure(af, null, null, 1);
      codec.start();
      silence = Java.array("byte", new Array(AAC_FRAME_BYTES).fill(0));
      pbi = Java.use("android.media.MediaCodec$BufferInfo").$new();
      let outFormat: any = null;
      let fed = 0;
      const t0 = Date.now();
      while (Date.now() - t0 < 350) {
        if (fed < 12) {
          const ib = intField(codecDeqInMethod.call(codec, 2000));
          if (ib >= 0) {
            let input: any = null;
            try {
              input = codecGetInMethod.call(codec, ib);
              if (input !== null) {
                const c = safe(() => input.clear(), null); disposeObj(c);
                putBytesMethod.call(input, silence, 0, AAC_FRAME_BYTES);
              }
            } finally { disposeObj(input); }
            codecQueueInMethod.call(codec, ib, 0, AAC_FRAME_BYTES, fed * 64000, 0);
            fed++;
          }
        }
        const ob = intField(codecDeqOutMethod.call(codec, pbi, 10000));
        if (ob === -2) {
          outFormat = codec.getOutputFormat(); // global-ref wrapper（fromJni owned=true）
          break;
        } else if (ob >= 0) {
          codecRelOutMethod.call(codec, ob, false);
        }
      }
      safe(() => codec.stop(), null);
      safe(() => codec.release(), null);
      codec = null;
      if (outFormat !== null) cachedOutFormat = outFormat; // 外层变量强引用保持 global ref 存活
      return cachedOutFormat;
    } catch (e) {
      if (codec !== null) { safe(() => codec.stop(), null); safe(() => codec.release(), null); }
      return null;
    } finally {
      if (pbi !== null) disposeObj(pbi);
      if (silence !== null) disposeObj(silence);
    }
  }

  // 在 Frida 定时器线程准备 AudioRecord / MediaCodec 并启动泵线程（绝不在 DVR 线程执行）
  function startSessionAsync(s: AudioSession): void {
    if (s.stopping || s.running || s.thread !== null || s.cleaned) return;
    try {
      readSettingsInto(s);
      let src = parseInt(nativeGetProp(PROP_SOURCE, String(DEFAULT_SOURCE)), 10);
      if (isNaN(src) || src < 0) src = DEFAULT_SOURCE;
      s.sourceId = src;

      const rec = AudioRecordCls.$new(s.sourceId, SAMPLE_RATE, CHANNEL_STEREO, ENCODING_PCM16, REC_BUF_BYTES);
      if (s.stopping) { safe(() => rec.release(), null); return; }
      if (rec.getState() !== 1) {
        safe(() => rec.release(), null);
        nativeLog(`AudioRecord init failed src=${s.sourceId} mk=${s.mk}`);
        return;
      }
      s.rec = rec;

      const codec = MediaCodecCls.createEncoderByType("audio/mp4a-latm");
      codec.configure(cachedCodecFormat, null, null, 1);
      codec.start();
      s.codec = codec;

      if (s.stopping) { releaseSessionOnPumpThread(s); return; }

      s.jRecBuf = Java.array("byte", new Array(RAW_BLOCK_BYTES).fill(0));
      s.jPcmArr = Java.array("byte", new Array(AAC_FRAME_BYTES).fill(0));
      s.nativeIn = Memory.alloc(RAW_BLOCK_BYTES);
      s.nativeOut = Memory.alloc(AAC_FRAME_BYTES);
      s.outBi = Java.use("android.media.MediaCodec$BufferInfo").$new();
      s.rawU8 = new Uint8Array(RAW_BLOCK_BYTES);
      s.rawI16 = new Int16Array(s.rawU8.buffer);
      s.outU8 = new Uint8Array(AAC_FRAME_BYTES);
      s.outI16 = new Int16Array(s.outU8.buffer);
      s.fedFrames = 0; s.writtenAac = 0; s.outBuffers = 0; s.totalInBytes = 0;
      s.statPeak = 0; s.lastFail = ""; s.recErrCount = 0; s.inMuxerWrite = 0;
      s.pendingBytes = 0;
      s.lastSettingsAt = Date.now();

      recStartMethod.call(s.rec); // 泵线程尚未启动，独占调用 startRecording，无跨线程竞争
      s.recStarted = true;
      let offUs = parseFloat(nativeGetProp(PROP_PTS_OFFSET_US, "0"));
      if (isNaN(offUs)) offUs = 0;
      s.basePtsUs = Math.round(monoNowUs() + offUs);

      const inst = PumpRunnableClass.$new();
      const t = Java.use("java.lang.Thread").$new(inst, "DvrAudioPump");
      s.thread = t; // $new 创建的是全局引用，s.thread 持有 JS 引用防 GC
      runnableSessions[keyOf(inst)] = s;
      s.running = true;
      try {
        t.start();
      } catch (te) {
        s.running = false;
        delete runnableSessions[keyOf(inst)];
        releaseSessionOnPumpThread(s);
        throw te;
      }
      nativeLog(`session pump started mk=${s.mk} audioTrack=${s.audioTrack} basePtsUs=${Math.round(s.basePtsUs)} src=${s.sourceId}`);
    } catch (e) {
      nativeLog(`startSessionAsync err mk=${s.mk} e=${String(e).slice(0, 160)}`);
      releaseSessionOnPumpThread(s);
    }
  }

  // DVR 线程调用：只置位停止标志，并最多等待 40ms 让在途 writeSampleData 写完当前这一个 AAC 包（通常 <1ms）
  function signalStopSession(s: AudioSession): void {
    s.stopping = true;
    s.running = false;
    try {
      const t0 = Date.now();
      while (s.inMuxerWrite > 0 && Date.now() - t0 < 40) {
        sleepMs(2);
      }
    } catch (_) {}
  }

  function isDvrMuxerPath(p: string): boolean {
    return p.indexOf("/DVR/") >= 0 || p.indexOf("DVR_") >= 0 || p.indexOf("tempvideo.mp4") >= 0;
  }

  function hookDvrManager(): void {
    try {
      const DM = Java.use("com.dji.is_media.dvr.manager.DvrManager");
      const wM = DM.w.overload();
      wM.implementation = function () {
        micSwitchOn = true;
        return wM.call(this);
      };
      const xM = DM.x.overload();
      xM.implementation = function () {
        micSwitchOn = false;
        return xM.call(this);
      };
    } catch (e) { nativeLog(`hookDvrManager skip: ${String(e).slice(0, 120)}`); }
  }

  function refreshMicSwitchFromStoreAsync(): void {
    try {
      Java.perform(() => {
        try {
          micSwitchOn = Boolean(Java.use("com.dji.is_media.utils.StoreUtilKt").d());
        } catch (_) {}
      });
    } catch (_) {}
  }

  try {
    Java.perform(() => {
      SystemClass = Java.use("java.lang.System");
      SystemNanoMethod = SystemClass.nanoTime.overload();
      identityHashMethod = SystemClass.identityHashCode.overload("java.lang.Object");
      const ByteBufferClass = Java.use("java.nio.ByteBuffer");
      putBytesMethod = ByteBufferClass.put.overload("[B", "int", "int");
      posMethod = ByteBufferClass.position.overload("int");
      limitMethod = ByteBufferClass.limit.overload("int");
      capMethod = ByteBufferClass.capacity.overload();

      AudioRecordCls = Java.use("android.media.AudioRecord");
      recReadNbMethod = AudioRecordCls.read.overload("[B", "int", "int", "int");
      recStartMethod = AudioRecordCls.startRecording.overload();
      recStopMethod = AudioRecordCls.stop.overload();
      MediaCodecCls = Java.use("android.media.MediaCodec");
      codecDeqInMethod = MediaCodecCls.dequeueInputBuffer.overload("long");
      codecDeqOutMethod = MediaCodecCls.dequeueOutputBuffer.overload("android.media.MediaCodec$BufferInfo", "long");
      codecGetInMethod = MediaCodecCls.getInputBuffer.overload("int");
      codecGetOutMethod = MediaCodecCls.getOutputBuffer.overload("int");
      codecQueueInMethod = MediaCodecCls.queueInputBuffer.overload("int", "int", "int", "long", "int");
      codecRelOutMethod = MediaCodecCls.releaseOutputBuffer.overload("int", "boolean");

      const MM = Java.use("android.media.MediaMuxer");
      muxerWriteMethod = MM.writeSampleData.overload("int", "java.nio.ByteBuffer", "android.media.MediaCodec$BufferInfo");

      cachedCodecFormat = buildCodecFormat();
      const fmt = probeAacOutputFormatOnce(cachedCodecFormat);
      if (fmt === null) {
        nativeLog("aac_format_probe_failed retry_later");
        releaseSingletonLock(); // 未挂任何 Hook，释放锁供 SLF 稍后干净重试
        return;
      }

      try {
        PumpRunnableClass = Java.registerClass({
          name: "com.zzh.lingfans.DvrAudioPumpRunnable",
          implements: [Java.use("java.lang.Runnable")],
          methods: {
            run: function () {
              let s: AudioSession | null = null;
              try {
                const k = keyOf(this);
                s = runnableSessions[k] !== undefined ? runnableSessions[k] : null;
                delete runnableSessions[k];
                if (s !== null) {
                  const sess = s;
                  Java.perform(() => { runPumpLoop(sess); });
                }
              } catch (e) {
                if (s !== null) releaseSessionOnPumpThread(s);
              }
            },
          },
        });
      } catch (e) {
        try { PumpRunnableClass = Java.use("com.zzh.lingfans.DvrAudioPumpRunnable"); } catch (_) {}
      }
      if (PumpRunnableClass === null) {
        nativeLog("runnable_class_unavailable abort_install");
        releaseSingletonLock();
        return;
      }

      for (const ov of MM.$init.overloads) {
        const argTypes = ov.argumentTypes.map((t: any) => String(t.className));
        if (argTypes.length >= 1 && (argTypes[0] === "java.lang.String" || argTypes[0] === "java.io.File")) {
          ov.implementation = function (...args: any[]) {
            const r = ov.apply(this, args);
            try {
              const p = String(args[0].toString());
              if (isDvrMuxerPath(p)) {
                dvrMuxers[keyOf(this)] = true;
                nativeLog(`DVR MediaMuxer created path=${p}`);
              }
            } catch (_) {}
            return r;
          };
        }
      }

      const addTrack = MM.addTrack.overload("android.media.MediaFormat");
      addTrack.implementation = function (format: any) {
        const idx = addTrack.call(this, format); // 先执行原厂加视频轨，保证 videoTrack 序号完全原生
        try {
          const mime = safe(() => String(format.getString("mime")), "");
          if (mime === "video/avc" && isFeatureEnabled() && cachedOutFormat !== null) {
            const mk = keyOf(this);
            if (dvrMuxers[mk] && !(mk in sessions)) {
              // 关键修复：this 是回调局部引用，必须用 Java.retain 转为全局引用后才能跨线程长期持有
              const muxerGlobal = Java.retain(this);
              try {
                const aIdx = addTrack.call(this, cachedOutFormat);
                sessions[mk] = {
                  mk, muxer: muxerGlobal, videoTrack: idx, audioTrack: aIdx,
                  rec: null, codec: null, outBi: null, recStarted: false,
                  running: false, stopping: false, cleaned: false, thread: null,
                  jRecBuf: null, jPcmArr: null, nativeIn: null, nativeOut: null, nativeEnv: null,
                  rawU8: new Uint8Array(0), rawI16: new Int16Array(0),
                  outU8: new Uint8Array(0), outI16: new Int16Array(0),
                  basePtsUs: 0, fedFrames: 0, outBuffers: 0, writtenAac: 0, totalInBytes: 0, pendingBytes: 0, statPeak: 0,
                  gain: 16.0, micOn: true, sourceId: DEFAULT_SOURCE, lastFail: "", recErrCount: 0, inMuxerWrite: 0,
                  lastSettingsAt: 0,
                };
                nativeLog(`addTrack audio ok mk=${mk} trackIdx=${aIdx} videoIdx=${idx}`);
              } catch (ae) {
                disposeObj(muxerGlobal); // 未入会话、无泵线程引用，这里释放全局引用安全
                nativeLog(`addTrack audio failed (video unaffected): ${String(ae).slice(0, 120)}`);
              }
            }
          }
        } catch (e) { nativeLog(`addTrack hook error (video unaffected): ${String(e).slice(0, 120)}`); }
        return idx;
      };

      const start = MM.start.overload();
      start.implementation = function () {
        const r = start.call(this);
        try {
          const mk = keyOf(this);
          const s = sessions[mk];
          if (s !== undefined && !s.stopping && !s.running && s.thread === null && isFeatureEnabled()) {
            setTimeout(() => {
              try {
                Java.perform(() => {
                  if (sessions[mk] === s && !s.stopping) startSessionAsync(s);
                });
              } catch (_) {}
            }, 0);
          }
        } catch (_) {}
        return r;
      };

      const stop = MM.stop.overload();
      stop.implementation = function () {
        try {
          const mk = keyOf(this);
          const s = sessions[mk];
          if (s !== undefined) {
            delete sessions[mk];
            signalStopSession(s);
          }
        } catch (_) {}
        return stop.call(this);
      };

      const release = MM.release.overload();
      release.implementation = function () {
        try {
          const mk = keyOf(this);
          delete dvrMuxers[mk];
          const s = sessions[mk];
          if (s !== undefined) {
            delete sessions[mk];
            signalStopSession(s);
          }
        } catch (_) {}
        return release.call(this);
      };

      hookDvrManager();

      // 契约属性心跳：热关闭（enabled=0）期间也保持 pid/state/version 准确，并输出泵计数摘要供无日志环境诊断
      setInterval(() => {
        try {
          writeContractPropsNative();
          const keys = Object.keys(sessions);
          let act: AudioSession | null = null;
          for (const k of keys) {
            const s = sessions[k];
            if (s !== undefined && !s.stopping && !s.cleaned && s.thread !== null) { act = s; break; }
          }
          if (act !== null) {
            const a: AudioSession = act;
            nativeSetProp(PROP_STAT, `run n=${keys.length} fed=${a.fedFrames} aac=${a.writtenAac} in=${a.totalInBytes} pk=${a.statPeak}${a.lastFail ? " E:" + a.lastFail.slice(0, 24) : ""}`.slice(0, 90));
          } else {
            nativeSetProp(PROP_STAT, `idle n=${keys.length}`);
          }
        } catch (_) {}
      }, 3000);

      setTimeout(refreshMicSwitchFromStoreAsync, 5000);
      setInterval(refreshMicSwitchFromStoreAsync, 30000);

      writeContractPropsNative();
      emitStdout(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`);
    });
  } catch (e) {
    nativeLog(`install_failed err=${String(e).slice(0, 200)}`);
    releaseSingletonLock();
    if (nativeGetProp(PROP_VERSION, "") === HOOK_VERSION) nativeSetProp(PROP_STATE, "");
  }
}

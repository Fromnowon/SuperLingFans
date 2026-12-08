/** 只读诊断传输：唯一帧入有界队列，现有状态任务再发布；不参与控制或算法输入。 */
export const TRACE_PREFIX = 'debug.lf.location_stability_t';
export const TRACE_SLOTS = 8;
export const TRACE_CHUNK = 64;
export const TRACE_MAX_PARTS = 10;
export const TRACE_FIELDS = [
  'pid', 'generation', 'sequence', 'utcMs', 'rawElapsedNanos', 'receivedElapsedMs',
  'measurementElapsedNanos', 'rawLatitude', 'rawLongitude', 'gpsSpeedMps', 'bearingDeg',
  'hasBearing', 'usedSpeedMps', 'speedSource', 'steerAngleDeg', 'wheels', 'gyroDeltaRad',
  'gyroState', 'vehicleElapsedMs', 'imuEndpointMs', 'decisionState', 'decisionReason',
  'guardMode', 'guardReason', 'plannedLatitude', 'plannedLongitude', 'actualLatitude',
  'actualLongitude', 'plannedRewrite', 'rewriteApplied', 'accuracyM', 'bearingAccuracyDeg',
];

const encode = value => value == null || typeof value === 'number' && !Number.isFinite(value)
  ? '' : String(value);

export class LocationDecisionTrace {
  constructor(pid, version) {
    this.pid = pid;
    this.version = version;
    this.generation = 1;
    this.sequence = 0;
    this.committed = 0;
    this.dropped = 0;
    this.failed = 0;
    this.queue = [];
  }
  reset() { this.generation += 1; }
  record(frame) {
    const sequence = ++this.sequence;
    const record = { ...frame, pid: this.pid, generation: this.generation, sequence };
    const fields = TRACE_FIELDS.map(key => encode(record[key]));
    if (fields.some(value => /[^\x20-\x7e]|[,|]/.test(value))) {
      this.failed += 1;
      return;
    }
    const payload = fields.join(',');
    if (payload.length > TRACE_CHUNK * TRACE_MAX_PARTS) { this.failed += 1; return; }
    if (this.queue.length === TRACE_SLOTS) { this.queue.shift(); this.dropped += 1; }
    this.queue.push({ sequence, payload });
  }
  /** 每条提交前分片已完整写入；半写不更新槽提交号，读取端也逐片核对序号。 */
  flush(write) {
    const pending = this.queue.splice(0);
    for (const entry of pending) {
      const slot = entry.sequence % TRACE_SLOTS;
      const count = Math.ceil(entry.payload.length / TRACE_CHUNK);
      try {
        for (let part = 0; part < count; part += 1) {
          const chunk = entry.payload.slice(part * TRACE_CHUNK, (part + 1) * TRACE_CHUNK);
          const value = `${this.pid}.${entry.sequence}|${chunk}`;
          if (value.length > 91) throw new Error('trace_property_too_long');
          write(`${TRACE_PREFIX}${slot}_${part}`, value);
        }
        write(`${TRACE_PREFIX}${slot}_h`, `${this.pid},${entry.sequence},${count}`);
        this.committed = entry.sequence;
      } catch (_) { this.failed += 1; }
    }
    if (this.committed > 0) {
      try {
        write(`${TRACE_PREFIX}_head`, `2,${this.pid},${this.committed},${this.dropped},${this.failed},${this.version}`);
      } catch (_) { this.failed += 1; }
    }
  }
}

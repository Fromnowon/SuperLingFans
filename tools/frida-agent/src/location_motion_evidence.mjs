import { vehicleInput } from './location_vehicle_input.mjs';

/** A9整秒GNSS不是精确惯导端点；直行门禁与短步模型共享同代运动快照。 */
export class MotionEvidence {
  constructor() { this.reset(); }
  reset() { this.points = []; this.turnUntil = 0; this.lastNow = 0; }
  evaluate(vehicleRaw, imuRaw, nowMs, gpsSpeedMps) {
    const deny = reason => ({ ready: false, reason, speedMps: NaN, steerAngleDeg: NaN,
      vehicleElapsedMs: 0, imuEndpointMs: 0, gyroDeltaRad: NaN });
    if (!Number.isFinite(nowMs) || nowMs <= this.lastNow) {
      this.reset(); return deny('motion_clock');
    }
    this.lastNow = nowMs;
    const v = vehicleInput(vehicleRaw, nowMs);
    const f = String(imuRaw).split(',');
    const number = s => s == null || s.trim() === '' || s === 'na' ? NaN : Number(s);
    const at = number(f[1]), angle = number(f[2]), rate = number(f[3]);
    const travel = number(f[4]), offset = number(f[5]);
    if (f.length !== 7 || !/^\d+-\d+\.\d+$/.test(f[0]) || f[6] !== 'ready'
        || ![at,angle,rate,travel,offset].every(Number.isFinite) || at <= 0 || travel < 0
        || nowMs-at < 0 || nowMs-at > 300 || !Number.isSafeInteger(offset) || offset <= 0
        || !Number.isFinite(v.speedMps) || !Number.isFinite(v.steerAngleDeg)
        || nowMs-v.elapsedMs > 700) {
      // 暂时运输过期只否决当前帧。恢复后由epoch和累计绝对转角检查整个空档。
      return deny('motion_unavailable');
    }
    const value = { ready:false, reason:'motion_warming', speedMps:v.speedMps,
      steerAngleDeg:v.steerAngleDeg, vehicleElapsedMs:v.elapsedMs, imuEndpointMs:at, gyroDeltaRad:NaN };
    const previous=this.points.at(-1);
    if (previous && (previous.epoch!==f[0] || Math.abs(previous.offset-offset)>20
        || at<=previous.at || travel<previous.travel || at-previous.at>2000)) {
      this.points=[]; this.turnUntil=nowMs+3000;
    }
    this.points.push({at,angle,travel,offset,epoch:f[0],speedMps:v.speedMps});
    while(this.points.length>12 || this.points.length>2 && at-this.points[1].at>5000) this.points.shift();
    const first=this.points[0];
    value.gyroDeltaRad=angle-first.angle;
    // 累计绝对转角来自应用侧每个原始陀螺样本，先左后右不会抵消。
    const turned=travel-first.travel > 2*Math.PI/180 || Math.abs(rate)>Math.PI/180
      || Math.abs(v.steerAngleDeg)>8;
    if(turned) this.turnUntil=nowMs+3000;
    if(!Number.isFinite(gpsSpeedMps) || v.speedMps<3 || v.speedMps>45
        || Math.abs(v.speedMps-gpsSpeedMps)>Math.max(2,v.speedMps*.2)) {
      value.reason='motion_speed';return value;
    }
    if(turned || nowMs<this.turnUntil) {value.reason='motion_turn';return value;}
    if(at-first.at<3000) return value;
    value.ready=true;value.reason='motion_straight';
    const speeds=this.points.filter(p=>at-p.at<=3000).map(p=>p.speedMps);
    // 保留实际样本时刻及累计角，不把窗口gyroDelta当成相对上个定位锚点的转角。
    value.sample={epoch:f[0],vehicleMs:v.elapsedMs,imuMs:at,speedMps:v.speedMps,
      angleRad:angle,travelRad:travel,offsetMs:offset,
      speedRangeMps:Math.max(...speeds)-Math.min(...speeds)};
    return value;
  }
}

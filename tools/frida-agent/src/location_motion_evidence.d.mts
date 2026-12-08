export type MotionPredictionSample = { epoch:string; vehicleMs:number; imuMs:number; speedMps:number;
  angleRad:number; travelRad:number; offsetMs:number; speedRangeMps:number };
export type MotionEvidenceResult = { ready:boolean; reason:string; speedMps:number; steerAngleDeg:number;
  vehicleElapsedMs:number; imuEndpointMs:number; gyroDeltaRad:number; sample?:MotionPredictionSample };
export class MotionEvidence {
  reset():void;
  evaluate(vehicleRaw:string, imuRaw:string, nowMs:number, gpsSpeedMps:number):MotionEvidenceResult;
}

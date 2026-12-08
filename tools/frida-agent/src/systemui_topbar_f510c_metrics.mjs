export function computeF510cPowerKilowatts(externalVoltage, totalCurrent) {
  if (!Number.isFinite(externalVoltage) || externalVoltage <= 0) {
    throw new RangeError("ext_voltage_invalid");
  }
  if (!Number.isFinite(totalCurrent)
      || totalCurrent <= -999
      || Math.abs(totalCurrent) >= 10000) {
    throw new RangeError("total_current_invalid");
  }
  const power = (externalVoltage * totalCurrent) / 1000;
  if (!Number.isFinite(power)) throw new RangeError("power_invalid");
  return power;
}

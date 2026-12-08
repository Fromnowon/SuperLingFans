export function decodeTrafficSignal(rawValue) {
  const raw = Math.trunc(Number(rawValue));
  if (!Number.isFinite(raw)) return rawValue;
  if (raw >= -115 && raw <= 0) return raw;

  const unsigned16 = raw & 0xffff;
  const highByte = (unsigned16 >>> 8) & 0xff;
  const lowByte = unsigned16 & 0xff;
  if (raw < -115 && highByte === 0x80 && lowByte >= 1 && lowByte <= 127) {
    return -lowByte;
  }
  return raw;
}

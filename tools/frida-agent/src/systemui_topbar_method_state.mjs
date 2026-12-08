export const SYSTEM_PROPERTY_VALUE_MAX_LENGTH = 91;

export const TopbarLayoutMethod = Object.freeze({
  NORMAL: "layout_n",
  AVOIDED: "layout_a",
  NO_SPACE: "layout_h",
});

export function buildTopbarMethodMarkers({
  lifecycleHookInstalled = false,
  carDispatchHookInstalled = false,
  layoutMethod = TopbarLayoutMethod.NORMAL,
  privacyHookInstalled = false,
  registerListenersHookInstalled = false,
  voltageEventRegistered = false,
  powerTickerInstalled = false,
  energyTickerInstalled = false,
} = {}) {
  const methods = ["profile"];
  if (lifecycleHookInstalled) {
    methods.push("life");
  }
  if (carDispatchHookInstalled) {
    methods.push("car_evt");
  }
  methods.push("hide", "volt", "power", "energy", layoutMethod);
  if (privacyHookInstalled) {
    methods.push("privacy");
  }
  if (registerListenersHookInstalled) {
    methods.push("car_reg");
  }
  if (voltageEventRegistered) {
    methods.push("evt");
  }
  if (powerTickerInstalled) {
    methods.push("tick300");
  }
  if (energyTickerInstalled) {
    methods.push("tick10s");
  }
  return methods.join(",");
}

export function clampSystemPropertyValue(value,
                                         maximumLength = SYSTEM_PROPERTY_VALUE_MAX_LENGTH) {
  if (!Number.isInteger(maximumLength) || maximumLength < 0) {
    return "";
  }
  return String(value).slice(0, maximumLength);
}

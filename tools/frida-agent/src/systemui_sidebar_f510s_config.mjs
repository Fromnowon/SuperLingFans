export const F510S_SIDEBAR_MAX_CUSTOM_ITEMS = 4;
export const F510S_SIDEBAR_VEHICLE_SHORTCUTS = Object.freeze([
  Object.freeze({ id: "vehicle:camp_mode" }),
]);

export const F510S_SIDEBAR_BUILTINS = Object.freeze([
  Object.freeze({ id: "dock_vehicle", zone: "main", visible: true }),
  Object.freeze({ id: "dock_navigation", zone: "main", visible: true }),
  Object.freeze({ id: "dock_avm", zone: "main", visible: false }),
  Object.freeze({ id: "dock_music", zone: "main", visible: true }),
  Object.freeze({ id: "dock_phone", zone: "main", visible: true }),
  Object.freeze({ id: "dock_applist", zone: "main", visible: true }),
]);

const BUILTIN_BY_ID = new Map(F510S_SIDEBAR_BUILTINS.map((item) => [item.id, item]));
const VEHICLE_BY_ID = new Map(F510S_SIDEBAR_VEHICLE_SHORTCUTS.map((item) => [item.id, item]));
const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;
const ITEM_KEYS = ["id", "zone", "visible", "icon", "action"];

function hasExactKeys(value, expected) {
  const keys = Object.keys(value).sort();
  const expectedKeys = [...expected].sort();
  return keys.length === expectedKeys.length
    && keys.every((key, index) => key === expectedKeys[index]);
}

function isAppReference(value) {
  return typeof value === "string" && value.startsWith("app:")
    && PACKAGE_PATTERN.test(value.slice("app:".length));
}

function parseBuiltin(raw, descriptor) {
  if (!hasExactKeys(raw, ITEM_KEYS)
      || raw.zone !== descriptor.zone
      || typeof raw.visible !== "boolean"
      || (raw.icon !== "original" && !isAppReference(raw.icon))
      || (raw.action !== "original" && raw.action !== "none"
        && !isAppReference(raw.action))) {
    return null;
  }
  return {
    id: descriptor.id,
    zone: descriptor.zone,
    visible: raw.visible,
    icon: raw.icon,
    action: raw.action,
  };
}

function parseCustom(raw) {
  if (!hasExactKeys(raw, ITEM_KEYS)
      || typeof raw.id !== "string"
      || !raw.id.startsWith("custom:")
      || raw.zone !== "main"
      || typeof raw.visible !== "boolean") {
    return null;
  }
  const packageName = raw.id.slice("custom:".length);
  if (!PACKAGE_PATTERN.test(packageName)
      || !isAppReference(raw.icon)
      || (raw.action !== "none" && !isAppReference(raw.action))) {
    return null;
  }
  return {
    id: `custom:${packageName}`,
    zone: "main",
    visible: raw.visible,
    icon: raw.icon,
    action: raw.action,
  };
}

function parseVehicleShortcut(raw, descriptor) {
  if (!hasExactKeys(raw, ITEM_KEYS)
      || raw.zone !== "main"
      || typeof raw.visible !== "boolean"
      || raw.icon !== descriptor.id
      || raw.action !== descriptor.id) {
    return null;
  }
  return {
    id: descriptor.id,
    zone: "main",
    visible: raw.visible,
    icon: descriptor.id,
    action: descriptor.id,
  };
}

export function parseF510sSidebarConfig(value) {
  let raw = value;
  if (typeof raw === "string") {
    if (!raw || raw === "off") return null;
    try {
      raw = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)
      || !hasExactKeys(raw, ["version", "items"])
      || raw.version !== 1 || !Array.isArray(raw.items)) {
    return null;
  }

  const seen = new Set();
  const builtins = new Map();
  const items = [];
  let customCount = 0;
  for (const rawItem of raw.items) {
    if (!rawItem || typeof rawItem !== "object" || Array.isArray(rawItem)
        || typeof rawItem.id !== "string" || seen.has(rawItem.id)) {
      return null;
    }
    seen.add(rawItem.id);
    const descriptor = BUILTIN_BY_ID.get(rawItem.id);
    const vehicle = VEHICLE_BY_ID.get(rawItem.id);
    const item = descriptor ? parseBuiltin(rawItem, descriptor)
      : vehicle ? parseVehicleShortcut(rawItem, vehicle) : parseCustom(rawItem);
    if (item === null) return null;
    if (descriptor) {
      builtins.set(item.id, item);
    } else {
      customCount += 1;
      if (customCount > F510S_SIDEBAR_MAX_CUSTOM_ITEMS) return null;
    }
    items.push(item);
  }
  return builtins.size === F510S_SIDEBAR_BUILTINS.length
    ? { version: 1, items } : null;
}

export function canonicalF510sSidebarConfig(value) {
  const parsed = parseF510sSidebarConfig(value);
  return parsed === null ? null : JSON.stringify(parsed);
}

export function f510sSidebarConfigSummary(value) {
  const parsed = parseF510sSidebarConfig(value);
  if (parsed === null) return null;
  let visible = 0;
  let custom = 0;
  for (const item of parsed.items) {
    if (item.visible) visible += 1;
    if (item.id.startsWith("custom:")) custom += 1;
  }
  return { total: parsed.items.length, visible, custom };
}

export function defaultF510sSidebarConfig() {
  const items = F510S_SIDEBAR_BUILTINS.map((item) => ({
    id: item.id,
    zone: item.zone,
    visible: item.visible,
    icon: "original",
    action: "original",
  }));
  items.push({
    id: "vehicle:camp_mode",
    zone: "main",
    visible: true,
    icon: "vehicle:camp_mode",
    action: "vehicle:camp_mode",
  });
  return JSON.stringify({
    version: 1,
    items,
  });
}

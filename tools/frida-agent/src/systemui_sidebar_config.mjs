export const SIDEBAR_MAX_CUSTOM_ITEMS = 4;

export const SIDEBAR_VEHICLE_SHORTCUTS = Object.freeze([
  Object.freeze({ id: "vehicle:fog_lamp" }),
  Object.freeze({ id: "vehicle:trunk" }),
  Object.freeze({ id: "vehicle:camp_mode" }),
]);

export const SIDEBAR_BUILTINS = Object.freeze([
  Object.freeze({ id: "navigation_user_center", zone: "top", visible: true }),
  Object.freeze({ id: "navigation_carset", zone: "main", visible: true }),
  Object.freeze({ id: "navigation_navi", zone: "main", visible: true }),
  Object.freeze({ id: "navigation_360", zone: "main", visible: true }),
  Object.freeze({ id: "navigation_media", zone: "main", visible: true }),
  Object.freeze({ id: "navigation_phone", zone: "main", visible: true }),
  Object.freeze({ id: "navigation_app_list", zone: "main", visible: true }),
  Object.freeze({ id: "navigation_linkapp", zone: "main", visible: false }),
  Object.freeze({ id: "navigation_exhibition", zone: "main", visible: false }),
  Object.freeze({ id: "navigation_home", zone: "bottom", visible: false }),
]);

const BUILTIN_BY_ID = new Map(SIDEBAR_BUILTINS.map((item) => [item.id, item]));
const VEHICLE_SHORTCUT_BY_ID = new Map(
  SIDEBAR_VEHICLE_SHORTCUTS.map((item) => [item.id, item]),
);
const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;
const ITEM_KEYS = ["id", "zone", "visible", "icon", "action"];

function hasExactKeys(value, expected) {
  const keys = Object.keys(value).sort();
  const sortedExpected = [...expected].sort();
  return keys.length === sortedExpected.length
    && keys.every((key, index) => key === sortedExpected[index]);
}

function isAppReference(value) {
  return typeof value === "string" && value.startsWith("app:")
    && PACKAGE_PATTERN.test(value.slice(4));
}

function parseBuiltin(raw, descriptor) {
  if (!hasExactKeys(raw, ITEM_KEYS)
      || raw.zone !== descriptor.zone
      || typeof raw.visible !== "boolean") {
    return null;
  }
  if (raw.icon !== "original" && !isAppReference(raw.icon)) return null;
  if (raw.action !== "original" && raw.action !== "none"
      && !isAppReference(raw.action)) return null;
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

export function parseSidebarConfig(value) {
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
  const mainItems = [];
  let customCount = 0;
  for (const rawItem of raw.items) {
    if (!rawItem || typeof rawItem !== "object" || Array.isArray(rawItem)
        || typeof rawItem.id !== "string" || seen.has(rawItem.id)) {
      return null;
    }
    seen.add(rawItem.id);
    const descriptor = BUILTIN_BY_ID.get(rawItem.id);
    const vehicleShortcut = VEHICLE_SHORTCUT_BY_ID.get(rawItem.id);
    const item = descriptor ? parseBuiltin(rawItem, descriptor)
      : vehicleShortcut ? parseVehicleShortcut(rawItem, vehicleShortcut)
        : parseCustom(rawItem);
    if (item === null) return null;
    if (descriptor) {
      builtins.set(item.id, item);
    } else if (!vehicleShortcut) {
      customCount += 1;
      if (customCount > SIDEBAR_MAX_CUSTOM_ITEMS) return null;
    }
    if (item.zone === "main") mainItems.push(item);
  }
  if (builtins.size !== SIDEBAR_BUILTINS.length) return null;
  return {
    version: 1,
    items: [
      builtins.get("navigation_user_center"),
      ...mainItems,
      builtins.get("navigation_home"),
    ],
  };
}

export function canonicalSidebarConfig(value) {
  const parsed = parseSidebarConfig(value);
  return parsed === null ? null : JSON.stringify(parsed);
}

export function sidebarConfigSummary(value) {
  const parsed = parseSidebarConfig(value);
  if (parsed === null) return null;
  let visible = 0;
  let custom = 0;
  for (const item of parsed.items) {
    if (item.visible) visible += 1;
    if (item.id.startsWith("custom:")) custom += 1;
  }
  return { total: parsed.items.length, visible, custom };
}

export function defaultSidebarConfig() {
  const items = SIDEBAR_BUILTINS.map((item) => ({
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

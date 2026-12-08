export type F510cSidebarItem = {
  id: string;
  zone: "main";
  visible: boolean;
  icon: string;
  action: string;
};

export type F510cSidebarConfig = {
  version: 1;
  items: F510cSidebarItem[];
};

export const F510C_SIDEBAR_MAX_CUSTOM_ITEMS: number;
export const F510C_SIDEBAR_BUILTINS: ReadonlyArray<Readonly<{
  id: string;
  zone: "main";
  visible: boolean;
}>>;
export function parseF510cSidebarConfig(
  value: unknown,
): F510cSidebarConfig | null;
export function canonicalF510cSidebarConfig(value: unknown): string | null;
export function f510cSidebarConfigSummary(
  value: unknown,
): { total: number; visible: number; custom: number } | null;
export function defaultF510cSidebarConfig(): string;

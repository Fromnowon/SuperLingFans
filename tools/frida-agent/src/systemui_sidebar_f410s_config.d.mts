export type F410sSidebarItem = {
  id: string;
  zone: "main";
  visible: boolean;
  icon: string;
  action: string;
};

export type F410sSidebarConfig = {
  version: 1;
  items: F410sSidebarItem[];
};

export const F410S_SIDEBAR_MAX_CUSTOM_ITEMS: number;
export const F410S_SIDEBAR_BUILTINS: ReadonlyArray<Readonly<{
  id: string;
  zone: "main";
  visible: boolean;
}>>;
export function parseF410sSidebarConfig(
  value: unknown,
): F410sSidebarConfig | null;
export function canonicalF410sSidebarConfig(value: unknown): string | null;
export function f410sSidebarConfigSummary(
  value: unknown,
): { total: number; visible: number; custom: number } | null;
export function defaultF410sSidebarConfig(): string;

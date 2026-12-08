export type F510sSidebarItem = {
  id: string;
  zone: "main";
  visible: boolean;
  icon: string;
  action: string;
};

export type F510sSidebarConfig = {
  version: 1;
  items: F510sSidebarItem[];
};

export const F510S_SIDEBAR_MAX_CUSTOM_ITEMS: number;
export const F510S_SIDEBAR_BUILTINS: ReadonlyArray<Readonly<{
  id: string;
  zone: "main";
  visible: boolean;
}>>;
export function parseF510sSidebarConfig(
  value: unknown,
): F510sSidebarConfig | null;
export function canonicalF510sSidebarConfig(value: unknown): string | null;
export function f510sSidebarConfigSummary(
  value: unknown,
): { total: number; visible: number; custom: number } | null;
export function defaultF510sSidebarConfig(): string;

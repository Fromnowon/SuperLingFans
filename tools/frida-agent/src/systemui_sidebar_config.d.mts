export type SidebarZone = "top" | "main" | "bottom";
export type SidebarItem = {
  id: string;
  zone: SidebarZone;
  visible: boolean;
  icon: string;
  action: string;
};
export type SidebarConfig = { version: 1; items: SidebarItem[] };

export const SIDEBAR_MAX_CUSTOM_ITEMS: number;
export const SIDEBAR_BUILTINS: ReadonlyArray<Readonly<{
  id: string;
  zone: SidebarZone;
  visible: boolean;
}>>;
export function parseSidebarConfig(value: unknown): SidebarConfig | null;
export function canonicalSidebarConfig(value: unknown): string | null;
export function sidebarConfigSummary(value: unknown): {
  total: number;
  visible: number;
  custom: number;
} | null;
export function defaultSidebarConfig(): string;

import { TransitionView } from "./system_alert_activityview_transition.js";
import { PickerGeometry } from "./system_alert_activityview_picker.js";
import { LaunchTarget } from "./system_alert_activityview_targets.js";
import { OverlayWindowChrome } from "./system_alert_activityview_window.js";
import { OverlayPopupMenu } from "./system_alert_activityview_menu.js";
import { EmbeddedActivityHost } from "./system_alert_activityview_host.js";

export const MAX_OVERLAY_INSTANCES = 3;

export interface OverlayInstance {
  id: number;
  target: LaunchTarget;
  geometry: PickerGeometry;
  density: number;
  displayId: number;
  root: any | null;
  windowParams: any | null;
  activityView: EmbeddedActivityHost | null;
  callback: any | null;
  listeners: any[];
  transition: TransitionView | null;
  chrome: OverlayWindowChrome | null;
  menu: OverlayPopupMenu | null;
  closePending: boolean;
  launchPending: boolean;
  transactionId: number;
  closeHandler: any | null;
  closeRunnable: any | null;
}

let nextInstanceId = 1;

export function createOverlayInstance(
  target: LaunchTarget,
  geometry: PickerGeometry,
  density: number,
  transactionId: number,
): OverlayInstance {
  return {
    id: nextInstanceId++,
    target,
    geometry,
    density,
    displayId: -1,
    root: null,
    windowParams: null,
    activityView: null,
    callback: null,
    listeners: [],
    transition: null,
    chrome: null,
    menu: null,
    closePending: false,
    launchPending: true,
    transactionId,
    closeHandler: null,
    closeRunnable: null,
  };
}

export function removeOverlayInstance(
  instances: OverlayInstance[],
  instance: OverlayInstance,
): void {
  const index = instances.indexOf(instance);
  if (index >= 0) {
    instances.splice(index, 1);
  }
}

export function hasTargetPackage(
  instances: OverlayInstance[],
  packageName: string,
  except: OverlayInstance | null = null,
): boolean {
  return instances.some((instance) => instance !== except
    && instance.target.packageName === packageName);
}

import Java from "frida-java-bridge";

const REAR_DOOR_PANEL_ID = "dock_rear_door_panel";
const REAR_DOOR_BUTTON_ID = "dock_rear_door";

export type RearDoorConfirmationConfig = {
  log: (message: string) => void;
  isHookEnabled: () => boolean;
  findNavigationBarView: () => any | null;
  installFlag: string;
  listenersKey: string;
  listenerClassPrefix: string;
  windowType: number;
};

export type RearDoorConfirmationForwarder = {
  install: () => void;
};

export function createRearDoorConfirmationForwarder(
  config: RearDoorConfirmationConfig,
): RearDoorConfirmationForwarder {
  let dialogShowing = false;
  let confirmBypass = false;

  function safeBoolean(block: () => boolean): boolean {
    try {
      return Boolean(block());
    } catch {
      return false;
    }
  }

  function readResourceName(view: any): string {
    try {
      const id = Number(view.getId());
      return id > 0 ? String(view.getResources().getResourceName(id)) : "";
    } catch {
      return "";
    }
  }

  function matchesResourceId(view: any, resourceId: string): boolean {
    const resourceName = readResourceName(view);
    return resourceName === resourceId || resourceName.endsWith(`/${resourceId}`);
  }

  function isRearDoorTarget(view: any): boolean {
    return matchesResourceId(view, REAR_DOOR_PANEL_ID)
      || matchesResourceId(view, REAR_DOOR_BUTTON_ID);
  }

  function findViewByResourceId(root: any, resourceId: string): any | null {
    const ViewGroup = Java.use("android.view.ViewGroup");
    function visit(view: any): any | null {
      if (view === null || view === undefined) {
        return null;
      }
      if (matchesResourceId(view, resourceId)) {
        return view;
      }
      try {
        const group = Java.cast(view, ViewGroup);
        const childCount = Number(group.getChildCount());
        for (let index = 0; index < childCount; index += 1) {
          const result = visit(group.getChildAt(index));
          if (result !== null) {
            return result;
          }
        }
      } catch {
        // Leaf views are expected.
      }
      return null;
    }
    return visit(root);
  }

  function hasClickListener(view: any): boolean {
    return safeBoolean(() => view.hasOnClickListeners());
  }

  function resolveCurrentClickTarget(): { view: any; target: string } | null {
    const navigationBarView = config.findNavigationBarView();
    if (navigationBarView === null) {
      config.log("rear_door_confirm_forward_failed reason=navigation_bar_missing");
      return null;
    }
    const panel = findViewByResourceId(navigationBarView, REAR_DOOR_PANEL_ID);
    const button = findViewByResourceId(navigationBarView, REAR_DOOR_BUTTON_ID);
    if (panel !== null && hasClickListener(panel)) {
      return { view: panel, target: REAR_DOOR_PANEL_ID };
    }
    if (button !== null && hasClickListener(button)) {
      return { view: button, target: REAR_DOOR_BUTTON_ID };
    }
    if (panel === null && button === null) {
      config.log("rear_door_confirm_forward_failed reason=target_missing");
    } else {
      config.log("rear_door_confirm_forward_failed reason=click_listener_missing");
    }
    return null;
  }

  function validateClickTarget(view: any): string | null {
    if (!safeBoolean(() => view.isAttachedToWindow())) {
      return "target_detached";
    }
    if (!safeBoolean(() => view.isShown())) {
      return "target_not_shown";
    }
    if (!safeBoolean(() => view.isEnabled())) {
      return "target_disabled";
    }
    if (!safeBoolean(() => view.isClickable())) {
      return "target_not_clickable";
    }
    if (!hasClickListener(view)) {
      return "click_listener_missing";
    }
    return null;
  }

  function clearConfirmation(): void {
    dialogShowing = false;
  }

  function dispatchConfirmedClick(): void {
    clearConfirmation();
    const target = resolveCurrentClickTarget();
    if (target === null) {
      return;
    }
    const invalidReason = validateClickTarget(target.view);
    if (invalidReason !== null) {
      config.log(
        `rear_door_confirm_forward_failed reason=${invalidReason} target=${target.target}`,
      );
      return;
    }
    confirmBypass = true;
    try {
      const handled = Boolean(target.view.performClick());
      config.log(`rear_door_confirm_perform_click handled=${handled} target=${target.target}`);
    } catch (error) {
      config.log(
        `rear_door_confirm_forward_failed reason=perform_click_exception ` +
          `target=${target.target} error=${error}`,
      );
    } finally {
      confirmBypass = false;
    }
  }

  function ensureDialogListeners(): { positive: any; negative: any; cancel: any } {
    const globals = globalThis as Record<string, any>;
    const cached = globals[config.listenersKey];
    if (cached !== undefined) {
      return cached;
    }
    const OnClickListener = Java.use("android.content.DialogInterface$OnClickListener");
    const OnCancelListener = Java.use("android.content.DialogInterface$OnCancelListener");
    const positiveClass = Java.registerClass({
      name: `${config.listenerClassPrefix}Positive${Process.id}`,
      implements: [OnClickListener],
      methods: {
        onClick(_dialog: any, _which: number): void {
          dispatchConfirmedClick();
        },
      },
    });
    const negativeClass = Java.registerClass({
      name: `${config.listenerClassPrefix}Negative${Process.id}`,
      implements: [OnClickListener],
      methods: {
        onClick(_dialog: any, _which: number): void {
          clearConfirmation();
          config.log("rear_door_confirmation_cancelled");
        },
      },
    });
    const cancelClass = Java.registerClass({
      name: `${config.listenerClassPrefix}Cancel${Process.id}`,
      implements: [OnCancelListener],
      methods: {
        onCancel(_dialog: any): void {
          clearConfirmation();
          config.log("rear_door_confirmation_dismissed");
        },
      },
    });
    const listeners = {
      positive: positiveClass.$new(),
      negative: negativeClass.$new(),
      cancel: cancelClass.$new(),
    };
    globals[config.listenersKey] = listeners;
    return listeners;
  }

  function showConfirmation(view: any): boolean {
    if (dialogShowing) {
      config.log("rear_door_confirmation_ignored reason=already_showing");
      return true;
    }
    try {
      const AlertDialogBuilder = Java.use("android.app.AlertDialog$Builder");
      const StringClass = Java.use("java.lang.String");
      const WindowManagerLayoutParams = Java.use("android.view.WindowManager$LayoutParams");
      const listeners = ensureDialogListeners();
      const builder = AlertDialogBuilder.$new(view.getContext());
      builder.setTitle(StringClass.$new("确认打开后备箱？"));
      builder.setMessage(StringClass.$new("请确认车辆周围安全"));
      builder.setNegativeButton(StringClass.$new("取消"), listeners.negative);
      builder.setPositiveButton(StringClass.$new("打开"), listeners.positive);
      const dialog = builder.create();
      dialog.setCanceledOnTouchOutside(true);
      dialog.setOnCancelListener(listeners.cancel);
      const window = dialog.getWindow();
      if (window !== null) {
        window.setType(config.windowType);
      }
      dialogShowing = true;
      dialog.show();
      if (window !== null) {
        window.setLayout(620, WindowManagerLayoutParams.WRAP_CONTENT.value);
      }
      config.log("rear_door_confirmation_shown");
      return true;
    } catch (error) {
      clearConfirmation();
      config.log(`rear_door_confirmation_failed error=${error}`);
      return true;
    }
  }

  function install(): void {
    const globals = globalThis as Record<string, unknown>;
    if (globals[config.installFlag] === true) {
      return;
    }
    const View = Java.use("android.view.View");
    const performClick = View.performClick.overload();
    performClick.implementation = function (): boolean {
      if (!config.isHookEnabled() || confirmBypass || !isRearDoorTarget(this)) {
        return Boolean(performClick.call(this));
      }
      return showConfirmation(this);
    };
    const dispatchTouchEvent = View.dispatchTouchEvent.overload("android.view.MotionEvent");
    dispatchTouchEvent.implementation = function (event: any): boolean {
      if (!config.isHookEnabled() || confirmBypass || !isRearDoorTarget(this)) {
        return Boolean(dispatchTouchEvent.call(this, event));
      }
      const MotionEvent = Java.use("android.view.MotionEvent");
      if (Number(event.getActionMasked()) === MotionEvent.ACTION_UP.value) {
        showConfirmation(this);
      }
      return true;
    };
    globals[config.installFlag] = true;
    config.log(
      "hook_installed View.performClick/dispatchTouchEvent rear_door_confirmation",
    );
  }

  return { install };
}

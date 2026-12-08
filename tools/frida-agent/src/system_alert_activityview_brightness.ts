import Java from "frida-java-bridge";

export type BrightnessCalibrationLog = (message: string) => void;

const SCREEN_BRIGHTNESS_KEY = "screen_brightness";
const CALIBRATION_DELAY_MS = 1000;
const RESTORE_DELAY_MS = 100;

let calibrationEnabled = false;
let calibrationSerial = 0;

export function configureBrightnessCalibration(enabled: boolean): void {
  calibrationEnabled = enabled;
}

export function readPreLaunchBrightness(
  context: any,
  log: BrightnessCalibrationLog,
): number {
  if (!calibrationEnabled) {
    return -1;
  }
  try {
    const SettingsSystem = Java.use("android.provider.Settings$System");
    const brightness = Number(SettingsSystem.getInt.overload(
      "android.content.ContentResolver", "java.lang.String", "int",
    ).call(SettingsSystem, context.getContentResolver(), SCREEN_BRIGHTNESS_KEY, -1));
    log(`brightness_calibration_read value=${brightness}`);
    return brightness;
  } catch (error) {
    log(`brightness_calibration_read_failed error=${error}`);
    return -1;
  }
}

export function scheduleBrightnessCalibration(
  context: any,
  originalBrightness: number,
  isCurrentSession: () => boolean,
  log: BrightnessCalibrationLog,
): any[] {
  if (!calibrationEnabled || originalBrightness < 0) {
    return [];
  }
  if (originalBrightness <= 1) {
    log(`brightness_calibration_skipped reason=minimum value=${originalBrightness}`);
    return [];
  }

  const Handler = Java.use("android.os.Handler");
  const Looper = Java.use("android.os.Looper");
  const handler = Handler.$new(Looper.getMainLooper());
  const serial = ++calibrationSerial;
  const CalibrateRunnable = Java.registerClass({
    name: `com.lingfans.probe.AlertActivityViewBrightnessCalibrate${Process.id}_${serial}`,
    implements: [Java.use("java.lang.Runnable")],
    methods: {
      run(): void {
        if (!isCurrentSession()) {
          log(`brightness_calibration_skipped reason=session_inactive serial=${serial}`);
          return;
        }
        const SettingsSystem = Java.use("android.provider.Settings$System");
        const resolver = context.getContentResolver();
        const calibrationValue = originalBrightness - 1;
        try {
          const calibrated = Boolean(SettingsSystem.putInt(
            resolver, SCREEN_BRIGHTNESS_KEY, calibrationValue));
          if (!calibrated) {
            log(`brightness_calibration_write_failed phase=calibrate value=${calibrationValue}`);
            return;
          }
          log(`brightness_calibration_applied value=${calibrationValue}`);
        } catch (error) {
          log(`brightness_calibration_write_failed phase=calibrate error=${error}`);
          return;
        }

        const RestoreRunnable = Java.registerClass({
          name: `com.lingfans.probe.AlertActivityViewBrightnessRestore${Process.id}_${serial}`,
          implements: [Java.use("java.lang.Runnable")],
          methods: {
            run(): void {
              try {
                const restored = Boolean(SettingsSystem.putInt(
                  resolver, SCREEN_BRIGHTNESS_KEY, originalBrightness));
                log(restored
                  ? `brightness_calibration_restored value=${originalBrightness}`
                  : `brightness_calibration_write_failed phase=restore value=${originalBrightness}`);
              } catch (error) {
                log(`brightness_calibration_write_failed phase=restore error=${error}`);
              }
            },
          },
        });
        handler.postDelayed(RestoreRunnable.$new(), RESTORE_DELAY_MS);
      },
    },
  });
  const runnable = CalibrateRunnable.$new();
  handler.postDelayed(runnable, CALIBRATION_DELAY_MS);
  log(`brightness_calibration_scheduled value=${originalBrightness}`
    + ` delay_ms=${CALIBRATION_DELAY_MS}`);
  return [handler, runnable];
}

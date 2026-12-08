import Java from "frida-java-bridge";

export type LyraUiState = "active" | "ending" | "background";

const UI_STATE_PROP = "debug.lf.lyra_suppress_ui_state";
const UI_SOURCE_PROP = "debug.lf.lyra_suppress_ui_source";
const UI_TS_PROP = "debug.lf.lyra_suppress_ui_ts";
const UI_PID_PROP = "debug.lf.lyra_suppress_ui_pid";
const UI_VERSION_PROP = "debug.lf.lyra_suppress_ui_version";

function safeSet(SystemProperties: any, name: string, value: string): void {
  try {
    SystemProperties.set(name, value.substring(0, 90));
  } catch {
  }
}

function elapsedRealtime(): string {
  try {
    const SystemClock = Java.use("android.os.SystemClock");
    return String(SystemClock.elapsedRealtime());
  } catch {
    return "0";
  }
}

export function publishLyraUiState(
  SystemProperties: any,
  version: string,
  state: LyraUiState,
  source: string
): void {
  safeSet(SystemProperties, UI_STATE_PROP, state);
  safeSet(SystemProperties, UI_SOURCE_PROP, source);
  safeSet(SystemProperties, UI_TS_PROP, elapsedRealtime());
  safeSet(SystemProperties, UI_PID_PROP, String(Process.id));
  safeSet(SystemProperties, UI_VERSION_PROP, version);
}

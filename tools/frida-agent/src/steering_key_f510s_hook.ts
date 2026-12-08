import { startSteeringKeyRuntime } from "./steering_key_runtime";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

startSteeringKeyRuntime({
  hookVersion: HOOK_VERSION,
  tag: "[LINGFANS_STEERING_KEY_F510S]",
  installedFlag: "__LINGFANS_STEERING_KEY_F510S_VERSION__",
});

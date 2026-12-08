import { startSteeringKeyRuntime } from "./steering_key_runtime";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

startSteeringKeyRuntime({
  hookVersion: HOOK_VERSION,
  tag: "[LINGFANS_STEERING_KEY_EQ100]",
  installedFlag: "__LINGFANS_STEERING_KEY_EQ100_VERSION__",
  profile: "EQ100",
});

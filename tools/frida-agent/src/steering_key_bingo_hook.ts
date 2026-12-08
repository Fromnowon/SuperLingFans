import { startSteeringKeyRuntime } from "./steering_key_runtime";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

startSteeringKeyRuntime({
  hookVersion: HOOK_VERSION,
  tag: "[LINGFANS_STEERING_KEY_BINGO]",
  installedFlag: "__LINGFANS_STEERING_KEY_BINGO_VERSION__",
  profile: "BINGO_SERIES",
});

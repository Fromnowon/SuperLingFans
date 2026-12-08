import { startSteeringHardKeyRuntime } from "./steering_hardkey_runtime";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

startSteeringHardKeyRuntime({
  hookVersion: HOOK_VERSION,
  tag: "[LINGFANS_STEERING_HARDKEY_HOOK]",
});

import { startSteeringVoiceKeyRuntime } from "./steering_voice_key_runtime";

const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";

startSteeringVoiceKeyRuntime({
  hookVersion: HOOK_VERSION,
  tag: "[LINGFANS_STEERING_VOICE_HOOK]",
});

export const MOOL_MODES = Object.freeze({
  auto: { id: "mool-auto", label: "MOOL Auto", description: "General-purpose requests", modelEnv: "AI_PROVIDER_MODEL" },
  quick: { id: "mool-quick", label: "MOOL Quick", description: "Short everyday requests", modelEnv: "MOOL_MODEL_QUICK" },
  balanced: { id: "mool-balanced", label: "MOOL Balanced", description: "Writing, learning and analysis", modelEnv: "MOOL_MODEL_BALANCED" },
  deep: { id: "mool-deep", label: "MOOL Deep Reasoning", description: "Multi-step reasoning", modelEnv: "MOOL_MODEL_DEEP" },
  code: { id: "mool-code", label: "MOOL Code", description: "Programming and code review", modelEnv: "MOOL_MODEL_CODE" }
});

const MODE_PREFIX = {
  auto: "AI_PROVIDER",
  quick: "MOOL_QUICK_PROVIDER",
  balanced: "MOOL_BALANCED_PROVIDER",
  deep: "MOOL_DEEP_PROVIDER",
  code: "MOOL_CODE_PROVIDER"
};

function modeConfig(mode, env) {
  const definition = MOOL_MODES[mode];
  if (!definition) return null;
  const prefix = MODE_PREFIX[mode];
  const baseUrl = env[`${prefix}_BASE_URL`] || env.AI_PROVIDER_BASE_URL;
  const apiKey = env[`${prefix}_API_KEY`] || env.AI_PROVIDER_API_KEY;
  const model = env[definition.modelEnv];
  if (!baseUrl || !apiKey || !model) return null;
  return { mode, id: definition.id, label: definition.label, baseUrl, apiKey, model };
}

export function listConfiguredModes(env = process.env) {
  return Object.keys(MOOL_MODES)
    .map((mode) => modeConfig(mode, env))
    .filter(Boolean)
    .map(({ id, label, mode }) => ({ id, label, mode, object: "model", owned_by: "mool-ai" }));
}

export function resolveMode(mode, env = process.env) {
  if (typeof mode !== "string" || !Object.hasOwn(MOOL_MODES, mode)) {
    return { ok: false, code: "unsupported_mode" };
  }
  const config = modeConfig(mode, env);
  return config ? { ok: true, config } : { ok: false, code: "mode_not_configured" };
}

export function getProviderEndpoint(baseUrl) {
  let base;
  try {
    base = new URL(baseUrl);
  } catch {
    throw new Error("Invalid provider URL");
  }
  if (base.username || base.password || base.search || base.hash) {
    throw new Error("Provider URL must not contain credentials, query parameters or fragments");
  }
  if (base.protocol !== "https:" && !(base.protocol === "http:" && ["localhost", "127.0.0.1"].includes(base.hostname))) {
    throw new Error("Provider URL must use HTTPS");
  }
  if (!base.pathname.endsWith("/")) base.pathname += "/";
  return new URL("chat/completions", base).href;
}

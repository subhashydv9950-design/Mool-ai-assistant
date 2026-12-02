import http from "node:http";

const MAX_BODY_BYTES = 32 * 1024;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const TEXT_MODES = ["auto", "quick", "balanced", "deep", "code"];
const MODE_ENV = {
  auto: "AI_PROVIDER_MODEL",
  quick: "MOOL_MODEL_QUICK",
  balanced: "MOOL_MODEL_BALANCED",
  deep: "MOOL_MODEL_DEEP",
  code: "MOOL_MODEL_CODE"
};

function getConfiguredModes(env) {
  return TEXT_MODES
    .filter((mode) => Boolean(env.AI_PROVIDER_BASE_URL && env.AI_PROVIDER_API_KEY && env[MODE_ENV[mode]]))
    .map((mode) => ({ id: `mool-${mode}`, object: "model", owned_by: "mool-ai" }));
}

function resolveModeModel(mode, env) {
  const key = MODE_ENV[mode];
  return key && env[key] ? env[key] : null;
}

function json(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Request body too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function validMessages(messages) {
  return Array.isArray(messages)
    && messages.length > 0
    && messages.length <= 40
    && messages.every((item) =>
      item && typeof item === "object"
      && ["system", "user", "assistant"].includes(item.role)
      && typeof item.content === "string"
      && item.content.length > 0
      && item.content.length <= 12_000
    );
}

function providerEndpoint(baseUrl) {
  const base = new URL(baseUrl);
  if (base.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(base.hostname)) {
    throw new Error("Provider URL must use HTTPS");
  }
  return new URL("chat/completions", base.href.endsWith("/") ? base : base.href + "/").href;
}

export function createApiServer({
  env = process.env,
  fetchImpl = fetch,
  clock = () => Date.now()
} = {}) {
  const origins = new Set((env.ALLOWED_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173")
    .split(",").map((value) => value.trim()).filter(Boolean));
  const buckets = new Map();

  return http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    if (origin && !origins.has(origin)) {
      json(res, 403, { error: { code: "origin_not_allowed", message: "Origin not allowed" } });
      return;
    }
    const cors = origin ? {
      "access-control-allow-origin": origin,
      "vary": "Origin",
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "content-type"
    } : {};

    if (req.method === "OPTIONS") {
      res.writeHead(204, cors);
      res.end();
      return;
    }

    const url = new URL(req.url || "/", "http://localhost");
    if (req.method === "GET" && url.pathname === "/health") {
      json(res, 200, {
        status: "ok",
        service: "mool-ai-api",
        aiProviderConfigured: Boolean(env.AI_PROVIDER_BASE_URL && env.AI_PROVIDER_API_KEY && env.AI_PROVIDER_MODEL),\n        configuredModes: getConfiguredModes(env).map((model) => model.id)
      }, cors);
      return;
    }

    if (req.method === "GET" && url.pathname === "/v1/models") {
      json(res, 200, { data: getConfiguredModes(env) }, cors);
      return;
    }

    if (req.method !== "POST" || url.pathname !== "/v1/chat/completions") {
      json(res, 404, { error: { code: "not_found", message: "Route not found" } }, cors);
      return;
    }

    const key = req.socket.remoteAddress || "unknown";
    const now = clock();
    const bucket = buckets.get(key);
    if (!bucket || now - bucket.startedAt >= WINDOW_MS) {
      buckets.set(key, { startedAt: now, count: 1 });
    } else if (bucket.count >= MAX_REQUESTS_PER_WINDOW) {
      json(res, 429, { error: { code: "rate_limited", message: "Too many requests; try again shortly" } }, cors);
      return;
    } else {
      bucket.count += 1;
    }

    let body;
    try {
      body = await readBody(req);
    } catch (error) {
      if (!res.headersSent) json(res, error.status || 400, {
        error: { code: "invalid_request", message: error.status === 413 ? "Request body too large" : "Request body must be valid JSON" }
      }, cors);
      return;
    }

    if (!validMessages(body?.messages)) {
      json(res, 400, { error: { code: "invalid_messages", message: "Provide 1–40 valid chat messages" } }, cors);
      return;
    }

    const mode = typeof body.mode === "string" ? body.mode : "auto";
    if (mode === "vision") {
      json(res, 501, { error: { code: "vision_not_implemented", message: "Vision requests require image-input support, which is not available yet" } }, cors);
      return;
    }
    if (!TEXT_MODES.includes(mode)) {
      json(res, 400, { error: { code: "unsupported_mode", message: "Choose a supported MOOL text mode" } }, cors);
      return;
    }

    const providerModel = resolveModeModel(mode, env);
    if (!env.AI_PROVIDER_BASE_URL || !env.AI_PROVIDER_API_KEY || !providerModel) {
      json(res, 503, { error: { code: "mode_not_configured", message: `The ${mode} mode is not configured on the server yet` } }, cors);
      return;
    }

    let endpoint;
    try {
      endpoint = providerEndpoint(env.AI_PROVIDER_BASE_URL);
    } catch {
      json(res, 500, { error: { code: "provider_configuration_error", message: "AI provider configuration is invalid" } }, cors);
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const upstream = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${env.AI_PROVIDER_API_KEY}`
        },
        body: JSON.stringify({
          model: providerModel,
          messages: body.messages,
          stream: false
        }),
        signal: controller.signal
      });
      if (!upstream.ok) {
        json(res, 502, { error: { code: "provider_error", message: "The AI provider could not complete this request" } }, cors);
        return;
      }
      const result = await upstream.json();
      const content = result?.choices?.[0]?.message?.content;
      if (typeof content !== "string") {
        json(res, 502, { error: { code: "invalid_provider_response", message: "The AI provider returned an unsupported response" } }, cors);
        return;
      }
      json(res, 200, {
        id: typeof result.id === "string" ? result.id : "mool-response",
        object: "chat.completion",
        model: `mool-${mode}`,
        choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }]
      }, cors);
    } catch (error) {
      json(res, 502, {
        error: {
          code: error.name === "AbortError" ? "provider_timeout" : "provider_unavailable",
          message: error.name === "AbortError" ? "The AI provider request timed out" : "The AI provider is temporarily unavailable"
        }
      }, cors);
    } finally {
      clearTimeout(timeout);
    }
  });
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const port = Number(process.env.PORT || 3000);
  const server = createApiServer();
  server.listen(port, "0.0.0.0", () => {
    process.stdout.write(`MOOL AI API listening on port ${port}\\n`);
  });
}

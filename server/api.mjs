import http from "node:http";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { getProviderEndpoint, listConfiguredModes, resolveMode } from "./model-engine.mjs";

const MAX_BODY_BYTES = 32 * 1024;
const MAX_PROVIDER_RESPONSE_BYTES = 1024 * 1024;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const MAX_RATE_BUCKETS = 5_000;

export function createRateLimiter({ clock = () => Date.now(), windowMs = WINDOW_MS, maxRequests = MAX_REQUESTS_PER_WINDOW, maxBuckets = MAX_RATE_BUCKETS } = {}) {
  const buckets = new Map();
  return {
    consume(key) {
      const now = clock();
      let bucket = buckets.get(key);
      if (bucket && now - bucket.startedAt >= windowMs) {
        buckets.delete(key);
        bucket = undefined;
      }
      if (!bucket) {
        for (const [address, item] of buckets) {
          if (now - item.startedAt >= windowMs) buckets.delete(address);
        }
        if (buckets.size >= maxBuckets) {
          const oldestKey = buckets.keys().next().value;
          if (oldestKey !== undefined) buckets.delete(oldestKey);
        }
        bucket = { startedAt: now, count: 0 };
        buckets.set(key, bucket);
      }
      if (bucket.count >= maxRequests) return true;
      bucket.count += 1;
      return false;
    },
    get size() {
      return buckets.size;
    }
  };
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
    let settled = false;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES && !settled) {
        settled = true;
        reject(Object.assign(new Error("Request body too large"), { status: 413 }));
        req.resume();
        return;
      }
      if (!settled) chunks.push(chunk);
    });
    req.on("end", () => {
      if (settled) return;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON"), { status: 400 }));
      }
    });
    req.on("error", (error) => {
      if (!settled) reject(error);
    });
  });
}

async function readProviderJson(response) {
  const contentType = String(response.headers.get("content-type") || "").split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    throw Object.assign(new Error("Provider returned a non-JSON response"), { code: "invalid_provider_response" });
  }
  const reader = response.body?.getReader();
  if (!reader) throw Object.assign(new Error("Provider response body is missing"), { code: "invalid_provider_response" });
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_PROVIDER_RESPONSE_BYTES) {
      await reader.cancel().catch(() => {});
      throw Object.assign(new Error("Provider response is too large"), { code: "provider_response_too_large" });
    }
    chunks.push(Buffer.from(value));
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Provider returned invalid JSON"), { code: "invalid_provider_response" });
  }
}

function validMessages(messages) {
  return Array.isArray(messages)
    && messages.length > 0
    && messages.length <= 40
    && messages.every((item) =>
      item && typeof item === "object" && !Array.isArray(item)
      && ["system", "user", "assistant"].includes(item.role)
      && typeof item.content === "string"
      && item.content.trim().length > 0
      && item.content.length <= 12_000
    );
}

export function createApiServer({
  env = process.env,
  fetchImpl = fetch,
  clock = () => Date.now()
} = {}) {
  const origins = new Set((env.ALLOWED_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173")
    .split(",").map((value) => value.trim()).filter(Boolean));
  const rateLimiter = createRateLimiter({ clock });

  const server = http.createServer({ maxHeaderSize: 16 * 1024 }, async (req, res) => {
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
        configuredModes: listConfiguredModes(env).map((item) => item.id)
      }, cors);
      return;
    }

    if (req.method === "GET" && url.pathname === "/v1/models") {
      json(res, 200, { object: "list", data: listConfiguredModes(env) }, cors);
      return;
    }

    if (req.method !== "POST" || url.pathname !== "/v1/chat/completions") {
      json(res, 404, { error: { code: "not_found", message: "Route not found" } }, cors);
      return;
    }

    if (String(req.headers["content-type"] || "").split(";", 1)[0].trim().toLowerCase() !== "application/json") {
      json(res, 415, { error: { code: "unsupported_media_type", message: "Content-Type must be application/json" } }, cors);
      return;
    }

    const key = req.socket.remoteAddress || "unknown";
    if (rateLimiter.consume(key)) {
      json(res, 429, { error: { code: "rate_limited", message: "Too many requests; try again shortly" } }, cors);
      return;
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

    const mode = body.mode === undefined ? "auto" : body.mode;
    if (mode === "vision") {
      json(res, 501, { error: { code: "vision_not_implemented", message: "Vision mode requires image input support and is not available yet" } }, cors);
      return;
    }
    const selection = resolveMode(mode, env);
    if (!selection.ok) {
      const status = selection.code === "unsupported_mode" ? 400 : 503;
      json(res, status, {
        error: {
          code: selection.code,
          message: selection.code === "unsupported_mode"
            ? "Choose a supported MOOL text mode"
            : `The ${mode} mode is not configured on the server yet`
        }
      }, cors);
      return;
    }

    let endpoint;
    try {
      endpoint = getProviderEndpoint(selection.config.baseUrl);
    } catch {
      json(res, 500, { error: { code: "provider_configuration_error", message: "AI provider configuration is invalid" } }, cors);
      return;
    }

    const controller = new AbortController();
    const abortUpstream = () => controller.abort();
    req.once("aborted", abortUpstream);
    res.once("close", () => {
      if (!res.writableEnded) abortUpstream();
    });
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const upstream = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${selection.config.apiKey}`
        },
        redirect: "error",
        body: JSON.stringify({
          model: selection.config.model,
          messages: body.messages,
          stream: false
        }),
        signal: controller.signal
      });
      if (!upstream.ok) {
        await upstream.body?.cancel().catch(() => {});
        json(res, 502, { error: { code: "provider_error", message: "The AI provider could not complete this request" } }, cors);
        return;
      }
      const result = await readProviderJson(upstream);
      const content = result?.choices?.[0]?.message?.content;
      if (typeof content !== "string") {
        json(res, 502, { error: { code: "invalid_provider_response", message: "The AI provider returned an unsupported response" } }, cors);
        return;
      }
      json(res, 200, {
        id: typeof result.id === "string" ? result.id : "mool-response",
        object: "chat.completion",
        model: selection.config.id,
        choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }]
      }, cors);
    } catch (error) {
      if (!res.destroyed && !res.writableEnded) {
        const code = error.name === "AbortError" ? "provider_timeout"
          : error.code === "provider_response_too_large" ? "provider_response_too_large"
            : error.code === "invalid_provider_response" ? "invalid_provider_response"
              : "provider_unavailable";
        const message = code === "provider_timeout" ? "The AI provider request timed out"
          : code === "provider_response_too_large" ? "The AI provider response exceeded the allowed size"
            : code === "invalid_provider_response" ? "The AI provider returned an unsupported response"
              : "The AI provider is temporarily unavailable";
        json(res, 502, { error: { code, message } }, cors);
      }
    } finally {
      clearTimeout(timeout);
      req.removeListener("aborted", abortUpstream);
    }
  });
  server.headersTimeout = 10_000;
  server.requestTimeout = 15_000;
  server.keepAliveTimeout = 5_000;
  server.maxHeadersCount = 100;
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    process.stderr.write("PORT must be an integer between 1 and 65535\n");
    process.exit(1);
  }
  const server = createApiServer();
  server.listen(port, "0.0.0.0", () => {
    process.stdout.write(`MOOL AI API listening on port ${port}\n`);
  });
  const shutdown = () => server.close(() => process.exit(0));
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

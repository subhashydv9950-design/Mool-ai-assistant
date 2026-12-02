import test from "node:test";
import assert from "node:assert/strict";
import { createApiServer } from "../server/api.mjs";
import { getProviderEndpoint, listConfiguredModes, resolveMode } from "../server/model-engine.mjs";

async function withServer(options, run) {
  const server = createApiServer(options);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

const baseEnv = {
  AI_PROVIDER_BASE_URL: "https://api.primary.example/v1",
  AI_PROVIDER_API_KEY: "server-primary-key",
  AI_PROVIDER_MODEL: "general-model"
};

test("health and model discovery expose configured mode names, never credentials or raw provider model IDs", async () => {
  await withServer({ env: { ...baseEnv, MOOL_MODEL_CODE: "private-code-model" } }, async (base) => {
    const [healthResponse, modelsResponse] = await Promise.all([fetch(base + "/health"), fetch(base + "/v1/models")]);
    const health = await healthResponse.json();
    const models = await modelsResponse.json();
    assert.deepEqual(health.configuredModes, ["mool-auto", "mool-code"]);
    assert.deepEqual(models.data.map((item) => item.id), ["mool-auto", "mool-code"]);
    assert.doesNotMatch(JSON.stringify({ health, models }), /server-primary-key|private-code-model|general-model/);
  });
});

test("chat endpoint refuses to fake a response when no provider is configured", async () => {
  await withServer({ env: {} }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })
    });
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.error.code, "mode_not_configured");
  });
});

test("mode resolution keeps raw provider IDs and keys server-side", () => {
  const selected = resolveMode("auto", baseEnv);
  assert.equal(selected.ok, true);
  assert.equal(selected.config.model, "general-model");
  assert.equal(selected.config.apiKey, "server-primary-key");
  assert.equal(resolveMode("untrusted-model", baseEnv).code, "unsupported_mode");
});

test("separate MOOL modes can route to separate compatible providers", async () => {
  let calls = [];
  await withServer({
    env: {
      ...baseEnv,
      MOOL_MODEL_CODE: "code-specialist",
      MOOL_CODE_PROVIDER_BASE_URL: "https://code.example/v1",
      MOOL_CODE_PROVIDER_API_KEY: "code-only-secret"
    },
    fetchImpl: async (url, options) => {
      calls.push({ url, options, body: JSON.parse(options.body) });
      return new Response(JSON.stringify({
        id: "upstream-id",
        choices: [{ message: { content: "Code mode response" } }]
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
  }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        mode: "code",
        model: "untrusted-client-model",
        messages: [{ role: "user", content: "Review this code" }]
      })
    });
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(calls[0].url, "https://code.example/v1/chat/completions");
    assert.equal(calls[0].body.model, "code-specialist");
    assert.equal(calls[0].options.headers.authorization, "Bearer code-only-secret");
    assert.equal(body.model, "mool-code");
  });
});

test("unconfigured mode never silently falls back to Auto", async () => {
  await withServer({ env: baseEnv }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: "deep", messages: [{ role: "user", content: "Think carefully" }] })
    });
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.error.code, "mode_not_configured");
  });
});

test("vision mode is explicitly unavailable until image input is implemented", async () => {
  await withServer({ env: {} }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: "vision", messages: [{ role: "user", content: "Describe this image" }] })
    });
    assert.equal(response.status, 501);
    assert.equal((await response.json()).error.code, "vision_not_implemented");
  });
});

test("invalid messages and unapproved origins are rejected", async () => {
  await withServer({ env: { ...baseEnv, ALLOWED_ORIGINS: "https://mool.example" } }, async (base) => {
    const invalid = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "system-admin", content: "no" }] })
    });
    assert.equal(invalid.status, 400);
    assert.equal((await invalid.json()).error.code, "invalid_messages");
    const blocked = await fetch(base + "/health", { headers: { origin: "https://evil.example" } });
    assert.equal(blocked.status, 403);
  });
});

test("provider URL validation requires HTTPS and rejects embedded credentials", () => {
  assert.equal(getProviderEndpoint("https://api.example/v1").toString(), "https://api.example/v1/chat/completions");
  assert.equal(getProviderEndpoint("http://localhost:8080/v1"), "http://localhost:8080/v1/chat/completions");
  assert.throws(() => getProviderEndpoint("http://api.example/v1"));
  assert.throws(() => getProviderEndpoint("ftp://localhost/v1"));
  assert.throws(() => getProviderEndpoint("https://user:pass@api.example/v1"));
});

test("chat endpoint rejects non-JSON content types", async () => {
  await withServer({ env: baseEnv }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "not json"
    });
    assert.equal(response.status, 415);
    assert.equal((await response.json()).error.code, "unsupported_media_type");
  });
});


test("HTTP server applies bounded header, request and keep-alive timeouts", () => {
  const server = createApiServer({ env: {} });
  assert.equal(server.headersTimeout, 10_000);
  assert.equal(server.requestTimeout, 15_000);
  assert.equal(server.keepAliveTimeout, 5_000);
  assert.equal(server.maxHeadersCount, 100);
  server.close();
});


test("rate limiter keeps its bucket store bounded under unique-client churn", async () => {
  let now = 1_000;
  const { createRateLimiter } = await import("../server/api.mjs");
  const limiter = createRateLimiter({ clock: () => now, maxBuckets: 3, maxRequests: 2, windowMs: 60_000 });
  assert.equal(limiter.consume("client-a"), false);
  assert.equal(limiter.consume("client-a"), false);
  assert.equal(limiter.consume("client-a"), true);
  limiter.consume("client-b");
  limiter.consume("client-c");
  limiter.consume("client-d");
  assert.equal(limiter.size, 3);
  now += 60_001;
  limiter.consume("client-e");
  assert.equal(limiter.size, 1);
});

test("chat endpoint rejects JSONP-like media types", async () => {
  await withServer({ env: baseEnv }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/jsonp" },
      body: "{}"
    });
    assert.equal(response.status, 415);
  });
});


test("API applies the per-client rate limit after the configured request allowance", async () => {
  await withServer({ env: {} }, async (base) => {
    const request = () => fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })
    });
    for (let index = 0; index < 20; index += 1) {
      const response = await request();
      assert.equal(response.status, 503);
      await response.arrayBuffer();
    }
    const limited = await request();
    assert.equal(limited.status, 429);
    assert.equal((await limited.json()).error.code, "rate_limited");
  });
});


test("provider redirects are disabled and valid JSON responses are accepted", async () => {
  let requestOptions;
  await withServer({
    env: baseEnv,
    fetchImpl: async (_url, options) => {
      requestOptions = options;
      return new Response(JSON.stringify({ choices: [{ message: { content: "Safe response" } }] }), {
        status: 200,
        headers: { "content-type": "application/json; charset=utf-8" }
      });
    }
  }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })
    });
    assert.equal(response.status, 200);
    assert.equal(requestOptions.redirect, "error");
  });
});

test("oversized provider responses are rejected before JSON parsing", async () => {
  await withServer({
    env: baseEnv,
    fetchImpl: async () => new Response("x".repeat(1024 * 1024 + 1), {
      status: 200,
      headers: { "content-type": "application/json" }
    })
  }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })
    });
    assert.equal(response.status, 502);
    assert.equal((await response.json()).error.code, "provider_response_too_large");
  });
});

test("provider JSONP-like content types are rejected", async () => {
  await withServer({
    env: baseEnv,
    fetchImpl: async () => new Response("{}", {
      status: 200,
      headers: { "content-type": "application/jsonp" }
    })
  }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })
    });
    assert.equal(response.status, 502);
    assert.equal((await response.json()).error.code, "invalid_provider_response");
  });
});

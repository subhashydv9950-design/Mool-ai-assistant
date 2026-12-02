import test from "node:test";
import assert from "node:assert/strict";
import { createApiServer } from "../server/api.mjs";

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

test("health endpoint never exposes provider credentials", async () => {
  await withServer({
    env: { AI_PROVIDER_BASE_URL: "https://api.example.test/v1", AI_PROVIDER_API_KEY: "secret-test-key", AI_PROVIDER_MODEL: "test-model" }
  }, async (base) => {
    const response = await fetch(base + "/health");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.aiProviderConfigured, true);
    assert.doesNotMatch(JSON.stringify(body), /secret-test-key|test-model/);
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
    assert.equal(body.error.code, "provider_not_configured");
  });
});

test("provider credentials stay server-side and client model overrides are ignored", async () => {
  let received;
  await withServer({
    env: {
      AI_PROVIDER_BASE_URL: "https://api.example.test/v1",
      AI_PROVIDER_API_KEY: "server-only-key",
      AI_PROVIDER_MODEL: "server-model"
    },
    fetchImpl: async (url, options) => {
      received = { url, options, body: JSON.parse(options.body) };
      return new Response(JSON.stringify({
        id: "upstream-id",
        choices: [{ message: { content: "Hello from the configured provider" } }]
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
  }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "attacker-selected-model", messages: [{ role: "user", content: "Hello" }] })
    });
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(received.body.model, "server-model");
    assert.equal(received.options.headers.authorization, "Bearer server-only-key");
    assert.equal(body.choices[0].message.content, "Hello from the configured provider");
    assert.equal(body.model, "mool-auto");
  });
});

test("chat endpoint validates message roles and content", async () => {
  await withServer({ env: {} }, async (base) => {
    const response = await fetch(base + "/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "system-admin", content: "no" }] })
    });
    const body = await response.json();
    assert.equal(response.status, 400);
    assert.equal(body.error.code, "invalid_messages");
  });
});

test("unapproved browser origins are rejected", async () => {
  await withServer({ env: { ALLOWED_ORIGINS: "https://mool.example" } }, async (base) => {
    const response = await fetch(base + "/health", { headers: { origin: "https://evil.example" } });
    assert.equal(response.status, 403);
  });
});

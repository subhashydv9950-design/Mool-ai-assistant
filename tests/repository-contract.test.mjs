import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const html = read("../index.html");
const app = read("../app.js");
const workflow = read("../.github/workflows/static-quality.yml");
const envExample = read("../.env.example");

test("the frontend clearly discloses that live AI is not connected", () => {
  assert.match(html, /Connect the secure AI engine to start live conversations/);
  assert.match(app, /Live AI responses are not connected yet/);
});

test("attachment URLs are restricted to HTTP and HTTPS", () => {
  assert.match(app, /function safeHttpUrl/);
  assert.match(app, /\["http:",\s*"https:"\]/);
});

test("local chat storage is explicitly browser-local", () => {
  assert.match(app, /localStorage\.setItem\(STORAGE_KEY/);
  assert.match(html, /Saved only in this browser on this device/);
});

test("CI runs the repository check and test scripts", () => {
  assert.match(workflow, /npm run check/);
  assert.match(workflow, /npm test/);
});

test("environment template contains placeholders, not live credentials", () => {
  assert.match(envExample, /AI_PROVIDER_API_KEY=/);
  assert.doesNotMatch(envExample, /sk-[A-Za-z0-9]{20,}/);
  assert.doesNotMatch(envExample, /AIza[A-Za-z0-9_-]{30,}/);
});

test("static integrity checker completes successfully", () => {
  const output = execFileSync(process.execPath, ["scripts/check-static.mjs"], {
    cwd: process.cwd(),
    encoding: "utf8"
  });
  assert.match(output, /Static checks passed/);
});

test("browser navigation keeps route and transient overlay state in history", () => {
  assert.match(app, /function getNavigationState\(\)/);
  assert.match(app, /window\.addEventListener\("popstate"/);
  assert.match(app, /function navigateRoute\(route,push=true\)/);
  assert.match(app, /function setOverlay\(name,open\)/);
  assert.match(app, /function syncNavigationUI\(\)/);
  assert.match(app, /settingsDialog.*cancel/s);
});

test("opening Settings from the sidebar does not queue a competing Back event", () => {
  assert.match(app, /data-coming-soon.*event\.preventDefault\(\);openSettings\(\)/);
});

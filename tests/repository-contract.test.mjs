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
  assert.match(app, /Live AI is not connected/);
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

test("unsent text, links, tool and mode are restored from per-tab session storage", () => {
  assert.match(app, /const DRAFT_KEY="mool-ai-draft-v1"/);
  assert.match(app, /function saveDraft\(\)/);
  assert.match(app, /function restoreDraft\(\)/);
  assert.match(app, /sessionStorage\.setItem\(DRAFT_KEY/);
  assert.match(app, /window\.addEventListener\("pagehide",saveDraft\)/);
  assert.match(app, /restoreRouteFromHistory\(\);restoreDraft\(\)/);
});

test("route changes clear transient overlays without leaving a stale overlay entry", () => {
  assert.match(app, /if\(nav\.overlays\.length\)\{writeNavigationState\(\{\.\.\.nav,route,overlays:\[\]\}\);syncNavigationUI\(\);return\}/);
});

test("native Android Back uses the official bundled Capacitor plugin bridge", () => {
  const bridge = read("../native-back.js");
  assert.match(app, /window\.MOOLNativeBack=\{handle:handleNativeAndroidBack\}/);
  assert.match(app, /function handleNativeAndroidBack\(event,appPlugin\)/);
  assert.match(app, /appPlugin\?\.exitApp\?\.\(\)/);
  assert.match(bridge, /import\(["']@capacitor\/core["']\)/);
  assert.match(bridge, /import\(["']@capacitor\/app["']\)/);
  assert.match(bridge, /getPlatform\?\.\(\)\s*===\s*["']android["']/);
  assert.match(bridge, /App\.addListener\(["']backButton["']/);
  assert.match(bridge, /handler\(event, App\)/);
});

test("Capacitor Android project setup is reproducible and keeps generated output out of source control", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const cap = JSON.parse(readFileSync(new URL("../capacitor.config.json", import.meta.url), "utf8"));
  const prep = readFileSync(new URL("../scripts/prepare-mobile.mjs", import.meta.url), "utf8");
  const ignore = readFileSync(new URL("../.gitignore", import.meta.url), "utf8");
  assert.equal(cap.appId, "com.moolai.assistant");
  assert.equal(cap.appName, "MOOL AI");
  assert.equal(cap.webDir, "www");
  assert.equal(cap.plugins.App.disableBackButtonHandler, true);
  assert.match(pkg.dependencies["@capacitor/android"], /^\^8\./);
  assert.match(pkg.dependencies["@capacitor/app"], /^\^8\./);
  assert.match(pkg.devDependencies["@capacitor/cli"], /^\^8\./);
  assert.match(pkg.scripts["android:add"], /mobile:prepare.*cap add android/);
  assert.match(prep, /bundle:\s*true/);
  assert.match(prep, /native-back\.js/);
  assert.match(ignore, /android\//);
  assert.match(ignore, /www\//);
});


test("mobile asset verification is part of the standard repository scripts", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const workflow = read("../.github/workflows/static-quality.yml");
  assert.match(pkg.scripts["check:mobile"], /check-mobile-build\.mjs/);
  assert.match(workflow, /npm run mobile:prepare && npm run check:mobile/);
});


test("local API scripts load an optional ignored .env file", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.match(pkg.scripts["api:start"], /--env-file-if-exists=\.env/);
  assert.match(pkg.scripts["api:dev"], /--env-file-if-exists=\.env/);
});


test("frontend bounds chat history to API request and message limits", () => {
  const app = read("../app.js");
  const html = read("../index.html");
  assert.match(app, /function buildRequestMessages\(chat,mode\)/);
  assert.match(app, /MAX_API_REQUEST_BYTES=28\*1024/);
  assert.match(app, /MAX_API_MESSAGES=40/);
  assert.match(app, /MAX_API_MESSAGE_CHARS=12000/);
  assert.match(html, /id="promptInput"[^>]*maxlength="12000"/);
});


test("keyboard users can skip navigation and see focus on controls", () => {
  const html = read("../index.html");
  const css = read("../styles.css");
  assert.match(html, /class="skip-link" href="#home"/);
  assert.match(css, /:where\(a,button,input,textarea,select,summary,\[tabindex\]\):focus-visible/);
  assert.match(css, /\.skip-link:focus\{transform:translateY\(0\)\}/);
  assert.match(css, /--focus-ring:/);
});

test("responsive layout declares supported breakpoints and accessibility fallbacks", () => {
  const css = read("../styles.css");
  assert.match(html, /name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/);
  assert.match(css, /@media\(max-width:1050px\)/);
  assert.match(css, /@media\(max-width:720px\)/);
  assert.match(css, /@media\(max-width:380px\)/);
  assert.match(css, /@media\(max-height:700px\) and \(max-width:720px\)/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(css, /\.sidebar\.open\{transform:translateX\(0\)\}/);
});

import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const required = ["index.html", "app.js", "styles.css", "favicon.svg", "native-back.js"];
const failures = [];

for (const file of required) {
  const source = resolve(root, file);
  const output = resolve(root, "www", file);
  try {
    if (readFileSync(source, "utf8") !== readFileSync(output, "utf8")) {
      failures.push(`www/${file} does not match the source asset`);
    }
  } catch {
    failures.push(`Missing generated mobile asset: www/${file}`);
  }
}

try {
  const bridgePath = resolve(root, "www", "native-back.js");
  const bridge = readFileSync(bridgePath, "utf8");
  if (statSync(bridgePath).size < 1000) failures.push("Bundled native bridge is unexpectedly small");
  if (!bridge.includes("backButton") || !bridge.includes("addListener")) {
    failures.push("Bundled native bridge does not contain the Capacitor Back listener");
  }
  if (bridge.includes('from "@capacitor/app"') || bridge.includes('from "@capacitor/core"')) {
    failures.push("Bundled native bridge still contains unresolved bare Capacitor imports");
  }
} catch {
  failures.push("Bundled native bridge is missing");
}

if (failures.length) {
  console.error("Mobile asset checks failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("Mobile asset checks passed: source assets copied and Capacitor Back bridge bundled.");
}

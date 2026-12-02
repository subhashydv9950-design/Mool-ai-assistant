import { cp, mkdir, access } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "www");
const required = ["index.html", "app.js", "styles.css", "favicon.svg", "native-back.js"];

for (const file of required) {
  await access(resolve(root, file));
}

await mkdir(output, { recursive: true });
for (const file of required) {
  await cp(resolve(root, file), resolve(output, file));
}

console.log("Prepared Capacitor web assets in www/.");

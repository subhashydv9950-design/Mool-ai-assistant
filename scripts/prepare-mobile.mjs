import { cp, mkdir, access } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";

const root = process.cwd();
const output = resolve(root, "www");
const required = ["index.html", "app.js", "config.js", "styles.css", "favicon.svg"];

for (const file of required) await access(resolve(root, file));
await mkdir(output, { recursive: true });
for (const file of required) await cp(resolve(root, file), resolve(output, file));

await build({
  entryPoints: [resolve(root, "native-back.js")],
  outfile: resolve(output, "native-back.js"),
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  sourcemap: false,
  minify: true
});

console.log("Prepared web assets and bundled Capacitor plugin bridge in www/.");

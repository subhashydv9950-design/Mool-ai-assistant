import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles.css", "utf8");
const js = readFileSync("app.js", "utf8");
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
const idSet = new Set(ids);
const anchors = [...html.matchAll(/href=["']#([^"']+)["']/g)].map((match) => match[1]);
const missingAnchors = anchors.filter((anchor) => !idSet.has(anchor));
const requiredIds = ["sidebar", "newChatButton", "promptInput", "sendButton", "modelSelect", "historyList", "historySearch", "conversation"];
const missingRequired = requiredIds.filter((id) => !idSet.has(id));
const cssOpen = (css.match(/{/g) || []).length;
const cssClose = (css.match(/}/g) || []).length;

if (duplicates.length) throw new Error(`Duplicate HTML IDs: ${duplicates.join(", ")}`);
if (missingAnchors.length) throw new Error(`Broken in-page links: ${missingAnchors.join(", ")}`);
if (missingRequired.length) throw new Error(`Missing required interface elements: ${missingRequired.join(", ")}`);
if (cssOpen !== cssClose) throw new Error(`CSS brace mismatch: ${cssOpen} opening vs ${cssClose} closing braces`);
if (!js.includes('localStorage')) throw new Error("Expected local chat history persistence was not found.");

console.log(`Static interface checks passed: ${ids.length} unique IDs, ${anchors.length} valid in-page links, CSS braces balanced.`);

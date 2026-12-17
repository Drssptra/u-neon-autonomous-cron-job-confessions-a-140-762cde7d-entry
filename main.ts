import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Sorry, I set it to every minute because I panicked: monthly felt lonely, so I gave your inbox 43,200 chances to feel loved.";
if (text.length > 140) throw new Error(`entry line is ${text.length} chars, limit is 140`);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);

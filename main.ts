// Late Again — Funniest One-Line Excuse
// Writes a single one-line excuse for being late to work to /output/entry.txt.
// Gate: UTF-8 text, 1 to 159 characters, not only whitespace, single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "A goose claimed the car park and I'm not arguing with a goose before coffee.";

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 159) {
  throw new Error(`entry is ${chars.length} characters, must be 1-159`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the validated entry");
}
console.log(`wrote entry.txt (${chars.length} characters)`);

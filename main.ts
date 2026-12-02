// Last Words at One Percent — a phone battery's final line at 1%.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: wry and a little petty — it dies doing what it loved.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tell the group chat I died doing what I loved: ignoring the low battery warning.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote entry.txt: ${LINE.length} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to ${outPath}`);

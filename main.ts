// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry.
// Node stdlib only, deterministic. Validates the single entry line
// against the gate (UTF-8, one line, 1-180 chars, not only whitespace)
// and writes it, exactly, to /output/entry.txt (OUTPUT_DIR override
// exists only for local testing; the grader runs with /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Full bars, no internet — my Wi-Fi kills the 2 a.m. upload at 47% and only works in one corner of the flat: my neighbour's.";

function fail(message) {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

// Gate validation, mirroring the sealed scorer in RULES.txt.
const bytes = Buffer.from(LINE, "utf8");
if (bytes.toString("utf8") !== LINE) fail("not valid UTF-8");
if (LINE.length < 1 || LINE.length > 180)
  fail(`length ${LINE.length} outside 1-180 chars`);
if (LINE.trim().length === 0) fail("only whitespace");
if (/[\r\n]/.test(LINE)) fail("more than one line");

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and re-validate what was written.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) fail("written entry differs from the line");
if (written.length < 1 || written.length > 180 || /[\r\n]/.test(written))
  fail("written entry fails the gate");

console.log(LINE);

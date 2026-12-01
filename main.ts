// One-Star Reviews of Planet Earth.
// Writes the entry: a single-line one-star review of Planet Earth,
// with no trailing newline, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. The mosquitoes take blood every night, pay no rent, and Earth calls the whole arrangement biodiversity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");

// Read-back self-check: the gate needs 1-159 chars, one line, no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== REVIEW) throw new Error("entry.txt does not match the review");
if (back.length < 1 || back.length > 159) throw new Error("entry.txt out of gate range");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
if (back.endsWith("\n")) throw new Error("entry.txt must not end with a newline");
if (back.trim().length === 0) throw new Error("entry.txt must not be only whitespace");

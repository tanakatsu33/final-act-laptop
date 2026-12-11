import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke has two beats: the setup (the laptop's eternal "1 minute remaining")
// and the kicker (it picked up the procrastination habit from its owner).
const SETUP = "Final act: showing '1 minute remaining' for the update you postponed 214 times";
const KICKER = "I learned it from you.";
const LINE = `${SETUP} — ${KICKER}`;

const MAX_CHARS = 120;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Refusing to write: entry is empty or whitespace-only.");
  }
  if (/[\r\n\u2028\u2029]/.test(line)) {
    throw new Error("Refusing to write: entry contains a line break.");
  }
  const chars = Array.from(line).length;
  if (chars > MAX_CHARS) {
    throw new Error(`Refusing to write: entry is ${chars} characters (max ${MAX_CHARS}).`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

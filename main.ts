import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line to my past self, moments before that trade: a name, a specific
// hour, and the concrete numbers that would have stopped it. No trailing
// newline, so the file holds exactly the entry text.
const entry =
  "Ravi, it's 2:47 a.m. — put the phone down. You're about to long $4,200 of SOL at $212 on 20x because you couldn't sleep, and by breakfast it's $178 and your rent money's gone.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly here rather than shipping an invalid entry.
if (entry.length < 1 || entry.length > 280 || !entry.trim()) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);

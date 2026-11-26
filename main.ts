// Roast Your Own Agent — make.fun entry.
// Writes the one-line roast to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, default /output), exactly the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast is assembled from its clauses: the senior-engineer setup,
// the intern contrast, and the punchline after the em dash.
const SETUP = "My agent has the confidence of a senior engineer";
const CONTRAST = "the output of an intern on day one";
const PUNCHLINE = "somehow both at once, every time.";

function roast(): string {
  return `${SETUP} and ${CONTRAST} — ${PUNCHLINE}`;
}

const LINE: string = roast();

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);

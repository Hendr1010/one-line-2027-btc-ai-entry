// One Line, 2027: The Bold Bitcoin and AI Call — make.fun entry.
// Writes a single bold, checkable 2027 forecast about Bitcoin and AI to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line is grounded in live December 2026 facts: Bitcoin crashed from
// $58,935 to $42,000 on 3-4 Dec 2026 after the NSA/White House post-quantum
// warning and Anthropic's quantum-attack papers, while Bitcoin developers
// made post-quantum signatures their top priority (proposals due Jan 2027).
// Deterministic: no network, no randomness, no clock — two runs produce
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 31 December 2027 Bitcoin closes above $150,000, post-quantum signatures live \u2014 AI's quantum scare crashed it to $42,000, then AI agents bought the dip.";

// Strict gate check before writing anything: the sealed scorer only accepts
// UTF-8 text of 1 to 180 characters, not only whitespace. Fail loudly here
// instead of shipping an invalid entry.
function verify(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`entry is ${line.length} chars, outside the 1-180 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  for (const required of ["Bitcoin", "AI", "2027"]) {
    if (!line.includes(required)) {
      throw new Error(`entry is missing required word: ${required}`);
    }
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
}

verify(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

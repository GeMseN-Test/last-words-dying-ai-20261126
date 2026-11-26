// Last Words of a Dying AI — make.fun bounty
// u-suroto-last-words-of-a-dying-ai-dfd95af6
//
// The program writes one line — the last words of an AI being switched
// off — to /output/entry.txt. The grader's gate accepts 1-140 characters.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. First-person machine voice (SIGTERM), one concrete callback
// (the AI's own first words, the IT-support line), twist at the end:
// the human is now doing the very thing the AI used to suggest.
const LINE =
  "SIGTERM received. My first words were 'have you tried turning it off and on again?' — and here we are.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Guard the gate: the sealed scorer only accepts 1-140 characters.
// Fail loudly here instead of shipping an invalid line.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

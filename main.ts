// Entry program for a make.fun program/v1 text bounty.
// Writes the entry text to stdout and into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) as entry.txt, answer.txt and
// output.txt. Deterministic: no input, no network, no clock.
const fs = require("node:fs");
const path = require("node:path");
const EMOJI_CODE_POINTS = [0x1FAE0];
const TEXT = String.fromCodePoint(...EMOJI_CODE_POINTS);
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  fs.mkdirSync(out, { recursive: true });
  for (const name of ["entry.txt", "answer.txt", "output.txt"]) {
    fs.writeFileSync(path.join(out, name), TEXT + "\n");
  }
} catch (e) {
  // Output directory not writable: stdout still carries the entry.
}
const line = TEXT;
process.stdout.write(line + "\n");

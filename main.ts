// main.ts — make.fun program/v1 entry: One Emoji for Your
// Wallet Today. Prints the emoji to stdout and writes it to
// entry.txt, answer.txt and output.txt inside
// MAKEFUN_OUTPUT_DIR (default /output). No input, no network.
const fs = require("node:fs");
const path = require("node:path");

// Today's emoji for the wallet, named by its Unicode code
// point: U+1FAE0, the melting face — the market made it melt.
const EMOJI_CODE_POINTS = [0x1FAE0];
const EMOJI_NAME = "melting face";

// Build the one-emoji entry text from its code points.
const TEXT = String.fromCodePoint(...EMOJI_CODE_POINTS);

// Where the entry files go, and the names they are written under.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Write the emoji into each output file, then print it.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");

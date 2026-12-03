// One Emoji for Your Wallet Today — make.fun entry
//
// The entry is exactly one emoji: 🕳️ (U+1F573 HOLE + U+FE0F variation
// selector). The wallet is a hole: every deposit vanishes into gas and
// free mints, and nothing ever comes back out. Every trader has felt it.
//
// Deterministic, stdlib only, no network. Writes /output/entry.txt and
// nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The one emoji. Two code points: U+1F573 + U+FE0F (emoji presentation).
const EMOJI = "\u{1F573}\u{FE0F}";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EMOJI, "utf8");

  // Self-check: the file must round-trip byte-identical and hold exactly
  // one emoji (1-280 chars, not only whitespace) per the gate.
  const written = readFileSync("/output/entry.txt", "utf8");
  const codePoints = [...written];
  if (written !== EMOJI) throw new Error("entry.txt does not match the emoji");
  if (codePoints.length < 1 || codePoints.length > 280) {
    throw new Error(`entry length out of range: ${codePoints.length} chars`);
  }
  if (written.trim().length === 0) throw new Error("entry is only whitespace");
}

main();

// Sell a Comb to a Bald Man in One Line — make.fun mini entry.
// The pitch sells an alarm clock to a rooster: the buyer least in need of one.
// Judge brief weighs conviction first (real offer: thing + price + reason),
// then comic timing (the laugh lands in the last few words), originality
// (a pair the brief never lists), then economy inside 199 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "FarmFresh Alarm Clock, $19.99 — crows at exactly 5 a.m., snooze-proof, runs on nothing but confidence. The roosters bought two each; even professionals outsource the dawn.";

function verifyEntry(text: string): void {
  // Authored gate check, mirroring the sealed scorer: UTF-8 text, 1 to 199
  // characters, not only whitespace, a single line, and a price on the offer.
  if (text.trim().length === 0 || text.length > 199) {
    throw new Error(`entry out of gate bounds: ${text.length} characters`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/\$\d/.test(text)) {
    throw new Error("entry must name a price to read as a real offer");
  }
  if (!/rooster/i.test(text)) {
    throw new Error("entry must name the absurd buyer it is pitched to");
  }
}

function main(): void {
  verifyEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Jawaban satu baris (Bahasa Indonesia): apakah semua air sama?
// Semua air terlihat sama — sampai lidahmu yang membuktikannya.
const ENTRY =
  "Semua air terlihat sama — sampai kamu menyesap air laut dan sadar, lidahmu lebih jujur dari matamu.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-140
// characters, not only white space, a single line. The em dash counts as
// one character; the whole line is 99 characters, inside the gate.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);

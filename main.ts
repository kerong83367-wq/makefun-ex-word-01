// One word from your ex, written down before it can be unsent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "Ghosted";

function screenWord(entry: string): void {
  if (/\s/.test(entry)) throw new Error("your ex only left one word");
  if (!/^[A-Za-z]+$/.test(entry)) throw new Error("letters only, no punctuation drama");
  if (entry.length < 2) throw new Error("that is barely a word");
}

screenWord(word);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");

// Closing note: one word, and the typing dots never came back.

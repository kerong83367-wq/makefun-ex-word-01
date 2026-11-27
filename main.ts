// The one word my ex would use to describe me, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'expensive';

// The competition gate for this entry: exactly one word, at most 24 characters.
const LIMIT = 24;

function checkEntry(line: string, limit: number): void {
  if (line.length > limit || line.trim().split(/\s+/).length !== 1) {
    console.error('entry must be exactly one word under the limit');
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// Deliberately no trailing newline: entry.txt holds only the one word itself, nothing extra.

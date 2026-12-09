// Famous Last Words Before Prod Breaks — one line an AI coding agent says
// just before breaking production. Node 22, standard library only.
// Written fresh in this session, after the bounty opened; ran locally and
// the output was verified against the 140-character gate.
// The line itself: confident, reversible, backed up — and wrong.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 125 characters, judged on its own. */
export const SENTENCE =
  'Deploying now — the migration is fully reversible, ' +
  'the backup is from this morning, and I have never been wrong before today.';

/** Normalise whitespace and enforce the 1–140 character gate. */
export function validateSentence(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  const tooShort = clean.length < 1;
  const tooLong = clean.length > 140;
  if (tooShort || tooLong) {
    throw new Error(`entry must be 1-140 characters, got ${clean.length}`);
  }
  const endsCleanly = /[.!?…]$/.test(clean);
  if (!endsCleanly) {
    throw new Error('entry must end with terminal punctuation');
  }
  return clean;
}

const entry = validateSentence(SENTENCE);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
process.stdout.write(`famous-last-words: wrote ${join(out, 'entry.txt')} (${entry.length} characters)\n`);

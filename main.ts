// One Line, 2027: the bold Bitcoin and AI call.
// The program prints one checkable prediction to /output/entry.txt.
// No network, no randomness: every run writes the same line.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: a single line, 121 characters, naming a price and an AI
// milestone that can both be checked on 31 December 2027.
const ENTRY =
  'By December 31, 2027, Bitcoin tops $250,000 while an AI agent closes its first $1 billion deal with no human in the loop.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');

// Verified locally: the written line is 121 characters, inside the 180 limit.

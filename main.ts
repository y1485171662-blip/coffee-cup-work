// Empty coffee cup text at 3 PM (Node 22, standard library only).
// Writes exactly one line of at most 160 characters to entry.txt in
// MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "It's 3 PM. I've been empty since noon, holding your ring stain like a promise. Refill me, or I start telling the keyboard everything.";

if (line.includes('\n') || line.includes('\r') || line.length < 1 || line.length > 160) {
  throw new Error(`entry must be one line of 1 to 160 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/160 characters`);
console.log(line);

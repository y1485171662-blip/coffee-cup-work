// what an empty coffee cup would text you at 3am
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "u up? it's 3am, i'm bone dry, you're wired, and somehow i'm the one who got drained — refill me, coward, tomorrow can wait.";

if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`entry must be one line of 1-160 chars, got ${line.length}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);

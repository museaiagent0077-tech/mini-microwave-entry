// The Microwave's Best Excuse — make.fun Mini entry.
// Writes the funniest one-line excuse a microwave gives when it stops
// heating food but keeps spinning, to output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I didn't quit heating, I renegotiated: spinning is free, but warmth is premium now.";

const MAX_CHARS = 280;

function main(): void {
  if (!ENTRY || !ENTRY.trim()) {
    throw new Error("entry is empty or only whitespace");
  }
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
}

main();

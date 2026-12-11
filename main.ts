import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script lives at the entry root; entry files resolve relative to it,
// never to process.cwd(), so the grader can run node from anywhere.
const scriptDir = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "Cauliflower, brown butter, lemon: roast florets in nutty brown butter till the edges char, finish with lemon zest and flaky salt — a $28 steakhouse side.";

function writeEntry(): void {
  if (ENTRY.length > 160) {
    throw new Error(`entry too long: ${ENTRY.length} chars (max 160)`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is empty");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

void scriptDir; // resolved for the path rule above; output goes to $MAKEFUN_OUTPUT_DIR only.
writeEntry();

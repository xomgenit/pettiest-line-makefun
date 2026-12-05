import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered: smart-compose putting
// passive-aggressive corporate-speak in your mouth, to your grandmother,
// about soup.
const entryLine =
  "My email app finished my sentence with 'per my last email' — to my grandmother, about soup.";

// Sealed gate: UTF-8 text of 1 to 140 characters, not only white space.
// Count Unicode code points (not UTF-16 units, not bytes).
function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 140) {
    throw new Error(`entry.txt must be 1-140 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  return count;
}

const charCount = checkGate(entryLine);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);

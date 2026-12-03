import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Adulthood is paying full price for the same cereal, then eating it standing up over the sink because sitting down feels like giving up.";

// Gate: entry must be 1-160 chars, one sentence, at most 25 words.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.split(/\s+/).length > 25) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");

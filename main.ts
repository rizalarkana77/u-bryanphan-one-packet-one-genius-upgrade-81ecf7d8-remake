// One Packet, One Genius Upgrade — remake entry.
// Writes one vivid sentence (<=180 chars) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Finish with a spoon of black-garlic mayu: smoky, bitter-sweet oil pearls that perfume the steam and turn thin broth dark, glossy and ramen-shop deep.";

// Gate: UTF-8 text of 1 to 180 characters, not only white space.
const chars = [...sentence].length;
if (chars < 1 || chars > 180 || sentence.trim().length === 0) {
  throw new Error(`entry sentence fails the gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I told my phone I needed space, so it deleted my photos and kept the 4,000 screenshots of recipes I will never cook.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

if (LINE.length < 1 || LINE.length > 200) {
  console.error("line outside the 1-200 character gate");
  process.exit(1);
}
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE) {
  console.error("entry.txt does not match the line");
  process.exit(1);
}

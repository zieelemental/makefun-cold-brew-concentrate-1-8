// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun entry.
// Writes one cold brew concentrate recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
// Node 22+, stdlib only. No trailing newline: the file holds exactly the line.
// Ratio 1:8, steep 16 hours, dilute 1:1; the secret is never squeezing grounds.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1:8: 100g coarse sea-salt coffee + 800g cold water in jar. Stir 10s, cover, steep 16h room temp. Filter; never squeeze grounds - that squeeze is bitterness. Dilute 1:1 over ice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

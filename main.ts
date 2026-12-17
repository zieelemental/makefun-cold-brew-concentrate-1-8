// Cold brew concentrate, ratio 1:8, steep 16h, dilute 1:1 over ice.
// Pro secret against bitterness: filter gently, never squeeze the grounds.
// Node 22+, stdlib only, no network, deterministic, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE: string = "1:8: 100g coarse sea-salt coffee + 800g cold water in jar. Stir 10s, cover, steep 16h room temp. Filter; never squeeze grounds - that squeeze is bitterness. Dilute 1:1 over ice.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // grader writes to /output
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8"); // exactly 177 characters

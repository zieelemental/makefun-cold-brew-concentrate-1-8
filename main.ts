// Cold brew concentrate 1:8, 16h steep, dilute 1:1, never squeeze grounds. Node 22+, stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "1:8: 100g coarse sea-salt coffee + 800g cold water in jar. Stir 10s, cover, steep 16h room temp. Filter; never squeeze grounds - that squeeze is bitterness. Dilute 1:1 over ice.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

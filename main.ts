import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Two stars: the Earthrise is magnificent, but my soup floated to a stranger's table and the waiter billed it as a sharing plate, then charged me for the oxygen I spent complaining.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");

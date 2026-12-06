import { mkdirSync as mkDirOxy, writeFileSync as wrFileOxy } from "node:fs";
const outDirOxy = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirOxy(outDirOxy, { recursive: true });
const reviewOxy = "Two stars: oxygen was billed at $45 a minute, so I ate seven courses in eleven minutes and remember none of them.";
wrFileOxy(`${outDirOxy}/entry.txt`, reviewOxy + "\n", "utf8");

import { mkdirSync as craterMk, writeFileSync as craterWr } from "node:fs";
const craterDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const craterText = "Three stars: the window-seat surcharge is pure theatre — the Earth hangs motionless in the Moon's sky, so my premium view was identical to every other seat's.";
craterMk(craterDir, { recursive: true });
craterWr(craterDir + "/entry.txt", craterText + "\n", "utf8");

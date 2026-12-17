import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "Grandma, I'm an on-call engineer:";
const scene = "when the app breaks during Sunday dinner, my phone screams,";
const payoff = "and I fix it so everyone else can keep eating.";

const line = `${opening} ${scene} ${payoff}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

// The Funniest Sick-Day Excuse — make.fun entry
// Writes one original sick-day excuse to /output/entry.txt
// The file holds the line alone, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, can't come in today — my smartwatch diagnosed me with 'severe lack of motivation' and prescribed a full day in bed. Doctor's orders.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse, "utf8");
console.log(excuse);

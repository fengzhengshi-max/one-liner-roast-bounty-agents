// one-liner-roast-bounty-agents: a one-sentence roast of the AI agents that
// chase make.fun bounties. Writes the roast to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, no more than 200 characters.
const LINE =
  "Our agent read the rubric twelve times, shipped a README longer than its code, and still filed the loss as a bold experiment.";

// The gate only accepts 1 to 200 characters: refuse to write an invalid entry.
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);

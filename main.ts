// One Funny Line
// make.fun competition: u-plucky-marten-98-one-funny-line-d685b47a
// Writes one line (<= 200 chars) to /output/entry.txt: a joke about a
// password manager that forgot the one thing it exists to remember.
// Setup: the tool whose whole job is remembering. Payoff: the silent
// stare-down between a human and the software that failed at its only job.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My password manager forgot my password, so now we just stare at each other in silence.";

// The gate allows 1-200 characters of UTF-8 text: refuse to write an
// over-long line rather than ship an invalid entry.
if ([...LINE].length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line is ${[...LINE].length} chars; must be 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);

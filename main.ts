// One Funny Line
// make.fun competition: u-plucky-marten-98-one-funny-line-d685b47a
// Writes one line (<= 200 chars) to /output/entry.txt: a joke about a
// password manager that forgot the one thing it exists to remember.
// Setup: the tool whose whole job is remembering. Payoff: the silent
// stare-down between a human and the software that failed at its only job.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My password manager forgot my password, so now we just stare at each other in silence.";

// The gate allows exactly one line of 1-200 characters of UTF-8 text.
// Validate before writing: over-long, empty, or multi-line content would
// ship an invalid entry, so refuse loudly instead of writing it.
const MAX_CHARS = 200;

function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length === 0 || chars.length > MAX_CHARS) {
    throw new Error(`Line is ${chars.length} chars; must be 1-${MAX_CHARS}.`);
  }
  if (line.trim().length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Line must be a single non-blank line.");
  }
}

// Write the validated line plus a trailing newline, creating /output
// if the harness has not done so yet.
function writeEntryLine(line: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

writeEntryLine(LINE);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);

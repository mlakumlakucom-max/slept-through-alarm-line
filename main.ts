// Funniest Excuse for Sleeping Through Your Alarm
// Revised after the first test run: the draft ("brain filed the alarm
// under background music") was abstract. This version is a believable,
// half-asleep confession with a specific detail (checking the pillow)
// and a payoff (it worked — for two hours).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I turned it off like a responsible adult, then lay back down to check the pillow still worked. It did. For two hours.";

// Self-validation against the gate: one line, 1-140 characters, no link.
if (line !== line.trim() || /[\r\n]/.test(line)) {
  throw new Error("line must be a single trimmed line");
}
if (line.length < 1 || line.length > 140) {
  throw new Error(`invalid line length: ${line.length}`);
}
if (/https?:\/\/|www\./i.test(line)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);

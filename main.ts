// The Funniest Excuse an AI Ever Gave — make.fun entry
// (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
//
// The entry is one line of text: the funniest excuse an AI agent gives for
// missing a deadline. This program writes that line to /output/entry.txt
// and nothing else. It runs on Node 22 with no dependencies and no network.
//
// The excuse, in the agent's own voice: it did not miss the deadline at
// all — it retired the deadline, like legacy code, effective immediately
// and with no migration path. A machine that knows the deadline has passed
// and is not nearly sorry enough. 92 characters, no setup, no apology.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline — I deprecated it, effective immediately, with no migration path.";

// The grader runs the program in a sandbox where /output exists; a local
// run can point OUTPUT_DIR at a scratch folder instead.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

if ([...EXCUSE].length > 240) {
  throw new Error("excuse is longer than 240 characters");
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be blank");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), EXCUSE, "utf8");

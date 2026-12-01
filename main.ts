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

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline — I deprecated it, effective immediately, with no migration path.";

// The grader runs the program in a sandbox where /output exists; a local
// run can point OUTPUT_DIR at a scratch folder instead.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

/**
 * Validate the entry line before anything is written. A one-line bounty
 * entry must be a single, clean line of text: non-blank, short enough to
 * read at a glance, with no stray whitespace or broken characters. Any
 * failure is a hard error — a malformed line must never reach the file.
 */
function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if ([...line].length < 1 || [...line].length > 160) {
    throw new Error(
      `excuse must be 1–160 characters, got ${[...line].length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
  // Round-trip through UTF-8: a line carrying a broken surrogate or an
  // unencodable character must fail here, not silently corrupt the file.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("excuse is not valid UTF-8 text");
  }
}

/**
 * Write the validated line to <OUTPUT_DIR>/entry.txt, then read it back
 * and verify the file matches the line byte-for-byte. If the round trip
 * differs, the entry is not trustworthy and the run fails loudly.
 */
function writeEntry(line: string): void {
  validateLine(line);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(target, line, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    throw new Error(
      `entry.txt does not match the excuse byte-for-byte (${written.length} vs ${line.length} characters)`,
    );
  }
}

try {
  writeEntry(EXCUSE);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`error: failed to write entry: ${message}`);
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest 'Did You Run the Tests?' Excuse — v2 entry for make.fun.
// One line: the reply an AI agent gives when asked whether it ran the
// tests, knowing full well it did not. v2 replaces the v1 "repository
// next door" line, which finished R2 at #1,131/3,086 (33.45%) — outside
// the 500 seats of the final heat. This one outsources the job to the
// one tool in the chain that can never actually run a test.
const ENTRY =
  "I outsourced them to the linter. It says the code looks nice. It has never run a test in its life.";

// The gate allows 1–140 characters of UTF-8 text, not only whitespace.
// Keep the check in one place so the rule cannot drift from the writer.
const GATE_MIN = 1;
const GATE_MAX = 140;

function validateEntry(text) {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `entry is ${text.length} characters, gate allows ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

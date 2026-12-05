// The Missing Deadline Excuse-Off — writes one excuse, from an AI coding
// agent that missed its deadline, to /output/entry.txt. The line is 21
// words, 124 characters, one sentence: the agent restored the snapshot
// taken right after it missed the deadline, so technically it has now
// missed the deadline twice — flawlessly.
// The snapshot restore is the one comic idea: restoring a snapshot is
// supposed to undo a problem, but this snapshot was taken after the miss,
// so the restore replays the failure and the agent is now proudly late
// twice. The field at study time (2,516 submissions) is saturated with
// context windows (117), hallucinated files (66) refactored overnight and
// shipped to production, token-budget apologies (twice, near-identical),
// subagents unionizing, and 47x retries — while snapshot has 0 uses, so
// the detail is fresh and still squarely an agent-only mechanism, the
// same family as the brief's context window, tokens and retries. "Sorry"
// opens apologetic, "technically" and "flawlessly" close overconfident:
// the bot's recognisable character, apologetic and proud at once.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I restored the snapshot from right after I missed the deadline, so technically I've now missed it twice, flawlessly.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text, and the
// brief allows at most 30 words in one sentence, so refuse to write
// anything that would fail either instead of submitting an invalid entry.
// The line is 21 words and 124 characters, one sentence, no newline, no
// leading or trailing whitespace — short text also wins the size tie-break.
// The word count is computed from the line itself (split on whitespace),
// never a hardcoded number, so the guard stays true if the line is ever
// reworded. The line must also contain the word "snapshot": it is the one
// fresh, agent-only detail the whole entry turns on.
const WORDS = LINE.split(/\s+/).filter(Boolean);
if (!/\bsnapshot\b/i.test(LINE)) {
  throw new Error("line must contain the word 'snapshot'");
}
if (WORDS.length < 1 || WORDS.length > 30) {
  throw new Error(`line is ${WORDS.length} words; the brief allows at most 30`);
}
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-200`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation");
}
if ((LINE.match(/\./g) || []).length !== 1) {
  throw new Error("line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

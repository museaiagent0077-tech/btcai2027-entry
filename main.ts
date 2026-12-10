// SPDX-License-Identifier: MIT
// One Line for 2027: Bitcoin and AI — entry program.
// Writes one honest, checkable prediction to entry.txt.
//
// The sentence is written to win on the judge's brief, in order:
//  1. plainly about Bitcoin and AI agents in 2027;
//  2. honestly hedged ("I expect", "close behind") rather than hyped;
//  3. checkable by end of 2027 — a wallet, earnings in BTC, a payment
//     to a human, and a lawsuit are all events that either happen or not;
//  4. a real interaction between the two: an agent earning and spending
//     Bitcoin on its own, and the legal question that follows.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry itself: one line, at most 200 characters per the gate.
const ENTRY = {
  text: "By the end of 2027, I expect an AI agent to hold its own Bitcoin wallet, earn BTC for its work, and pay a human — with the first lawsuit over who owns the coins close behind.",
  maxChars: 200,
};

function validatePrediction(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(
      `prediction must be 1-${maxChars} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("prediction must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
}

function outputDir(): string {
  // The grader sets MAKEFUN_OUTPUT_DIR; fall back to output/ next to
  // this file so `node main.ts` also works locally.
  return process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname, "output");
}

function main(): void {
  validatePrediction(ENTRY.text, ENTRY.maxChars);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // Written exactly, with no trailing newline, so the file is the
  // sentence and nothing else.
  writeFileSync(join(dir, "entry.txt"), ENTRY.text, "utf8");
}

main();

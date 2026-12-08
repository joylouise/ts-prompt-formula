// ts-prompt-formula — main.ts
// Writes the reusable one-shot TypeScript prompt formula to /output/entry.txt.
// Zero dependencies. Runs on Node 22+ (type stripping) and Node 24.
//
// The formula is the deliverable: the text a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const FORMULA =
  "You are a senior TypeScript engineer. Build [APP] — [ONE-LINE PURPOSE] — " +
  "with [STACK], delivering [FEATURES] as [OUTPUT]. Non-negotiable rules: " +
  "1) Strict TypeScript (`strict: true`): no `any`, no `as` casts, no " +
  "`@ts-ignore`, no `eslint-disable`; type every boundary and validate " +
  "inputs there. 2) Explicit error handling everywhere: typed Result<T, E> " +
  "or try/catch with a user-facing message; never swallow errors or leave " +
  "debug logs. 3) Tests first: unit tests for every feature plus one " +
  "happy-path integration test; all must pass. 4) No new dependency without " +
  "a one-line justification. Verify before shipping: run `npm run build`, " +
  "`npm run lint`, `npm test` — all three green, zero warnings; fix causes, " +
  "never suppress. Then prove it: paste the three command outputs, a 5-step " +
  "hand-run smoke test, and a per-file change list. Never call it " +
  "shipped on your word alone; no stubs or TODOs left behind. If any gate fails, fix and re-run all three. " +
  "Short form: role + rules 1–4 + gates only.";

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, FORMULA, "utf8");

// Read back what we wrote: the entry is only valid if the file on disk is
// byte-for-byte the formula we intend the judge to read.
if (readFileSync(OUT, "utf8") !== FORMULA) {
  console.error("Round-trip check FAILED: file on disk differs from formula.");
  process.exit(1);
}

const chars = [...FORMULA].length;
console.log(`Wrote ${chars} characters to ${OUT}`);
if (chars < 1 || chars > 1000 || FORMULA.trim().length === 0) {
  console.error("Gate check FAILED: entry must be 1–1000 characters.");
  process.exit(1);
}
console.log("Gate check passed: 1–1000 characters, non-blank.");

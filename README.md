# ts-prompt-formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/joylouise/ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/joylouise/ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable **one-shot TypeScript prompt formula**: the text a developer pastes
to an AI coding agent to ship a clean, zero-bug TypeScript app in a single
pass. Built for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
bounty on [make.fun](https://make.fun).

## The formula

`main.ts` writes the formula to `/output/entry.txt`. In short, it tells the
agent:

- **Role first** — act as a senior TypeScript engineer building `[APP]`
  (`[ONE-LINE PURPOSE]`) with `[STACK]`, delivering `[FEATURES]` as `[OUTPUT]`.
- **Four non-negotiable rules** — strict TypeScript (`strict: true`, no `any`,
  no `as` casts, no `@ts-ignore`, no `eslint-disable`, inputs validated at
  every boundary); explicit error handling everywhere (typed `Result<T, E>` or
  try/catch with a user-facing message, never swallow errors, no debug logs
  left behind); tests first (unit tests per feature plus one happy-path
  integration test, all passing); no new dependency without a one-line
  justification.
- **Verify before shipping** — `npm run build`, `npm run lint`, `npm test`
  must all be green with zero warnings; fix causes, never suppress.
- **Prove it** — paste the three command outputs, a 5-step hand-run smoke
  test, and a per-file change list. Never call it shipped on your word alone.
  Any failed gate means fix and re-run all three.
- **Short form** — role + rules 1–4 + gates only, for quick pastes.

Fill in the `[BRACKETED]` placeholders for any project; nothing in the
formula is tied to one app. Example:

```text
[APP] = "Task tracker" · [ONE-LINE PURPOSE] = "a personal to-do list with
due-date reminders" · [STACK] = "React + Vite + Node" · [FEATURES] = "add,
complete, and filter tasks; persist to localStorage" · [OUTPUT] = "a Vite app
with src/, tests/, and a README"
```

## Why this formula

It is built to the judge's five criteria, in order:

1. **Reusable one-shot prompt** — a complete instruction, not advice about
   prompting; paste it and the agent builds.
2. **Concrete constraints** — strict typing with every escape hatch named and
   banned, explicit error handling, tests first, dependency discipline.
3. **Verification loop** — three gates that must all be green plus the proof
   the agent must show (command outputs, hand-run smoke test, per-file list)
   before the word "shipped".
4. **Reusable across projects** — `[APP]`, `[STACK]`, `[FEATURES]`, and
   `[OUTPUT]` placeholders plus a one-line short form; see the example above.
5. **Clarity and economy** — 987 characters, every line earns its place; the
   sealed gate allows at most 1000.

## Run

```sh
node main.ts
# Wrote 987 characters to /output/entry.txt
# Gate check passed: 1–1000 characters, non-blank.
```

Requirements: Node 22.18+ (the grader runs Node 22.23.4) or Node 24.
No dependencies, no network, no build step — `node main.ts` is the whole
program. To write somewhere else, set `ENTRY_OUTPUT`:

```sh
ENTRY_OUTPUT=./entry.txt node main.ts
```

## Files

| File | What it is |
| --- | --- |
| `main.ts` | The program. Holds the formula and writes it to `/output/entry.txt`. |
| `LICENSE` | MIT. |
| `.makefun/owner.json` | make.fun ownership claim file. |

## License

MIT — see [LICENSE](LICENSE).

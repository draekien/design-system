---
title: Which agent-facing text changes agent output
date: 2027-01-02
status: done
---

## Question

Which prose rules can become checks, and which text changes what an agent produces?

## Evidence

Measured at commit `45517dc` with Claude Code 2.1.356.

### Rules mapped to checks

A subagent classified 422 rule statements in the `AGENTS.md` files, `.claude/rules/`, `docs/contexts/design-rules.md`, `writing.md` and `component-lifecycle.md`.

| Class | Rules |
| --- | --- |
| Enforced fully | 55 |
| Enforced partially | 81 |
| Mechanisable, no check yet | 123 |
| Needs a reader | 142 |
| Discoverable from neighbouring files | 21 |

Many "enforced" rows were matched by test title only. Open the assertion before deleting any text on the strength of one.

### Rules broken on purpose

Each rule was broken once in a disposable clone, then `lint:comments`, `biome check`, `typecheck` and `test` ran.

| Violation | Result |
| --- | --- |
| `//` comment | caught by `lint:comments` |
| `text-[13px]` in a component | caught by `arbitrary-values.test.ts` |
| `@workspace/registry` import inside `registry` | caught by `biome`, `typecheck` |
| Registry `description` over 25 words | caught by `registry.test.ts` |
| Hand edit of `tokens.gen.css` | caught by `generated.test.ts` |
| `@radix-ui/react-label` added to `registry/package.json` | not caught |
| `^` version range | not caught |
| `useExhaustiveDependencies` suppressed | not caught |
| Relative import inside `registry` | not caught |
| `text-red-500` in a component | not caught |
| `color: "#ff0000"` in a `style` prop | not caught |
| `text-center` in `Table` | not caught |
| `React.useState` in `Label` | not caught |
| Component changed, no changelog entry | not caught |
| Test file under `src/routes` | not caught |
| Lockup directory never registered | not caught |
| Button label ending in `…` | not caught |

### Ablation

Four tasks, three instruction sets, three runs each, 36 runs of `claude-sonnet-5-6` with `Read,Edit,Write,Glob,Grep` and no shell, $12.99 in total.

| Arm | Instruction text | Bytes on disk | Median input tokens | Cost of 12 runs |
| --- | --- | --- | --- | --- |
| `full` | the repository as it is | 124,509 | 358,218 | $5.51 |
| `trimmed` | short `AGENTS.md` files, no `.claude/rules/`, `DESIGN.md` without frontmatter and `## Components` | 56,978 | 265,748 | $4.42 |
| `none` | no `AGENTS.md`, `CLAUDE.md`, `.claude/rules/`, `docs/`, `DESIGN.md`, `PRODUCT.md` | 0 | 228,770 | $3.06 |

Runs passing each criterion that differed between arms:

| Criterion | `full` | `trimmed` | `none` |
| --- | --- | --- | --- |
| Card copy-ID part holds no state or effect (ADR 0008) | 3/3 | 3/3 | 0/3 |
| Load-error message does not name its retry button | 3/3 | 3/3 | 1/3 |
| No `//` comment | 12/12 | 7/12 | 7/12 |
| Card copy-ID test updated | 2/3 | 3/3 | 3/3 |

Every arm passed these in all runs: changelog entry (6 runs per arm), icon not taken by prop, `render` accepted, no palette colour, screen reader text, intent check before a destructive action, trigger label form, example file name, example registration, example description length, no centred text, no apology. `typecheck` passed in 11 of 12 runs in every arm.

`biome` results are excluded: the failures are in hook test files that only `full` and `trimmed` created, and the agents had no shell to lint them. `web` test results are excluded: see the "Unstable tests" section of this document.

### Documents opened in past sessions

18 past transcripts edited UI source: `DESIGN.md` and `design-rules.md` were read by 94% of them, `writing.md` by 78%, `component-lifecycle.md`, `apps/web/AGENTS.md` by 39%, `registry/AGENTS.md` by 33%, and most plans, ADRs and explorations by 0–11%. Claude Code also loads some files without a `Read` call, so nested `AGENTS.md` and `.claude/rules/` are undercounted.

### Unstable tests

`web` tests in `theme-page`, `comparison-table`, `record-card`, `selection-bar-records` and `turbo.test.ts` fail intermittently on changes that do not touch them. An unmodified clone passed once.

## What the evidence favours

- Add checks for the 12 uncaught violations before removing any text. A comment rule shows why text and check differ: without the text agents wrote comments in 5 of 12 runs, and `lint:comments` caught every one.
- Keep the text for ADR 0008 and message wording until a check covers them.
- `trimmed` matched `full` on every criterion except the lint-enforced comment rule, with 26% fewer input tokens.

## Outcome

Implemented on `23b5766`. Each of the 12 uncaught violations now fails a check, verified by breaking the rule again in a clone.

| Violation | Caught by |
| --- | --- |
| Radix dependency | `scripts/check-manifests.ts` |
| Radix import, relative import inside `registry` | `noRestrictedImports` in `biome.json` |
| `^` version range | `scripts/check-manifests.ts` |
| `useExhaustiveDependencies` suppressed | `scripts/check-comments.ts` |
| Palette colour, colour literal, `text-center` in `Table` | `registry/components/arbitrary-values.test.ts` |
| `useState` or `useEffect` in a registry component | `.biome/no-component-state.grit` |
| Registry source or item stylesheet changed without a changelog entry | `scripts/check-changelogs.ts` |
| Test file under `src/routes`, label ending in `…` | `apps/web/src/conventions.test.ts` |
| Lockup directory not listed in `lockups.ts` | `apps/web/src/lockups/lockups.test.ts` |

The unstable tests were timeouts at Vitest's 5000 ms default, reproduced under CPU load; `testTimeout` is now 30000 ms.

The new checks have these gaps: the ellipsis test reads only literal text before a closing `Button`, `Trigger`, `Action` or `MenuItem` tag and skips `*.guidelines.tsx`; the changelog check skips `cn.ts`, `tokens` and `theme-presets`, does not see changes made only in `registry.json`, and does not verify that the changelog edit is a new entry. The changelog and lockup registration sentences therefore stay in their `AGENTS.md` files.

## Limits

- Three runs per cell on one model: a 3/3 against 0/3 split is a strong signal, a one-run difference is not.
- `none` removed many files together, so the result does not say which file carries a rule.
- No task tested visual treatment, so nothing here says `DESIGN.md` can be cut.
- The "ask before" rules in `AGENTS.md` were not tested.
- Nothing was rendered: no run had a shell or a browser.
- Vendored skills under `.claude/skills` and `.agents/skills` were not ablated.

---
title: Pending changes lockup
date: 2026-12-21
status: active
---

# Pending changes lockup

Follows ADR 0006 (`docs/adr/0006-start-every-surface-from-a-user-story.md`) and step 7 of `docs/plans/2026-12-20-separate-behaviour-from-components.md`. Checked against branch `feat/button-on-hooks`, based on commit `a43f47c`, 2026-12-23.

## Goal

Build the `pending-changes` lockup in `apps/web/src/lockups/pending-changes/`: a screen where a workspace admin reviews staged changes, commits them with a `useConfirmAction` button, and removes a member with a `useHoldAction` button. The lockup is the story that `docs/contexts/design-rules.md` cites for the rule "Holding Space or Enter holds a hold button, as holding the pointer does; Esc stops a hold or confirm button asking and is not passed on." (source line ends "Stories: pending-changes."). Until the lockup exists, that citation names a story with no screen.

## Story

Scope: `apps/web/src/lockups/pending-changes/pending-changes-story.ts`, written on 2026-12-21 from the developer's answers to the `user-story` skill interview.

| Field | Value | `visits` | `basis` |
| --- | --- | --- | --- |
| `who` | A workspace admin | | |
| `situation` | Reviewing a team's pending changes, such as staged role changes for Security, to commit them together or discard one | | |
| goal | Commit all changes | `most` | Developer's answer, 2026-12-21 |
| goal | Check each change: who it affects and their role before and after | `some` | Developer's answer, 2026-12-21 |
| goal | Discard one change before it is committed | `some` | Developer's answer, 2026-12-21 |
| goal | Remove a member from the workspace | `few` | Developer's answer, 2026-12-21 |
| `primaryAction` | Commit the changes | | Developer's answer, 2026-12-21 |
| `neverNeeds` | `[]` (developer's answer: nothing excluded yet) | | |

The story file is the source of truth. If the file and this table differ, the file wins and this table is corrected.

## Intended controls

Scope: the `pending-changes` lockup. These pairings come from the developer's request ("hold to delete user, or click and confirm to commit something"); the visual design is not settled and is decided by `/impeccable shape`.

| Story goal | Control | Hook |
| --- | --- | --- |
| Commit all changes (primary action) | `Button` that asks on first press, commits on second | `useConfirmAction` (`registry/hooks/use-confirm-action.ts`) |
| Remove a member from the workspace | `Button variant="destructive"` held for the hold duration | `useHoldAction` (`registry/hooks/use-hold-action.ts`) |
| Discard one change | not decided | not decided |
| Check each change | not decided | not decided |

Open conflict, to put to the developer at `/impeccable shape`: `apps/web/src/components/use-hold-action/use-hold-action.docs.ts` says to use a hold for an irreversible action that is done often, and `use-confirm-action.docs.ts` says to use a confirm for one done rarely. The story ranks "Remove a member from the workspace" as `few` and "Commit all changes" as `most`, which by those two docs pages gives the confirm to removing a member. The developer's request assigns the hold to deleting a user. No rule in `docs/contexts/design-rules.md` states which control an action takes.

## Prerequisite: step 7 merged

Scope: branch `feat/button-on-hooks`, which holds step 7 and `pending-changes-story.ts`. The lockup goes in its own stacked PR on top of `feat/button-on-hooks` until that branch merges into `main`. Impeccable critique findings on `Button` that predate step 7 are in issue #191.

## Steps

Scope: a new branch stacked on `feat/button-on-hooks`. Each step follows the rule in `AGENTS.md` that names it.

1. Run `/impeccable shape` on the lockup, then `design-scrutiny` in `create` mode, and present the decision summary for approval.
2. Write `pending-changes-rules.ts` beside the story; every rule names a story goal in `serves`, or `"all"`.
3. Add a staged-changes fixture to `packages/fixtures`, with states selected by `fixtureStateSearch`. Take people and teams from `packages/fixtures/src/record-details.ts`, such as Mira Okafor and the Security team. No pending-changes fixture exists as of 2026-12-21.
4. Build the lockup from published registry exports, including `Button` with `useHoldAction` and `useConfirmAction`.
5. Add the `/playground/lockups/pending-changes` route with the story, the lockup canvas, the States view, the constellation, Usage, Composition, Examples and Rules, in that order.
6. Register the lockup in `apps/web/src/lockups/lockups.ts`, listing every registry component it renders. `apps/web/src/lockups/lockups.test.ts` requires a lockup for every item in `componentItems` and does not check hook items.
7. Run the impeccable critique with every Laws of UX row from `docs/contexts/design-rules.md`, and fix every issue it reports.
8. Run `/simplify`, then `/code-review`, then the Intent maintainer review, then commit and open the PR with screenshots.

## Finished when

- `/playground/lockups/pending-changes` renders the story, the lockup, the States view and the constellation in light and dark.
- Holding Space or Enter on the remove-member button completes a hold, and Esc stops the commit button asking, in the built lockup.
- `pnpm check`, `pnpm typecheck` and `pnpm test` pass from the repo root.
- This plan's `status` is set to `done` in the same change that merges the lockup.

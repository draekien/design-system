---
title: Pending changes lockup
date: 2026-12-21
status: active
---

# Pending changes lockup

Follows ADR 0006 (`docs/adr/0006-start-every-surface-from-a-user-story.md`) and step 7 of `docs/plans/2026-12-20-separate-behaviour-from-components.md`. Step 7 merged as #192; impeccable critique findings on `Button` that predate step 7 are in issue #191. Checked against `main` at commit `600e1dd`, 2026-12-23.

## Goal

Build the `pending-changes` lockup in `apps/web/src/lockups/pending-changes/`: a screen where a workspace admin reviews staged role changes, commits or discards them, and removes a member. `docs/contexts/design-rules.md` cites this story for "Holding Space or Enter holds a hold button", and the lockup renders no hold button.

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

Scope: the `pending-changes` lockup. Checks follow `docs/contexts/design-rules.md`, "Loading, results and help". The visual design is not settled and is decided by `/impeccable shape`.

| Story goal | Control | Intent check |
| --- | --- | --- |
| Commit all changes (primary action) | `Button` above the list | `useConfirmAction`; the question states the count |
| Remove a member from the workspace | the row's ⋯ menu, last after a divider | `AlertDialog` from `@base-ui/react/alert-dialog` (developer, 2026-12-23) |
| Discard one change | the row's primary action, shown on hover or focus | none; runs at once with Undo (developer, 2026-12-23) |
| Check each change | the row itself: who, role before, role after | none |

Only role changes can be pending; removing a member is immediate and is not staged (developer, 2026-12-23).

## Prerequisite: a row with a primary action and a menu

Scope: `registry/hooks/use-list.ts`, `registry/hooks/use-treegrid.ts`, `ListRowAction` and `TableRowAction`. Its own branch and PR, before the lockup.

The developer approved this rule on 2026-12-23: "A row shows its primary action and a ⋯ menu holding the rest, destructive actions last after a divider." It replaces "a row with more than one action puts them in a menu behind one" in `docs/contexts/design-rules.md`, in the same change that makes both controls reachable. Tab from a row reaches only its first action as of 2026-12-23 (probed on `useList`; `useTreegrid` uses the same single-element query).

The same change updates the "one action" wording in `DESIGN.md`, `skills/using-design-system/SKILL.md` and the `ListRowAction` and `TableRowAction` JSDoc.

## Steps

Scope: branch `feat/pending-changes-lockup`, from `main`. Each step follows the rule in `AGENTS.md` that names it.

1. Run `/impeccable shape` on the lockup, then `design-scrutiny` in `create` mode, and present the decision summary for approval.
2. Write `pending-changes-rules.ts` beside the story; every rule names a story goal in `serves`, or `"all"`.
3. Add a staged-changes fixture to `packages/fixtures`, with states selected by `fixtureStateSearch`. Take people and teams from `packages/fixtures/src/record-details.ts`, such as Mira Okafor and the Security team. No pending-changes fixture exists as of 2026-12-21.
4. Build the lockup from published registry exports.
5. Add the `/playground/lockups/pending-changes` route with the story, the lockup canvas, the States view, the constellation, Usage, Composition, Examples and Rules, in that order.
6. Register the lockup in `apps/web/src/lockups/lockups.ts`, listing every registry component it renders. `apps/web/src/lockups/lockups.test.ts` requires a lockup for every item in `componentItems` and does not check hook items.
7. Run the impeccable critique with every Laws of UX row from `docs/contexts/design-rules.md`, and fix every issue it reports.
8. Run `/simplify`, then `/code-review`, then the Intent maintainer review, then commit and open the PR with screenshots.

## Finished when

- `/playground/lockups/pending-changes` renders the story, the lockup, the States view and the constellation in light and dark.
- Esc stops the commit button asking and closes the remove-member dialog, in the built lockup.
- `pnpm check`, `pnpm typecheck` and `pnpm test` pass from the repo root.
- This plan's `status` is set to `done` in the same change that merges the lockup.

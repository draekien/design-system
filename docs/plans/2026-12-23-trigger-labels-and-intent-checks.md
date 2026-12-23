---
title: Trigger labels and how hold and confirm triggers behave
date: 2026-12-23
status: active
---

# Trigger labels and how hold and confirm triggers behave

Follows ADR 0008 (`docs/adr/0008-ship-behaviour-as-headless-hooks-the-consumer-wires.md`). Checked against branch `docs/trigger-and-intent-rules`, 2026-12-23. The developer approved the "Decisions" table on 2026-12-23.

## Rules

Stated or agreed by the developer on 2026-12-23 and written in `docs/contexts/design-rules.md`, "Triggers". The developer named Dia's thread rewind button as an example of the held label; it has not been viewed.

## Effect on existing work

| Existing item | Effect of the trigger rules |
| --- | --- |
| `useConfirmAction` and `useHoldAction` `question` option | No longer drawn on the button; screen readers still hear it. |
| `Button` | Draws the two active labels and renders the hold tooltip. It gains `draekien/design-system/tooltip` in `registryDependencies`; `registry/components/tooltip.tsx` does not import `Button`. |
| Trigger labels in `apps/web` | Break the resting label and hold rules, such as `Hold to void INV-2041`, `Void invoices…`, `Mark as paid`. |

Base UI 1.8.0 `Tooltip.Trigger` opens on hover for a mouse only and on focus only when `:focus-visible` matches. A click or tap does not set `:focus-visible` in Chromium, Firefox or WebKit (probed 2026-12-23), so the label shown after an early release is what tells a touch user to hold.

## Decisions

| Decision | Chosen | Rule it follows | Rejected (why) |
| --- | --- | --- | --- |
| Active labels | "Hold to {verb}" and "Confirm {verb}", at the longest label's width in CSS (developer) | Triggers, in `design-rules.md` | "Hold" and "Confirm" alone (name no action) |
| Short press | the label shows "Hold to {verb}" (developer) | Triggers, in `design-rules.md` | tooltip on focus (a tap does not set it) |
| Verb | a new required `verb` option on both hooks | none | read it from the label (labels are React nodes) |
| Hold or confirm | either, one per action; a dialog for a consequence or choice; icon-only triggers open a popover or dialog (developer) | none | choose by what is read (neither shows more) |
| `question` | still announced to screen readers | none | remove it (screen readers lose the name) |
| Timeout | a pointer ask resets after 4s; a keyboard ask stays until focus leaves | none | reset every ask (a keyboard user can run out of time) |
| Row actions | Tab reaches row, primary, menu; new `ListRowActions` and `TableRowActions` throw on a third | Encoding a rule in `design-rules.md` | two loose siblings (nothing limits a third) |
| Order | rules, `Button` and hooks, labels, rows, lockup | none | one PR (too large to review) |

## Steps

1. Done: write the trigger rules into `docs/contexts/design-rules.md`, from `docs/trigger-and-intent-rules`.
2. Done on `feat/trigger-active-labels`: `Button`, `useHoldAction` and `useConfirmAction` take `verb`, draw both active labels and the hold tooltip, and icon-only buttons take neither hook.
3. Fix every trigger label in `apps/web` and `registry`, with the items in issue #193, and the `Hold to void INV-2041` label in the `use-hold-action` JSDoc, registry `docs` and docs page. Done on `fix/trigger-labels`, with the hold labels on `feat/trigger-active-labels`; of issue #193, done there: the examples that sent on first press and the removable chip.
4. Build the two-control row, as `docs/plans/2026-12-21-pending-changes-lockup.md` describes.
5. Build the `pending-changes` lockup.

## Finished when

- No resting trigger label ends in an ellipsis or starts with "Hold to".
- A held trigger reads "Hold to {verb}" and an asking trigger reads "Confirm {verb}", in both themes.
- `pnpm check`, `pnpm typecheck` and `pnpm test` pass from the repo root.

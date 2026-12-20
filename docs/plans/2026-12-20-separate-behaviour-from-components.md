---
title: Separate behaviour from the registry components
date: 2026-12-20
status: active
---

# Separate behaviour from the registry components

Follows [the composition audit](../explorations/2026-12-20-composition-audit.md) and ADR 0008, and the C1 to C3 rules under "Encoding a rule" in `docs/contexts/design-rules.md`.

## Goal

No file in `registry/components` holds state, an effect, or a key or pointer handler of its own; every behaviour is a `registry:hook` item in `registry/hooks` that the consumer wires; every part holding consumer content is an exported component that accepts `render`; and every lockup, example and docs page uses the new API.

## Steps

Each step is one pull request. Each changes the registry items it names, adds a dated entry to each item's `<name>.changelog.json`, updates the `<name>.docs.ts` usage, composition, examples and API tables, re-runs the impeccable critique on each changed component, and runs `/simplify` and `/code-review` before committing.

1. **`render` on every part.** Give the 33 parts the audit lists under C2 `useRender.ComponentProps<…>` and `useRender`. No behaviour changes.
2. **Small hooks.** Add `use-controllable-state`, `use-selection`, `use-expansion`, `use-peek`, `use-sort`, `use-roving-focus` and `use-key-bindings` as `registry:hook` items in `registry/hooks`, each with a page at `/playground/hooks/<name>` (ADR 0005) and behaviour tests beside it. Each key binding defaults to the key in `docs/contexts/design-rules.md` and accepts a replacement.
3. **`tooltip` item.** Run the `user-story` skill and `/impeccable shape` for it, then add `tooltip` (`Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipShortcut`) on Base UI Tooltip. Every icon-only part (`ListRowSelect`, `ListRowPeek`, `ListRowAction`, `ListGroupAdd`, `TableRowSelect`, `TableRowExpand`, `TableRowAction`, `ChipSegment`, `ChipAction`, the toast close button) requires `label`, takes an optional `shortcut`, and draws its tooltip from these parts. `ChipSegment` keeps `label` optional, since a segment that shows its word needs no tooltip. Replace `apps/web/src/lockups/action-tooltip.tsx` and `kbd.tsx` with the item. Run `/impeccable document`.
4. **List.** Add `use-list`, built from the small hooks, which coordinates them: Esc closes peek before it clears the selection, collapsing a group closes peek on a row inside it, and peek follows focus. Remove `List`'s state props and the context its parts read; `ListRowSelect` takes `checked` and `onCheckedChange` or a getter's props. Rename the context reader now exported as `useList` from `list.tsx`. Rewrite the `record-list` lockup and the list examples on `useList`.
5. **Table.** As step 4, for `use-table` and `Table`, with `useSort` holding the sort state and an exported `TableSortButton`. Add a TanStack Table example on the table page, built on `@tanstack/react-table` 9.2.8 from `apps/web`, with no dependency on any registry item. Rewrite the `comparison-table` lockup.
6. **Button.** Add `use-confirm-action`, `use-hold-action` and `use-press-origin`; remove `behaviour`, `onHold`, `onConfirm`, `confirmLabel` and `timeout` from `Button`. Draw the loading shimmer without a `MutationObserver`.
7. **Card.** Replace `CardAside`'s `actions` with a `CardAsideActions` part that mounts its own hidden width copy and throws on a third `CardAction`; replace `CardDescription`'s `more` with `CardDescriptionMore` on Base UI Collapsible; `CardMedia` takes the empty box's icon as `children`; replace `CardFact`'s `icon` with a `CardFactMedia` part; move the picture fallback and the cover's pointer tracking into `use-image-status` and `use-pointer-follow`.
8. **Remaining items.** `Switch` gains `offLabel` and `onLabel` (defaults `Off` and `On`) and ignores presses while `pending` through Base UI's `readOnly` instead of its own handler; `ButtonCount` takes its icon as `children`; `Toast` gains `closeLabel` (default `Close`); `PreviewCardContent` drops its click handler, and `use-table`'s row click ignores clicks from outside the row.

## Finished when

The audit's C1, C2 and C3 tables, re-run with the narrowed C1, find nothing in `registry/components`; `useControllable` exists once; `pnpm check`, `pnpm typecheck`, `pnpm test` and `pnpm build` pass; `apps/web/src/lockups/lockups.test.ts` passes with `tooltip` listed by a lockup; and every changed surface has a before and after screenshot. Then set this plan and the audit to `done`.

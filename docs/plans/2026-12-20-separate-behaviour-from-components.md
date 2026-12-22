---
title: Separate behaviour from the registry components
date: 2026-12-20
status: active
---

# Separate behaviour from the registry components

Follows [the composition audit](../explorations/2026-12-20-composition-audit.md) and ADR 0008, and the C1 to C3 rules under "Encoding a rule" in `docs/contexts/design-rules.md`.

## Goal

No file in `registry/components` holds state, an effect, or a key or pointer handler of its own; every behaviour is a `registry:hook` item in `registry/hooks` that the consumer wires; every part holding consumer content is an exported component that accepts `render`; and every lockup, example and docs page uses the new API.

## Decisions

Made with the owner on 2026-12-20. A row whose rule is "none" is this plan's own decision and was not put to the owner.

| Decision | Chosen | Rule it follows | Rejected (why) |
| --- | --- | --- | --- |
| Where behaviour lives | Hooks in `registry/hooks` that the consumer wires | ADR 0008 | Built into components (keys could not be replaced) |
| Hook shape | Small hooks returning stores read through per-value hooks, plus `useList` and `useTreegrid` with per-row hooks | ADR 0008 | Instance only (a chip would need a whole list); small hooks only (every consumer rewrites the coordination) |
| Engine | This system's own code; TanStack Table as an example on the table page | ADR 0008 | `useTable` on TanStack (two selection APIs and a runtime dependency) |
| Icon-only tooltips | New `tooltip` item; icon parts require `label` and take `shortcut` | `docs/contexts/design-rules.md` "Help sits on the control it explains" | Consumer adds the tooltip (the rule would not be enforced) |
| `CardAside` actions | `CardAsideActions` part that throws on a third action | `docs/contexts/design-rules.md` "`CardAside` holds at most two actions" | Keep the `actions` prop (an exception to "Encoding a rule") |
| `Meter`, `Switch`, `Checkbox` | Stay whole; `Switch` gains `offLabel` and `onLabel` | `docs/contexts/design-rules.md` "Encoding a rule" | Split into parts (no consumer needs it) |
| `Switch` pending, `Button` shimmer, `PreviewCardContent` click | Base UI `readOnly`; no `MutationObserver`; the row hook ignores clicks from outside the row | none | A hook for each (more API for one consumer) |
| Order of work | `render` first, then hooks, `tooltip`, List, Table, Button, Card, the remaining items | none | Collections first (the largest change before the hooks exist) |

The prop changes in steps 1 to 9 were approved by the owner on 2026-12-20, as `docs/contexts/component-lifecycle.md` allows for `beta` items.

## Steps

Each step is one pull request. Each changes the registry items it names, adds a dated entry to each item's `<name>.changelog.json`, updates the `<name>.docs.ts` usage, composition, examples and API tables, re-runs the impeccable critique on each changed component, and runs `/simplify` and `/code-review` before committing.

1. **`render` on every part.** Give the parts the audit lists under C2 `useRender.ComponentProps<…>` and `useRender`. No behaviour changes. `CardMedia` takes `render` in step 8 instead, because that step splits its three variants into parts and each part takes its own `render`.
2. **Small hooks.** Add `use-controllable-state`, `use-selection`, `use-expansion`, `use-peek`, `use-sort`, `use-roving-focus` and `use-key-bindings` as `registry:hook` items in `registry/hooks`, each with a page at `/playground/hooks/<name>` (ADR 0005) and behaviour tests beside it. Each key binding defaults to the key in `docs/contexts/design-rules.md` and accepts a replacement.
3. **`tooltip` item.** Run the `user-story` skill and `/impeccable shape` for it, then add `tooltip` (`Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipShortcut`) on Base UI Tooltip. Every icon-only part (`ListRowSelect`, `ListRowPeek`, `ListRowAction`, `ListGroupAdd`, `TableRowSelect`, `TableRowAction`, `ChipSegment`, `ChipAction`) requires `label`, takes an optional `shortcut`, and draws its tooltip from these parts; `TableRowExpand` and the toast close button draw theirs from these parts with their own words. `TableRowExpand` takes `label` and `shortcut` in step 6, because its words change with the expanded state that `Table` holds until then. `ChipSegment` keeps `label` optional, since a segment that shows its word needs no tooltip. Replace `apps/web/src/lockups/action-tooltip.tsx` with the item; `kbd.tsx` stays, because its callers are key legends on the page, not tooltips. The trigger keeps `disabled` and `type="button"` on a consumer's `render` element as well as on the default button; since step 1 they reach only the default. Run `/impeccable document`.
4. **List.** Add `use-list`, built from the small hooks, which coordinates them: Esc closes peek before it clears the selection, collapsing a group closes peek on a row inside it, and peek follows focus. Remove `List`'s state props and the context its parts read; `ListRowSelect` takes `checked` and `onCheckedChange` or a getter's props. Rename the context reader now exported as `useList` from `list.tsx`. Rewrite the `record-list` lockup and the list examples on `useList`. Extend the step 2 hooks only with additions that keep their signatures, as `useList` needs them: a `when?: (event) => boolean` on `KeyBinding` so a binding can decline (Esc closes peek, else clears; Tab moves only to an action; keys from a nested control are ignored); `useRovingFocus` `focus` returning the focused value, `move(to, from?)` and `setActive`; `usePeek` `follow(value)`; constants for ← to the parent, Enter to activate and Tab to the action.
5. **Hooks as stores.** Add `use-store` (`createStore`, `useStoreValue`, `useControllableStore`), whose `subscribe(listener)` returns `{ unsubscribe }` as TanStack Store's does. `useSelection`, `useExpansion`, `usePeek`, `useSort` and `useRovingFocus` each return one object that never changes; a component reads what it shows through a per-value hook (`useIsSelected`, `useSelectionCheckbox`, `useIsExpanded`, `useExpansionTrigger`, `usePeekValue`, `useIsPeeked`, `usePeekTrigger`, `useSortValue`, `useSortHeader`, `useActiveValue`, `useRovingItem`). `useList` takes `selection`, `peek` and `expansion` objects, holds only the active row, and gives `useListRow`, `useListGroup` and `useListPeek`; leaving a state out leaves its keys out. Rewrite the hook pages, the list examples, the `record-list` and `record-labels` lockups and the specimens with one component per row. Amend ADR 0008.
6. **Table.** As step 4, for `use-treegrid` and `Table`, on the stores of step 5: `useTreegrid` takes the state objects, or TanStack Table's atoms, and gives `useTreegridRow`, `useTreegridGroupRow` and `useTreegridSortButton`; its name does not collide with TanStack Table's `useTable`. Leaving a state out turns its behaviour off. `useSort` holds the sort state and `TableSortButton` is exported. `TableRowExpand` requires `label` and takes `shortcut`, as step 3 gave the other icon-only parts. Add a TanStack Table example on the table page, built on `@tanstack/react-table` 9.2.8 from `apps/web` and wired through `useTreegrid` over the table's `rowSelection` and `expanded` atoms; no registry item depends on TanStack Table. Rewrite the `comparison-table` lockup.
7. **Button.** Add `use-confirm-action` and `use-hold-action`, whose result is spread on `Button`, which draws the question and the hold fill from its `confirmation` prop; remove `behaviour`, `onHold`, `onConfirm`, `confirmLabel` and `timeout` from `Button`. Draw the press layer with `:hover:active` instead of pointer handlers, so no `use-press-origin` hook is needed. Draw the loading shimmer without a `MutationObserver`. Replace `ButtonCount` with `ButtonAddon`, which holds any content before or after the label, such as an icon and a `Figure`.
8. **Card.** Replace `CardAside`'s `actions` with a `CardAsideActions` part that mounts its own hidden width copy and throws on a third `CardAction`; replace `CardDescription`'s `more` with `CardDescriptionMore` on Base UI Collapsible; `CardMedia` takes the empty box's icon as `children`; replace `CardFact`'s `icon` with a `CardFactMedia` part; move the picture fallback and the cover's pointer tracking into `use-image-status` and `use-pointer-follow`.
9. **Remaining items.** `Switch` gains `offLabel` and `onLabel` (defaults `Off` and `On`) and ignores presses while `pending` through Base UI's `readOnly` instead of its own handler; `Toast` gains `closeLabel` (default `Close`); `PreviewCardContent` drops its click handler, and `use-treegrid`'s row click ignores clicks from outside the row.

## Finished when

The audit's C1, C2 and C3 tables, re-run with the narrowed C1, find nothing in `registry/components`; `useControllable` exists once; `pnpm check`, `pnpm typecheck`, `pnpm test` and `pnpm build` pass; `apps/web/src/lockups/lockups.test.ts` passes with `tooltip` listed by a lockup; and every changed surface has a before and after screenshot. Then set this plan and the audit to `done`.

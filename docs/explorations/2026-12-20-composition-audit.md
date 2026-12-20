---
title: Composition audit of the registry components
date: 2026-12-20
status: active
supersedes:
---

# Composition audit of the registry components

Evidence gathered 2026-12-20 against commit `684ce58` by reading each of the 17 files in `registry/components`. Line numbers refer to that commit. Every item audited has `meta.status: "beta"` in `registry/registry.json`.

## Question

The repository owner decided on 2026-12-20 that the system focuses on composition: behaviours are separated from components, and every component shipped supports composition. Which parts of the shipped components break that, and where does breaking it enforce a rule in `docs/contexts/design-rules.md`?

The owner chose these terms for the audit:

- A behaviour lives in a `registry:hook` item in `registry/hooks`, the tier ADR 0005 reserves and that does not yet exist. A component uses the hook; a consumer can attach the same hook to any element.
- `registry/lib` and the lockups are out of scope: `cn` and `generated-art` render nothing, and lockups are never installed.
- A closed part that enforces a design rule is reported as a conflict that names the rule, not exempted and not treated as a plain violation.

## Checks

| Check | Passes | Fails |
| --- | --- | --- |
| C1 Parts, not props | `<Status><StatusMedia fill="full" /><StatusName>In review</StatusName></Status>` | `<CardAside actions={<CardAction />}>`: a part passed through a prop |
| C2 `render` on every part | `<ListRowLink render={<RouterLink to="/invoices/42" />}>` | `<StatusName render={<abbr />}>` is a type error: the part types `React.ComponentProps<"span">` |
| C3 No behaviour in a component | `Bullet`: no state, effect or handler | `Button` with `behaviour="hold"`: timers, Web Animations and key handlers inside the component |

C1 exempts a string prop that becomes an accessible name or tooltip text, such as `ListRowAction`'s `label`, and a data prop that a part formats, such as `Figure`'s `value`. It does not exempt a string drawn on screen, such as `CardFact`'s `label` in the `labelled` layout.

C2 passes for a part that spreads a Base UI part's props, because Base UI 1.8.0 declares `render?: React.ReactElement | ComponentRenderFn` on every part (`@base-ui/react/internals/types.d.ts:27-33`). `PreviewCard`, `CardHoverOnly` and `ToastProvider` render no element and are not scored.

C3 counts `useState`, `useEffect`, `useLayoutEffect`, DOM listeners, and key or pointer handlers that a component writes itself. Reading a context or wiring a Base UI part's callback is not counted.

## Summary

| Component | C1 | C2 | C3 | Conflicts | Passes every check |
| --- | --- | --- | --- | --- | --- |
| avatar | 1 | 0 | 0 | 0 | `Avatar`, `AvatarImage`, `AvatarFallback` |
| bullet | 0 | 2 | 0 | 0 | `Bullet` |
| button | 1 | 1 | 3 | 1 | none |
| card | 4 | 12 | 3 | 3 | `Card` |
| checkbox | 1 | 0 | 0 | 0 | none |
| chip | 3 | 4 | 0 | 3 | `Chip` |
| entity | 0 | 3 | 0 | 0 | `EntityMedia` |
| figure | 0 | 1 | 0 | 0 | none |
| list | 5 | 3 | 2 | 4 | `ListRow`, `ListRowLoading`, `ListRowAction`, `ListRowLink`, every `ListRow…` text part, `ListGroup`, `ListGroupHeader`, `ListGroupName`, `ListGroupCount`, `ListGroupRows` |
| meter | 1 | 0 | 0 | 1 | none |
| preview-card | 1 | 0 | 1 | 1 | `PreviewCardTrigger` |
| relative-time | 0 | 1 | 0 | 0 | none |
| spinner | 0 | 1 | 0 | 0 | none |
| status | 0 | 4 | 0 | 0 | none |
| switch | 1 | 0 | 1 | 1 | none |
| table | 3 | 1 | 4 | 2 | every section, column, cell, `TableRowAction`, `TableRowLink` |
| toast | 1 | 0 | 0 | 1 | `ToastProvider` |
| **Total** | **22** | **33** | **14** | **17** | |

No file passes all three checks. C2 is the most frequent failure and the cheapest to fix: 33 parts render a plain element and take `React.ComponentProps<…>` instead of `useRender.ComponentProps<…>`. C3 failures are concentrated in `button`, `card`, `list` and `table`, and the `list` and `table` ones are the largest.

## Findings

Conflict names the design rule the closed part enforces, as `design-rules.md:<line>`. "none" means no rule depends on it, so it is a plain violation.

### avatar

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `AvatarGroup` | `avatar.tsx:123` | C1 | Draws the overflow avatar `+{rest}` itself from `max`; a consumer cannot render it as a trigger or give it a hover card | none | Export an `AvatarGroupOverflow` part that receives the hidden count |

### bullet

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `BulletMedia` | `bullet.tsx:45` | C2 | Plain `<span>` | none | Take `useRender.ComponentProps<"span">` |
| `BulletLabel` | `bullet.tsx:72` | C2 | Plain `<span>` | none | Same |

### button

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Button` | `button.tsx:596` | C3 | `behaviour` switches between `PlainButton`, `ConfirmBehaviour` (`:359`) and `HoldBehaviour` (`:429`). Confirm holds an armed state with a timer in `useArmed` (`:294`); hold runs timers, a Web Animation and Space/Enter/Esc handlers | none | `useConfirmAction` and `useHoldAction` hooks that return props for any `Button`; remove `behaviour` |
| `PlainButton` (inside `Button`) | `button.tsx:171-215` | C3 | Pointer handlers and a `document` listener track where a press started, so releasing off the button runs nothing | none | A `usePressOrigin` hook |
| `PlainButton` (inside `Button`) | `button.tsx:110` | C3 | `useShimmerCopies` runs a `MutationObserver` that copies the label into the loading shimmer | `design-rules.md:218`: a control shows its pending state from the moment it is pressed | Keep `loading` drawing the pending state; move the observer into a hook the shimmer part owns |
| `ButtonCount` | `button.tsx:233` | C1 | `icon: React.ReactElement` passes a part through a prop | none | Take the icon as a child part, such as `ButtonCountIcon` |
| `ButtonCount` | `button.tsx:258` | C2 | Takes no element props at all: no `className`, no `render` | none | Take `useRender.ComponentProps<"span">` |

### card

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `CardSubject` | `card.tsx:46` | C2 | Plain `<div>` | none | Take `useRender.ComponentProps<"div">` |
| `CardAside` | `card.tsx:93` | C1 | `actions` passes parts through a prop, so `CardAside` can mount them twice (`:129-153`): a hidden copy reserves their width | `design-rules.md:200`: at most two actions, then a ⋮ menu; `design-rules.md:204`: actions are never cut off | Export `CardAsideActions` as a child part that mounts its own hidden copy; keep the two-action limit as a check in that part |
| `CardAside` | `card.tsx:101` | C2 | Plain `<div>` | none | Take `useRender.ComponentProps<"div">` |
| `CardAction` | `card.tsx:163` | C2 | Plain `<button>`; the JSDoc says to pass it as another part's `render`, but it takes none itself | none | Take `useRender.ComponentProps<"button">` |
| `CardMedia` | `card.tsx:202` | C1 | `icon` passes a part through a prop; `kind` selects one of three private parts, `MediaBox` (`:222`), `GeneratedCover` (`:400`) and `<img>` | none | Export `CardMediaPicture`, `CardMediaEmpty` and `CardMediaCover` |
| `CardMedia` | `card.tsx:456` | C2 | Takes `React.HTMLAttributes<HTMLElement>` | none | Take `render` on each exported media part |
| `CardMedia` | `card.tsx:457`, `:481` | C3 | `failedSrc` state swaps a picture that fails to load for the empty box | `design-rules.md:196`: a card with no picture draws an empty 16:9 box | A `useImageStatus` hook; `CardMediaPicture` falls back to `CardMediaEmpty` |
| `CardMedia` (`GeneratedCover`) | `card.tsx:422` | C3 | Adds `pointermove` and `pointerleave` listeners to the card so the cover's pattern follows the pointer | none | A `usePointerFollow` hook |
| `CardId` | `card.tsx:488` | C2 | Plain `<span>` | none | Take `useRender.ComponentProps<"span">` |
| `CardName` | `card.tsx:502` | C2 | Plain `<h3>`; the heading level is fixed | none | Take `useRender.ComponentProps<"h3">` |
| `CardDescription` | `card.tsx:526` | C1 | `more` passes the expanded content through a prop; the Collapsible's trigger and panel are private, and the trigger's copy `more`/`less` is fixed (`:580`) | `design-rules.md:72`, `:80`: rank 3 shows in place, one click away | Export `CardDescriptionMore`, `CardDescriptionTrigger` and `CardDescriptionPanel` on Base UI Collapsible |
| `CardDescription` | `card.tsx:532` | C2 | Plain `<p>` | none | Take `useRender.ComponentProps<"p">` |
| `CardDescription` | `card.tsx:557` | C3 | Holds `open` in `useState` | none | Let Base UI `Collapsible.Root` hold it, controllable through its own `open` and `onOpenChange` |
| `CardLink` | `card.tsx:598` | C2 | Plain `<a>`; a router link cannot be passed | none | Take `useRender.ComponentProps<"a">`, as `ListRowLink` does |
| `CardFacts` | `card.tsx:630` | C2 | Plain `<dl>` | none | Take `useRender.ComponentProps<"dl">` |
| `CardFact` | `card.tsx:654`, `:662` | C1 | `label` is drawn on screen in the `labelled` layout, and `icon` passes a part through a prop; the `bullets` layout composes `Bullet`, `BulletMedia` and `BulletLabel` itself | none | Export `CardFactLabel` and `CardFactValue`; in `bullets` the consumer composes `Bullet` |
| `CardFact` | `card.tsx:668` | C2 | Plain `<div>` | none | Take `useRender.ComponentProps<"div">` |
| `CardFooter` | `card.tsx:713` | C2 | Plain `<div>` | none | Take `useRender.ComponentProps<"div">` |
| `CardMissing` | `card.tsx:743` | C2 | Takes only `children: string`: no `className`, no `render` | none | Take `useRender.ComponentProps<"span">` |

### checkbox

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Checkbox` | `checkbox.tsx:6`, `:49` | C1 | Omits `children` and draws the indicator and its check and mixed paths itself | none | Export `CheckboxIndicator` |

### chip

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `ChipName` | `chip.tsx:62` | C2 | Plain `<span>` | none | Take `useRender.ComponentProps<"span">` |
| `ChipMedia` | `chip.tsx:73` | C2 | Plain `<span>` | none | Same |
| `ChipSegment` | `chip.tsx:116` | C2 | Plain `<button>`; the JSDoc says to pass it as a trigger's `render`, but it takes none itself | none | Take `useRender.ComponentProps<"button">` |
| `ChipSegment` | `chip.tsx:138` | C1 | Given a `label`, wraps itself in a private tooltip | `design-rules.md:86`: a symbol drawn alone has a tooltip showing its word | One shared `IconAction` part that requires `label` and draws the tooltip, used by every icon-only control in this audit |
| `ChipAction` | `chip.tsx:160` | C2 | Takes `React.ComponentProps<"button">`; the `render` inside belongs to the private tooltip trigger | none | Take `useRender.ComponentProps<"button">` |
| `ChipAction` | `chip.tsx:168`, `:186` | C1 | Private tooltip and a default × icon | `design-rules.md:206`, `:222`: an icon button names its action in a tooltip | `IconAction`, as for `ChipSegment` |
| `ChipMore` | `chip.tsx:204-254` | C1 | Builds a `Chip`, a `PreviewCard` and a `CardSubject` from `values: string[]` and `noun`; the hidden values can only be plain names, with no media or avatar | `design-rules.md:73`: rank 4 is an overlay on the truncated value's own trigger | Take the hidden chips as children and draw the count from how many there are |

### entity

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Entity` | `entity.tsx:9` | C2 | Plain `<span>` | none | Take `useRender.ComponentProps<"span">` |
| `EntityName` | `entity.tsx:35` | C2 | Plain `<span>` | none | Same |
| `EntityDescription` | `entity.tsx:50` | C2 | Plain `<span>` | none | Same |

### figure

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Figure` | `figure.tsx:16` | C2 | Plain `<data>` | none | Take `useRender.ComponentProps<"data">` |

### list

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `List` | `list.tsx:124-369` | C3 | The root holds the active row (`:141`), selection, peek and expansion (`:142-156`), an effect with no dependency list that resets the active row (`:158`), the keyboard model (`:219`) and focus and Tab handlers on itself (`:342`). `useControllable` (`:86`) is a copy of `table.tsx:114` | none: the keys in `design-rules.md:94` and `:128` move into the hooks unchanged | `useSelection`, `usePeek`, `useExpansion` and `useRovingFocus` hooks; `List` composes them, and `useList` (`:372`) reads them |
| `ListRowSelect` | `list.tsx:497` | C1 | Private tooltip with fixed copy `Select · X`, and a fixed `Select` accessible-name prefix | `design-rules.md:222`: a tooltip names the action and its key; `:128`: X toggles selection | `IconAction` with a `shortcut` prop |
| `ListRowPeek` | `list.tsx:565` | C2 | Plain `<button>` | none | Take `useRender.ComponentProps<"button">` |
| `ListRowPeek` | `list.tsx:565` | C1 | Private eye icon, tooltip and fixed copy `Peek · Space` | `design-rules.md:222`; `:94`: Space opens peek | `IconAction` |
| `ListGroupTrigger` | `list.tsx:1063` | C2 | Plain `<button>` | none | Take `useRender.ComponentProps<"button">` |
| `ListGroupTrigger` | `list.tsx:1108` | C1 | Draws a private `Chevron` | none | Export `ListGroupChevron` |
| `ListGroupAdd` | `list.tsx:1186` | C2 | Plain `<button>` | none | Take `useRender.ComponentProps<"button">` |
| `ListGroupAdd` | `list.tsx:1186` | C1 | Private + icon, tooltip and fixed copy `Add to`/`Add` | `design-rules.md:222` | `IconAction` |
| `ListPeek` | `list.tsx:1279` | C1 | Merges Base UI Popover's Root, Portal, Positioner and Popup into one part with fixed `side="bottom"` and `align="end"` | `design-rules.md:92`: in a list, peek is a floating card under the peeked row | Export the positioner as a part whose defaults are the rule's placement |
| `ListPeek` | `list.tsx:1281-1286` | C3 | Holds its anchor row in state, set by a layout effect with no dependency list, and returns focus to the row on close | none | `usePeek` returns the anchor and the focus return |

### meter

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Meter` | `meter.tsx:6`, `:23-29` | C1 | Omits `children` and draws Base UI's Track, Indicator and Value itself | `design-rules.md:142`: progress is a figure with its unit, never a bar alone; drawing the Value itself guarantees the figure | Export `MeterTrack` and `MeterValue`, and have `Meter` throw when no `MeterValue` is among its children |

### preview-card

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `PreviewCardContent` | `preview-card.tsx:40-42` | C1 | Merges Base UI's Portal, Positioner and Popup; placement props are lifted onto the content | `design-rules.md:206`: hover cards open 4px below their trigger | Export `PreviewCardPositioner` with the rule's placement as its defaults |
| `PreviewCardContent` | `preview-card.tsx:78` | C3 | A click handler stops propagation, so a click in the card never activates the row link around its trigger | none | Move it into the hook that owns the row link, `useRowLink` |

### relative-time

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `RelativeTime` | `relative-time.tsx:35` | C2 | Plain `<time>` | none | Take `useRender.ComponentProps<"time">` |

### spinner

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Spinner` | `spinner.tsx:12` | C2 | Plain `<span>` | none | Take `useRender.ComponentProps<"span">` |

### status

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Status` | `status.tsx:9` | C2 | Plain `<span>` | none | Take `useRender.ComponentProps<"span">` |
| `StatusMedia` | `status.tsx:31` | C2 | Plain `<span>` | none | Same |
| `StatusName` | `status.tsx:47` | C2 | Plain `<span>` | none | Same |
| `StatusDescription` | `status.tsx:62` | C2 | Plain `<span>` | none | Same |

### switch

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Switch` | `switch.tsx:7`, `:77-99` | C1 | Omits `children` and draws the lock icon, the fixed English words `Off` and `On`, the track and the thumb itself | none | Export `SwitchLabel`, `SwitchTrack` and `SwitchThumb`; the consumer supplies the words |
| `Switch` | `switch.tsx:67-73` | C3 | While `pending`, cancels every `onCheckedChange` | `design-rules.md:218`: a control shows its pending state from the moment it is pressed | A `usePending` hook that both `Switch` and `Button` use |

### table

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Table` | `table.tsx:200-489` | C3 | The root holds the active row, sort, selection, peek and expansion in a store (`:296`), sorts (`:302`) and runs the keyboard model (`:349`). `useControllable` (`:114`) is a copy of `list.tsx:86` | none: the keys in `design-rules.md:94` and `:128` move into the hooks unchanged | The hooks named for `List`, plus `useSort`; `useTable` (`:515`) reads them |
| `TableRow` (`BodyRow`) | `table.tsx:645-660` | C3 | Row click follows the row's link; pointer enter marks the row `data-opens` | none | A `useRowLink` hook |
| `TableRow` (`useBodyRow`) | `table.tsx:681-693`, `:1109`, `:1170` | C3 | Rows register with the table in an effect, and `TableRowSelect` and `TableRowExpand` report their presence to the row through `setHasSelect` and `setHasExpand` | none | The collection hook owns registration |
| `TableHead` (`SortButton`) | `table.tsx:947`, `:971` | C3 | A private sort button with its own arrow-key handler | none | `useSort` plus `useRovingFocus` |
| `TableHead` (`SortButton`) | `table.tsx:971` | C1 | The sort button and its arrow icon are private; a sortable header cannot change either | none | Export `TableSortButton` |
| `TableRowSelect` | `table.tsx:1103` | C1 | Private tooltip with fixed copy `Select · X` | `design-rules.md:222`, `:128` | `IconAction` |
| `TableRowExpand` | `table.tsx:1165` | C2 | Plain `<button>` | none | Take `useRender.ComponentProps<"button">` |
| `TableRowExpand` | `table.tsx:1165` | C1 | Private chevron, tooltip and fixed copy `Expand · →`/`Collapse · ←` | `design-rules.md:222` | `IconAction` |

### toast

| Part | Line | Check | Finding | Conflict | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| `Toast` | `toast.tsx:180-202` | C1 | Maps every toast to Base UI's Root, Content, Title, Description and Action inside the viewport, with the private `ToastMark` (`:93`) and `ToastClose` (`:111`); the close tooltip's copy `Close` and `Esc` is fixed | `design-rules.md:222`: the close tooltip names its action and key | Export `ToastRoot`, `ToastTitle`, `ToastDescription`, `ToastAction`, `ToastClose` and `ToastMark`, and have `Toast` take a function that renders one toast |

`useToastManager` (`toast.tsx:212`) is a behaviour exported from the components tier. It re-exports Base UI's hook and is not a violation, but under the owner's decision it belongs in `registry/hooks`.

## Behaviours to extract

| Hook | Behaviour | Where it is now |
| --- | --- | --- |
| `useControllableState` | Controlled and uncontrolled value with a change callback | `list.tsx:86`, `table.tsx:114` (two copies) |
| `useSelection` | Toggle one value or a group; clear | `list.tsx:169`, `table.tsx:310` |
| `useExpansion` | Expand and collapse; move peek and focus out of a collapsed group | `list.tsx:178`, `table.tsx:320` |
| `usePeek` | Peek value, anchor row, focus return on close | `list.tsx:309`, `list.tsx:1281`, `table.tsx` store |
| `useRovingFocus` | One tab stop; ↑ ↓ Home End ← → Tab Esc and the keys Space and X | `list.tsx:219`, `table.tsx:349`, `table.tsx:947` |
| `useSort` | Sort column and direction cycle | `table.tsx:302` |
| `useRowLink` | A click on the row follows its link; a click in a hover card does not | `table.tsx:645`, `preview-card.tsx:78` |
| `useConfirmAction` | Two-press confirm with timeout, Esc and blur | `button.tsx:294`, `:359` |
| `useHoldAction` | Press and hold with fill animation and keyboard fallback | `button.tsx:429` |
| `usePressOrigin` | A release off the control runs nothing | `button.tsx:171-215` |
| `usePending` | Ignore presses while an action runs | `switch.tsx:67`, `button.tsx` `loading` |
| `useImageStatus` | Fall back when a picture fails to load | `card.tsx:457` |
| `usePointerFollow` | An element follows the pointer over its container | `card.tsx:422` |

These names are proposals. ADR 0003 decides each item's name when it is added.

## What the evidence favours

The C2 failures need no new design: each one changes a part's props type to `useRender.ComponentProps<…>` and calls `useRender`, which 6 of the 17 files already do. They can ship first and change no behaviour.

The C3 failures in `list` and `table` are one set of behaviours written twice. Extracting the hooks in the table above removes the duplication and leaves `List` and `Table` as layout.

Eight of the 17 conflicts are one pattern: an icon-only control draws a private tooltip with fixed copy to satisfy `design-rules.md:222`. One shared part that requires `label` and `shortcut` strings and accepts `render` would keep the rule and pass C1 and C2. The C1 exemption for accessible-name strings covers those two props.

The remaining conflicts (`CardAside`, `CardDescription`, `CardMedia`, `ChipMore`, `ListPeek`, `Meter`, `PreviewCardContent`, `Switch`, `Button` loading) each need their own decision. In each, the suggested fix moves the rule from the closed part into a default or a runtime check on an open part. A runtime check is weaker than the current guarantee, where the forbidden layout cannot be written at all.

## Follow-ups that need the owner's approval

- An ADR, or an amendment to ADR 0005, stating that behaviour lives in `registry/hooks` and that a component holds none.
- A change to "Encoding a rule" in `docs/contexts/design-rules.md`, which says the layout a rule forbids "cannot be composed from the parts", to state how C1 to C3 apply and how a conflict is resolved.
- Prop changes on published items: `Button`'s `behaviour`, `CardAside`'s `actions`, `CardDescription`'s `more`, `CardFact`'s `icon` and `label`, `CardMedia`'s `kind` and `icon`, `ChipMore`'s `values` and `noun`, and the omitted `children` on `Checkbox`, `Meter` and `Switch`.
- A resolution for each conflict in the Findings tables.

## Outcome

Decided with the owner on 2026-12-20 and recorded in ADR 0008: every behaviour moves into consumer-wired hooks in `registry/hooks`, with `useList` and `useTable` built from small hooks that each work on any element; keys default to the design rules' keys and are replaceable; TanStack Table appears only as a docs-site example. "Encoding a rule" in `docs/contexts/design-rules.md` now states C1 to C3, with C1 narrowed to parts that hold content the consumer supplies: a string prop is not a part, and a control's own drawing is not content. Under the narrowed rule `Checkbox`, `Meter`, the `AvatarGroup` overflow, the list and table chevrons and arrows, `ChipMore`, `ListPeek`, `PreviewCardContent`'s positioner and `CardFact`'s `label` pass, and `Toast`'s close tooltip gains a `closeLabel` string. The conflicts were resolved as follows: icon-only controls require `label` and take `shortcut`, drawing their tooltip from a new published `tooltip` item; `CardAside`'s `actions` becomes a `CardAsideActions` part that throws on a third action; `Switch` stays whole and gains `offLabel` and `onLabel`. The work is planned in `docs/plans/2026-12-20-separate-behaviour-from-components.md`.

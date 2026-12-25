---
id: 0008
title: Ship behaviour as headless hooks the consumer wires
status: accepted
date: 2026-12-20
deciders: [william-pei]
tags: [composition, registry]
supersedes:
superseded-by:
---

# 0008 — Ship behaviour as headless hooks the consumer wires

## Context

The owner decided on 2026-12-20 that the system focuses on composition: behaviour is separate from components, and every shipped component supports composition. The composition audit (`docs/explorations/2026-12-20-composition-audit.md`) found 14 places where a component holds behaviour itself. `List` and `Table` each hold selection, peek, expansion, the active row and a keyboard model, written twice, with `useControllable` copied in both files. `Button` switches between a plain, a confirm and a hold implementation through its `behaviour` prop. ADR 0005 reserves a `registry/hooks` tier for `registry:hook` items, and no hook exists yet.

`docs/contexts/design-rules.md` asks for each rule to be encoded so that "the layout the rule forbids cannot be composed from the parts". `List` meets the key rules that way today: every list answers Space with peek and X with selection, because the keyboard model sits inside `List`. The owner wants a consumer to be able to leave out keyboard navigation or bind different keys, with an API shaped like TanStack Table's headless `useTable`, where the table owns state and the application owns markup and interaction.

## Decision

We will put every behaviour (state, effects, and key and pointer handling) in `registry:hook` items in `registry/hooks`, and no component in `registry/components` will hold any, with one exception: a component may handle pointer and key events to draw feedback on itself, when the handler runs no action, changes nothing outside the component's own element and holds no React state. The consumer calls the hooks and spreads the props they return onto the parts. Small hooks (`useSelection`, `usePeek`, `useExpansion`, `useSort`, `useRovingFocus`, `useKeyBindings`) each work on any element. Each stateful small hook returns one object that never changes and holds its state in a store from `use-store`; a component reads the state it shows through a per-value hook that subscribes to that object, such as `useIsSelected(selection, id)`, so a change renders again only the components whose value changed. `useList` and `useTreegrid` take those objects, or objects with the same methods, such as one that reads and writes a TanStack Table atom, hold only the active row, and coordinate them, such as closing peek when the group holding the peeked row collapses; each gives per-row hooks, such as `useListRow(list, value)`, for the component that renders one row. Every key binding takes the key the design rules name as its default and accepts a replacement. The hooks are this system's own code; TanStack Table appears only as a docs-site example of a data table, never as a dependency of a registry item.

## Consequences

A consumer can compose a list with no keyboard model or with other keys, so the key rules in `docs/contexts/design-rules.md` are met by the hooks' defaults, not enforced by the components. A part such as `ListRowSelect` no longer reads a list's state from context; it takes `checked` and `onCheckedChange`, or the props a per-value hook returns. Every `List`, `Table` and `Button` call site in `apps/web` changes, and each changed item records the change in its changelog. Each row and each group is its own component, because only a component that calls a per-row hook renders again when its row changes; a consumer that reads a hook's object in render, rather than through a per-value hook, shows a stale value. Press feedback that reads where the pointer is, such as the inset shadow and disk on `Button` and `ButtonLink`, is built into the component, so every button has it without a hook; an element styled with `buttonClass` alone does not. A chip, card or custom element can take one behaviour, such as selection, without a list around it. Consumers who want rows sorted, filtered or paginated from data use TanStack Table themselves, following the example; the registry's `useSort` holds only the sort state, as `Table` does today.

## Alternatives considered

- A `usePressPoint` hook each caller spreads onto a button: rejected because a plain `<Button>` would press as before, and the feedback is part of how the component looks, not behaviour a consumer chooses.
- Components call the hooks their rules require, so `List` keeps Space and X built in: rejected because the owner wants every behaviour optional and its keys replaceable, as in TanStack Table's headless `useTable`.
- Build the table hook on `@tanstack/react-table` 9.2.8: rejected because lists and tables would then have two selection APIs, keyboard and peek would be written twice, and the hook items would take a runtime dependency.
- Publish only the small hooks: rejected because every consumer would rewrite the coordination between them, such as Esc closing peek before it clears the selection.
- Hooks hold React state and return prop getters, as first accepted: rejected because every change renders again the component that called the hook and every row under it.
- Build the stores on `@tanstack/store` 0.11.2: rejected because every hook item would take a runtime dependency; `use-store` keeps its `subscribe(listener)` returning `{ unsubscribe }`, so a TanStack store or atom can be passed in its place.
- Publish only `useList` and `useTreegrid`: rejected because a chip or card that needs one behaviour would have to create a whole collection instance.

## Amendments

- 2026-12-20: Stateful small hooks return one object that never changes, read through per-value hooks on a `use-store` store; `useList` and `useTreegrid` take those objects and give per-row hooks; `useTreegrid` replaces `useTable`, whose name collided with TanStack Table's `useTable`. Decided by the owner after weighing how many components each state change renders again.
- 2026-12-25: A component may handle pointer and key events to draw feedback on itself. Decided by the owner for the press shadow and disk on `Button`, which need the point the pointer pressed.

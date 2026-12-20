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

We will put every behaviour (state, effects, and key and pointer handling) in `registry:hook` items in `registry/hooks`, and no component in `registry/components` will hold any. The consumer calls the hooks and spreads their prop getters onto the parts. Small hooks (`useSelection`, `usePeek`, `useExpansion`, `useSort`, `useRovingFocus`, `useKeyBindings`) each work on any element; `useList` and `useTable` are built from them and coordinate them, such as closing peek when the group holding the peeked row collapses. Every key binding takes the key the design rules name as its default and accepts a replacement. The hooks are this system's own code; TanStack Table appears only as a docs-site example of a data table, never as a dependency of a registry item.

## Consequences

A consumer can compose a list with no keyboard model or with other keys, so the key rules in `docs/contexts/design-rules.md` are met by the hooks' defaults, not enforced by the components. A part such as `ListRowSelect` no longer reads a list's state from context; it takes `checked` and `onCheckedChange`, or a hook's prop getter. Every `List`, `Table` and `Button` call site in `apps/web` changes, and each changed item records the change in its changelog. A chip, card or custom element can take one behaviour, such as selection, without a list around it. Consumers who want rows sorted, filtered or paginated from data use TanStack Table themselves, following the example; the registry's `useSort` holds only the sort state, as `Table` does today.

## Alternatives considered

- Components call the hooks their rules require, so `List` keeps Space and X built in: rejected because the owner wants every behaviour optional and its keys replaceable, as in TanStack Table's headless `useTable`.
- Build `useTable` on `@tanstack/react-table` 9.2.8: rejected because lists and tables would then have two selection APIs, keyboard and peek would be written twice, and the hook items would take a runtime dependency.
- Publish only the small hooks: rejected because every consumer would rewrite the coordination between them, such as Esc closing peek before it clears the selection.
- Publish only `useList` and `useTable`: rejected because a chip or card that needs one behaviour would have to create a whole collection instance.

## Amendments

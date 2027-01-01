---
id: 0010
title: Give each Base UI primitive its own registry item
status: accepted
date: 2027-01-02
deciders: [william-pei]
tags: [registry, composition]
supersedes:
superseded-by:
---

# 0010 — Give each Base UI primitive its own registry item

## Context

Registry items are built on Base UI (ADR 0001). Several items and docs examples implement or document a behaviour that Base UI ships as a separate primitive. Base UI (`@base-ui/react` 1.10.0) ships `Toggle`, `Menu` and `Popover` as primitives. In this registry, `chip` styles `aria-pressed` so that a chip can render as a `Toggle`, `selection-bar` exports `SelectionBarMenu` on `Menu`, and `tooltip` exports `RichTooltip` on `Popover`. A developer looking for a toggle or a menu finds no item of that name, and each surface that needs a menu builds and styles it again.

Item names and exports are part of every consumer's install command and imports (ADR 0003), so moving a behaviour between items after it is published breaks consumers.

## Decision

We will publish each behaviour that Base UI ships as a primitive as its own registry item. Another item may compose that item for its own context, and never implements the behaviour itself or documents it as its own. The decision covers published parts and props as well as docs examples.

## Consequences

- A behaviour has one implementation, one docs page and one name to search for.
- `toggle`, `toggle-group`, `menu`, `collapsible` and `combobox` have to be added as items, and `RichTooltip` moves out of `tooltip` into a `rich-tooltip` item that composes the `popover` item (draekien/design-system#356).
- Published exports are removed or moved, which breaks consumers of `chip`, `selection-bar` and `tooltip`.
- The registry holds more items, and an item that composes another adds a `registryDependencies` entry.
- `ListGroup` collapses without `Collapsible`, and it is not verified that `Collapsible` can keep its behaviour (draekien/design-system#363).
- A primitive with no item, used directly in a lockup, such as `Field` or `AlertDialog`, is not yet scheduled.

## Alternatives considered

- **Apply the rule to docs examples only**: rejected because moving the Chip "Toggle" example would leave the toggle styling published inside `chip`.
- **Keep the behaviour as parts of the item that first needed it**: rejected because `SelectionBarMenu` is a general menu that only a selection bar can use, so every other surface builds its own.

## Amendments

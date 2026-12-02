---
id: 0005
title: Organise the system by tier
status: accepted
date: 2026-10-18
deciders: [william-pei]
tags: [registry, composition]
supersedes:
superseded-by:
---

# 0005 — Organise the system by tier

## Context

The system provides five kinds of thing: tokens, lib utilities, hooks, components and lockups. A lockup combines two or more different components into one UI or UX pattern, such as a record's people panel, and shows how they fit together under the rules in `docs/contexts/design-rules.md`, in the way a design system's lockup sheet does. It is named for the pattern, not for one of its components. Before this decision the tiers existed only as docs-site sidebar labels: the `record-list` registry item was presented as the lockup, its page carried that item's install command, and `record-list` and `record-row` had no component pages. shadcn has a `registry:block` type for multi-file compositions that a consumer installs, which makes publishing lockups as blocks the expected choice.

## Decision

We will map each tier to one place in source and one route prefix on the docs site: tokens are the `registry:theme` item built from `registry/tokens` at `/playground/tokens`; lib utilities are `registry:lib` items in `registry/lib` at `/playground/lib/<name>`; hooks are `registry:hook` items in `registry/hooks` at `/playground/hooks/<name>`, added with the first hook; components are `registry:ui` items in `registry/components` at `/playground/components/<name>`; lockups live in `apps/web/src/lockups/<name>` at `/playground/lockups/<name>` and are never registry items. A consumer installs the components a lockup is built from, not the lockup.

## Consequences

Every registry item has a page in its tier, and a lockup page lists the components it is built from. Component install paths are unchanged, because shadcn places a `registry:ui` file by the `components` segment of its source path. A lockup can be changed freely, since nothing installs it, but it has no changelog, status or install command. A composition a consumer would want to copy has to be built from the component docs and the lockup's Code view, not installed. The old flat playground URLs no longer resolve.

## Alternatives considered

- Publish each lockup as a `registry:block`: rejected because lockups exist to demonstrate the components and the rules; publishing them adds a second public surface whose props and changelog would need versioning alongside the components it is built from.
- Keep flat `/playground/<name>` URLs and show tiers only in the sidebar: rejected because the tier of a page would not be visible in its URL or in the registry `docs` links.
- Put lockups in an unpublished `packages/lockups` workspace package: rejected because only `apps/web` uses them, so a package adds a tsconfig, a build task and an export map for one consumer.

## Amendments

- 2026-10-21: Each tier's source moved from `packages/ui/src/<tier>` (and `packages/tokens`) to `registry/<tier>`, a top-level workspace that holds only published source; `packages/` keeps unpublished shared packages. Item files stay flat inside each tier folder, because one `@/*` path alias must resolve the `@/lib/…` imports that `shadcn add` rewrites. The tier map and route prefixes are unchanged.
- 2026-12-02: A lockup is now defined as two or more different components forming one UI or UX pattern, named for that pattern. One component placed in several contexts is a set of examples on its component page, so the Entity lockup became Entity examples, and the avatar, bullet, chip, list and table lockups were renamed people-panel, details-panel, record-labels, record-list and comparison-table. Lockup pages no longer repeat the API tables of their components; Composition links to each component page.

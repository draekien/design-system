---
name: using-design-system
description: 'Install, update and find the docs for the draekien/design-system shadcn registry. Use when adding or re-pulling one of its items, building or reviewing a surface with its components, or deciding what such a surface shows, hides and reveals. Not for other shadcn registries or for shadcn/ui alone.'
metadata:
  purpose: 'Directs an agent to this registry''s published docs and states how to install and update its items.'
  type: core
  library: design-system
sources:
  - README.md
  - apps/web/src/markdown/index.ts
  - apps/web/src/markdown/links.ts
---

# Use the design system

This skill names no component, hook, prop or token list, because those change between releases. Read them from the docs site before writing any of them.

## Find the docs

Fetch `https://design-system.wpei.me/llms.txt`. It lists every page as markdown: foundations, components, hooks, lib items and lockups (patterns combining several components). Its links are paths on `https://design-system.wpei.me`.

| Before you | Read |
| --- | --- |
| lay out a surface | `/playground/rules/index.md`: how information is ranked and the rules for every surface |
| build a surface that matches a lockup | that lockup's page |
| use a component | its page, then the pages listed under its `## Pages` heading: code for usage and props, guidelines for when to use it, accessibility |
| use a hook or lib item | its page |
| theme the app or change a colour | `/playground/tokens/index.md` |

For a rule the site does not state, read [design-rules.md](https://raw.githubusercontent.com/draekien/design-system/main/docs/contexts/design-rules.md) (behaviour and composition) or [DESIGN.md](https://raw.githubusercontent.com/draekien/design-system/main/DESIGN.md) (visual treatment).

Decide each value's rank from the Rules page before choosing components.

## Install

Install `tokens` once, before the first item, then each item by name. Use the shadcn version the project already pins; otherwise `shadcn@latest`.

```sh
pnpm dlx shadcn@latest add draekien/design-system/tokens
pnpm dlx shadcn@latest add draekien/design-system/<item>
```

- Naming `tokens` in the command replaces the project's CSS variables with the system's. Arriving as another item's dependency, `tokens` only adds the variables the project lacks, so the project keeps its old colours and font.
- `add` prints the item's `docs` field: the wiring the app must add. Do that wiring.
- List items with `shadcn list draekien/design-system`; print one with `shadcn view draekien/design-system/<item>`.
- Pin a branch, tag or commit with `draekien/design-system/<item>#<ref>`. The item's dependencies do not inherit the ref.

## Update an installed item

Installed files belong to the project. Running `add` again replaces whole files and merges nothing.

1. Commit the project's current files, so local edits can be restored.
2. Read the item's changes for breaking changes: `/playground/changelog/index.md` lists every item changed on each day and marks breaking ones. A component's changelog page, or the changes section of a hook or lib item's page, describes each change.
3. Preview: `pnpm dlx shadcn@latest add draekien/design-system/<item> --diff`. The preview includes the item's dependencies.
4. Apply: `pnpm dlx shadcn@latest add draekien/design-system/<item> --overwrite`. `--yes` does not answer the overwrite prompt; `--overwrite` does.
5. Restore local edits from the git diff.

Re-adding a component does not change token values the project already has. To take new token values, run `pnpm dlx shadcn@latest add draekien/design-system/tokens --overwrite`, which also replaces every token the project edited, then restore those edits from the git diff.

## Done

- Every component, prop, hook and token in the new code appears on a docs page read during this task.
- The app has the wiring each installed item's `docs` field names.
- After an update, the git diff shows no lost local edit.

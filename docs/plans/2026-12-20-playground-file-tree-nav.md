---
title: Playground file-tree nav
date: 2026-12-20
status: done
---

# Playground nav tree

## Name and Purpose

`apps/web/src/playground/nav-tree.ts` and `nav-tree.tsx`: the playground sidebar, drawn as a file tree. A registry item's leaf is its real file name inside its real folder (`registry/components/list.tsx`, `registry/lib/cn.ts`); a lockup's leaf is its folder name under `lockups/`, nested under a folder named for its `Lockup.group` when it has one (`lockups/cards/profile-card` is a display path; `cards/` is not on disk); a page that documents no file is a leaf named by its URL segment (`getting-started`, `rules`, `theme`; `overview` for `/playground`). Replaces the grouped link list in `apps/web/src/routes/playground/route.tsx`.

## Interface

```ts
export type NavFile = { kind: "file"; path: string; name: string; link: LinkOptions; exact: boolean }
export type NavFolder = { kind: "folder"; path: string; name: string; children: ReadonlyArray<NavNode> }
export type NavNode = NavFile | NavFolder

export const navTree: ReadonlyArray<NavNode>

export function locate(
  tree: ReadonlyArray<NavNode>,
  isActive: (file: NavFile) => boolean,
): { file: NavFile; folderPaths: ReadonlySet<string> } | null

export function useOpenFolders(located: ReturnType<typeof locate>): { isOpen(path: string): boolean; setOpen(path: string, open: boolean): void }
export function PlaygroundNav(): React.ReactElement
```

- `link` is built with TanStack's `linkOptions()` (exported by `@tanstack/react-router` 1.170.41, `link.d.ts:90`), so static leaves are checked per leaf at compile time and generated leaves by route type; e.g. `linkOptions({ to: "/playground/components/$component", params: { component: "list" } })`. Unverified until `pnpm typecheck` passes: that `linkOptions(...)` results are assignable to `LinkOptions`, and that `{ ...file.link, fuzzy }` is accepted by `useMatchRoute()`. The first implementation step typechecks two leaves, one with params and one without. If either fails, `link` becomes a four-case union `NavLink` (`page`, `component`, `lib`, `lockup`) rendered by one `switch` in `nav-tree.tsx`, and `LinkOptions` leaves the interface.
- `exact` is true only for `overview`.
- `locate` takes the matcher as a function so `nav-tree.ts` holds no URL matching. `nav-tree.tsx` passes `(file) => matchRoute({ ...file.link, fuzzy: !file.exact }) !== false` from `useMatchRoute()` (`Matches.d.ts:35`; `fuzzy` matches `/posts` for `/posts/123`, `Matches.d.ts:125`). The router owns matching for both `Link`'s `aria-current` and the folder set.

## Tree

```
overview            → /playground                  (exact)
getting-started     → /playground/getting-started
foundations/
  rules             → /playground/rules
  theme             → /playground/theme
lockups/
  cards/            ← folder name = group.toLowerCase().replaceAll(" ", "-")
    metric-card
    notification-settings
    profile-card
    record-card
    summary-card
  comparison-table
  details-panel
  label-picker
  people-panel
  record-labels
  record-list
registry/
  components/       ← componentItems; leaf = `${item.name}.tsx`
  lib/              ← libItems; leaf = `${item.name}.ts`
  tokens            → /playground/tokens
experiments/
  popover-card      → /playground/experiments/popover-card
```

- Leaf names for registry items follow AGENTS.md ("item name, file name and main export match"): every `registry:ui` item's file is `components/<name>.tsx` and every `registry:lib` item's is `lib/<name>.ts` in `registry/registry.json` today. `RegistryItem` is unchanged.
- `registry/tokens` is the one extensionless leaf inside `registry/`: the tokens item installs CSS variables, not a file, and `registry/tokens/` is their source folder.
- The top level is the explicit list shown. Inside every other folder: folders first, then files, each alphabetical (file-system order; fixes critique F7 and F10).
- Lockups are grouped by `Lockup.group` whether or not they are adjacent in `lockups`. `lockupNav` loses its only caller and is deleted with its test.

## Behaviour (`nav-tree.tsx`)

- `PlaygroundNav` calls `locate` once per render and passes the result (`{ file, folderPaths } | null`) to the drawer trigger and to each `NavTree`.
- `useOpenFolders(located)` returns `{ isOpen(path), setOpen(path, open) }`. It holds the open set and the active leaf `path` it last widened for. When `located?.file.path` differs from that string, it stores the new path and adds `located.folderPaths` to the set during render (adjust-state-on-prop-change). It compares the path string, never the set's identity, so re-renders and user closes reopen nothing; a closed folder reopens only when navigation lands inside it.
- `NavTree` renders `<nav aria-label="Playground">` around the root `<ul>`.
- `NavTree` renders `<ul>`/`<li>`; each folder is `Collapsible.Root` (`open={isOpen(path)}`, `onOpenChange`) with a `Collapsible.Trigger` (Hugeicons `ArrowRight01Icon` at `strokeWidth={1.75}`, rotated 90° when `data-panel-open`, as in `apps/web/src/playground/disclosure.tsx`, then `name/`) and a `Collapsible.Panel` holding a nested `<ul>`. A closed panel unmounts its links (Base UI default), so closed folders add no tab stops. On a folder trigger, → opens a closed folder or moves focus to its first child, and ← closes an open one (`docs/contexts/design-rules.md` group keys). Folder names are muted at rest; a folder holding the active file uses the foreground colour, so a collapsed branch still shows where the page is. Rows are 32px, and 44px (`hit-coarse`) on a coarse pointer.
- Each leaf renders `<Link {...file.link} activeOptions={{ exact: file.exact }}>`, so `Link`'s `aria-current="page"` and the `matchRoute` call use the same `exact`/`fuzzy` setting. The active leaf also gets `ref={revealOnMount}`, a module-level `(node: HTMLAnchorElement | null) => { node?.scrollIntoView({ block: "nearest" }) }`; its identity never changes, so it runs only when the active link mounts, including after its folder opens.
- `PlaygroundNav` owns the responsive shell. At `lg` and up: the sticky aside with wordmark, `SiteThemeStatus` and `NavTree` in an `overflow-y-auto` region. Below `lg`: one sticky row with the wordmark and a `Drawer.Trigger` (44px tall) showing Hugeicons `SidebarLeftIcon` and the visible text `located.file.path` (the full path, matching the tree), or `Pages` when `located` is null, after visually hidden `Open navigation, current page`; `Drawer.Popup` holds a visible `Playground` title with a `Close` button, `SiteThemeStatus` and `NavTree`. The drawer is controlled; a click on any link inside the popup closes it (one `onClick` on the popup closes the drawer when `event.target instanceof Element && event.target.closest("a") !== null`). At `lg` the drawer row is `lg:hidden`; below `lg` the aside is `max-lg:hidden`, so its `NavTree` stays mounted but `display:none` (not focusable, not in the accessibility tree). While the drawer is open a second `NavTree` exists, and both trees share one `useOpenFolders` state held by `PlaygroundNav`. e2e locators use `getByRole`, which skips the hidden copy.

## route.tsx

- Renders `<PlaygroundNav />`, a skip link as the first focusable element, and `<main id="main" tabIndex={-1}>` around the `Outlet`. Playground pages render no `<main>` today (only canvas routes do, under `/canvas`).

## Tests

- `nav-tree.test.ts` beside the source, through the public surface: `navTree` holds `registry/components/list.tsx` and `lockups/cards/profile-card`; folders sort before files and both sort alphabetically; `locate` with a matcher that accepts `cn` returns `registry/lib/cn.ts` and `{ "registry", "registry/lib" }`; with a matcher that accepts nothing it returns `null`; every `registry:ui` and `registry:lib` item in `registry.json` has a file path equal to its leaf (`components/<name>.tsx`, `lib/<name>.ts`).
- `nav-tree.test.tsx` (jsdom), `renderHook(useOpenFolders)` from `@testing-library/react` 16.3.3: closing the active folder and rerendering with the same located path keeps it closed; rerendering with a path inside it reopens it.
- `apps/web/e2e/layout.e2e.ts`: on a direct load of `/playground/lib/cn` at 1440×900 the `aria-current="page"` link is in the viewport; from the top of `/playground`, the first Tab focuses the skip link and at most 9 more Tabs pass through the sidebar before focus enters `main` (37 today); Enter on the skip link focuses `main`; at 390×844 the drawer trigger shows `lib/cn.ts`, opens the tree, and a link click closes it.

## Design Rationale

- `nav-tree.ts` owns what the site contains and where each page lives; `nav-tree.tsx` owns open state, focus and layout. Matching belongs to the router.

## Refinement Record

Round 1 (sonnet):
1. blocker, NavTarget union duplicated URL knowledge — applied: `link` via `linkOptions()`, with stated fallback.
2. major, two active matchers — applied: router `useMatchRoute` passed into `locate`.
3. major, `activeFile` duplicated walk; `NavFile` undefined — applied: `locate` returns file and folders; `NavFile` defined.
4. major, needs `RegistryItem.file` from `files[0]` — rejected: AGENTS.md fixes file name = item name; theme items have no `files` (verified: `registry.json` `tokens` and `theme-presets` have no `files`), so `files[0]` would fail for them.
5. major, alphabetical sort overrides author lockup order — partly applied: groups merged regardless of adjacency; alphabetical order kept (file-tree convention; critique F10 flagged unpredictable order).
6. major, state and rendering in one component; no tests — applied: `useOpenFolders` hook; Tests section.
7. major, scroll effect runs before folder mounts — applied: ref callback on the active link.
8. minor, inline comments — applied.
9. minor, route.tsx holds nav knowledge; two NavTree instances — applied: `PlaygroundNav`; one instance per breakpoint.
10. minor, skip link and main unverified — applied after check: no `<main>` on playground pages.
11. minor, extensionless leaves contradict purpose — applied: purpose names URL-segment leaves.

Round 2 (sonnet):
1. blocker, set identity comparison re-widens every render — applied: compare active leaf path string.
2. blocker, inline ref callback scrolls on every render — applied: module-level `revealOnMount`.
3. major, `exact` never reaches `Link` — applied.
4. major, two trees mounted below lg — applied: stated; hidden copy is display:none; getByRole in e2e.
5. major, `locate` null dereference — applied: trigger falls back to `Pages`.
6. major, nav landmark dropped — applied: `<nav aria-label="Playground">`; trigger keeps visible text.
7. minor, LinkOptions typing unverified; union count — applied.
8. minor, lockup path not on disk; top-level order contradiction — applied.
9. minor, `locate` called twice — applied: called once in `PlaygroundNav`.

Round 3 (sonnet):
1. blocker, Tab cannot land on `main` (tabIndex -1) — applied: assertion counts sidebar tab stops and checks the skip link.
2. major, `useOpenFolders` tested but not exported; no prior renderHook — applied: exported; `nav-tree.test.tsx`.
3. minor, `event.target.closest` needs an assertion — applied: `instanceof Element` narrowing.
4. minor, leaf names derived by convention with no guard — applied: registry.json test.
5. minor, group→folder rule shown only by example; compile-time claim too broad — applied.
Budget spent (medium, 3 rounds). No escalated findings.

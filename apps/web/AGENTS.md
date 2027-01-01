# apps/web

- TanStack Start on Vite, React, TypeScript, Vitest. The docs site and the `/playground/<tier>/<name>` routes, prerendered to GitHub Pages.
- `apps/web/src/experiments`: greyscale coded wireframes, one `/playground/experiments/<name>` page each, listed in the playground sidebar under Experiments and deployed with the site.
- An experiment is published by moving its components to `registry` and adding its lockup to `apps/web/src/lockups` with a `/playground/lockups/<name>` route; the same change deletes the experiment, its routes and its sidebar entry.
- Every wireframe and lockup page shows its rules grouped by goal, the interactive lockup and a constellation, following the `state` search param. On a playground page each part is the real `registry` export.
- A constellation draws the component at rest in the centre, one satellite per information rank around it holding that rank's parts with hover cards and panels drawn open, a connector from each part to the centre part that shows or reveals it, and a numbered parts list nesting each part under the part that contains it.
- A constellation draws always-shown ranks with solid satellites and connectors above the centre, and revealed ranks with dashed satellites below it whose dashed connectors, labelled with the revealing gesture, appear on hover or focus.
- A lockup page shows a States view: the component's interaction states and narrow widths, one specimen each.
- A playground page stacks the story, the lockup, the States view, the constellation, Usage, Composition, Examples and Rules in that order; the lockup and the States view each render in their own canvas iframe with its own width and pointer controls, the constellation in the page.
- The lockup and the States view each have a Preview/Code toggle in their toolbar.
- A component page has Overview, Specifications, Guidelines, Accessibility, Code and Changelog tabs, each with its own path; it shows its install command under its title, above the tabs; Overview holds the description, summary where written, Examples with the specimen as the first and a Code toggle on each, and dependents; Code holds Usage (an imports block, a usage block and at most 50 words of description), Composition and API Reference; Changelog holds the changes.
- Every `registry:ui` item has Specifications, Guidelines and Accessibility content from the change that adds it: `<name>.specifications.tsx`, `<name>.guidelines.tsx` and `<name>.accessibility.tsx` in `src/item-docs/<name>`, registered in `src/playground/component-content.ts` and `component-sections.ts`; `component-sections.test.ts` fails without them.
- A hook or lib page shows its install command, description, a specimen with a Code toggle where it has one, Usage, Examples, API Reference and its changes on one page.
- Usage, Composition and Examples come from `<name>.docs.ts` in `src/item-docs/<name>` or the lockup's folder; a component's API Reference takes its props from `<name>.docs.ts` and its notes from the part's JSDoc in `registry`; each example is one `<name>.<variant>.example.tsx` file that is both the preview and the code view.
- Type every API table with `ApiTable`, so `pnpm typecheck` fails when a part's props change.
- An experiment page shows its story and its rules grouped by goal and loads its canvas through `canvas-frame.tsx`; `view` selects lockup or constellation.
- Routes live in `apps/web/src/routes`. `routeTree.gen.ts` is generated; never edit it.
- Test files sit beside their source. Never put one under `src/routes/` except inside a `-`-prefixed folder.

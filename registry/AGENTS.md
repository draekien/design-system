# registry

- Name a registry item in flat kebab-case for its role; reuse an `@shadcn` item name only for an item meant to replace that shadcn/ui component (`pnpm dlx shadcn@4.21.4 view @shadcn/<name>` fails when the name is free); item name, file name and main export match.
- Inside `registry`, import another registry file as `@/components/…`, `@/hooks/…` or `@/lib/…`, never `@workspace/registry/…` or a relative path; `shadcn add` rewrites only `@/` imports. Import `cn` from `@/lib/cn`, which `registry/tokens` generates from the token groups.
- A registry item is deprecated by starting its `description` with "Deprecated:" and naming its replacement in `docs`.
- Every change to a registry item adds a dated entry, newest first, to the `<name>.changelog.json` beside its source in `registry` in the same commit.
- A changelog entry lists `types`, each `added`, `changed`, `removed` or `fixed`, then `:`, then `api`, `visual`, `behaviour`, `accessibility`, `dependencies` or `docs`, and sets `breaking: true` when someone with an installed copy must act.
- This is a design system first and a component library second: a component encodes the rank, fit, placement, adjacency, spacing and radius rules in `docs/contexts/design-rules.md` and `DESIGN.md`, and takes every colour, radius, spacing, type, shadow, motion, layer and breakpoint value from a token; tokens are authored in `registry/tokens` and generated into `registry/styles`, never edited in the generated files.
- Run the impeccable critique, including every row of the Laws of UX tests in `docs/contexts/design-rules.md`, on every component after it is built or changed, and fix every issue it reports before its `meta.critiqued` is set.

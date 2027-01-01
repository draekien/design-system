# design-system skill spec

design-system is a shadcn registry of Base UI components served from its GitHub repository. Its components encode rules for what a surface shows, hides and reveals, and how parts assemble into rows, cards and panels.

## Domains

| Domain | Skill |
| --- | --- |
| Composing surfaces (`design-system`) | `using-design-system` |

## Decisions

- One skill covers the whole system; one skill per component was rejected by the maintainer.
- The skill lives at the repository root in `skills/using-design-system/`.
- 2027-01-01, maintainer: the skill must not need an update for a component change. It holds install, update and docs-location guidance, and links the published markdown pages, `docs/contexts/design-rules.md` and `DESIGN.md` for everything else.
- The skill never restates a component, hook, prop, token or design rule.
- The skill's sources are `README.md`, `apps/web/src/markdown/index.ts` and `apps/web/src/markdown/links.ts`: the install instructions and the docs site's markdown addresses.
- The skill is written to the `writing-skills` skill's create mode and quality gate (`/plugin install meta-skills@draekien-skills`, or `pnpm dlx skills add draekien/skills --skill "writing-skills"`).
- Nothing is published to npm (ADR 0002). Consumers install the skill from this repository with `pnpm dlx skills add draekien/design-system --skill using-design-system` or `gh skill install draekien/design-system skills/using-design-system`, as the README and the playground index show.
- `distribution.mode` is `none`: a Claude or Cursor plugin whose source is the repository root also loads the root `.mcp.json`, which would add this repository's development MCP servers to every consumer session (https://code.claude.com/docs/en/plugins-reference).
- CI runs the installed Intent in `ci.yml`: `intent maintainer check --base origin/main`, which validates the skill and fails when a source changes without a recorded review.
- `review.ignore` is `['**']`: a change fails `maintainer check` only when it touches a file in the skill's `sources`, the skill or these records.
- The `writing-skills` validator reports `sources` as an unknown field; it is kept because Intent's source review reads it.

## Coverage and batch history

- 2026-12-13, first batch: authored `using-design-system` from `DESIGN.md`, `docs/contexts/design-rules.md`, `README.md` and `registry/registry.json` at commit f04b258. Checks: `intent validate .` passed; `writing-skills` validator passed except the `sources` field above.
- 2026-12-24, table layouts: added how to choose a `Table`'s `layout`, cell `label` and `pinned`, from `docs/contexts/design-rules.md` and `registry/components/table.tsx` on `feat/table-layouts`. No new skill: the choice belongs to composing a surface. Check: `intent validate .` passed; no fresh consumer session was run.
- 2026-12-24, treegrid keys: added `selectableValues` to the `Table` wiring, from `docs/contexts/design-rules.md` and `registry/hooks/use-treegrid.ts` on `feat/treegrid-keys`. Check: `intent validate .` passed; no fresh consumer session was run.
- 2026-12-30, rich tooltip: added when to use `RichTooltip` and `useRichTooltip`, from `DESIGN.md`, `registry/components/tooltip.tsx` and `registry/hooks/use-rich-tooltip.ts` on `feat/tooltip-rich-variant`. No new skill: the choice belongs to composing a surface. Check: `intent validate .` passed; no fresh consumer session was run.
- 2026-12-31, links and chips: added how a link draws its line and that a `Chip` is never a link, from `DESIGN.md` and `docs/contexts/design-rules.md` on `chore/link-line-audit`. No new skill: both are choices made while composing a surface. Check: `intent validate .` passed; no fresh consumer session was run.
- 2027-01-01, stable guidance: removed the composition rules, the component and hook wiring and `references/docs-index.md`; added the update and re-pull procedure, checked against shadcn 4.21.4 source and `--help`. Check: `intent validate .` passed; no fresh consumer session was run.

## Remaining work

- Run a fresh consumer session through a representative task (build a list surface in a shadcn app, then update one item) and record the result.

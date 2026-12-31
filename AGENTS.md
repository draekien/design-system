<!-- intent-maintainer:start -->
## Library Skill Maintenance

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before substantial library source, documentation, examples, tests, or skill work, run `pnpm exec intent meta generate-skill` and follow the packaged maintainer procedure.
Use the current request and repository evidence. For initial skills, propose a useful batch and reuse any scope already agreed with the maintainer.
Before handing off a skill batch or library change, run `pnpm exec intent maintainer review --json`. Follow the maintainer procedure to update affected guidance, run task checks, and record completed review outcomes. Report an evidence-backed no-op or missing evidence explicitly.
Create and incrementally maintain domain_map.yaml, skill_spec.md, and skill_tree.yaml in the established artifact location for every skill batch. Preserve prior tasks, maintainer decisions, and remaining work.
Keep maintainer decisions and changes in the repository; do not require the user to repeat the procedure in later sessions.
Use intent maintainer setup to initialize missing records, maintainer add to register skills, maintainer status to identify work, and maintainer sync to update generated metadata. Finish with intent maintainer check.
<!-- intent-maintainer:end -->

# design-system

## Purpose

A personal, public, open-source design system, distributed as a shadcn registry from this GitHub repository.

A general-purpose design system whose components encode the rules for data disclosure (what a surface shows, what it hides, how hidden data is revealed, how actions are ranked) and data composition (how parts assemble into rows, cards and rails, how surfaces lay out, how data is grouped and ordered, and how permission, loading, partial and error states change what is shown).

It is not affiliated with any employer.

## Constraints

Build on Base UI primitives only; never add or import Radix (`@radix-ui/*`).

## Decisions

- Take the option you would recommend and proceed; do not stop to ask which option the user prefers. This overrides "Ask rather than guess" for every decision not listed below.
- Ask the user before creating, amending, superseding or deprecating an ADR in `docs/adr/`.
- Ask the user before adding, changing or removing a rule in `docs/contexts/design-rules.md`, any `AGENTS.md` or `CLAUDE.md`, or `.claude/rules/`.
- Ask the user before any choice that departs from an accepted ADR or from a rule in those files.
- Ask the user before renaming or removing a published registry item, or changing its props.
- Ask the user before adding a runtime dependency to a registry item.
- Ask the user before changing how `registry.json` is published.
- When a plan is complete, end with a decision summary and wait for the user's go-ahead before implementing: one table row per decision with the columns Decision, Chosen, Rule it follows, and Rejected (why); at most eight rows; one line per cell; readable in one minute.
- In the decision summary, write "none" in Rule it follows when no rule or ADR covers the decision, rather than naming a rule loosely.

## Contexts

Read docs/contexts/design-rules.md before designing, building or changing a component, its composition, its usage docs or any page of the docs site, and before writing user-facing copy in a component, example or page.

Read DESIGN.md before building or styling any UI in `registry` or `apps/web`.

Read docs/contexts/writing.md before writing copy in a component or lockup, any text on the docs site, a rule or story, a JSDoc comment, or a registry `description`, `docs` field or changelog entry.

Read docs/references/shadcn-registry-index.md before changing `registry.json`, a registry item, or how the registry is published.

Read docs/contexts/component-lifecycle.md before publishing, deprecating or critiquing a registry item.

## Writing

Agent docs are read on every turn — every line is context each agent pays for whether or not the task touches it. One rule per line, stated as the rule. No preamble, no restating the heading. Cut anything two source files would teach. State behaviour literally: no metaphor, no analogy. The domain's own vocabulary is not a metaphor. A pointer to another document names the task that triggers the read, never the directory it points at.

## Documentation

Agent-facing documentation lives in `docs/`. Read [docs/AGENTS.md](docs/AGENTS.md) before reading or writing anything there.

<!-- intent-skills:start -->
## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:
- Run `pnpm exec intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `pnpm exec intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

- Intent hooks load guidance and are not a security check: `intent.skills` in `package.json` decides which skills load, so add a package to it by name, never `*`, after reading its skills.

# Project

- `skills/using-design-system` holds only install, update and docs-location guidance, which changes rarely: never add a component, hook, prop, token or design rule to it; document it on the item's docs page or in `docs/contexts/design-rules.md`.
- Read `registry/AGENTS.md` before changing anything in `registry/`.
- Read `apps/web/AGENTS.md` before changing anything in `apps/web/`.
- Read `apps/web/src/lockups/AGENTS.md` before building or changing a lockup.
- Turborepo monorepo managed with pnpm. Apps in `apps/`, published registry source in `registry/`, unpublished shared packages in `packages/`.
- Every rule in `docs/contexts/design-rules.md` and `DESIGN.md` applies at every scale: a component's own parts follow it as a lockup's components do, and every page, specimen and example in `apps/web` follows it.
- `registry` is the registry source, organised by tier (`tokens`, `lib`, `hooks`, `components`): every item in it is installable through `registry/registry.json`, and `apps/web` imports it as `@workspace/registry`.
- Each app's tsconfig maps `@/*` to `registry/*`; app code imports its own files with relative paths.
- `packages/fixtures` holds the sample records and states that experiment and playground routes render; select a state with the `state` search param, validated by `fixtureStateSearch`.
- Every lockup, experiment and design rule starts from a story about the end user of the built screen (ADR 0006): before `/impeccable shape`, define `<name>.story.ts` beside `<name>.rules.ts` with the developer using the `user-story` skill, and build nothing until the developer has answered every field.
- Every rule in `<name>.rules.ts` names the story goal it serves in `serves`, or `"all"`.
- Run `/impeccable shape` before every design system change: a token, a rule in `docs/contexts/design-rules.md`, `DESIGN.md`, a new component or a new lockup.
- Run `/impeccable document` to regenerate `DESIGN.md` and `.impeccable/design.json` in the same change that alters a token or a component's visual treatment.
- Run `/simplify` and then `/code-review` on every change before committing it.
- Show screenshots of every changed surface in a task's completion summary.
- Attach screenshots of every surface whose rendering changed to its PR with `gh pr create --attach` or `gh pr edit --attach`.
- Run tasks from the repo root: `pnpm build`, `pnpm check`, `pnpm typecheck`, `pnpm test`, `pnpm dev`.
- Run `pnpm typecheck`, never a global `tsc`.
- Use `pnpm exec` and `pnpm dlx`, never `npx`.
- Dependency versions are exact. Never use `^`, `~` or `latest`.
- Never suppress `useExhaustiveDependencies`; fix the dependency list.
- Write comments only to document a public API surface.
- `pnpm check` and the pre-commit hook fail on every `//` comment except `///`, `biome-ignore` and `@ts-` directives; `pnpm lint:comments --fix` deletes them.
- Path-scoped TypeScript and React rules live in `.claude/rules/` and load for matching files; do not restate them here.

## Where files go

| To add or change | Files |
| --- | --- |
| A component, hook or lib item | `registry/<tier>/<name>.ts(x)`, `<name>.test.ts(x)`, `<name>.changelog.json`, `registry/registry.json` |
| A token | `registry/tokens/`, then `pnpm build` |
| An item's docs page | `apps/web/src/item-docs/<name>/`, `apps/web/src/item-docs/docs-index.ts` |
| A component's Specifications, Guidelines and Accessibility tabs, required for every component | `apps/web/src/item-docs/<name>/<name>.{specifications,guidelines,accessibility}.tsx`, `apps/web/src/playground/component-content.ts`, `apps/web/src/playground/component-sections.ts` |
| A lockup | `apps/web/src/lockups/<name>/`; registration steps are in `apps/web/src/lockups/AGENTS.md` |
| An experiment | `apps/web/src/experiments/`, `apps/web/src/routes/{playground,canvas}/experiments/` |
| Sample records and states | `packages/fixtures/` |
| A design rule | `docs/contexts/design-rules.md`, `apps/web/src/playground/design-rules.ts` |
| A decision, plan or exploration | `docs/adr/`, `docs/plans/`, `docs/explorations/` |

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.
<!-- END:turborepo-agent-rules -->

## Codex MCP servers

Codex reads MCP servers only from `~/.codex/config.toml`, not from `.mcp.json`. Add these tables to that file to get the servers this project configures for Claude Code and Cursor:

```toml
[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@4.21.4", "mcp"]

[mcp_servers.hugeicons]
command = "npx"
args = ["-y", "@hugeicons/mcp-server@0.2.2"]

[mcp_servers.motion]
url = "https://mcp.motion.dev"
```

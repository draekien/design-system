# Component lifecycle

Read this before publishing, deprecating or critiquing a registry item.

## Publishing

An item is published only by meeting every criterion below. A published item that later fails one names each failed criterion in an open issue. Its props can still change, and its changelog records every change.

Each criterion is proved by the test or CI job beside it, or recorded as a date in `meta`. A criterion about a rendered surface applies to `registry:ui` items only. `lifecycleFailures` in `apps/web/src/playground/registry-items.ts` runs on every item when the site builds and when tests run.

| Criterion | Proof |
| --- | --- |
| Every value comes from a token | `registry/components/arbitrary-values.test.ts` |
| Behaviour tests sit beside the source | `registry/registry.test.ts` |
| axe passes in every fixture state, canvas width and colour scheme | CI `test:a11y`, on a `/canvas` route that renders the item |
| Registry `docs` state how to compose the item | `lifecycleFailures` |
| A clean impeccable critique of the item's specimen | `meta.critiqued`: the date of the last critique that reported no P0 or P1 issue, or `null` |
| A `registry:ui` item has Specifications, Guidelines and Accessibility tabs | `apps/web/src/playground/component-sections.test.ts` |
| A changelog entry | `parseChangelog` in `apps/web/src/playground/registry-items.ts` |

## Deprecating

A deprecated item stays installable. Its `description` starts "Deprecated:" and its `docs` names the replacement item; `lifecycleFailures` rejects a "Deprecated:" item whose `docs` names no other item.

## Assessing an item

1. Run `/impeccable critique` on the item's specimen, and set `meta.critiqued` to today only when it reports no P0 or P1 issue.
2. Keep a published item that fails a criterion published, and open one issue for it naming each criterion it fails. An experiment that fails one stays an experiment.

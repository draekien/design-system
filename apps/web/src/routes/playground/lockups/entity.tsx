import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { EntityPage } from "../../../playground/entity-page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/entity")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Entity · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try a person and a team named in a list row, a card, a table and a sentence, built from the entity, chip and preview card components, in every state, then copy the code.",
      },
    ],
  }),
  component: EntityRoute,
})

function EntityRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return <EntityPage key={String(hydrated)} search={hydrated ? search : playgroundSearchDefaults} />
}
